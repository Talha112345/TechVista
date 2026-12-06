import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Radio,
  PlaySquare,
  Files,
  ClipboardCheck,
  MessagesSquare,
  GraduationCap,
  Layers3,
  Wallet,
  Play,
  Check,
  Compass,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import StudyArt from "../components/StudyArt";
import { services } from "../data/services";
import { teachers } from "../data/teachers";
import { ButtonLink, More } from "../components/UI";
import { money } from "../store";
const symbols = { Radio, PlaySquare, Files, ClipboardCheck, MessagesSquare };
const faqs = [
  [
    "Which students can join?",
    "Classes are designed for Class 9–12 students and MDCAT and ECAT aspirants across Pakistan.",
  ],
  [
    "What do I need for class?",
    "A phone and a stable internet connection are enough. Open the live classroom from the weekly timetable.",
  ],
  [
    "Can I try a class first?",
    "Yes. Choose a date and time on the Free Demo Class page.",
  ],
  [
    "How does the referral work?",
    "Bring a friend who enrols and receive one full month free. Your personal code is in your dashboard.",
  ],
];
export default function Home() {
  const [months, setMonths] = useState(3),
    [ref, setRef] = useState(false);
  const saved = 750 + (ref && months > 1 ? 1500 : 0);
  return (
    <>
      <section className="hero wrap">
        <div className="heroCopy">
          <span className="heroTag">
            <i /> Peshawar’s online learning platform
          </span>
          <h1>
            Your classroom,
            <br />
            <em>anywhere.</em>
          </h1>
          <p>Best teachers. Lowest fees. Right from your phone.</p>
          <p className="heroSub">
            Live classes, revision notes and weekly tests for Class 9–12, MDCAT
            and ECAT students across Pakistan.
          </p>
          <div className="actions">
            <ButtonLink to="/book">
              Book Free Demo <ArrowRight size={17} />
            </ButtonLink>
            <ButtonLink light to="/tests">
              <Play size={15} /> Take a Free Test
            </ButtonLink>
          </div>
        </div>
        <div className="artbox">
          <StudyArt />
          <div className="artCaption">
            <span>
              <i /> THE STUDY DESK
            </span>
            <span>PHYSICS / 01</span>
          </div>
        </div>
      </section>
      <section aria-label="Platform figures" className="stats wrap">
        {[
          [GraduationCap, "100+", "Student goal", "In our first 6 months"],
          [Layers3, "5", "Learning services", "From live classes to tutoring"],
          [Wallet, "Rs. 1,500", "Per month", "One affordable student plan"],
        ].map(([Icon, v, t, d], i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0.7, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="statIcon">
              <Icon />
            </span>
            <div>
              <strong>{v}</strong>
              <b>{t}</b>
              <small>{d}</small>
            </div>
          </motion.div>
        ))}
      </section>
      <section className="wrap section">
        <span className="eyebrow">
          <Compass size={15} /> Learning toolkit
        </span>
        <div className="between">
          <h2>Explore your learning space.</h2>
          <More to="/courses">Browse subjects</More>
        </div>
        <div className="serviceGrid">
          {services.map(([t, d, url, key, color], i) => {
            const Icon = symbols[key];
            return (
              <Link className={"service " + color} to={url} key={t}>
                <div className="between">
                  <span className="serviceIcon">
                    <Icon />
                  </span>
                  <ArrowUpRight size={17} />
                </div>
                <small>
                  {
                    [
                      "Daily lessons",
                      "Watch anytime",
                      "Download to revise",
                      "10 questions · Instant results",
                      "Individual support",
                    ][i]
                  }
                </small>
                <h3>{t}</h3>
                <p>{d}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Problem & solution</span>
            <h2>
              Less travelling.
              <br />
              More learning.
            </h2>
            <p>
              Academy fees are high, experienced teachers are hard to find in
              many cities, and commuting takes time away from study. Our classes
              come to you. All you need is a phone and internet.
            </p>
          </div>
          <div>
            <span className="eyebrow">How it works</span>
            {[
              ["Sign up", "Create your student profile in seconds."],
              [
                "Join live class",
                "Choose your class and meet your teacher online.",
              ],
              [
                "Practice and improve",
                "Take weekly MCQs and review every answer.",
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
        </div>
      </section>
      <section className="wrap section split">
        <article className="plan">
          <span className="pill">50% OFF first month</span>
          <h2>Your monthly plan</h2>
          <strong>Rs. 1,500</strong> / month
          <p>Rs. 750 for your first month. Start with a free demo class.</p>
          <ul>
            {services.map(([t]) => (
              <li key={t}>
                <Check size={16} />
                {t}
              </li>
            ))}
          </ul>
          <ButtonLink to="/book">
            Try a free class <ArrowRight size={16} />
          </ButtonLink>
        </article>
        <div className="panel">
          <span className="eyebrow">Fee calculator</span>
          <h2>Plan your study budget.</h2>
          <label>
            Months of learning{" "}
            <select
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1} month{i ? "s" : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="tick">
            <input
              type="checkbox"
              checked={ref}
              onChange={(e) => setRef(e.target.checked)}
            />{" "}
            I’m bringing a friend
          </label>
          <p>
            A referral covers one full month after your discounted first month.
            {ref && months === 1
              ? " Your free month is available next month."
              : ""}
          </p>
          <div className="summary">
            <span>
              Total payable <b>{money(months * 1500 - saved)}</b>
            </span>
            <span>
              You save <b>{money(saved)}</b>
            </span>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <span className="eyebrow">Meet the faculty</span>
        <h2>Teachers in your corner.</h2>
        <div className="grid">
          {teachers.slice(0, 3).map((t) => (
            <article className="card person" key={t.name}>
              <span className="avatar">{t.initials}</span>
              <div>
                <h3>{t.name}</h3>
                <p>{t.subject} teacher</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <span className="eyebrow">Student voices · demo stories</span>
          <h2>Learning from Peshawar.</h2>
          <div className="grid two">
            {[
              [
                "“I can replay the part about electric circuits before solving the MCQs again.”",
                "Zoya Shah",
                "Class 10, Hayatabad",
              ],
              [
                "“My son gets home from school and joins his class without another trip across town.”",
                "Imran Afridi",
                "Parent, University Town",
              ],
            ].map(([q, n, r]) => (
              <blockquote className="card" key={n}>
                {q}
                <footer>
                  <b>{n}</b>
                  <small>{r}, Peshawar</small>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <div>
          <span className="eyebrow">Frequently asked</span>
          <h2>Before your first class.</h2>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="wrap finalCta">
        <div>
          <span>
            <MapPin size={15} /> Built in Peshawar
          </span>
          <h2>See you in class?</h2>
        </div>
        <ButtonLink to="/book">
          Book your free demo <ArrowRight size={17} />
        </ButtonLink>
      </div>
    </>
  );
}
