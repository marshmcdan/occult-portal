import { calculateNumerology } from "../lib/numerology.js";

const samples = [
  {
    fullName: "Ana-Maria O'Connell",
    birthDate: "1992-11-29"
  },
  {
    fullName: "Renée Élise Goldsberry",
    birthDate: "1971-01-02"
  }
];

for (const sample of samples) {
  const result = calculateNumerology(sample);
  console.log(
    JSON.stringify(
      {
        input: sample,
        metrics: Object.fromEntries(
          Object.entries(result.metrics).map(([key, value]) => [key, value.displayNumber])
        )
      },
      null,
      2
    )
  );
}
