// Keep profile selection and student records in one snapshot so switching is atomic.
const key = "techvista-profiles-v2";
const legacyKey = "techvista-v1";
const emptyStudent = () => ({
  profile: null,
  results: [],
  completed: [],
  bookings: [],
  requests: [],
  activity: [],
  attempt: null,
});
export const emailKey = (email) => email.trim().toLowerCase();
function load() {
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  const { theme = "light", ...old } = JSON.parse(
    localStorage.getItem(legacyKey) || "{}",
  );
  const student = { ...emptyStudent(), ...old };
  const active = old.profile?.email ? emailKey(old.profile.email) : null;
  return {
    theme,
    active,
    students: active ? { [active]: student } : {},
    guest: active ? emptyStudent() : student,
  };
}
let snapshot;
try {
  snapshot = load();
} catch {
  snapshot = {
    theme: "light",
    active: null,
    students: {},
    guest: emptyStudent(),
  };
}
const listeners = new Set();
export const getSnapshot = () => snapshot;
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function broadcast(next) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}
let memoryOnly = false;
export function updateProfiles(change) {
  let current = snapshot;
  try {
    const stored = !memoryOnly && localStorage.getItem(key);
    if (stored) current = JSON.parse(stored);
  } catch {
    /* This session can still run in memory. */
  }
  const next = change(current);
  try {
    localStorage.setItem(key, JSON.stringify(next));
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  broadcast(next);
  return !memoryOnly;
}
window.addEventListener("storage", (e) => {
  if (e.key !== key || !e.newValue) return;
  try {
    broadcast(load());
  } catch {
    /* Keep the current session if storage is unavailable. */
  }
});
export const currentStudent = (state) =>
  state.active ? state.students[state.active] : state.guest;
export function createStudent(state, name, email, code) {
  const id = emailKey(email);
  if (Object.hasOwn(state.students, id)) return state;
  const base = state.active ? emptyStudent() : state.guest;
  const student = {
    ...base,
    profile: { name: name.trim(), email: email.trim(), code },
    activity: [
      { label: "Created a student profile", at: Date.now() },
      ...base.activity,
    ],
  };
  return {
    ...state,
    active: id,
    students: { ...state.students, [id]: student },
    guest: state.active ? state.guest : emptyStudent(),
  };
}
