<script setup>
import { RouterLink } from 'vue-router'
import { TRAINING_PHASES } from '@/data/drillsData'

defineProps({
  item: {
    type: Object,
    required: true,
  },
  drill: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['move-up', 'move-down', 'update', 'remove'])
</script>

<template>
  <article class="card item-row">
    <div class="item-main">
      <span class="item-order">{{ index + 1 }}.</span>
      <div>
        <span v-if="drill.isDeleted" class="deleted-title">{{ drill.title }}</span>
        <RouterLink
          v-else
          :to="{ name: 'drill-detail', params: { id: drill.id } }"
          class="drill-link"
        >
          {{ drill.title }}
        </RouterLink>
      </div>
    </div>

    <div class="item-controls">
      <select
        :value="item.phase"
        aria-label="Training phase"
        class="control-input"
        @change="emit('update', { phase: $event.target.value })"
      >
        <option v-for="phase in TRAINING_PHASES" :key="phase.value" :value="phase.value">
          {{ phase.label }}
        </option>
      </select>

      <label class="duration-field">
        <input
          type="number"
          min="1"
          max="180"
          :value="item.duration"
          aria-label="Duration in minutes"
          class="control-input duration-input"
          @input="emit('update', { duration: Number($event.target.value) })"
        />
        <span>min</span>
      </label>

      <div class="order-buttons">
        <button
          type="button"
          class="btn btn-secondary"
          :disabled="index === 0"
          aria-label="Move drill up"
          @click="emit('move-up')"
        >
          ↑
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          :disabled="index === total - 1"
          aria-label="Move drill down"
          @click="emit('move-down')"
        >
          ↓
        </button>
        <button type="button" class="btn btn-danger" @click="emit('remove')">Remove</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  padding: 0.9rem 1rem;
}

.item-main {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 200px;
  flex: 1;
}

.item-order {
  font-weight: 700;
  color: var(--color-muted);
}

.drill-link {
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
}

.drill-link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.deleted-title {
  color: var(--color-muted);
  font-style: italic;
}

.item-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.control-input {
  padding: 0.45rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.duration-field {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.duration-input {
  width: 72px;
}

.order-buttons {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.order-buttons button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
