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
      <span class="tag">{{ getOptionLabel(DRILL_INTENSITIES, drill.intensity) }}</span>
      <span v-if="drill.isCustom" class="tag tag-accent">Custom</span>
    </div>

    <h2 class="drill-title">
      <RouterLink :to="{ name: 'drill-detail', params: { id: drill.id } }">
        {{ drill.title }}
      </RouterLink>
    </h2>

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
        Add to planner
      </button>
    </div>
  </article>
</template>

<style scoped>
.drill-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.drill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.drill-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.35;
}

.drill-title a {
  color: var(--color-text);
  text-decoration: none;
}

.drill-title a:hover {
  color: var(--color-primary);
}

.drill-description {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.875rem;
}

.drill-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.15rem;
  font-size: 0.8125rem;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.drill-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.35rem;
}
</style>
