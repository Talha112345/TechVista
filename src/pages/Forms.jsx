import { useRef, useState } from "react";
import { CalendarPlus, CheckCircle } from "lucide-react";
import { Heading, More } from "../components/UI";
import { levels, available } from "../data/subjects";
import { slots, pktDate } from "../data/schedule";
import { download, useApp } from "../store";
// Calendar entries use UTC instants so calendar apps display the correct local time.
function calendar(b) {
  const stamp = (n) =>
    new Date(n)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const start = Date.parse(b.date + "T" + b.time + ":00+05:00");
  download(
    b.id + ".ics",
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//TechVista//Demo Booking//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + b.id + "@techvista.example",
      "DTSTAMP:" + stamp(Date.now()),
      "DTSTART:" + stamp(start),
      "DTEND:" + stamp(start + 1800000),
      "SUMMARY:TechVista free demo class",
      "DESCRIPTION:30-minute online demo class. Booking " + b.id,
      "LOCATION:TechVista online classroom",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n"),
    "text/calendar;charset=utf-8",
  );
}
export default function Forms({ tutor = false }) {
  const { data, event, notify } = useApp();
  const [form, set] = useState({
      name: data.profile?.name || "",
      email: data.profile?.email || "",
      level: "",
      subject: "",
      topics: "",
      date: "",
      time: "",
    }),
    [errors, setErrors] = useState({}),
    [done, setDone] = useState(null);
  const formRef = useRef(null);
  function change(k, v) {
    set((f) => ({ ...f, [k]: v, ...(k === "level" ? { subject: "" } : {}) }));
    setErrors((e) => ({ ...e, [k]: "" }));
  }
  function field(k, label, choices) {
    const props = {
      "aria-label": label,
      id: k,
      name: k,
      value: form[k],
      onChange: (e) => change(k, e.target.value),
      "aria-invalid": !!errors[k],
      "aria-describedby": errors[k] ? k + "-err" : undefined,
      required: true,
    };
    return (
      <label htmlFor={k}>
        {label}
        {choices ? (
          <select {...props}>
            <option value="">Choose {label.toLowerCase()}</option>
            {choices.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ) : k === "topics" ? (
          <textarea rows="3" maxLength={500} {...props} />
        ) : (
          <input
            {...props}
            type={k === "date" ? "date" : k === "email" ? "email" : "text"}
            min={k === "date" ? pktDate() : undefined}
            maxLength={k === "name" ? 80 : undefined}
          />
        )}{" "}
        {errors[k] && (
          <span className="error" id={k + "-err"}>
            {errors[k]}
          </span>
        )}
      </label>
    );
  }
  function save(e) {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (!tutor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      err.email = "Enter a valid email, like sana@example.com.";
    if (!levels.includes(form.level))
      err.level = "Choose your class or entry test.";
    if (tutor && !available(form.level).some((s) => s.subject === form.subject))
      err.subject = "Choose a subject for your tutor.";
    if (tutor && !form.topics.trim())
      err.topics = "Tell us which topic you want to practise.";
    if (!tutor && (!form.date || form.date < pktDate()))
      err.date = "Choose today or a future date.";
    if (!slots.includes(form.time)) err.time = "Choose an available time.";
    if (
      !tutor &&
      form.date &&
      form.time &&
      Date.parse(form.date + "T" + form.time + ":00+05:00") <= Date.now()
    )
      err.time = "That slot has passed. Choose a later time.";
    if (
      !tutor &&
      data.bookings.some(
        (b) =>
          b.date === form.date &&
          b.time === form.time &&
          b.email.toLowerCase() === form.email.trim().toLowerCase(),
      )
    )
      err.time = "You already booked this slot. Please choose another.";
    setErrors(err);
    if (Object.keys(err).length) {
      formRef.current.elements.namedItem(Object.keys(err)[0])?.focus();
      return;
    }
    const item = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      id: "TV-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
      at: Date.now(),
    };
    const key = tutor ? "requests" : "bookings";
    event(
      tutor ? "Requested " + form.subject + " tutoring" : "Booked a free demo",
      (d) => ({ [key]: [item, ...d[key]] }),
    );
    setDone(item);
    notify(tutor ? "Tutor request saved." : "Your demo slot is booked.");
  }
  return (
    <div className="wrap section narrow">
      {done ? (
        <div className="panel">
          <CheckCircle size={40} />
          <Heading
            tag={tutor ? "Tutor request saved" : "Booking confirmed"}
            title={
              tutor
                ? "Your request is in."
                : "You’re booked, " + done.name.split(" ")[0] + "!"
            }
          >
            {tutor
              ? done.subject + " · " + done.topics
              : done.date + " · 30-minute free demo"}{" "}
            · {done.time} PKT
          </Heading>
          <p>
            Reference <b>{done.id}</b>
          </p>
          {!tutor && (
            <button className="button" onClick={() => calendar(done)}>
              <CalendarPlus size={17} /> Add to calendar
            </button>
          )}
          <p>
            <More to="/dashboard">Open student dashboard</More>
          </p>
        </div>
      ) : (
        <>
          <Heading
            tag={tutor ? "Personal learning" : "Free introductory session"}
            title={tutor ? "Request a 1-on-1 tutor." : "Book your free demo."}
          >
            {tutor
              ? "Tell us what feels difficult so a tutor can plan the session."
              : "Choose a 30-minute slot and experience your online classroom."}{" "}
            All times are in Pakistan Standard Time.
          </Heading>
          <form
            ref={formRef}
            className="panel formGrid"
            noValidate
            onSubmit={save}
          >
            {field("name", "Student name")}
            {!tutor && field("email", "Email address")}
            {field("level", "Class", levels)}
            {tutor ? (
              <>
                {field(
                  "subject",
                  "Subject",
                  available(form.level).map((s) => s.subject),
                )}
                {field("topics", "Topics you find difficult")}
              </>
            ) : (
              field("date", "Demo date")
            )}
            {field("time", "Preferred time (PKT)", slots)}
            <button className="button">
              {tutor ? "Request tutor" : "Confirm booking"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
