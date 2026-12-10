<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="card not-found-card" aria-labelledby="not-found-heading">
    <span class="tag tag-accent error-code">404</span>
    <h1 id="not-found-heading">Page not found</h1>
    <p class="not-found-message">
      The page <code class="invalid-path">{{ route.fullPath }}</code> does not exist or may have
      been moved.
    </p>
    <div class="not-found-actions">
      <RouterLink to="/" class="btn btn-primary">Back to overview</RouterLink>
      <RouterLink to="/drills" class="btn btn-secondary">Explore drills</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.not-found-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  max-width: 560px;
  margin: 2rem auto;
  padding: 1.75rem;
}

.error-code {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.not-found-card h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.not-found-message {
  margin: 0;
  color: var(--color-muted);
  max-width: 50ch;
}

.invalid-path {
  padding: 0.1rem 0.4rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  color: var(--color-text);
  font-size: 0.85em;
  word-break: break-word;
}

.not-found-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.25rem;
}
</style>
