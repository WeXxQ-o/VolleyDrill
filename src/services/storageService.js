export function loadFromStorage(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return fallbackValue
    }
    return JSON.parse(raw)
  } catch (error) {
    console.warn(`Failed to load key "${key}" from localStorage:`, error)
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.warn(`Failed to save key "${key}" to localStorage:`, error)
    return false
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key)
    return true
  } catch (error) {
    console.warn(`Failed to remove key "${key}" from localStorage:`, error)
    return false
  }
}
