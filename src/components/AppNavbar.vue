<script setup>
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  draftCount: {
    type: Number,
    default: 0,
  },
})

const route = useRoute()
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner container">
      <RouterLink to="/" class="brand">VolleyDrill</RouterLink>

      <nav class="nav-links" aria-label="Main navigation">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/drills" :class="{ 'is-active': route.path.startsWith('/drills') }">
          Drills
        </RouterLink>
        <RouterLink to="/planner">
          Planner
          <span v-if="draftCount > 0" class="badge">{{ draftCount }}</span>
        </RouterLink>
        <RouterLink to="/sessions">Sessions</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--color-text);
  color: #fff;
  padding: 0.9rem 0;
}

.navbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  padding-top: 0;
  padding-bottom: 0;
}

.brand {
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  padding-bottom: 0.15rem;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s ease;
}

.nav-links a:hover {
  border-bottom-color: rgba(255, 255, 255, 0.5);
}

.nav-links a.router-link-exact-active,
.nav-links a.is-active {
  font-weight: 700;
  border-bottom-color: var(--color-accent);
}

.badge {
  background-color: var(--color-accent);
  color: var(--color-text);
  font-weight: 700;
  border-radius: 999px;
  padding: 0.1rem 0.5rem;
  margin-left: 0.4rem;
  font-size: 0.8rem;
}
</style>
