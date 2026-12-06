import { levels, available, topics } from "./subjects";
// Each level has a short two-lesson module for every available subject.
export const lectures = levels.flatMap((level, i) =>
  available(level).flatMap((s) =>
    [0, 1].map((n) => ({
      id: s.id + "-" + i + "-" + n,
      subject: s.subject,
      subjectId: s.id,
      teacher: s.name,
      level,
      title: topics[s.id][(i + n) % 6],
      minutes: 12 + ((i * 3 + n * 5) % 18),
    })),
  ),
);
