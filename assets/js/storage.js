const CONCEPTS_STORAGE_KEY = 'penan_portfolio_concepts_v1';
const ACTIVE_TAB_KEY = 'penan_portfolio_active_tab_v1';

/**
 * Load concepts from localStorage if present, otherwise initialize from JSON defaults.
 */
export function loadConceptsState(defaultConcepts) {
  try {
    const raw = localStorage.getItem(CONCEPTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(defaultConcepts));
      return structuredClone(defaultConcepts);
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return structuredClone(defaultConcepts);
    }
    // Merge any newly added default concepts by id
    const map = new Map(parsed.map((c) => [c.id, c]));
    return defaultConcepts.map((def) => map.get(def.id) || structuredClone(def));
  } catch (err) {
    console.warn('LocalStorage read failed, using default concepts:', err);
    return structuredClone(defaultConcepts);
  }
}

export function saveConceptsState(concepts) {
  try {
    localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(concepts));
  } catch (err) {
    console.warn('LocalStorage write failed:', err);
  }
}

export function resetConceptsState(defaultConcepts) {
  localStorage.removeItem(CONCEPTS_STORAGE_KEY);
  localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(defaultConcepts));
  return structuredClone(defaultConcepts);
}

export function getSavedTab() {
  try {
    return localStorage.getItem(ACTIVE_TAB_KEY);
  } catch {
    return null;
  }
}

export function saveActiveTab(tabId) {
  try {
    localStorage.setItem(ACTIVE_TAB_KEY, tabId);
  } catch {
    // ignore
  }
}
