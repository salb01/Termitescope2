const STORAGE_KEY = 'termitescope_inspection'
const HISTORY_KEY = 'termitescope_history'

export function saveInspection(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Could not save to localStorage:', e)
  }
}

export function loadInspection() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function archiveInspection(data) {
  try {
    const history = loadHistory()
    history.unshift({ ...data, archivedAt: new Date().toISOString() })
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)))
  } catch (e) {
    console.warn('Could not archive:', e)
  }
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function clearCurrentInspection() {
  localStorage.removeItem(STORAGE_KEY)
}
