import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gradeAttempt } from "./data/questions";
const Context = createContext(null);
const empty = {
  theme: "light",
  profile: null,
  results: [],
  completed: [],
  bookings: [],
  requests: [],
  activity: [],
  attempt: null,
};
function read() {
  try {
    return {
      ...empty,
      ...JSON.parse(localStorage.getItem("techvista-v1") || "{}"),
    };
  } catch {
    return empty;
  }
}
export function Provider({ children }) {
  const [data, setData] = useState(read),
    [message, notify] = useState("");
  useEffect(() => {
    document.documentElement.dataset.theme = data.theme;
    try {
      localStorage.setItem("techvista-v1", JSON.stringify(data));
    } catch {
      notify(
        "Browser storage is full or unavailable. Changes last for this visit.",
      );
    }
  }, [data]);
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
    <Context.Provider value={{ data, setData, event, notify }}>
      {children}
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
