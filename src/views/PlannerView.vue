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
        <h1>Training planner</h1>
        <p class="page-subtitle">
          {{
            trainingStore.draft.id
              ? 'Editing an existing saved session.'
              : 'Build and organize your volleyball practice session.'
          }}
        </p>
      </div>
      <RouterLink to="/drills" class="btn btn-secondary">Browse drills</RouterLink>
    </div>

    <section class="card summary-bar" aria-label="Session summary">
      <div class="summary-stat">
        <span class="summary-label">Total duration</span>
        <strong>{{ trainingStore.draftTotalDuration }} min</strong>
      </div>
      <div class="summary-stat">
        <span class="summary-label">Drills</span>
        <strong>{{ trainingStore.draftItemsCount }}</strong>
      </div>
      <div class="summary-stat">
        <span class="summary-label">Avg. intensity</span>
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
          <label for="session-title">Session title</label>
          <input
            id="session-title"
            v-model="trainingStore.draft.title"
            type="text"
            class="field-input"
            placeholder="e.g. Tuesday Practice - Serve Receive & Attack"
            :aria-invalid="Boolean(errors.title)"
            :aria-describedby="errors.title ? 'session-title-error' : undefined"
          />
          <span v-if="errors.title" id="session-title-error" class="error-text">
            {{ errors.title }}
          </span>
        </div>

        <div class="form-group date-group">
          <label for="session-date">Date</label>
          <input
            id="session-date"
            v-model="trainingStore.draft.date"
            type="date"
            class="field-input"
            :aria-invalid="Boolean(errors.date)"
            :aria-describedby="errors.date ? 'session-date-error' : undefined"
          />
          <span v-if="errors.date" id="session-date-error" class="error-text">
            {{ errors.date }}
          </span>
        </div>
      </div>

      <div class="form-group">
        <label for="session-notes">Coach notes (optional)</label>
        <textarea
          id="session-notes"
          v-model="trainingStore.draft.notes"
          rows="2"
          class="field-input"
          placeholder="Focus points, player groups, setup notes..."
        ></textarea>
      </div>

      <div class="quick-add">
        <select
          v-model="selectedDrillId"
          aria-label="Select a drill to add"
          class="field-input quick-add-select"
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
          Add drill
        </button>
      </div>

      <p v-if="errors.items" class="error-text">{{ errors.items }}</p>

      <div v-if="trainingStore.draft.items.length === 0" class="empty-draft">
        <p>Your draft has no drills yet. Use Quick add above or pick from the drill library.</p>
        <RouterLink to="/drills" class="btn btn-primary">Explore drills</RouterLink>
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
          {{ trainingStore.draft.id ? 'Update session' : 'Save session' }}
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          :disabled="trainingStore.draftItemsCount === 0 && !trainingStore.draft.title"
          @click="handleClearDraft"
        >
          Clear draft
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

.summary-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
  gap: 1rem;
}

.summary-stat {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.summary-label {
  font-size: 0.75rem;
  color: var(--color-muted);
}

.summary-stat strong {
  font-size: 1.0625rem;
  font-variant-numeric: tabular-nums;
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
  gap: 0.35rem;
  flex: 1;
  min-width: 220px;
}

.date-group {
  flex: 0 1 200px;
  min-width: 170px;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
}

.form-group textarea {
  resize: vertical;
  min-height: 72px;
}

.quick-add {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.85rem;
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
  gap: 0.85rem;
  padding: 1rem;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-sm);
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
  padding-top: 0.85rem;
  border-top: 1px solid var(--color-border);
}
</style>
