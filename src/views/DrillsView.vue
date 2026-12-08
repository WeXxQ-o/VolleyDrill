<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import DrillCard from '@/components/DrillCard.vue'
import DrillFilterBar from '@/components/DrillFilterBar.vue'
import DrillForm from '@/components/DrillForm.vue'
import { filterDrills } from '@/services/drillService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

const showForm = ref(false)
const search = ref('')
const category = ref('')
const level = ref('')
const intensity = ref('')
const feedbackMessage = ref('')
let feedbackTimer = null

const filteredDrills = computed(() =>
  filterDrills(drillStore.allDrills, {
    search: search.value,
    category: category.value,
    level: level.value,
    intensity: intensity.value,
  }),
)

function showFeedback(message) {
  feedbackMessage.value = message
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => {
    feedbackMessage.value = ''
  }, 2500)
}

function handleAddToPlan(drill) {
  trainingStore.addDrillToDraft(drill)
  showFeedback(`Added "${drill.title}" to planner.`)
}

function handleCreateDrill(drillInput) {
  const result = drillStore.addDrill(drillInput)
  if (result.ok) {
    showForm.value = false
    showFeedback(`Created custom drill "${result.drill.title}".`)
  }
}

onBeforeUnmount(() => {
  clearTimeout(feedbackTimer)
})
</script>

<template>
  <section class="drills-page">
    <div class="page-header">
      <div>
        <h1>Drill library</h1>
        <p class="page-subtitle">
          Showing {{ filteredDrills.length }} of {{ drillStore.totalCount }} drills
        </p>
      </div>
      <button type="button" class="btn btn-primary" @click="showForm = !showForm">
        {{ showForm ? 'Close form' : 'Add custom drill' }}
      </button>
    </div>

    <p v-if="feedbackMessage" class="status-notice" role="status" aria-live="polite">
      {{ feedbackMessage }}
    </p>

    <DrillFilterBar
      v-model:search="search"
      v-model:category="category"
      v-model:level="level"
      v-model:intensity="intensity"
    />

    <DrillForm
      v-if="showForm"
      submit-label="Add drill"
      @submit="handleCreateDrill"
      @cancel="showForm = false"
    />

    <div v-if="filteredDrills.length === 0" class="card no-drills">
      <p>No drills match your current filters.</p>
    </div>

    <div v-else class="drills-grid">
      <DrillCard
        v-for="drill in filteredDrills"
        :key="drill.id"
        :drill="drill"
        @add-to-plan="handleAddToPlan"
      />
    </div>
  </section>
</template>

<style scoped>
.drills-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.drills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1rem;
}

.no-drills {
  color: var(--color-muted);
}

.no-drills p {
  margin: 0;
}
</style>
