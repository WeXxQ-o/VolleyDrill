export function loadFromStorage(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return fallbackValue
    }
    return JSON.parse(raw)
  } catch (error) {
    console.warn(`Nepodarilo sa načítať kľúč "${key}" z localStorage:`, error)
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.warn(`Nepodarilo sa uložiť kľúč "${key}" do localStorage:`, error)
    return false
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key)
    return true
  } catch (error) {
    console.warn(`Nepodarilo sa odstrániť kľúč "${key}" z localStorage:`, error)
    return false
  }
}
