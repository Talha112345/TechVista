import { teachers } from "./teachers";
export const levels = [
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "MDCAT",
  "ECAT",
];
export const subjects = teachers.map((t) => ({
  ...t,
  id: t.subject.toLowerCase().replaceAll(" ", "-"),
}));
export const topics = {
  physics: [
    "Motion and speed",
    "Force and acceleration",
    "Work and energy",
    "Electric current",
    "Waves and frequency",
    "Momentum",
  ],
  chemistry: [
    "Atomic structure",
    "Chemical bonding",
    "Acids and bases",
    "Molar mass",
    "Reaction rates",
    "The periodic table",
  ],
  biology: [
    "Cell structure",
    "Enzymes",
    "Photosynthesis",
    "Cell division",
    "Inheritance",
    "Gas exchange",
  ],
  mathematics: [
    "Linear equations",
    "Quadratic roots",
    "Trigonometric ratios",
    "Functions",
    "Sequences",
    "Coordinate geometry",
  ],
  "computer-science": [
    "Binary numbers",
    "Boolean logic",
    "Algorithms",
    "Data representation",
    "Searching",
    "Network basics",
  ],
  english: [
    "Subject–verb agreement",
    "Tense and aspect",
    "Active and passive voice",
    "Paragraph structure",
    "Inference",
    "Argument and evidence",
  ],
};
export function available(level) {
  if (level === "MDCAT")
    return subjects.filter(
      (s) => !["mathematics", "computer-science"].includes(s.id),
    );
  if (level === "ECAT") return subjects.filter((s) => s.id !== "biology");
  return subjects;
}
