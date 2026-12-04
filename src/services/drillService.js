export function filterDrills(drills, filters = {}) {
  const search = (filters.search ?? '').trim().toLowerCase()
  const category = filters.category ?? ''
  const level = filters.level ?? ''
  const intensity = filters.intensity ?? ''

  return drills.filter((drill) => {
    if (category && drill.category !== category) {
      return false
    }
    if (level && drill.level !== level) {
      return false
    }
    if (intensity && drill.intensity !== intensity) {
      return false
    }
    if (search) {
      const searchableText = [drill.title, drill.description, ...(drill.equipment ?? [])]
        .join(' ')
        .toLowerCase()

      if (!searchableText.includes(search)) {
        return false
      }
    }
    return true
  })
}

export function normalizeEquipment(equipmentInput) {
  if (Array.isArray(equipmentInput)) {
    return equipmentInput.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof equipmentInput === 'string') {
    return equipmentInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

export function validateDrill(drillInput) {
  const errors = {}
  const title = (drillInput?.title ?? '').trim()
  const description = (drillInput?.description ?? '').trim()
  const duration = Number(drillInput?.duration)
  const minPlayers = Number(drillInput?.minPlayers)

  if (title.length < 3) {
    errors.title = 'Drill title must be at least 3 characters long.'
  }
  if (!drillInput?.category) {
    errors.category = 'Please select a drill category.'
  }
  if (!drillInput?.level) {
    errors.level = 'Please select a skill level.'
  }
  if (!drillInput?.intensity) {
    errors.intensity = 'Please select an intensity level.'
  }
  if (!Number.isFinite(duration) || duration < 1 || duration > 180) {
    errors.duration = 'Duration must be between 1 and 180 minutes.'
  }
  if (!Number.isFinite(minPlayers) || minPlayers < 1 || minPlayers > 24) {
    errors.minPlayers = 'Minimum players must be between 1 and 24.'
  }
  if (description.length < 10) {
    errors.description = 'Description must be at least 10 characters long.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function createDrillObject(drillInput, existingId = null) {
  return {
    id: existingId ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: drillInput.title.trim(),
    category: drillInput.category,
    level: drillInput.level,
    duration: Number(drillInput.duration),
    minPlayers: Number(drillInput.minPlayers),
    intensity: drillInput.intensity,
    equipment: normalizeEquipment(drillInput.equipment),
    description: drillInput.description.trim(),
    isCustom: true,
  }
}

export function getOptionLabel(options, value) {
  const match = options.find((option) => option.value === value)
  return match ? match.label : value
}

export function getDrillOrFallback(drillsById, drillId) {
  const existing = drillsById?.[drillId]
  if (existing) {
    return existing
  }
  return {
    id: drillId,
    title: 'Deleted drill',
    category: '',
    level: '',
    intensity: 'medium',
    duration: 0,
    minPlayers: 0,
    equipment: [],
    description: '',
    isCustom: false,
    isDeleted: true,
  }
}
