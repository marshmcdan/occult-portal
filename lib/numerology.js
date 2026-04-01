const PYTHAGOREAN_MAP = {
  A: 1,
  B: 2,
  C: 3,
  D: 4,
  E: 5,
  F: 6,
  G: 7,
  H: 8,
  I: 9,
  J: 1,
  K: 2,
  L: 3,
  M: 4,
  N: 5,
  O: 6,
  P: 7,
  Q: 8,
  R: 9,
  S: 1,
  T: 2,
  U: 3,
  V: 4,
  W: 5,
  X: 6,
  Y: 7,
  Z: 8
};

const VOWELS = new Set(["A", "E", "I", "O", "U"]);
const MASTER_NUMBERS = new Set([11, 22, 33]);

const DEFAULT_CONFIG = {
  preserveMasterNumbers: true,
  preserveCompoundNumbersInDisplay: true
};

const NUMBER_MEANINGS = {
  1: {
    summary: "associated with initiative, self-direction, and independence.",
    detail: "Often read as a drive to begin, define, and act directly."
  },
  2: {
    summary: "associated with cooperation, sensitivity, and balance.",
    detail: "Often linked with mediation, responsiveness, and partnership."
  },
  3: {
    summary: "associated with expression, communication, and creativity.",
    detail: "Often linked with language, presentation, and social visibility."
  },
  4: {
    summary: "associated with structure, discipline, and steady work.",
    detail: "Often read as methodical, practical, and systems-oriented."
  },
  5: {
    summary: "associated with adaptability, change, and movement.",
    detail: "Often linked with experimentation, range, and flexibility."
  },
  6: {
    summary: "associated with harmony, care, and responsibility.",
    detail: "Often read as duty-focused, relational, and supportive."
  },
  7: {
    summary: "associated with analysis, inquiry, and inward focus.",
    detail: "Often linked with study, skepticism, and reflective depth."
  },
  8: {
    summary: "associated with management, ambition, and material force.",
    detail: "Often read as executive, strategic, and results-aware."
  },
  9: {
    summary: "associated with completion, perspective, and broad concern.",
    detail: "Often linked with synthesis, idealism, and collective awareness."
  },
  11: {
    summary: "associated with heightened intuition, inspiration, and tension.",
    detail: "A master number often interpreted as intensified perception and transmission."
  },
  22: {
    summary: "associated with scale, execution, and long-range construction.",
    detail: "A master number often read as practical vision applied at larger scope."
  },
  33: {
    summary: "associated with service, devotion, and amplified care.",
    detail: "A master number often interpreted as responsibility expressed through guidance."
  }
};

function reduceNumber(value, config = DEFAULT_CONFIG) {
  let current = value;

  while (current > 9) {
    if (config.preserveMasterNumbers && MASTER_NUMBERS.has(current)) {
      break;
    }

    current = String(current)
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }

  return current;
}

function normalizeName(fullName) {
  return fullName
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z\s'-]/g, "")
    .replace(/\s+/g, " ")
    .toUpperCase();
}

function lettersOnly(name) {
  return name.replace(/[^A-Z]/g, "");
}

function sumLetters(letters) {
  return letters.split("").reduce((sum, char) => sum + (PYTHAGOREAN_MAP[char] || 0), 0);
}

function getBirthdayNumber(date, config = DEFAULT_CONFIG) {
  const [, , rawDay] = date.split("-");
  return reduceNumber(Number(rawDay), config);
}

function buildMetric(label, rawValue, reducedValue, config) {
  const resolvedMeaning = NUMBER_MEANINGS[reducedValue] || NUMBER_MEANINGS[rawValue] || NUMBER_MEANINGS[9];
  const displayNumber =
    config.preserveCompoundNumbersInDisplay && rawValue !== reducedValue
      ? `${reducedValue} (${rawValue})`
      : String(reducedValue);

  return {
    label,
    rawNumber: rawValue,
    reducedNumber: reducedValue,
    displayNumber,
    meaning: `${label} ${reducedValue}: ${resolvedMeaning.summary}`,
    detail: resolvedMeaning.detail
  };
}

export function calculateNumerology(input, config = DEFAULT_CONFIG) {
  const normalizedName = normalizeName(input.fullName);
  const allLetters = lettersOnly(normalizedName);
  const vowels = allLetters
    .split("")
    .filter((char) => VOWELS.has(char))
    .join("");
  const consonants = allLetters
    .split("")
    .filter((char) => !VOWELS.has(char))
    .join("");

  const birthDateDigits = input.birthDate.replace(/-/g, "");
  const lifePathRaw = birthDateDigits.split("").reduce((sum, digit) => sum + Number(digit), 0);
  const expressionRaw = sumLetters(allLetters);
  const soulUrgeRaw = sumLetters(vowels);
  const personalityRaw = sumLetters(consonants);
  const birthdayRaw = Number(input.birthDate.split("-")[2]);

  const lifePathReduced = reduceNumber(lifePathRaw, config);
  const expressionReduced = reduceNumber(expressionRaw, config);
  const soulUrgeReduced = reduceNumber(soulUrgeRaw, config);
  const personalityReduced = reduceNumber(personalityRaw, config);
  const birthdayReduced = getBirthdayNumber(input.birthDate, config);

  return {
    normalizedName,
    metrics: {
      lifePath: buildMetric("Life Path", lifePathRaw, lifePathReduced, config),
      expression: buildMetric("Expression", expressionRaw, expressionReduced, config),
      soulUrge: buildMetric("Soul Urge", soulUrgeRaw, soulUrgeReduced, config),
      personality: buildMetric("Personality", personalityRaw, personalityReduced, config),
      birthday: buildMetric("Birthday", birthdayRaw, birthdayReduced, config)
    }
  };
}

export function getNumerologyConfig() {
  return {
    preserveMasterNumbers: process.env.NUMEROLOGY_PRESERVE_MASTER_NUMBERS !== "false",
    preserveCompoundNumbersInDisplay:
      process.env.NUMEROLOGY_PRESERVE_COMPOUNDS_IN_DISPLAY !== "false"
  };
}
