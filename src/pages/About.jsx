import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { MapPin, Instagram, Music2, Facebook, School } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Heading } from "../components/UI";
import { money } from "../store";
const costs = [
  { name: "Website and App", value: 80000, color: "#347455" },
  { name: "Marketing", value: 40000, color: "#f0bc4c" },
  { name: "Teacher advance", value: 30000, color: "#a393d6" },
];
const channels = [
  [
    Instagram,
    "Instagram",
    "Short revision reels and teacher introductions.",
    "https://www.instagram.com/",
  ],
  [
    Music2,
    "TikTok",
    "One-minute MCQ walkthroughs and study tips.",
    "https://www.tiktok.com/",
  ],
  [
    Facebook,
    "Facebook",
    "Parent Q&As and weekly timetable updates.",
    "https://www.facebook.com/",
  ],
  [
    School,
    "School visits",
    "Introduce the platform to students and offer free demo classes.",
    "",
  ],
];
export default function About() {
  const [students, setStudents] = useState(100),
    [fee, setFee] = useState(1500);
  const income = students * fee,
    expenses = 70000,
    profit = income - expenses,
    be = Math.ceil(expenses / fee);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(id);
    }
  }, [hash]);
  return (
    <div className="wrap section">
      <Heading tag="The business plan" title="A classroom without the commute.">
        TechVista starts online in Peshawar with one monthly fee and a learning
        plan students can follow from their phones.
      </Heading>
      <div className="grid">
        <article className="card">
          <small>01 / Overview</small>
          <h2>Executive Summary</h2>
          <p>
            TechVista brings daily science and computer science classes,
            recorded lectures, revision resources, weekly tests and individual
            tutoring into one affordable online platform.
          </p>
        </article>
        <article className="card">
          <small>02 / Product</small>
          <h2>Business Description</h2>
          <p>
            High academy fees, uneven access to good teachers and time lost
            travelling make after-school study difficult. Our phone-first
            service costs Rs. 1,500 per student per month.
          </p>
        </article>
        <article className="card">
          <small>03 / Audience</small>
          <h2>Target Market</h2>
          <p>
            Class 9, 10, 11 and 12 students, MDCAT and ECAT aspirants, and
            parents seeking affordable quality education across Pakistan.
          </p>
        </article>
      </div>
      <section className="section">
        <span className="eyebrow">04 / Outreach</span>
        <h2>Marketing Plan</h2>
        <p>
          Students can try a free demo, save 50% in their first month, and bring
          a friend to earn a free month.
        </p>
        <div className="grid four">
          {channels.map(([Icon, t, d, url]) => (
            <article id={t} className="card" key={t}>
              <span className="iconBox">
                <Icon />
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
              {url && (
                <a className="more" href={url} target="_blank" rel="noreferrer">
                  Visit {t} ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <section>
        <span className="eyebrow">05 / Unit economics</span>
        <h2>Financial Plan</h2>
        <p>Monthly projection at {students} full-fee students.</p>
        <div className="financialKpis" aria-live="polite">
          {[
            ["Monthly income", income],
            ["Monthly expenses", expenses],
            [profit < 0 ? "Monthly loss" : "Monthly profit", Math.abs(profit)],
          ].map(([k, v]) => (
            <span key={k}>
              {k}
              <b>{money(v)}</b>
            </span>
          ))}
        </div>

        <div className="split">
          <article className="panel">
            <h3>Starting cost · Rs. 150,000</h3>
            <div className="donut">
              <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                  <Pie
                    data={costs}
                    dataKey="value"
                    innerRadius={55}
                    outerRadius={82}
                  >
                    {costs.map((c) => (
                      <Cell key={c.name} fill={c.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <b>Rs. 150k</b>
            </div>
            <table>
              <caption>Starting-cost breakdown</caption>
              <tbody>
                {costs.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th>
                    <td>{money(c.value)}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Total</th>
                  <td>{money(150000)}</td>
                </tr>
              </tbody>
            </table>
          </article>
          <article className="panel">
            <h3>Monthly profit calculator</h3>
            <label>
              Students · {students}
              <input
                aria-label="Students"
                type="range"
                min="10"
                max="500"
                value={students}
                onChange={(e) => setStudents(+e.target.value)}
              />
            </label>
            <div
              className="breakScale"
              style={{ "--position": ((be - 10) / 490) * 100 + "%" }}
            >
              <span>Break-even · {be} students</span>
            </div>
            <label>
              Fee per student · {money(fee)}
              <input
                aria-label="Fee per student"
                type="range"
                min="500"
                max="3000"
                step="50"
                value={fee}
                onChange={(e) => setFee(+e.target.value)}
              />
            </label>
            <p>
              Model assumes fixed monthly expenses for teachers, internet and
              marketing. Revenue uses the full monthly fee.
            </p>
            <p className="notice">
              {profit < 0
                ? "Below break-even"
                : profit === 0
                  ? "At break-even"
                  : "Above break-even"}{" "}
              · {be} students needed to cover costs.
            </p>
          </article>
        </div>
      </section>
      <section className="section split">
        <div>
          <span className="eyebrow">06 / Roadmap</span>
          <h2>Future Goals</h2>
          {[
            ["First 6 months", "Reach 100 students."],
            ["Year one", "Grow to 500 students."],
            [
              "Next milestones",
              "Launch our own Play Store app, add Web Development and Graphic Designing courses, and open a small office in Peshawar.",
            ],
          ].map(([t, d], i) => (
            <div className="step" key={t}>
              <b>0{i + 1}</b>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="plan">
          <MapPin />
          <h2>Pakistan expansion</h2>
          <p>City outreach begins in Peshawar. Classes take place online.</p>
          {["Peshawar", "Lahore", "Karachi", "Islamabad"].map((c, i) => (
            <div className="rowLink" key={c}>
              <b>{c}</b>
              <span>{i ? "Upcoming" : "Starting city"}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <span className="eyebrow">07 / Outlook</span>
        <h2>Conclusion</h2>
        <p>
          At 100 full-fee students, monthly income of Rs. 150,000 covers Rs.
          70,000 in operating costs and leaves Rs. 80,000 in projected profit.
          Free demos give families a way to assess teaching quality before
          committing.
        </p>
      </section>
    </div>
  );
}
