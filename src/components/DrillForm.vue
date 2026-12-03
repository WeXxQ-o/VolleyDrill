<script setup>
import { reactive, ref } from 'vue'
import { DRILL_CATEGORIES, DRILL_INTENSITIES, DRILL_LEVELS } from '@/data/drillsData'
import { validateDrill } from '@/services/drillService'

const props = defineProps({
  initialDrill: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: 'Save Drill',
  },
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  title: props.initialDrill?.title ?? '',
  category: props.initialDrill?.category ?? 'passing',
  level: props.initialDrill?.level ?? 'beginner',
  intensity: props.initialDrill?.intensity ?? 'medium',
  duration: props.initialDrill?.duration ?? 15,
  minPlayers: props.initialDrill?.minPlayers ?? 4,
  equipment: Array.isArray(props.initialDrill?.equipment)
    ? props.initialDrill.equipment.join(', ')
    : '',
  description: props.initialDrill?.description ?? '',
})

const errors = ref({})

function handleSubmit() {
  const validation = validateDrill(form)
  if (!validation.isValid) {
    errors.value = validation.errors
    return
  }
  errors.value = {}
  emit('submit', { ...form })
}
</script>
<template>
  <form class="card drill-form" novalidate @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="title">Drill Title</label>
      <input id="title" v-model="form.title" type="text" placeholder="e.g. Target Serving Ladder" />
      <span v-if="errors.title" class="error">{{ errors.title }}</span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="category">Category</label>
        <select id="category" v-model="form.category">
          <option v-for="option in DRILL_CATEGORIES" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.category" class="error">{{ errors.category }}</span>
      </div>

      <div class="form-group">
        <label for="level">Level</label>
        <select id="level" v-model="form.level">
          <option v-for="option in DRILL_LEVELS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.level" class="error">{{ errors.level }}</span>
      </div>

      <div class="form-group">
        <label for="intensity">Intensity</label>
        <select id="intensity" v-model="form.intensity">
          <option v-for="option in DRILL_INTENSITIES" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.intensity" class="error">{{ errors.intensity }}</span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="duration">Duration (minutes)</label>
        <input id="duration" v-model.number="form.duration" type="number" min="1" max="180" />
        <span v-if="errors.duration" class="error">{{ errors.duration }}</span>
      </div>

      <div class="form-group">
        <label for="minPlayers">Minimum Players</label>
        <input id="minPlayers" v-model.number="form.minPlayers" type="number" min="1" max="24" />
        <span v-if="errors.minPlayers" class="error">{{ errors.minPlayers }}</span>
      </div>

      <div class="form-group">
        <label for="equipment">Equipment (comma-separated)</label>
        <input
          id="equipment"
          v-model="form.equipment"
          type="text"
          placeholder="balls, net, cones"
        />
      </div>
    </div>

    <div class="form-group">
      <label for="description">Description</label>
      <textarea
        id="description"
        v-model="form.description"
        rows="3"
        placeholder="Describe setup, coaching cues, and drill goal..."
      ></textarea>
      <span v-if="errors.description" class="error">{{ errors.description }}</span>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary">{{ props.submitLabel }}</button>
      <button type="button" class="btn btn-secondary" @click="emit('cancel')">Cancel</button>
    </div>
  </form>
</template>

<style scoped>
.drill-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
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

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.error {
  color: var(--color-danger);
  font-size: 0.85rem;
}
</style>
