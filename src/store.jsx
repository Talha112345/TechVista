import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  Fragment,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gradeAttempt } from "./data/questions";
import {
  getSnapshot,
  subscribe,
  updateProfiles,
  currentStudent,
  createStudent,
  emailKey,
} from "./profileStorage";
const Context = createContext(null);
export function Provider({ children }) {
  const state = useSyncExternalStore(subscribe, getSnapshot);
  const [message, notify] = useState("");
  const data = { ...currentStudent(state), theme: state.theme };
  const profiles = Object.values(state.students).map(
    (student) => student.profile,
  );
  function update(change) {
    if (!updateProfiles(change))
      notify("Browser storage is unavailable. Changes last for this visit.");
  }
  function setData(change) {
    update((current) => {
      if (current.active !== state.active) return current;
      const { theme, ...student } = change({
        ...currentStudent(current),
        theme: current.theme,
      });
      return current.active
        ? {
            ...current,
            theme,
            students: { ...current.students, [current.active]: student },
          }
        : { ...current, theme, guest: student };
    });
  }
  function addProfile(name, email) {
    const code = "TV-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    let added = false;
    update((current) => {
      const next = createStudent(current, name, email, code);
      added = next !== current;
      return next;
    });
    return added;
  }
  function selectProfile(email) {
    const id = email ? emailKey(email) : null;
    update((current) =>
      id && !Object.hasOwn(current.students, id)
        ? current
        : { ...current, active: id },
    );
  }
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => notify(""), 3200);
      return () => clearTimeout(t);
    }
  }, [message]);
  // Keep the deadline active when the student opens another page or refreshes.
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const attemptKey = data.attempt?.key,
    deadline = data.attempt?.end,
    subjectId = data.attempt?.id;
  useEffect(() => {
    if (!attemptKey) return;
    const timeout = setTimeout(
      () => {
        setData((old) => gradeAttempt(old, attemptKey, deadline));
        if (pathname === "/tests/" + subjectId)
          navigate("/results/" + attemptKey, { replace: true });
        else notify("Time is up. Your result is in test history.");
      },
      Math.max(0, deadline - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [attemptKey, deadline, subjectId, pathname, navigate]);
  function event(label, change) {
    setData((old) => ({
      ...old,
      ...change(old),
      activity: [{ label, at: Date.now() }, ...old.activity].slice(0, 300),
    }));
  }
  return (
    <Context.Provider
      value={{
        data,
        setData,
        event,
        notify,
        profiles,
        addProfile,
        selectProfile,
      }}
    >
      <Fragment key={state.active || "guest"}>{children}</Fragment>
      <div className={"toast " + (message ? "show" : "")} role="status">
        {message}
      </div>
    </Context.Provider>
  );
}
export const useApp = () => useContext(Context);
export const money = (n) => "Rs. " + n.toLocaleString("en-PK");
export const clock = (n) =>
  Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
export function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
