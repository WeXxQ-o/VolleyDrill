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
    default: 'Save drill',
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
      <label for="drill-title">Drill title</label>
      <input
        id="drill-title"
        v-model="form.title"
        type="text"
        class="field-input"
        placeholder="e.g. Target Serving Ladder"
        :aria-invalid="Boolean(errors.title)"
        :aria-describedby="errors.title ? 'drill-title-error' : undefined"
      />
      <span v-if="errors.title" id="drill-title-error" class="error-text">{{ errors.title }}</span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="drill-category">Category</label>
        <select
          id="drill-category"
          v-model="form.category"
          class="field-input"
          :aria-invalid="Boolean(errors.category)"
          :aria-describedby="errors.category ? 'drill-category-error' : undefined"
        >
          <option v-for="option in DRILL_CATEGORIES" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.category" id="drill-category-error" class="error-text">
          {{ errors.category }}
        </span>
      </div>

      <div class="form-group">
        <label for="drill-level">Level</label>
        <select
          id="drill-level"
          v-model="form.level"
          class="field-input"
          :aria-invalid="Boolean(errors.level)"
          :aria-describedby="errors.level ? 'drill-level-error' : undefined"
        >
          <option v-for="option in DRILL_LEVELS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.level" id="drill-level-error" class="error-text">
          {{ errors.level }}
        </span>
      </div>

      <div class="form-group">
        <label for="drill-intensity">Intensity</label>
        <select
          id="drill-intensity"
          v-model="form.intensity"
          class="field-input"
          :aria-invalid="Boolean(errors.intensity)"
          :aria-describedby="errors.intensity ? 'drill-intensity-error' : undefined"
        >
          <option v-for="option in DRILL_INTENSITIES" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="errors.intensity" id="drill-intensity-error" class="error-text">
          {{ errors.intensity }}
        </span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="drill-duration">Duration (minutes)</label>
        <input
          id="drill-duration"
          v-model.number="form.duration"
          type="number"
          min="1"
          max="180"
          class="field-input"
          :aria-invalid="Boolean(errors.duration)"
          :aria-describedby="errors.duration ? 'drill-duration-error' : undefined"
        />
        <span v-if="errors.duration" id="drill-duration-error" class="error-text">
          {{ errors.duration }}
        </span>
      </div>

      <div class="form-group">
        <label for="drill-min-players">Minimum players</label>
        <input
          id="drill-min-players"
          v-model.number="form.minPlayers"
          type="number"
          min="1"
          max="24"
          class="field-input"
          :aria-invalid="Boolean(errors.minPlayers)"
          :aria-describedby="errors.minPlayers ? 'drill-min-players-error' : undefined"
        />
        <span v-if="errors.minPlayers" id="drill-min-players-error" class="error-text">
          {{ errors.minPlayers }}
        </span>
      </div>

      <div class="form-group">
        <label for="drill-equipment">Equipment (comma-separated)</label>
        <input
          id="drill-equipment"
          v-model="form.equipment"
          type="text"
          class="field-input"
          placeholder="balls, net, cones"
        />
      </div>
    </div>

    <div class="form-group">
      <label for="drill-description">Description</label>
      <textarea
        id="drill-description"
        v-model="form.description"
        rows="3"
        class="field-input"
        placeholder="Describe setup, coaching cues, and drill goal..."
        :aria-invalid="Boolean(errors.description)"
        :aria-describedby="errors.description ? 'drill-description-error' : undefined"
      ></textarea>
      <span v-if="errors.description" id="drill-description-error" class="error-text">
        {{ errors.description }}
      </span>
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
  gap: 0.35rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text);
}

.form-group textarea {
  resize: vertical;
  min-height: 84px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.25rem;
}
</style>
