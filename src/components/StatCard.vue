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
  align-items: center;
  text-align: center;
  background-color: var(--color-surface);
  transition: box-shadow 0.2s ease;
}

.stat-card:hover {
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.12);
}

.stat-label {
  margin: 0 0 0.25rem;
  font-size: 0.875rem;
  color: var(--color-muted);
}

.stat-value {
  margin: 0 0 0.25rem;
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-text);
}

.stat-hint {
  margin: 0;
  font-size: 0.8rem;
  color: var(--color-muted);
}
</style>
