<script setup>
defineProps({
  message: {
    type: String,
    default: 'An unexpected error occurred while rendering this page.',
  },
})

const emit = defineEmits(['retry', 'go-home'])
</script>

<template>
  <section class="card error-card" role="alert" aria-labelledby="error-fallback-heading">
    <span class="tag error-badge">Application error</span>
    <h1 id="error-fallback-heading">Something went wrong</h1>
    <p class="error-description">
      VolleyDrill ran into an unexpected problem. Your saved drills and sessions in this browser are
      still safe.
    </p>
    <p v-if="message" class="error-detail">{{ message }}</p>
    <div class="error-actions">
      <button type="button" class="btn btn-primary" @click="emit('retry')">Try again</button>
      <button type="button" class="btn btn-secondary" @click="emit('go-home')">
        Back to overview
      </button>
    </div>
  </section>
</template>

<style scoped>
.error-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  max-width: 560px;
  margin: 2rem auto;
  padding: 1.75rem;
}

.error-badge {
  border-color: rgba(239, 68, 68, 0.45);
  background-color: var(--color-danger-tint);
  color: var(--color-danger-text);
  font-weight: 600;
}

.error-card h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.error-description {
  margin: 0;
  color: var(--color-muted);
  max-width: 50ch;
}

.error-detail {
  margin: 0;
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-bg);
  color: var(--color-danger-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.8125rem;
  word-break: break-word;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.25rem;
}
</style>
