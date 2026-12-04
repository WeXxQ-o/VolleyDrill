<script setup>
import { DRILL_CATEGORIES, DRILL_INTENSITIES, DRILL_LEVELS } from '@/data/drillsData'

const search = defineModel('search', { type: String, default: '' })
const category = defineModel('category', { type: String, default: '' })
const level = defineModel('level', { type: String, default: '' })
const intensity = defineModel('intensity', { type: String, default: '' })

function resetFilters() {
  search.value = ''
  category.value = ''
  level.value = ''
  intensity.value = ''
}
</script>

<template>
  <section class="drill-filter-bar" aria-label="Filter drills">
    <input
      v-model="search"
      type="search"
      placeholder="Search drills..."
      aria-label="Search drills"
      class="filter-input"
    />
    <select v-model="category" aria-label="Filter by category" class="filter-select">
      <option value="">All Categories</option>
      <option v-for="option in DRILL_CATEGORIES" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <select v-model="level" aria-label="Filter by level" class="filter-select">
      <option value="">All Levels</option>
      <option v-for="option in DRILL_LEVELS" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <select v-model="intensity" aria-label="Filter by intensity" class="filter-select">
      <option value="">All Intensities</option>
      <option v-for="option in DRILL_INTENSITIES" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <button type="button" class="btn btn-secondary" @click="resetFilters">Reset Filters</button>
  </section>
</template>

<style scoped>
.drill-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
}

.filter-input,
.filter-select {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.filter-input {
  flex: 1;
  min-width: 220px;
}
</style>
