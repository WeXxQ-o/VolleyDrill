<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { DRILL_INTENSITIES, TRAINING_PHASES } from '@/data/drillsData'
import { getDrillOrFallback, getOptionLabel } from '@/services/drillService'
import { calculateAverageIntensity, calculateTotalDuration } from '@/services/trainingService'
import { useDrillStore } from '@/stores/drillStore'
import { useTrainingStore } from '@/stores/trainingStore'

const router = useRouter()
const drillStore = useDrillStore()
const trainingStore = useTrainingStore()

function getIntensityLabel(items) {
  const level = calculateAverageIntensity(items, drillStore.drillsById)
  return level ? getOptionLabel(DRILL_INTENSITIES, level) : '—'
}

function handleNewSession() {
  if (
    trainingStore.hasUnsavedDraft &&
    !window.confirm('Start a new session? Your current draft will be cleared.')
  ) {
    return
  }
  trainingStore.clearDraft()
  router.push({ name: 'planner' })
}

function handleEdit(sessionId) {
  if (trainingStore.loadSessionIntoDraft(sessionId)) {
    router.push({ name: 'planner' })
  }
}

function handleDuplicate(sessionId) {
  trainingStore.duplicateSession(sessionId)
}

function handleDelete(session) {
  if (!window.confirm(`Delete saved session "${session.title}"?`)) {
    return
  }
  trainingStore.deleteSession(session.id)
}
</script>

<template>
  <section class="sessions-page">
    <div class="page-header">
      <div>
        <h1>Saved sessions</h1>
        <p class="page-subtitle">
          {{ trainingStore.sessionsCount }} saved practice sheets stored in your browser.
        </p>
      </div>
      <button type="button" class="btn btn-primary" @click="handleNewSession">New session</button>
    </div>

    <div v-if="trainingStore.sortedSessions.length === 0" class="card empty-state">
      <h2>No saved sessions</h2>
      <p>
        You have not saved any practice sessions yet. Build a session in the planner to keep a
        reusable sheet here.
      </p>
      <RouterLink to="/planner" class="btn btn-primary">Open planner</RouterLink>
    </div>

    <ul v-else class="sessions-list">
      <li
        v-for="session in trainingStore.sortedSessions"
        :key="session.id"
        class="card session-card"
      >
        <div class="session-top">
          <div class="session-info">
            <h2>{{ session.title }}</h2>
            <div class="session-meta">
              <span>{{ session.date }}</span>
              <span>{{ session.items.length }} drills</span>
              <span>{{ calculateTotalDuration(session.items) }} min</span>
              <span>Intensity: {{ getIntensityLabel(session.items) }}</span>
            </div>
          </div>

          <div class="session-controls">
            <button type="button" class="btn btn-primary" @click="handleEdit(session.id)">
              Edit in planner
            </button>
            <button type="button" class="btn btn-secondary" @click="handleDuplicate(session.id)">
              Duplicate
            </button>
            <button type="button" class="btn btn-danger" @click="handleDelete(session)">
              Delete
            </button>
          </div>
        </div>

        <p v-if="session.notes" class="session-notes">{{ session.notes }}</p>

        <ol class="session-drills">
          <li v-for="(item, index) in session.items" :key="item.itemId" class="session-drill-row">
            <span class="row-order">{{ index + 1 }}.</span>
            <span class="tag">{{ getOptionLabel(TRAINING_PHASES, item.phase) }}</span>
            <span
              class="drill-name"
              :class="{
                'deleted-title': getDrillOrFallback(drillStore.drillsById, item.drillId).isDeleted,
              }"
            >
              {{ getDrillOrFallback(drillStore.drillsById, item.drillId).title }}
            </span>
            <span class="drill-time">{{ item.duration }} min</span>
          </li>
        </ol>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.sessions-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.empty-state h2 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.empty-state p {
  margin: 0;
  color: var(--color-muted);
  max-width: 56ch;
}

.sessions-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.session-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.session-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
}

.session-info h2 {
  margin: 0 0 0.3rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.session-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.15rem;
  color: var(--color-muted);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

.session-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.session-notes {
  margin: 0;
  padding: 0.65rem 0.85rem;
  background-color: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-muted);
  font-size: 0.875rem;
}

.session-drills {
  list-style: none;
  margin: 0;
  padding: 0.75rem 0 0;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.session-drill-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 0.75rem;
}

.row-order {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.drill-name {
  font-weight: 500;
}

.deleted-title {
  color: var(--color-muted);
  font-style: italic;
}

.drill-time {
  margin-left: auto;
  color: var(--color-muted);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}
</style>
