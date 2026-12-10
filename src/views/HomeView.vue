<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import StatCard from '@/components/StatCard.vue'
import { DRILL_INTENSITIES, TRAINING_PHASES } from '@/data/drillsData'
import { getDrillOrFallback, getOptionLabel } from '@/services/drillService'
import { calculateAverageIntensity, calculateTotalDuration } from '@/services/trainingService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

const draftIntensityLabel = computed(() =>
  trainingStore.draftAverageIntensity
    ? getOptionLabel(DRILL_INTENSITIES, trainingStore.draftAverageIntensity)
    : '—',
)

const draftItems = computed(() =>
  trainingStore.draft.items.map((item) => ({
    ...item,
    drill: getDrillOrFallback(drillStore.drillsById, item.drillId),
  })),
)

const recentSessions = computed(() => trainingStore.sortedSessions.slice(0, 3))

function getSessionIntensity(items) {
  const level = calculateAverageIntensity(items, drillStore.drillsById)
  return level ? getOptionLabel(DRILL_INTENSITIES, level) : '—'
}
</script>

<template>
  <div class="overview-page">
    <section class="intro">
      <h1>Practice overview</h1>
      <p class="intro-description">
        Review your drill library, check the active session draft, and keep track of recent practice
        sheets.
      </p>
      <div class="intro-actions">
        <RouterLink to="/drills" class="btn btn-primary">Explore drills</RouterLink>
        <RouterLink to="/planner" class="btn btn-secondary">Open planner</RouterLink>
      </div>
    </section>

    <section aria-label="Practice statistics" class="stats-grid">
      <StatCard
        title="Drill library"
        :value="drillStore.totalCount"
        :hint="`${drillStore.customCount} custom`"
      />
      <StatCard title="Saved sessions" :value="trainingStore.sessionsCount" hint="Stored locally" />
      <StatCard
        title="Current draft"
        :value="`${trainingStore.draftItemsCount} drills`"
        :hint="`${trainingStore.draftTotalDuration} min total`"
      />
      <StatCard title="Draft intensity" :value="draftIntensityLabel" hint="Weighted by duration" />
    </section>

    <section class="summary-section" aria-labelledby="current-draft-heading">
      <div class="section-header">
        <div>
          <h2 id="current-draft-heading">Current draft</h2>
          <p v-if="draftItems.length > 0" class="section-subtitle">
            {{ trainingStore.draft.title || 'Untitled session' }} ({{
              trainingStore.draftItemsCount
            }}
            drills, {{ trainingStore.draftTotalDuration }} min)
          </p>
        </div>
        <RouterLink v-if="draftItems.length > 0" to="/planner" class="text-link">
          Open planner
        </RouterLink>
      </div>

      <ol v-if="draftItems.length > 0" class="preview-list">
        <li v-for="(item, index) in draftItems" :key="item.itemId" class="preview-row">
          <div class="preview-main">
            <span class="row-order">{{ index + 1 }}.</span>
            <span v-if="item.drill.isDeleted" class="deleted-title">{{ item.drill.title }}</span>
            <RouterLink
              v-else
              :to="{ name: 'drill-detail', params: { id: item.drill.id } }"
              class="row-title"
            >
              {{ item.drill.title }}
            </RouterLink>
            <span class="tag">{{ getOptionLabel(TRAINING_PHASES, item.phase) }}</span>
          </div>
          <span class="row-duration">{{ item.duration }} min</span>
        </li>
      </ol>

      <div v-else class="card empty-box">
        <p>Your current draft has no drills yet. Browse the drill library to start a session.</p>
        <RouterLink to="/drills" class="btn btn-secondary">Explore drills</RouterLink>
      </div>
    </section>

    <section class="summary-section" aria-labelledby="latest-sheets-heading">
      <div class="section-header">
        <div>
          <h2 id="latest-sheets-heading">Recent practice sheets</h2>
          <p v-if="recentSessions.length > 1" class="section-subtitle">
            Showing {{ recentSessions.length }} most recent saved sessions
          </p>
        </div>
        <RouterLink v-if="recentSessions.length > 0" to="/sessions" class="text-link">
          View all sessions
        </RouterLink>
      </div>

      <ul v-if="recentSessions.length > 0" class="preview-list">
        <li v-for="session in recentSessions" :key="session.id" class="session-row">
          <div class="session-main">
            <h3>{{ session.title }}</h3>
            <div class="session-meta">
              <span>{{ session.date }}</span>
              <span>{{ session.items.length }} drills</span>
              <span>{{ calculateTotalDuration(session.items) }} min</span>
              <span>Intensity: {{ getSessionIntensity(session.items) }}</span>
            </div>
          </div>
        </li>
      </ul>

      <div v-else class="card empty-box">
        <p>
          No saved practice sheets yet. Save a session in the planner to see it summarized here.
        </p>
        <RouterLink to="/planner" class="btn btn-primary">Open planner</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.overview-page {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.intro h1 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.intro-description {
  margin: 0;
  color: var(--color-muted);
  max-width: 60ch;
}

.intro-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.25rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.summary-section {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.section-header h2 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.3;
}

.section-subtitle {
  margin: 0.15rem 0 0;
  font-size: 0.875rem;
  color: var(--color-muted);
}

.text-link {
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
}

.text-link:hover {
  text-decoration: underline;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.preview-row,
.session-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  padding: 0.9rem 1.25rem;
}

.preview-row + .preview-row,
.session-row + .session-row {
  border-top: 1px solid var(--color-border);
}

.preview-main {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 0.65rem;
  min-width: 0;
}

.row-order {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.row-title {
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
}

.row-title:hover {
  color: var(--color-primary);
}

.deleted-title {
  color: var(--color-muted);
  font-style: italic;
}

.row-duration {
  font-size: 0.875rem;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.session-main {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.session-main h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.session-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.25rem;
  font-size: 0.875rem;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.empty-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
}

.empty-box p {
  margin: 0;
  color: var(--color-muted);
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
