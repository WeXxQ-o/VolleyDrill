import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { loadFromStorage, saveToStorage } from '@/services/storageService'
import {
  calculateAverageIntensity,
  calculateDurationByPhase,
  calculateTotalDuration,
  createEmptyDraft,
  moveItemInList,
  validateTrainingSession,
} from '@/services/trainingService'
import { useDrillStore } from '@/stores/drillStore'

const SESSIONS_STORAGE_KEY = 'volleydrill_sessions'
const DRAFT_STORAGE_KEY = 'volleydrill_draft'

function createItemId() {
  return `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

export const useTrainingStore = defineStore('training', () => {
  const drillStore = useDrillStore()

  const sessions = ref(loadFromStorage(SESSIONS_STORAGE_KEY, []))
  const draft = ref(loadFromStorage(DRAFT_STORAGE_KEY, createEmptyDraft()))

  watch(
    sessions,
    (value) => {
      saveToStorage(SESSIONS_STORAGE_KEY, value)
    },
    { deep: true },
  )

  watch(
    draft,
    (value) => {
      saveToStorage(DRAFT_STORAGE_KEY, value)
    },
    { deep: true },
  )

  const sessionsCount = computed(() => sessions.value.length)
  const draftItemsCount = computed(() => draft.value.items.length)
  const hasUnsavedDraft = computed(
    () =>
      draft.value.items.length > 0 ||
      Boolean((draft.value.title ?? '').trim()) ||
      Boolean((draft.value.notes ?? '').trim()) ||
      draft.value.id !== null,
  )
  const draftTotalDuration = computed(() => calculateTotalDuration(draft.value.items))
  const draftDurationByPhase = computed(() => calculateDurationByPhase(draft.value.items))
  const draftAverageIntensity = computed(() =>
    calculateAverageIntensity(draft.value.items, drillStore.drillsById),
  )

  const sortedSessions = computed(() =>
    [...sessions.value].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')),
  )

  function addDrillToDraft(drill, phase = 'main') {
    if (!drill?.id) {
      return
    }
    const defaultPhase = drill.category === 'warmup' ? 'warmup' : phase
    draft.value.items.push({
      itemId: createItemId(),
      drillId: drill.id,
      duration: Number(drill.duration) || 10,
      phase: defaultPhase,
    })
  }

  function removeDraftItem(itemId) {
    draft.value.items = draft.value.items.filter((item) => item.itemId !== itemId)
  }

  function updateDraftItem(itemId, patch) {
    const target = draft.value.items.find((item) => item.itemId === itemId)
    if (!target) {
      return
    }
    if (patch.duration !== undefined) {
      const parsed = Number(patch.duration)
      target.duration = Number.isFinite(parsed) && parsed > 0 ? parsed : 1
    }
    if (patch.phase !== undefined) {
      target.phase = patch.phase
    }
  }

  function moveDraftItem(fromIndex, toIndex) {
    draft.value.items = moveItemInList(draft.value.items, fromIndex, toIndex)
  }

  function clearDraft() {
    draft.value = createEmptyDraft()
  }

  function saveDraftAsSession() {
    const validation = validateTrainingSession(draft.value)
    if (!validation.isValid) {
      return { ok: false, errors: validation.errors }
    }

    const sessionData = {
      id: draft.value.id ?? `session-${Date.now()}`,
      title: draft.value.title.trim(),
      date: draft.value.date,
      notes: (draft.value.notes ?? '').trim(),
      items: draft.value.items.map((item) => ({ ...item })),
    }

    const existingIndex = sessions.value.findIndex((session) => session.id === sessionData.id)
    if (existingIndex === -1) {
      sessions.value.push(sessionData)
    } else {
      sessions.value[existingIndex] = sessionData
    }

    draft.value = createEmptyDraft()
    return { ok: true, session: sessionData, errors: {} }
  }

  function loadSessionIntoDraft(sessionId) {
    const found = sessions.value.find((session) => session.id === sessionId)
    if (!found) {
      return false
    }
    draft.value = {
      id: found.id,
      title: found.title,
      date: found.date,
      notes: found.notes ?? '',
      items: found.items.map((item) => ({ ...item })),
    }
    return true
  }

  function duplicateSession(sessionId) {
    const found = sessions.value.find((session) => session.id === sessionId)
    if (!found) {
      return null
    }
    const copy = {
      id: `session-${Date.now()}`,
      title: `${found.title} (copy)`,
      date: new Date().toISOString().slice(0, 10),
      notes: found.notes ?? '',
      items: found.items.map((item) => ({ ...item, itemId: createItemId() })),
    }
    sessions.value.push(copy)
    return copy
  }

  function deleteSession(sessionId) {
    const beforeLength = sessions.value.length
    sessions.value = sessions.value.filter((session) => session.id !== sessionId)
    if (draft.value.id === sessionId) {
      draft.value.id = null
    }
    return sessions.value.length < beforeLength
  }

  return {
    sessions,
    draft,
    sessionsCount,
    draftItemsCount,
    hasUnsavedDraft,
    draftTotalDuration,
    draftDurationByPhase,
    draftAverageIntensity,
    sortedSessions,
    addDrillToDraft,
    removeDraftItem,
    updateDraftItem,
    moveDraftItem,
    clearDraft,
    saveDraftAsSession,
    loadSessionIntoDraft,
    duplicateSession,
    deleteSession,
  }
})
