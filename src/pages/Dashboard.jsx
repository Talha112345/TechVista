import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
import { tests } from "../data/questions";
import { Copy, ArrowRight, BookOpen } from "lucide-react";
import { useApp } from "../store";
import { lectures } from "../data/lectures";
import { pktDate, upcoming } from "../data/schedule";
import { Heading, More } from "../components/UI";
function streak(activity) {
  const days = new Set(activity.map((a) => pktDate(a.at)));
  let day = Date.parse(pktDate() + "T12:00:00+05:00");
  if (!days.has(pktDate(day))) day -= 86400000;
  let count = 0;
  while (days.has(pktDate(day))) {
    count++;
    day -= 86400000;
  }
  return count;
}
export default function Dashboard() {
  const { data, event, notify } = useApp(),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [error, setError] = useState("");
  if (!data.profile)
    return (
      <div className="wrap section narrow">
        <Heading tag="Student dashboard" title="Your study space.">
          Demo sign-in / sign-up. Use any name and email. Progress is saved in
          this browser on this device.
        </Heading>
        <form
          className="panel formGrid"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) {
              setError("Please enter your name.");
              return;
            }
            event("Created a student profile", () => ({
              profile: {
                name: name.trim(),
                email: email.trim(),
                code: "TV-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
              },
            }));
            notify("Welcome to TechVista.");
          }}
        >
          <label>
            Your name
            <input
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="button">Enter dashboard</button>
        </form>
      </div>
    );
  const studyDays = streak(
    data.activity.filter((a) => /^(Scored|Completed)/.test(a.label)),
  );
  const active = tests.find((t) => t.id === data.attempt?.id);
  const booking = data.bookings
    .filter((b) => Date.parse(b.date + "T" + b.time + ":00+05:00") > Date.now())
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  const next = active
    ? {
        title: active.title,
        detail:
          active.level +
          " · " +
          Object.keys(data.attempt.answers).length +
          " of " +
          active.questions.length +
          " answered",
        label: "Resume " + active.subject + " test",
        to: "/tests/" + active.id,
      }
    : booking
      ? {
          title: "Your free demo class",
          detail: booking.date + " · " + booking.time + " PKT · " + booking.id,
          label: "View booking details",
          to: "#booking-details",
        }
      : {
          title: "Find your next lesson",
          detail: "Choose your class, then open a subject to start learning.",
          label: "Explore subjects",
          to: "/courses",
        };
  const stats = [
    ["Lectures completed", data.completed.length, lectures.length],
    ["Weekly subjects tried", new Set(data.results.map((r) => r.id)).size, 4],
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(data.profile.code);
      notify("Referral code copied.");
    } catch {
      notify("Select the referral code and copy it manually.");
    }
  }
  return (
    <div className="wrap section">
      <Heading
        tag="Student dashboard"
        title={"Salam, " + data.profile.name.split(" ")[0] + "."}
      >
        Your learning progress, saved on this device.
      </Heading>
      <section className="continueCard">
        <div>
          <small>Continue learning</small>
          <h2>{next.title}</h2>
          <p>{next.detail}</p>
          {booking && !active ? (
            <a className="button" href={next.to}>
              {next.label} →
            </a>
          ) : (
            <Link className="button" to={next.to}>
              {next.label}
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
        <BookOpen size={72} aria-hidden="true" />
      </section>
      <div className="grid">
        {stats.map(([t, n, total]) => (
          <article className="card person" key={t}>
            <div
              className="ring"
              style={{ "--percent": (100 * n) / total + "%" }}
            >
              <b>
                {n}/{total}
              </b>
            </div>
            <h3>{t}</h3>
          </article>
        ))}
        <article className="card">
          <small>Study streak</small>
          <h2>
            {studyDays} {studyDays === 1 ? "day" : "days"}
          </h2>
          <p>Complete a lecture or submit a test to keep it going.</p>
        </article>
      </div>
      <div className="split section">
        <section className="panel">
          <h2>Test scores</h2>
          {data.results.length ? (
            <ResponsiveContainer width="100%" height={210}>
              <LineChart
                data={[...data.results]
                  .reverse()
                  .slice(-10)
                  .map((r, i) => ({ attempt: i + 1, score: r.percent }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="attempt" />
                <YAxis domain={[0, 100]} unit="%" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#489c74"
                  strokeWidth={3}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p>Your chart will appear after your first test.</p>
          )}
          <More to="/tests">Practise a weekly test</More>
        </section>
        <section className="panel">
          <h2>Upcoming classes</h2>
          {upcoming()
            .slice(0, 3)
            .map((s) => (
              <div className="review" key={s.id}>
                <small>
                  {s.day} · {s.hour}:00 PKT
                </small>
                <More to={"/room/" + s.id}>
                  {s.subject} · {s.level}
                </More>
              </div>
            ))}
        </section>
      </div>
      <div className="split">
        <section className="panel">
          <h2>Recent activity</h2>
          {data.activity.slice(0, 8).map((a, i) => (
            <p className="rowLink" key={i}>
              {a.label}
              <small>{pktDate(a.at)}</small>
            </p>
          ))}
          {booking && (
            <h3 id="booking-details" tabIndex="-1">
              Demo bookings
            </h3>
          )}
          {data.bookings.map((b) => (
            <p key={b.id}>
              Demo {b.date} · {b.time} PKT · {b.id}
            </p>
          ))}
          {data.requests.map((r) => (
            <p key={r.id}>
              Tutor requested: {r.subject} · {r.time} PKT
            </p>
          ))}
        </section>
        <section className="plan">
          <small>Referral programme</small>
          <h2>Bring a friend, get 1 month free.</h2>
          <p>Share your unique code with a friend when they enrol.</p>
          <strong className="refcode">{data.profile.code}</strong>
          <button className="secondary" onClick={copy}>
            <Copy size={16} /> Copy code
          </button>
        </section>
      </div>
    </div>
  );
}
