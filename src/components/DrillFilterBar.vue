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
      class="field-input filter-search"
    />
    <select v-model="category" aria-label="Filter by category" class="field-input filter-select">
      <option value="">All categories</option>
      <option v-for="option in DRILL_CATEGORIES" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <select v-model="level" aria-label="Filter by level" class="field-input filter-select">
      <option value="">All levels</option>
      <option v-for="option in DRILL_LEVELS" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <select v-model="intensity" aria-label="Filter by intensity" class="field-input filter-select">
      <option value="">All intensities</option>
      <option v-for="option in DRILL_INTENSITIES" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <button type="button" class="btn btn-secondary" @click="resetFilters">Reset</button>
  </section>
</template>

<style scoped>
.drill-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.filter-search {
  flex: 1 1 220px;
}

.filter-select {
  flex: 0 1 175px;
}

@media (max-width: 640px) {
  .filter-select {
    flex: 1 1 100%;
  }
}
</style>
