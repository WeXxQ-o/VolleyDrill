import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { INITIAL_DRILLS } from '@/data/drillsData'
import { createDrillObject, validateDrill } from '@/services/drillService'
import { loadFromStorage, saveToStorage } from '@/services/storageService'

const STORAGE_KEY = 'volleydrill_custom_drills'

export const useDrillStore = defineStore('drills', () => {
  const customDrills = ref(loadFromStorage(STORAGE_KEY, []))

  watch(
    customDrills,
    (value) => {
      saveToStorage(STORAGE_KEY, value)
    },
    { deep: true },
  )

  const allDrills = computed(() => [...INITIAL_DRILLS, ...customDrills.value])

  const drillsById = computed(() =>
    Object.fromEntries(allDrills.value.map((drill) => [drill.id, drill])),
  )

  const totalCount = computed(() => allDrills.value.length)
  const customCount = computed(() => customDrills.value.length)

  function getDrillById(id) {
    return drillsById.value[id] ?? null
  }

  function addDrill(drillInput) {
    const validation = validateDrill(drillInput)
    if (!validation.isValid) {
      return { ok: false, errors: validation.errors }
    }

    const newDrill = createDrillObject(drillInput)
    customDrills.value.push(newDrill)
    return { ok: true, drill: newDrill, errors: {} }
  }

  function updateDrill(id, drillInput) {
    const index = customDrills.value.findIndex((drill) => drill.id === id)
    if (index === -1) {
      return { ok: false, errors: { form: 'Upraviť možno iba vlastné cvičenie.' } }
    }

    const validation = validateDrill(drillInput)
    if (!validation.isValid) {
      return { ok: false, errors: validation.errors }
    }

    const updated = createDrillObject(drillInput, id)
    customDrills.value[index] = updated
    return { ok: true, drill: updated, errors: {} }
  }

  function deleteDrill(id) {
    const beforeLength = customDrills.value.length
    customDrills.value = customDrills.value.filter((drill) => drill.id !== id)
    return customDrills.value.length < beforeLength
  }

  return {
    customDrills,
    allDrills,
    drillsById,
    totalCount,
    customCount,
    getDrillById,
    addDrill,
    updateDrill,
    deleteDrill,
  }
})
