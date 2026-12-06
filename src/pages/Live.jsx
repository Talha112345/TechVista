import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Radio, Hand, Send } from "lucide-react";
import { timetable, upcoming } from "../data/schedule";
import { Heading, ButtonLink, Missing, SubjectIcon } from "../components/UI";
import { useApp, clock } from "../store";
export function Live() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const next = upcoming(now)[0],
    seconds = Math.max(0, Math.ceil((next.start - now) / 1000));
  return (
    <div className="wrap section">
      <Heading tag="Weekly timetable" title="Live classes.">
        Monday to Saturday · All times are Pakistan Standard Time (UTC+5).
      </Heading>
      <div className="plan">
        <small>NEXT LIVE CLASS</small>
        <h2>
          {next.subject} with {next.name}
        </h2>
        <p>
          {next.day}, {next.hour}:00 PKT · Starts in{" "}
          {Math.floor(seconds / 3600)}h {clock(seconds % 3600)}
        </p>
        <ButtonLink to={"/room/" + next.id}>
          <Radio size={17} /> Join Class
        </ButtonLink>
      </div>
      <h2>This week’s schedule</h2>
      <div className="grid">
        {timetable.map((s) => (
          <article className="card" key={s.id}>
            <small>
              {s.day} · {s.hour}:00 PKT
            </small>
            <h3>{s.subject}</h3>
            <p>
              {s.level} · {s.name}
            </p>
            <Link className="more" to={"/room/" + s.id}>
              Enter demo classroom ↗
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
export function Room() {
  const { id } = useParams(),
    s = timetable.find((s) => s.id === id);
  const { data, notify } = useApp(),
    [hand, setHand] = useState(false),
    [text, setText] = useState(""),
    [messages, setMessages] = useState([
      ["Class host", "Salam! Keep your questions here during the lesson."],
      ["Zoya", "Ready with my notebook."],
    ]);
  const end = useRef(null);
  useEffect(() => {
    if (messages.length > 2) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);
  if (!s) return <Missing />;
  return (
    <div className="wrap section">
      <Heading tag="Simulated live classroom" title={s.subject + " studio"}>
        {s.level} · {s.name}
      </Heading>
      <div className="exam">
        <div>
          <div className="board">
            <Radio />
            <SubjectIcon name={s.subject} />
            <h2>{s.name}</h2>
            <p>Teaching board · {s.subject}</p>
          </div>
          <div className="actions">
            <button
              className="secondary"
              aria-pressed={hand}
              onClick={() => {
                setHand(!hand);
                notify(hand ? "Hand lowered." : "You raised your hand.");
              }}
            >
              <Hand size={17} />
              {hand ? "Lower hand" : "Raise hand"}
            </button>
            <ButtonLink to="/live">Leave classroom</ButtonLink>
          </div>
        </div>
        <aside className="panel">
          <h3>Class chat</h3>
          <div className="chatlog" role="log">
            {messages.map(([n, m], i) => (
              <p key={i}>
                <b>{n}</b>
                <br />
                {m}
              </p>
            ))}
            <span ref={end} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim()) return;
              setMessages([
                ...messages,
                [data.profile?.name || "You", text.trim()],
              ]);
              setText("");
            }}
          >
            <label>
              Message
              <input
                value={text}
                maxLength={500}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask a question…"
              />
            </label>
            <button className="button" disabled={!text.trim()}>
              <Send size={15} /> Send
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
