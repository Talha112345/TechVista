import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Atom,
  FlaskConical,
  Dna,
  SquareRadical,
  Code2,
  BookOpen,
} from "lucide-react";
export const icons = {
  Physics: Atom,
  Chemistry: FlaskConical,
  Biology: Dna,
  Mathematics: SquareRadical,
  "Computer Science": Code2,
  English: BookOpen,
};
export function SubjectIcon({ name }) {
  const Icon = icons[name] || BookOpen;
  return (
    <span className="iconBox">
      <Icon size={24} />
    </span>
  );
}
export function Heading({ tag, title, children }) {
  return (
    <header className="pageheading">
      <span className="eyebrow">{tag}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
export function ButtonLink({ to, children, light = false }) {
  return (
    <Link className={"button " + (light ? "secondary" : "")} to={to}>
      {children}
    </Link>
  );
}
export function More({ to, children }) {
  return (
    <Link className="more" to={to}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}
export function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs">
      {items.map((t) => (
        <button
          type="button"
          key={t}
          aria-pressed={value === t}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
export function Filter({ label, values, value, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {values.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}
export function Missing() {
  return (
    <section className="wrap section">
      <Heading tag="404 / OFF COURSE" title="Let’s get you back to class.">
        This page could not be found.
      </Heading>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  );
}
