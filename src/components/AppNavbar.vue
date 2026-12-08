<script setup>
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  draftCount: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['new-session'])
const route = useRoute()
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner container">
      <div class="navbar-left">
        <RouterLink to="/" class="brand">VolleyDrill</RouterLink>

        <nav class="nav-links" aria-label="Main navigation">
          <RouterLink to="/" exact-active-class="is-active">Overview</RouterLink>
          <RouterLink to="/drills" :class="{ 'is-active': route.path.startsWith('/drills') }">
            Drills
          </RouterLink>
          <RouterLink to="/planner" active-class="is-active">
            Planner
            <span v-if="draftCount > 0" class="draft-count">{{ draftCount }}</span>
          </RouterLink>
          <RouterLink to="/sessions" active-class="is-active">Sessions</RouterLink>
        </nav>
      </div>

      <button type="button" class="btn btn-primary" @click="emit('new-session')">
        New session
      </button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.navbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.navbar-left {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
}

.brand {
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--color-text);
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.nav-links a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 36px;
  padding: 0.4rem 0.7rem;
  border-radius: var(--radius-sm);
  color: var(--color-muted);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.nav-links a:hover {
  background-color: var(--color-surface-subtle);
  color: var(--color-text);
}

.nav-links a.is-active {
  background-color: var(--color-primary-tint);
  color: var(--color-primary);
  font-weight: 600;
}

.draft-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 0.75rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.nav-links a.is-active .draft-count {
  border-color: rgba(245, 158, 11, 0.4);
  background-color: var(--color-primary);
  color: var(--color-primary-text);
}

@media (max-width: 640px) {
  .nav-links a {
    min-height: 44px;
  }
}
</style>
