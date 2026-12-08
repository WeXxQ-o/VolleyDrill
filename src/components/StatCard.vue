<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  hint: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <article class="card stat-card">
    <p class="stat-label">{{ title }}</p>
    <p class="stat-value">{{ value }}</p>
    <p v-if="hint" class="stat-hint">{{ hint }}</p>
  </article>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1.15rem;
}

.stat-label {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-muted);
}

.stat-value {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
}

.stat-hint {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-muted);
}
</style>
