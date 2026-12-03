<script setup>
import { RouterLink } from 'vue-router'
import { DRILL_CATEGORIES, DRILL_INTENSITIES, DRILL_LEVELS } from '@/data/drillsData'
import { getOptionLabel } from '@/services/drillService'

defineProps({
  drill: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['add-to-plan'])
</script>

<template>
  <article class="card drill-card">
    <div class="drill-tags">
      <span class="tag">{{ getOptionLabel(DRILL_CATEGORIES, drill.category) }}</span>
      <span class="tag">{{ getOptionLabel(DRILL_LEVELS, drill.level) }}</span>
      <span class="tag tag-intensity" :class="`intensity-${drill.intensity}`">
        {{ getOptionLabel(DRILL_INTENSITIES, drill.intensity) }}
      </span>
      <span v-if="drill.isCustom" class="tag tag-custom">Custom</span>
    </div>

    <h3 class="drill-title">{{ drill.title }}</h3>
    <p class="drill-description">{{ drill.description }}</p>

    <div class="drill-meta">
      <span>{{ drill.duration }} min</span>
      <span>Min. {{ drill.minPlayers }} players</span>
    </div>

    <div class="drill-actions">
      <RouterLink
        :to="{ name: 'drill-detail', params: { id: drill.id } }"
        class="btn btn-secondary"
      >
        Details
      </RouterLink>
      <button type="button" class="btn btn-primary" @click="emit('add-to-plan', drill)">
        + Add to Planner
      </button>
    </div>
  </article>
</template>

<style scoped>
.drill-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background-color: var(--color-surface);
  transition: box-shadow 0.2s ease;
}

.drill-card:hover {
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
}

.drill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.drill-title {
  margin: 0;
  font-size: 1.15rem;
}

.drill-description {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.95rem;
}

.drill-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.875rem;
  color: var(--color-muted);
}

.drill-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.25rem;
}

.tag {
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text);
  background-color: #f1f5f9;
}

.tag-intensity.intensity-low {
  background-color: #dcfce7;
  color: #166534;
}

.tag-intensity.intensity-medium {
  background-color: #fef3c7;
  color: #92400e;
}

.tag-intensity.intensity-high {
  background-color: #fee2e2;
  color: #991b1b;
}

.tag-custom {
  background-color: #dbeafe;
  color: #1e40af;
}
</style>
