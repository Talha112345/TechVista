import { lectures } from "./lectures";
export const summaries = {
  physics: [
    "Speed is distance divided by time. For example, 60 m in 12 s gives 5 m/s.",
    "Net force equals mass times acceleration. A 2 kg cart at 3 m/s² needs 6 N.",
    "Work along the force is force multiplied by displacement. A 4 N push over 3 m does 12 J.",
    "Current is charge per second. A flow of 10 C in 5 s is 2 A.",
    "Frequency counts cycles per second. Wave speed equals frequency times wavelength.",
    "Momentum equals mass times velocity. A 2 kg ball moving at 4 m/s has momentum 8 kg m/s.",
  ],
  chemistry: [
    "Protons set the atomic number. Neutral atoms contain equal numbers of protons and electrons.",
    "Ionic bonding involves attraction between oppositely charged ions. Covalent bonds share electron pairs.",
    "Acids donate protons. Bases accept protons. At 25 °C a neutral aqueous solution has pH 7.",
    "Add atomic masses to find molar mass. Water has a molar mass of about 18 g/mol.",
    "Higher temperature generally increases the fraction of collisions with sufficient energy.",
    "Elements in a group often have similar outer electron arrangements and chemical properties.",
  ],
  biology: [
    "The membrane controls exchange. Ribosomes assemble proteins and mitochondria release energy through respiration.",
    "Enzymes lower activation energy. Substrate shape and active-site chemistry affect binding.",
    "Plants use light energy to convert carbon dioxide and water into sugars, releasing oxygen.",
    "Mitosis separates copied chromosomes into two genetically similar nuclei.",
    "Alleles are alternative forms of a gene. A heterozygote carries two different alleles at a locus.",
    "Oxygen diffuses from air in the alveoli into blood down its concentration gradient.",
  ],
  mathematics: [
    "Keep equations balanced. Subtract 3 from both sides of 2x + 3 = 11, then divide by 2 to get x = 4.",
    "Factor x² − 5x + 6 as (x − 2)(x − 3). Its roots are 2 and 3.",
    "For a right triangle, sine is opposite over hypotenuse and cosine is adjacent over hypotenuse.",
    "A function assigns exactly one output to each input in its domain.",
    "An arithmetic sequence has a constant difference. The nth term is a₁ + (n − 1)d.",
    "Slope is change in y divided by change in x for a nonvertical line.",
  ],
  "computer-science": [
    "Binary place values double from right to left. Binary 1011 represents 8 + 2 + 1 = 11.",
    "AND is true when both inputs are true. OR is true when at least one input is true.",
    "An algorithm gives a finite sequence of clear steps to solve a problem.",
    "Eight bits form one byte. Four bits can represent sixteen distinct patterns.",
    "Binary search repeatedly halves a sorted search interval. Linear search checks entries in order.",
    "A router forwards packets between networks. DNS maps domain names to records such as IP addresses.",
  ],
  english: [
    "A singular subject usually takes a singular verb: The student studies. A plural subject takes a plural verb: The students study.",
    "Use the present perfect to connect past events to the present: I have completed the lesson.",
    "In passive voice the receiver becomes the subject: The team solved the puzzle becomes The puzzle was solved by the team.",
    "Start with a topic sentence, develop one idea with evidence, and connect it to the central claim.",
    "An inference combines textual clues with reasoning. Identify the words that support your interpretation.",
    "A claim needs relevant evidence. Explain how your example supports the conclusion.",
  ],
};
import { topics } from "./subjects";
export function summary(l) {
  return summaries[l.subjectId][topics[l.subjectId].indexOf(l.title)];
}
export const noteTypes = ["Notes", "Past Papers", "Guess Papers"];
const practice = lectures.flatMap((l) =>
  noteTypes.map((type, i) => ({
    ...l,
    id: l.id + "-r" + i,
    type,
    title:
      l.title +
      [" • revision notes", " • past-paper style", " • predicted practice"][i],
    body:
      i === 0
        ? summary(l)
        : "TechVista original practice material. " +
          (i === 1
            ? "Past-paper-style exercise; no board affiliation."
            : "Revision prediction; actual exam questions may differ.") +
          "\n\nExplain " +
          l.title.toLowerCase() +
          " in your own words. Give an example and justify it.\n\nMarking guide: " +
          summary(l),
  })),
);

// Selected past questions are paraphrased. Worked solutions are written for TechVista.
const paperSource =
  "https://www.fbise.edu.pk/Old%20Question%20Paper/2023/SSC_I_1ST_2023/Physics.pdf";
export const notes = [
  {
    ...lectures[0],
    id: "fbise-2023-ssc1-physics",
    type: "Past Papers",
    title: "FBISE 2023 physics · solved selections",
    source: paperSource,
    body: [
      "SSC-I Physics, First Annual 2023. Original worked solutions to selected questions.",
      "Section A, version 5071, item 1. Compare the scale of kilo, mega, peta and pico. Solution: their powers of ten are 3, 6, 15 and −12. Pico is smallest.",
      "Section A, version 5071, item 2. At the peak of an upward throw, what acceleration remains? Solution: ignoring drag, gravity still acts downward at approximately 10 m/s². Instantaneous vertical speed is zero.",
      "Section B, Q2(ii). A train slows from 80 to 20 km/h at 2 m/s². Solution: the speed decreases by 60 ÷ 3.6 = 16.67 m/s. Divide this change by 2 to obtain about 8.33 seconds.",
      "Original paper: " + paperSource,
    ].join("\n\n"),
  },
  ...practice,
];
