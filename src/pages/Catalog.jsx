import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Download, Play, Pause, Check, FileText } from "lucide-react";
import { levels, subjects, available } from "../data/subjects";
import { lectures } from "../data/lectures";
import { notes, noteTypes, summary } from "../data/notes";
import {
  Heading,
  Tabs,
  SubjectIcon,
  Filter,
  More,
  Missing,
} from "../components/UI";
import { useApp, clock, download } from "../store";
export function Courses() {
  const [level, set] = useState(levels[0]);
  return (
    <div className="wrap section">
      <Heading tag="Course catalogue" title="Find your subject.">
        Choose your class or entry test to explore the available modules.
      </Heading>
      <Tabs items={levels} value={level} onChange={set} />
      <div className="grid">
        {available(level).map((s) => (
          <article className="card" key={s.id}>
            <SubjectIcon name={s.subject} />
            <small>{level}</small>
            <h2>{s.subject}</h2>
            <p>
              {s.name} ·{" "}
              {
                lectures.filter(
                  (l) => l.subjectId === s.id && l.level === level,
                ).length
              }{" "}
              lectures
            </p>
            <More to={"/courses/" + encodeURIComponent(level) + "/" + s.id}>
              View subject
            </More>
          </article>
        ))}
      </div>
    </div>
  );
}
export function Subject() {
  const { level, id } = useParams(),
    s = available(level).find((k) => k.id === id);
  if (!s || !levels.includes(level)) return <Missing />;
  const list = lectures.filter((l) => l.subjectId === id && l.level === level);
  return (
    <div className="wrap section">
      <Heading tag={level + " / Subject overview"} title={s.subject}>
        Study {list.map((l) => l.title.toLowerCase()).join(" and ")} with{" "}
        {s.name}. Watch a lesson, then use the accompanying revision notes.
      </Heading>
      <div className="split">
        <section>
          <h2>Lectures</h2>
          {list.map((l) => (
            <LectureCard key={l.id} l={l} />
          ))}
        </section>
        <section>
          <h2>Notes</h2>
          {notes
            .filter(
              (n) =>
                n.subjectId === id && n.level === level && n.type === "Notes",
            )
            .map((n) => (
              <Resource key={n.id} n={n} />
            ))}
        </section>
      </div>
    </div>
  );
}
function LectureCard({ l }) {
  return (
    <Link className="card lecture" to={"/lectures/" + l.id}>
      <div className="lessonArt">
        <SubjectIcon name={l.subject} />
        <span>
          <Play size={15} /> {l.minutes} min
        </span>
      </div>
      <small>
        {l.level} · {l.subject}
      </small>
      <h3>{l.title}</h3>
      <p>{l.teacher}</p>
    </Link>
  );
}
function Resource({ n }) {
  const { notify } = useApp();
  return (
    <article className="card">
      <span className="iconBox">
        <FileText />
      </span>
      <small>
        {n.level} · {n.subject}
      </small>
      <h3>{n.title}</h3>
      <p>
        {n.source
          ? "Selected board questions with step-by-step solutions."
          : n.type === "Notes"
            ? "Key ideas with a worked example or study cue."
            : "Original exam-style practice with a marking guide."}
      </p>
      <button
        className="secondary"
        onClick={() => {
          download(
            n.id + ".txt",
            "TechVista | " +
              n.level +
              " | " +
              n.subject +
              "\n" +
              n.title +
              "\n\n" +
              n.body,
            "text/plain;charset=utf-8",
          );
          notify("Your resource is ready to download.");
        }}
      >
        <Download size={16} /> Download
      </button>
      {n.source && (
        <p>
          <a className="more" href={n.source} target="_blank" rel="noreferrer">
            Original FBISE paper ↗
          </a>
        </p>
      )}
    </article>
  );
}
export function Library({ resources = false }) {
  const [params] = useSearchParams();
  const target =
    resources && notes.find((n) => n.id === params.get("resource"));
  const [q, setQ] = useState(""),
    [level, setLevel] = useState("All classes"),
    [sub, setSub] = useState("All subjects"),
    [type, setType] = useState("Notes"),
    [limit, setLimit] = useState(12);
  useEffect(() => {
    if (target) {
      setType(target.type);
      setLevel(target.level);
      setSub(target.subject);
      setQ(target.title);
    }
  }, [target]);
  useEffect(() => setLimit(12), [q, level, sub, type]);
  const list = (resources ? notes : lectures).filter(
    (l) =>
      (!resources || l.type === type) &&
      (level === "All classes" || l.level === level) &&
      (sub === "All subjects" || l.subject === sub) &&
      (l.title + " " + l.subject + " " + l.teacher)
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <div className="wrap section">
      <Heading
        tag="Study library"
        title={resources ? "Notes & past papers." : "Recorded lectures."}
      >
        {resources
          ? "Download revision notes, solved past-paper selections and original exam practice."
          : "Pick a topic and learn at your own pace."}
      </Heading>
      {resources && <Tabs items={noteTypes} value={type} onChange={setType} />}
      <div className="filters">
        <label>
          Search
          <input
            placeholder="Topic or teacher"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <Filter
          label="Class"
          values={["All classes", ...levels]}
          value={level}
          onChange={setLevel}
        />
        <Filter
          label="Subject"
          values={["All subjects", ...subjects.map((s) => s.subject)]}
          value={sub}
          onChange={setSub}
        />
      </div>
      <p>
        {list.length} matching {resources ? "resources" : "lectures"}
      </p>
      <div className="grid">
        {list
          .slice(0, limit)
          .map((l) =>
            resources ? (
              <Resource n={l} key={l.id} />
            ) : (
              <LectureCard l={l} key={l.id} />
            ),
          )}
      </div>
      {!list.length && (
        <p className="notice">Try a different class, subject or search term.</p>
      )}
      {limit < list.length && (
        <button
          className="secondary loadMore"
          onClick={() => setLimit(limit + 12)}
        >
          Show more
        </button>
      )}
    </div>
  );
}
export function Player() {
  const { id } = useParams(),
    l = lectures.find((x) => x.id === id);
  const { data, event, notify } = useApp();
  const [playing, setPlaying] = useState(false),
    [time, setTime] = useState(0),
    [speed, setSpeed] = useState(1);
  const end = (l?.minutes || 1) * 60;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setTime((n) => Math.min(end, n + speed)), 1000);
    return () => clearInterval(t);
  }, [playing, speed, end]);
  useEffect(() => {
    if (time >= end) setPlaying(false);
  }, [time, end]);
  if (!l) return <Missing />;
  const done = data.completed.includes(id);
  return (
    <div className="wrap section narrow">
      <Heading tag={l.level + " / " + l.subject} title={l.title}>
        {l.teacher} · {l.minutes} minute simulated lecture
      </Heading>
      <div className="board">
        <small>TECHVISTA / LESSON BOARD</small>
        <SubjectIcon name={l.subject} />
        <h2>{l.title}</h2>
        <p>{summary(l)}</p>
      </div>
      <div className="playerControls">
        <button
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            if (time >= end) setTime(0);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <input
          type="range"
          aria-label="Lecture position"
          min="0"
          max={end}
          value={time}
          onChange={(e) => setTime(+e.target.value)}
        />
        <small>
          {clock(Math.floor(time))} / {clock(end)}
        </small>
        <select
          aria-label="Playback speed"
          value={speed}
          onChange={(e) => setSpeed(+e.target.value)}
        >
          {[0.5, 1, 1.5, 2].map((s) => (
            <option key={s} value={s}>
              {s}×
            </option>
          ))}
        </select>
      </div>
      <button
        disabled={done}
        className="button"
        onClick={() => {
          event("Completed " + l.title, (d) => ({
            completed: [...new Set([...d.completed, id])],
          }));
          notify("Lecture added to your progress.");
        }}
      >
        <Check size={17} />
        {done ? "Completed" : "Mark as completed"}
      </button>
      <section className="panel">
        <h2>Lecture notes</h2>
        <p>{summary(l)}</p>
        <More to={"/notes?resource=" + id + "-r0"}>Open revision notes</More>
      </section>
    </div>
  );
}
