const form = document.querySelector("#numerology-form");
const statusEl = document.querySelector("#form-status");
const resultsSection = document.querySelector("#results");
const resultsGrid = document.querySelector("#results-grid");
const template = document.querySelector("#result-card-template");
const resultsName = document.querySelector("#results-name");
const resultsMeta = document.querySelector("#results-meta");

const metricsOrder = [
  { key: "lifePath", label: "Life Path" },
  { key: "expression", label: "Expression" },
  { key: "soulUrge", label: "Soul Urge" },
  { key: "personality", label: "Personality" },
  { key: "birthday", label: "Birthday" }
];

function setStatus(message, state = "") {
  statusEl.textContent = message;
  statusEl.dataset.state = state;
}

function createResultCard(metric) {
  const fragment = template.content.cloneNode(true);
  fragment.querySelector(".result-label").textContent = metric.label;
  fragment.querySelector(".result-number").textContent = metric.displayNumber;
  fragment.querySelector(".result-meaning").textContent = metric.meaning;
  fragment.querySelector(".result-detail").textContent = metric.detail;
  return fragment;
}

function renderResults(payload) {
  resultsName.textContent = payload.profile.fullName;
  resultsMeta.textContent = payload.storage.saved
    ? "Submission saved for future updates."
    : "Profile generated without persistent storage.";

  resultsGrid.innerHTML = "";
  for (const metricDef of metricsOrder) {
    const metric = payload.metrics[metricDef.key];
    resultsGrid.append(createResultCard({ ...metric, label: metricDef.label }));
  }

  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleSubmit(event) {
  event.preventDefault();

  setStatus("Generating your profile...");

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to generate profile.");
    }

    renderResults(data);
    setStatus("Profile generated successfully.", "success");
  } catch (error) {
    setStatus(error.message || "Something went wrong.", "error");
  }
}

form.addEventListener("submit", handleSubmit);
