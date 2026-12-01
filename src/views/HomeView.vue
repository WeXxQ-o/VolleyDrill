<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import StatCard from '@/components/StatCard.vue'
import { DRILL_INTENSITIES } from '@/data/drillsData'
import { getOptionLabel } from '@/services/drillService'
import { calculateTotalDuration } from '@/services/trainingService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

const draftIntensityLabel = computed(() =>
  trainingStore.draftAverageIntensity
    ? getOptionLabel(DRILL_INTENSITIES, trainingStore.draftAverageIntensity)
    : '—',
)

const latestSession = computed(() => trainingStore.sortedSessions[0] ?? null)
</script>

<template>
  <div class="home-page">
    <section class="card hero">
      <h1>Welcome to VolleyDrill</h1>
      <p class="hero-subtitle">
        Plan structured volleyball practices, manage your drill library, and keep track of every
        session in one place.
      </p>
      <div class="hero-actions">
        <RouterLink to="/drills" class="btn btn-primary">Explore Drills</RouterLink>
        <RouterLink to="/planner" class="btn btn-secondary">Open Planner</RouterLink>
      </div>
    </section>

    <section aria-label="Training overview" class="stats-grid">
      <StatCard
        title="Drills Library"
        :value="drillStore.totalCount"
        :hint="`${drillStore.customCount} custom`"
      />
      <StatCard
        title="Saved Sessions"
        :value="trainingStore.sessionsCount"
        hint="Stored in your browser"
      />
      <StatCard
        title="Current Draft"
        :value="`${trainingStore.draftItemsCount} drills`"
        :hint="`${trainingStore.draftTotalDuration} min total`"
      />
      <StatCard title="Draft Intensity" :value="draftIntensityLabel" hint="Weighted by duration" />
    </section>

    <section class="card latest-session">
      <h2>Latest Training Session</h2>

      <div v-if="latestSession" class="latest-content">
        <div>
          <h3>{{ latestSession.title }}</h3>
          <p class="latest-meta">
            {{ latestSession.date }} · {{ latestSession.items.length }} drills ·
            {{ calculateTotalDuration(latestSession.items) }} min
          </p>
        </div>
        <RouterLink to="/sessions" class="btn btn-secondary">View All Sessions</RouterLink>
      </div>

      <div v-else class="latest-empty">
        <p>You have not saved any training sessions yet.</p>
        <RouterLink to="/planner" class="btn btn-primary">Create Your First Session</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero h1 {
  margin: 0 0 0.5rem;
  font-size: 2rem;
}

.hero-subtitle {
  margin: 0 0 1.25rem;
  color: var(--color-muted);
  max-width: 60ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 1rem;
}

.latest-session h2 {
  margin: 0 0 1rem;
  font-size: 1.25rem;
}

.latest-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.latest-content h3 {
  margin: 0 0 0.25rem;
}

.latest-meta,
.latest-empty p {
  margin: 0;
  color: var(--color-muted);
}

.latest-empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
}
</style>
