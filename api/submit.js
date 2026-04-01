import { calculateNumerology, getNumerologyConfig } from "../lib/numerology.js";
import { storeSubmission } from "../lib/storage.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimValue(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validatePayload(payload) {
  const fullName = trimValue(payload.fullName);
  const email = trimValue(payload.email).toLowerCase();
  const birthDate = trimValue(payload.birthDate);
  const birthTime = trimValue(payload.birthTime);
  const birthLocation = trimValue(payload.birthLocation);

  if (!fullName) {
    return { error: "Full name is required." };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { error: "A valid email is required." };
  }

  if (!birthDate) {
    return { error: "Birth date is required." };
  }

  if (!birthLocation) {
    return { error: "Birth location is required." };
  }

  return {
    value: {
      fullName: fullName.replace(/\s+/g, " "),
      email,
      birthDate,
      birthTime: birthTime || null,
      birthLocation
    }
  };
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const validation = validatePayload(request.body || {});

  if (validation.error) {
    return response.status(400).json({ error: validation.error });
  }

  const profile = validation.value;
  const numerology = calculateNumerology(profile, getNumerologyConfig());

  const storage = await storeSubmission({
    full_name: profile.fullName,
    email: profile.email,
    birth_date: profile.birthDate,
    birth_time_nullable: profile.birthTime,
    birth_location: profile.birthLocation,
    life_path_number: numerology.metrics.lifePath.reducedNumber,
    birthday_number: numerology.metrics.birthday.reducedNumber,
    expression_number: numerology.metrics.expression.reducedNumber,
    soul_urge_number: numerology.metrics.soulUrge.reducedNumber,
    personality_number: numerology.metrics.personality.reducedNumber,
    source: "web",
    consent_version: "tier1-v1"
  });

  return response.status(200).json({
    profile: {
      fullName: profile.fullName,
      birthDate: profile.birthDate,
      birthTime: profile.birthTime,
      birthLocation: profile.birthLocation
    },
    metrics: numerology.metrics,
    storage
  });
}
