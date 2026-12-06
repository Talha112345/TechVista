import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  MessageCircle,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { subjects } from "../data/subjects";
import { lectures } from "../data/lectures";
import { notes } from "../data/notes";
import { useApp } from "../store";
const links = [
  ["Home", "/"],
  ["Courses", "/courses"],
  ["Live classes", "/live"],
  ["Tests", "/tests"],
  ["Business plan", "/about"],
];
const index = [
  ...subjects.map((s) => [s.subject, "Subject", "/courses/Class%209/" + s.id]),
  ...lectures.map((l) => [
    l.title,
    l.level + " · " + l.subject + " · Lecture",
    "/lectures/" + l.id,
  ]),
  ...notes.map((n) => [
    n.title,
    n.level + " · " + n.subject + " · " + n.type,
    "/notes?resource=" + n.id,
  ]),
];
export function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/brand.svg?v=2" alt="" width="35" height="35" />
      TechVista<span>.</span>
    </Link>
  );
}
export default function Layout({ children }) {
  const { data, setData } = useApp();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false),
    [modal, setModal] = useState(""),
    [q, setQ] = useState(""),
    [reply, setReply] = useState("");
  const dialog = useRef(null),
    search = useRef(null),
    first = useRef(true);
  function close() {
    dialog.current?.close();
    setModal("");
  }
  useEffect(() => {
    setMenu(false);
    close();
    window.scrollTo(0, 0);
    const name = pathname.split("/").filter(Boolean).at(-1) || "Home";
    document.title =
      name.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase()) +
      " | TechVista";
    if (!first.current)
      document.querySelector("main")?.focus({ preventScroll: true });
    first.current = false;
  }, [pathname]);
  useEffect(() => {
    if (modal) {
      dialog.current.showModal();
      if (modal === "Search") search.current?.focus();
    }
  }, [modal]);
  useEffect(() => {
    function key(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setModal("Search");
      }
      if (e.key === "Escape") setMenu(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const matches = index
    .filter(([a, b]) =>
      (a + " " + b).toLowerCase().includes(q.trim().toLowerCase()),
    )
    .slice(0, 25);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="nav wrap">
          <Brand />
          <nav aria-label="Primary" className="desknav">
            {links.map(([t, p]) => (
              <NavLink end={p === "/"} key={p} to={p}>
                {t}
              </NavLink>
            ))}
          </nav>
          <div className="tools">
            <NavLink className="dashboardLink" to="/dashboard">
              {data.profile && (
                <span className="initials" aria-hidden="true">
                  {data.profile.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase()}
                </span>
              )}
              My Dashboard
            </NavLink>
            <button
              aria-label="Search TechVista"
              onClick={() => setModal("Search")}
            >
              <Search />
            </button>
            <button
              aria-label="Toggle dark mode"
              onClick={() =>
                setData((d) => ({
                  ...d,
                  theme: d.theme === "dark" ? "light" : "dark",
                }))
              }
            >
              {data.theme === "dark" ? <Sun /> : <Moon />}
            </button>
            <Link className="button navBook" to="/book">
              Free Demo Class <ArrowUpRight size={15} />
            </Link>
            <button
              aria-label="Open navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav aria-label="All pages" className="menu wrap">
            {[
              ...links,
              ["Recorded lectures", "/lectures"],
              ["Resource library", "/notes"],
              ["Tutoring", "/tutoring"],
              ["Dashboard", "/dashboard"],
              ["Free demo", "/book"],
            ].map(([t, p]) => (
              <Link key={p} to={p} onClick={() => setMenu(false)}>
                {t}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="main" tabIndex="-1">
        {children}
      </main>
      <footer className="siteFoot">
        <div className="wrap footGrid">
          <div>
            <Brand />
            <p>
              Best teachers. Lowest fees.
              <br />
              Right from your phone.
            </p>
            <span>
              <MapPin size={14} /> Peshawar, Pakistan · Online
            </span>
          </div>
          <div>
            <b>Learn</b>
            {[
              ["Courses", "/courses"],
              ["Live classes", "/live"],
              ["Recorded lectures", "/lectures"],
              ["Notes & past papers", "/notes"],
            ].map(([t, p]) => (
              <Link key={p} to={p}>
                {t}
              </Link>
            ))}
          </div>
          <div>
            <b>TechVista</b>
            {[
              ["Student dashboard", "/dashboard"],
              ["Tutoring", "/tutoring"],
              ["Business plan", "/about"],
              ["Book free demo", "/book"],
            ].map(([t, p]) => (
              <Link key={p} to={p}>
                {t}
              </Link>
            ))}
          </div>
          <div>
            <b>Connect</b>
            {["Instagram", "TikTok", "Facebook"].map((t) => (
              <Link to={"/about#" + t} key={t}>
                {t} outreach ↗
              </Link>
            ))}
            <button onClick={() => setModal("Chat with us")}>
              Contact the demo desk
            </button>
          </div>
        </div>
      </footer>
      <button
        className="chatFab"
        aria-label="Chat with us"
        onClick={() => setModal("Chat with us")}
      >
        <MessageCircle size={20} />
        <span>Chat with us</span>
      </button>
      <dialog
        ref={dialog}
        onCancel={() => setModal("")}
        onClose={() => setModal("")}
        aria-labelledby="dialog-title"
      >
        <div className="between">
          <h2 id="dialog-title">{modal}</h2>
          <button className="iconBtn" aria-label="Close dialog" onClick={close}>
            <X />
          </button>
        </div>
        {modal === "Search" ? (
          <>
            <input
              aria-label="Search subjects, lectures and notes"
              ref={search}
              placeholder="Search subjects, lectures and notes…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <div className="results">
              {matches.length ? (
                matches.map(([a, b, p]) => (
                  <Link to={p} key={p} onClick={close}>
                    <div>
                      <b>{a}</b>
                      <small>{b}</small>
                    </div>
                    <ArrowUpRight size={17} />
                  </Link>
                ))
              ) : (
                <p>No matches. Try “Physics” or “Class 9”.</p>
              )}
            </div>
          </>
        ) : (
          <>
            <p>
              Salam! Welcome to the TechVista demo desk in Peshawar. How can we
              help?
            </p>
            <div className="actions">
              {["Fees", "Class times", "Booking"].map((t) => (
                <button
                  className="secondary"
                  key={t}
                  onClick={() => setReply(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            {reply && (
              <div className="notice" role="status">
                {reply === "Fees" ? (
                  "The fee is Rs. 1,500 per month, with 50% off your first month."
                ) : reply === "Class times" ? (
                  <Link to="/live" onClick={close}>
                    See the Monday–Saturday timetable →
                  </Link>
                ) : (
                  <Link to="/book" onClick={close}>
                    Choose your free demo slot →
                  </Link>
                )}
              </div>
            )}
            <small>Interactive demo contact · No messages are sent.</small>
          </>
        )}
      </dialog>
    </>
  );
}
