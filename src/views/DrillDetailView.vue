<script setup>
import { computed, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import DrillForm from '@/components/DrillForm.vue'
import { DRILL_CATEGORIES, DRILL_INTENSITIES, DRILL_LEVELS } from '@/data/drillsData'
import { getOptionLabel } from '@/services/drillService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

const isEditing = ref(false)
const feedbackMessage = ref('')
let feedbackTimer = null

const drill = computed(() => drillStore.getDrillById(props.id))

watch(
  () => props.id,
  () => {
    isEditing.value = false
  },
)

watchEffect(() => {
  document.title = drill.value
    ? `${drill.value.title} – VolleyDrill`
    : 'Drill Not Found – VolleyDrill'
})

function handleAddToPlan() {
  if (!drill.value) {
    return
  }
  trainingStore.addDrillToDraft(drill.value)
  feedbackMessage.value = `Added "${drill.value.title}" to planner.`
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => {
    feedbackMessage.value = ''
  }, 2500)
}

function handleUpdate(updatedInput) {
  const result = drillStore.updateDrill(props.id, updatedInput)
  if (result.ok) {
    isEditing.value = false
  }
}

function handleDelete() {
  if (!drill.value) {
    return
  }
  if (!window.confirm(`Delete custom drill "${drill.value.title}"?`)) {
    return
  }
  if (drillStore.deleteDrill(props.id)) {
    router.push({ name: 'drills' })
  }
}

onBeforeUnmount(() => {
  clearTimeout(feedbackTimer)
})
</script>

<template>
  <section class="detail-page">
    <RouterLink to="/drills" class="back-link">Back to drill library</RouterLink>

    <p v-if="feedbackMessage" class="status-notice" role="status" aria-live="polite">
      {{ feedbackMessage }}
    </p>

    <div v-if="!drill" class="card missing-card">
      <h1>Drill not found</h1>
      <p>The drill you are looking for does not exist or has been deleted.</p>
      <RouterLink to="/drills" class="btn btn-primary">Go to drill library</RouterLink>
    </div>

    <DrillForm
      v-else-if="isEditing"
      :initial-drill="drill"
      submit-label="Save changes"
      @submit="handleUpdate"
      @cancel="isEditing = false"
    />

    <article v-else class="card detail-card">
      <div class="drill-tags">
        <span class="tag">{{ getOptionLabel(DRILL_CATEGORIES, drill.category) }}</span>
        <span class="tag">{{ getOptionLabel(DRILL_LEVELS, drill.level) }}</span>
        <span class="tag">{{ getOptionLabel(DRILL_INTENSITIES, drill.intensity) }}</span>
        <span v-if="drill.isCustom" class="tag tag-accent">Custom</span>
      </div>

      <h1>{{ drill.title }}</h1>
      <p class="description">{{ drill.description }}</p>

      <dl class="specs">
        <div>
          <dt>Duration</dt>
          <dd>{{ drill.duration }} min</dd>
        </div>
        <div>
          <dt>Minimum players</dt>
          <dd>{{ drill.minPlayers }}</dd>
        </div>
        <div>
          <dt>Equipment</dt>
          <dd>{{ drill.equipment.length ? drill.equipment.join(', ') : 'None' }}</dd>
        </div>
      </dl>

      <div class="actions">
        <button type="button" class="btn btn-primary" @click="handleAddToPlan">
          Add to planner
        </button>
        <template v-if="drill.isCustom">
          <button type="button" class="btn btn-secondary" @click="isEditing = true">
            Edit drill
          </button>
          <button type="button" class="btn btn-danger" @click="handleDelete">Delete drill</button>
        </template>
      </div>
    </article>
  </section>
</template>

<style scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.back-link {
  align-self: flex-start;
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

.missing-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.missing-card h1,
.missing-card p {
  margin: 0;
}

.missing-card p {
  color: var(--color-muted);
}

.detail-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-card h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
}

.drill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.description {
  margin: 0;
  color: var(--color-muted);
  max-width: 65ch;
}

.specs {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  margin: 0;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
}

.specs div {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.specs dt {
  font-size: 0.75rem;
  color: var(--color-muted);
}

.specs dd {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.25rem;
}
</style>
