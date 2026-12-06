import { subjects } from "./subjects";
const coreClasses = subjects.map((s, i) => ({
  ...s,
  day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i],
  dayNo: i + 1,
  level: ["Class 9", "Class 10", "MDCAT", "ECAT", "Class 11", "Class 12"][i],
  hour: 16 + (i % 3),
}));
// Add a science lesson and a computing lesson on every teaching day.
export const timetable = coreClasses.flatMap((main, i) => {
  const sessions = [main];
  if (!["Physics", "Chemistry", "Biology"].includes(main.subject)) {
    const science = subjects[i % 3];
    sessions.push({
      ...main,
      ...science,
      id: science.id + "-" + main.dayNo,
      level: "Class " + (9 + (i % 4)),
      hour: 15,
    });
  }
  if (main.subject !== "Computer Science") {
    const computing = subjects.find((s) => s.id === "computer-science");
    sessions.push({
      ...main,
      ...computing,
      id: "computing-" + main.dayNo,
      level: "Class " + (9 + (i % 4)),
      hour: 19,
    });
  }
  return sessions.sort((a, b) => a.hour - b.hour);
});
export const slots = ["15:00", "17:00", "19:00"];
export function pktDate(time = Date.now()) {
  return new Date(time + 5 * 3600000).toISOString().slice(0, 10);
}
export function upcoming(now = Date.now()) {
  const midnight = Date.parse(pktDate(now) + "T00:00:00+05:00");
  const weekday = new Date(midnight + 5 * 3600000).getUTCDay();
  return timetable
    .map((s) => {
      let start =
        midnight + ((s.dayNo - weekday + 7) % 7) * 86400000 + s.hour * 3600000;
      if (start <= now) start += 7 * 86400000;
      return { ...s, start };
    })
    .sort((a, b) => a.start - b.start);
}
