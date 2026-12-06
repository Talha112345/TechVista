import { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Flag, Timer, Trophy, ArrowRight } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { tests, duration, gradeAttempt } from "../data/questions";
import { Heading, SubjectIcon, Missing, More } from "../components/UI";
import { lectures } from "../data/lectures";
import { clock, useApp } from "../store";

export function TestList() {
  const { data, setData } = useApp(),
    nav = useNavigate();
  function start(t) {
    setData((d) => ({
      ...d,
      attempt: {
        key: crypto.randomUUID(),
        id: t.id,
        end: Date.now() + duration * 1000,
        answers: {},
        flags: [],
        index: 0,
      },
    }));
    nav("/tests/" + t.id);
  }
  return (
    <div className="wrap section">
      <Heading tag="Weekly practice" title="The test room.">
        Ten questions. Ten minutes. Get your score and an explanation for every
        answer.
      </Heading>
      {data.attempt && (
        <div className="notice">
          <More to={"/tests/" + data.attempt.id}>Resume your active test</More>
          <button
            className="textBtn"
            onClick={() => {
              if (window.confirm("Discard this unfinished attempt?"))
                setData((d) => ({ ...d, attempt: null }));
            }}
          >
            Discard attempt
          </button>
        </div>
      )}
      <div className="grid two">
        {tests.map((t) => (
          <article className="card" key={t.id}>
            <SubjectIcon name={t.subject} />
            <small>
              {t.level} · {t.subject}
            </small>
            <h2>{t.title}</h2>
            <p>10 MCQs · 10 minutes · Instant review</p>
            <button
              className="button"
              disabled={!!data.attempt}
              onClick={() => start(t)}
            >
              Start test <ArrowRight size={16} />
            </button>
          </article>
        ))}
      </div>
      <div className="split section">
        <section>
          <h2>Your test history</h2>
          {data.results.length ? (
            data.results.map((r) => (
              <Link className="rowLink" key={r.key} to={"/results/" + r.key}>
                {r.subject} · {new Date(r.at).toLocaleDateString()}{" "}
                <b>{r.percent}% ↗</b>
              </Link>
            ))
          ) : (
            <p>Your first result will appear here.</p>
          )}
        </section>
        <section>
          <h2>
            <Trophy size={23} /> Leaderboard
          </h2>
          <small>Demo classmates and scores from this browser</small>
          {[
            { name: "Zoya Shah", percent: 90 },
            { name: "Bilal Ahmed", percent: 70 },
            { name: "Sana Gul", percent: 60 },
            ...data.results.map((r) => ({ name: r.name, percent: r.percent })),
          ]
            .sort((a, b) => b.percent - a.percent)
            .slice(0, 10)
            .map((r, i) => (
              <div className="rowLink" key={i}>
                <span>
                  {i + 1}. {r.name}
                </span>
                <b>{r.percent}%</b>
              </div>
            ))}
        </section>
      </div>
    </div>
  );
}
export function Exam() {
  const { id } = useParams(),
    { data, setData } = useApp(),
    nav = useNavigate();
  const a = data.attempt,
    t = tests.find((t) => t.id === id);
  const [now, setNow] = useState(Date.now),
    [confirm, setConfirm] = useState(false);
  const submitted = useRef(false);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);
  function finish() {
    if (!a || !t || submitted.current) return;
    submitted.current = true;
    const at = Date.now();
    setData((d) => gradeAttempt(d, a.key, at));
    nav("/results/" + a.key, { replace: true });
  }
  useEffect(() => {
    if (a?.id === id && now >= a.end) finish();
  }, [now, a?.end, id]);
  if (!t) return <Missing />;
  if (!a || a.id !== id)
    return (
      <div className="wrap section">
        <Heading tag="Test room" title="Ready for practice?" />
        <More to="/tests">Choose a weekly test</More>
      </div>
    );
  const q = t.questions[a.index],
    answered = Object.keys(a.answers).length;
  function change(patch) {
    if (Date.now() >= a.end) {
      finish();
      return;
    }
    setData((d) =>
      d.attempt?.key === a.key
        ? { ...d, attempt: { ...d.attempt, ...patch } }
        : d,
    );
  }
  const navigatorButtons = (
    <div className="numbers">
      {t.questions.map((_, i) => (
        <button
          className={a.answers[i] != null ? "filled" : ""}
          aria-current={i === a.index ? "step" : undefined}
          key={i}
          onClick={() => change({ index: i })}
        >
          {i + 1}
          {a.flags.includes(i) ? "⚑" : ""}
        </button>
      ))}
    </div>
  );
  return (
    <div className="wrap section">
      <Heading tag={t.level + " / Timed test"} title={t.title} />
      <div className="exam">
        <section className="panel">
          <div className="between">
            <small>QUESTION {a.index + 1} OF 10</small>
            <span className="pill">
              <Timer size={15} />
              {clock(Math.max(0, Math.ceil((a.end - now) / 1000)))}
            </span>
          </div>
          <label className="answerProgress">
            {answered} of {t.questions.length} answered
            <progress value={answered} max={t.questions.length} />
          </label>
          <details className="mobileQuestions">
            <summary>Questions · {a.flags.length} flagged</summary>
            {navigatorButtons}
          </details>
          <h2>{q.prompt}</h2>
          <div className="choices">
            {q.choices.map((x, i) => (
              <button
                key={i}
                aria-pressed={a.answers[a.index] === i}
                onClick={() =>
                  change({ answers: { ...a.answers, [a.index]: i } })
                }
              >
                <b>{"ABCD"[i]}</b>
                {x}
              </button>
            ))}
          </div>
          <button
            className="secondary"
            aria-pressed={a.flags.includes(a.index)}
            onClick={() =>
              change({
                flags: a.flags.includes(a.index)
                  ? a.flags.filter((x) => x !== a.index)
                  : [...a.flags, a.index],
              })
            }
          >
            <Flag size={15} />
            {a.flags.includes(a.index) ? "Unflag" : "Flag"} question
          </button>
          <div className="actions quizActions">
            <button
              className="secondary"
              disabled={!a.index}
              onClick={() => change({ index: a.index - 1 })}
            >
              Previous
            </button>
            <button
              className="button"
              onClick={() =>
                a.index === 9
                  ? setConfirm(true)
                  : change({ index: a.index + 1 })
              }
            >
              {a.index === 9 ? "Finish test" : "Next question"}
            </button>
          </div>
        </section>
        <aside className="panel examAside">
          <h3>Question navigator</h3>
          <small>Filled = answered · ⚑ = flagged</small>
          {navigatorButtons}
          <p>
            {answered} answered · {10 - answered} skipped
          </p>
          <button className="button" onClick={() => setConfirm(true)}>
            Submit test
          </button>
        </aside>
      </div>
      {confirm && (
        <div className="notice" role="alert">
          <b>Submit these answers?</b>
          <p>{10 - answered} unanswered questions will count as skipped.</p>
          <div className="actions">
            <button className="button" onClick={finish}>
              Confirm submission
            </button>
            <button className="secondary" onClick={() => setConfirm(false)}>
              Keep working
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export function Result() {
  const { key } = useParams(),
    { data } = useApp();
  const [filter, setFilter] = useState("All");
  const r = data.results.find((x) => x.key === key);
  if (!r) return <Missing />;
  const t = tests.find((x) => x.id === r.id);
  const count = Object.keys(r.answers).length;
  const review = t.questions.map((q, i) => ({
    q,
    i,
    status:
      r.answers[i] == null
        ? "Skipped"
        : r.answers[i] === q.answer
          ? "Correct"
          : "Incorrect",
  }));
  const missed = [
    ...review.filter((row) => row.status === "Incorrect"),
    ...review.filter((row) => row.status === "Skipped"),
  ];
  // Match missed concepts to an existing lesson, preferring the student's class.
  const related = lectures.filter((l) => l.subjectId === t.id);
  const recommendation = missed
    .map(
      ({ q }) =>
        related.find((l) => l.title === q.topic && l.level === t.level) ||
        related.find((l) => l.title === q.topic),
    )
    .find(Boolean);
  const visible = review.filter(
    (row) => filter === "All" || row.status === filter,
  );
  const chart = [
    { name: "Correct", value: r.correct, fill: "#41956d" },
    { name: "Wrong", value: count - r.correct, fill: "#db815a" },
    { name: "Skipped", value: 10 - count, fill: "#a4aec1" },
  ];
  return (
    <div className="wrap section">
      <Heading
        tag="Instant results"
        title={r.percent > 80 ? "Excellent work!" : "Your test review."}
      >
        {r.subject} · {r.name}
      </Heading>
      {r.percent > 80 && (
        <div aria-hidden className="confetti">
          {Array.from({ length: 30 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 19) % 100) + "%",
                background: chart[i % 3].fill,
                animationDelay: (i % 7) * 0.12 + "s",
              }}
            />
          ))}
        </div>
      )}
      <div className="resultGrid">
        <div className="panel split scorePanel">
          <div className="donut">
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie
                  data={chart}
                  dataKey="value"
                  innerRadius={51}
                  outerRadius={76}
                  isAnimationActive={false}
                >
                  {chart.map((c) => (
                    <Cell key={c.name} fill={c.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <b>{r.percent}%</b>
          </div>
          <div>
            <h2>{r.correct} / 10 points</h2>
            <p>Time taken: {clock(r.taken)}</p>
            {chart.map((c) => (
              <span className="legend" key={c.name}>
                <i style={{ background: c.fill }} />
                {c.name}: {c.value}
              </span>
            ))}
          </div>
        </div>
        <aside className="revisionCard">
          <small>
            {recommendation ? "Recommended revision" : "Next practice"}
          </small>
          <h2>
            {recommendation?.title ||
              (r.percent === 100 ? "Full marks!" : "Keep practising")}
          </h2>
          <p>
            {recommendation
              ? recommendation.level +
                " · " +
                recommendation.subject +
                " · " +
                recommendation.minutes +
                " min"
              : "Choose another weekly test to build on this attempt."}
          </p>
          <Link
            className="button"
            to={recommendation ? "/lectures/" + recommendation.id : "/tests"}
          >
            {recommendation ? "Open lecture" : "Explore tests"}{" "}
            <ArrowRight size={16} />
          </Link>
        </aside>
      </div>
      <h2>Answer review</h2>
      <div className="tabs" aria-label="Filter answer review">
        {["All", "Incorrect", "Skipped"].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}{" "}
            {f === "All"
              ? review.length
              : review.filter((row) => row.status === f).length}
          </button>
        ))}
      </div>
      {!visible.length && (
        <p className="notice">
          No {filter.toLowerCase()} answers in this attempt.
        </p>
      )}
      {visible.map(({ q, i, status }) => (
        <article className="card reviewItem" key={q.prompt}>
          <small>
            Question {i + 1} · {status}
          </small>
          <h3>{q.prompt}</h3>
          <p className={status === "Incorrect" ? "answerWrong" : ""}>
            Your answer: {q.choices[r.answers[i]] ?? "Skipped"}
          </p>
          <p className="answerKey">
            <b>Correct answer: {q.choices[q.answer]}</b>
          </p>
          <p>{q.why}</p>
        </article>
      ))}
      <More to="/tests">Back to tests & leaderboard</More>
    </div>
  );
}
