<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import TrainingItemRow from '@/components/TrainingItemRow.vue'
import { DRILL_INTENSITIES, TRAINING_PHASES } from '@/data/drillsData'
import { getDrillOrFallback, getOptionLabel } from '@/services/drillService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const router = useRouter()
const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

const errors = ref({})
const selectedDrillId = ref('')

const averageIntensityLabel = computed(() =>
  trainingStore.draftAverageIntensity
    ? getOptionLabel(DRILL_INTENSITIES, trainingStore.draftAverageIntensity)
    : '—',
)

function handleQuickAdd() {
  const drill = drillStore.getDrillById(selectedDrillId.value)
  if (!drill) {
    return
  }
  trainingStore.addDrillToDraft(drill)
  selectedDrillId.value = ''
  if (errors.value.items) {
    errors.value = { ...errors.value, items: undefined }
  }
}

function handleSaveSession() {
  const result = trainingStore.saveDraftAsSession()
  if (!result.ok) {
    errors.value = result.errors
    return
  }
  errors.value = {}
  router.push({ name: 'sessions' })
}

function handleClearDraft() {
  trainingStore.clearDraft()
  errors.value = {}
}
</script>

<template>
  <section class="planner-page">
    <div class="page-header">
      <div>
        <h1>Training Planner</h1>
        <p class="page-subtitle">
          {{
            trainingStore.draft.id
              ? 'Editing an existing saved session'
              : 'Build and organize your volleyball training session'
          }}
        </p>
      </div>
      <RouterLink to="/drills" class="btn btn-secondary">Browse Drill Library</RouterLink>
    </div>

    <section class="card summary-bar" aria-label="Session summary">
      <div class="summary-stat">
        <span class="summary-label">Total Duration</span>
        <strong>{{ trainingStore.draftTotalDuration }} min</strong>
      </div>
      <div class="summary-stat">
        <span class="summary-label">Drills</span>
        <strong>{{ trainingStore.draftItemsCount }}</strong>
      </div>
      <div class="summary-stat">
        <span class="summary-label">Avg. Intensity</span>
        <strong>{{ averageIntensityLabel }}</strong>
      </div>
      <div v-for="phase in TRAINING_PHASES" :key="phase.value" class="summary-stat">
        <span class="summary-label">{{ phase.label }}</span>
        <strong>{{ trainingStore.draftDurationByPhase[phase.value] }} min</strong>
      </div>
    </section>

    <form class="card session-meta" novalidate @submit.prevent="handleSaveSession">
      <div class="meta-row">
        <div class="form-group">
          <label for="session-title">Session Title</label>
          <input
            id="session-title"
            v-model="trainingStore.draft.title"
            type="text"
            placeholder="e.g. Tuesday Practice – Serve Receive & Attack"
          />
          <span v-if="errors.title" class="error">{{ errors.title }}</span>
        </div>

        <div class="form-group date-group">
          <label for="session-date">Date</label>
          <input id="session-date" v-model="trainingStore.draft.date" type="date" />
          <span v-if="errors.date" class="error">{{ errors.date }}</span>
        </div>
      </div>

      <div class="form-group">
        <label for="session-notes">Coach Notes (optional)</label>
        <textarea
          id="session-notes"
          v-model="trainingStore.draft.notes"
          rows="2"
          placeholder="Focus points, player groups, court setup..."
        ></textarea>
      </div>

      <div class="quick-add">
        <select
          v-model="selectedDrillId"
          aria-label="Select a drill to add"
          class="quick-add-select"
        >
          <option value="">Quick add a drill from library...</option>
          <option v-for="drill in drillStore.allDrills" :key="drill.id" :value="drill.id">
            {{ drill.title }} ({{ drill.duration }} min)
          </option>
        </select>
        <button
          type="button"
          class="btn btn-secondary"
          :disabled="!selectedDrillId"
          @click="handleQuickAdd"
        >
          + Add Drill
        </button>
      </div>

      <p v-if="errors.items" class="error">{{ errors.items }}</p>

      <div v-if="trainingStore.draft.items.length === 0" class="empty-draft">
        <p>Your training plan has no drills yet. Use Quick Add above or pick from the library.</p>
        <RouterLink to="/drills" class="btn btn-primary">Explore Drills</RouterLink>
      </div>

      <ul v-else class="draft-list">
        <li v-for="(item, index) in trainingStore.draft.items" :key="item.itemId">
          <TrainingItemRow
            :item="item"
            :drill="getDrillOrFallback(drillStore.drillsById, item.drillId)"
            :index="index"
            :total="trainingStore.draft.items.length"
            @move-up="trainingStore.moveDraftItem(index, index - 1)"
            @move-down="trainingStore.moveDraftItem(index, index + 1)"
            @update="(patch) => trainingStore.updateDraftItem(item.itemId, patch)"
            @remove="trainingStore.removeDraftItem(item.itemId)"
          />
        </li>
      </ul>

      <div class="draft-actions">
        <button type="submit" class="btn btn-primary">
          {{ trainingStore.draft.id ? 'Update Session' : 'Save Session' }}
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          :disabled="trainingStore.draftItemsCount === 0 && !trainingStore.draft.title"
          @click="handleClearDraft"
        >
          Clear Draft
        </button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.planner-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header h1 {
  margin: 0 0 0.25rem;
}

.page-subtitle {
  margin: 0;
  color: var(--color-muted);
}

.summary-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.75rem;
}

.summary-stat {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.summary-label {
  font-size: 0.8rem;
  color: var(--color-muted);
}

.session-meta {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
  min-width: 220px;
}

.date-group {
  flex: 0 1 200px;
  min-width: 170px;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
}

.form-group input,
.form-group textarea,
.quick-add-select {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.form-group textarea {
  resize: vertical;
}

.quick-add {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);
}

.quick-add-select {
  flex: 1;
  min-width: 220px;
}

.empty-draft {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
  color: var(--color-muted);
}

.empty-draft p {
  margin: 0;
}

.draft-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.draft-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);
}

.draft-actions button:disabled,
.quick-add button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.error {
  color: var(--color-danger);
  font-size: 0.85rem;
  margin: 0;
}
</style>
