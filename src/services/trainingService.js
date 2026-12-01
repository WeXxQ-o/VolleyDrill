import { DRILL_INTENSITIES, TRAINING_PHASES } from '@/data/drillsData'

export function calculateTotalDuration(items = []) {
  return items.reduce((sum, item) => sum + (Number(item.duration) || 0), 0)
}

export function calculateDurationByPhase(items = []) {
  const totals = {}
  for (const phase of TRAINING_PHASES) {
    totals[phase.value] = 0
  }

  for (const item of items) {
    const phaseKey = item.phase in totals ? item.phase : 'hlavna'
    totals[phaseKey] += Number(item.duration) || 0
  }

  return totals
}

export function calculateAverageIntensity(items = [], drillsById = {}) {
  const weightMap = Object.fromEntries(DRILL_INTENSITIES.map((item) => [item.value, item.weight]))

  let weightedSum = 0
  let totalMinutes = 0

  for (const item of items) {
    const drill = drillsById[item.drillId]
    const duration = Number(item.duration) || 0
    if (!drill || duration <= 0) {
      continue
    }
    const weight = weightMap[drill.intensity] ?? 2
    weightedSum += weight * duration
    totalMinutes += duration
  }

  if (totalMinutes === 0) {
    return null
  }

  const average = weightedSum / totalMinutes
  if (average < 1.5) {
    return 'nizka'
  }
  if (average < 2.5) {
    return 'stredna'
  }
  return 'vysoka'
}

export function moveItemInList(items, fromIndex, toIndex) {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return items
  }

  const copy = [...items]
  const [moved] = copy.splice(fromIndex, 1)
  copy.splice(toIndex, 0, moved)
  return copy
}

export function validateTrainingSession(session) {
  const errors = {}
  const title = (session?.title ?? '').trim()

  if (title.length < 3) {
    errors.title = 'Názov tréningu musí mať aspoň 3 znaky.'
  }
  if (!session?.date) {
    errors.date = 'Vyber dátum tréningu.'
  }
  if (!Array.isArray(session?.items) || session.items.length === 0) {
    errors.items = 'Pridaj do tréningu aspoň jedno cvičenie.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function createEmptyDraft() {
  const today = new Date().toISOString().slice(0, 10)
  return {
    id: null,
    title: '',
    date: today,
    notes: '',
    items: [],
  }
}
