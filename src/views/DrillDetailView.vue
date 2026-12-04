<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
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
    <RouterLink to="/drills" class="back-link">← Back to Drill Library</RouterLink>

    <p v-if="feedbackMessage" class="feedback-toast" role="status">
      {{ feedbackMessage }}
    </p>

    <div v-if="!drill" class="card">
      <h1>Drill not found</h1>
      <p>The drill you are looking for does not exist or has been deleted.</p>
      <RouterLink to="/drills" class="btn btn-primary">Go to Drill Library</RouterLink>
    </div>

    <DrillForm
      v-else-if="isEditing"
      :initial-drill="drill"
      submit-label="Save Changes"
      @submit="handleUpdate"
      @cancel="isEditing = false"
    />

    <article v-else class="card detail-card">
      <div class="drill-tags">
        <span class="tag">{{ getOptionLabel(DRILL_CATEGORIES, drill.category) }}</span>
        <span class="tag">{{ getOptionLabel(DRILL_LEVELS, drill.level) }}</span>
        <span class="tag">{{ getOptionLabel(DRILL_INTENSITIES, drill.intensity) }}</span>
        <span v-if="drill.isCustom" class="tag tag-custom">Custom</span>
      </div>

      <h1>{{ drill.title }}</h1>
      <p class="description">{{ drill.description }}</p>

      <dl class="specs">
        <div>
          <dt>Duration</dt>
          <dd>{{ drill.duration }} min</dd>
        </div>
        <div>
          <dt>Minimum Players</dt>
          <dd>{{ drill.minPlayers }}</dd>
        </div>
        <div>
          <dt>Equipment</dt>
          <dd>{{ drill.equipment.length ? drill.equipment.join(', ') : 'None' }}</dd>
        </div>
      </dl>

      <div class="actions">
        <button type="button" class="btn btn-primary" @click="handleAddToPlan">
          + Add to Planner
        </button>
        <template v-if="drill.isCustom">
          <button type="button" class="btn btn-secondary" @click="isEditing = true">
            Edit Drill
          </button>
          <button type="button" class="btn btn-danger" @click="handleDelete">Delete Drill</button>
        </template>
      </div>
    </article>
  </section>
</template>

<style scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.back-link {
  text-decoration: none;
  color: var(--color-primary);
  font-weight: 500;
}
.detail-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.drill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.tag {
  background-color: #f1f5f9;
  color: var(--color-text);
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}
.tag-custom {
  background-color: #dbeafe;
  color: #1e40af;
}
.description {
  margin: 0;
  color: var(--color-muted);
}
.specs {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}
.specs dt {
  font-weight: 700;
}
.specs dd {
  margin: 0;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.feedback-toast {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 50;
  margin: 0;
  padding: 0.75rem 1.1rem;
  border-radius: var(--radius);
  background-color: var(--color-text);
  color: #fff;
  font-weight: 500;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
}
</style>
