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

function handleEdit(sessionId) {
  if (trainingStore.loadSessionIntoDraft(sessionId)) {
    router.push({ name: 'planner' })
  }
}

function handleDuplicate(sessionId) {
  trainingStore.duplicateSession(sessionId)
}

function handleDelete(sessionId) {
  trainingStore.deleteSession(sessionId)
}
</script>

<template>
  <section class="sessions-page">
    <div class="page-header">
      <div>
        <h1>Saved Training Sessions</h1>
        <p class="page-subtitle">
          {{ trainingStore.sessionsCount }} saved sessions — view, edit, duplicate, or remove them
        </p>
      </div>
      <RouterLink to="/planner" class="btn btn-primary">+ New Session</RouterLink>
    </div>

    <div v-if="trainingStore.sortedSessions.length === 0" class="card empty-state">
      <h2>No saved sessions</h2>
      <p>
        You haven't saved any training sessions yet. Use the Training Planner to create and save
        your sessions.
      </p>
      <RouterLink to="/planner" class="btn btn-primary">Go to Training Planner</RouterLink>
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
            <p class="session-meta">
              {{ session.date }} · {{ session.items.length }} drills ·
              {{ calculateTotalDuration(session.items) }} min · Intensity:
              {{ getIntensityLabel(session.items) }}
            </p>
          </div>

          <div class="session-controls">
            <button type="button" class="btn btn-primary" @click="handleEdit(session.id)">
              Edit in Planner
            </button>
            <button type="button" class="btn btn-secondary" @click="handleDuplicate(session.id)">
              Duplicate
            </button>
            <button type="button" class="btn btn-danger" @click="handleDelete(session.id)">
              Delete
            </button>
          </div>
        </div>

        <p v-if="session.notes" class="session-notes">{{ session.notes }}</p>

        <ol class="session-drills">
          <li v-for="item in session.items" :key="item.itemId" class="session-drill-row">
            <span class="phase-tag">{{ getOptionLabel(TRAINING_PHASES, item.phase) }}</span>
            <span class="drill-name">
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

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header h1 {
  margin: 0 0 0.25rem;
}

.page-subtitle {
  margin: 0;
  color: var(--color-muted);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.empty-state h2,
.empty-state p {
  margin: 0;
}

.empty-state p {
  color: var(--color-muted);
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
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
}

.session-meta {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.session-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.session-notes {
  margin: 0;
  padding: 0.65rem 0.85rem;
  background-color: var(--color-bg);
  border-radius: 8px;
  color: var(--color-muted);
  font-size: 0.92rem;
}

.session-drills {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.session-drill-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.phase-tag {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background-color: #f1f5f9;
  font-size: 0.78rem;
  font-weight: 600;
}

.drill-name {
  font-weight: 500;
}

.drill-time {
  margin-left: auto;
  color: var(--color-muted);
  font-size: 0.9rem;
}
</style>
