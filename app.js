const INTERNSHIPS = [
  {
    id: "int-101",
    role: "Frontend Developer Intern",
    company: "BrightWave Labs",
    domain: "Frontend",
    location: "Remote",
    duration: "3 Months",
    stipend: "$600 / mo",
    summary: "Build responsive UI components with semantic HTML, modern CSS, and accessible interactions.",
    applyUrl: "#apply-int-101"
  },
  {
    id: "int-102",
    role: "Backend API Intern",
    company: "CloudLedger Systems",
    domain: "Backend",
    location: "Bengaluru / Hybrid",
    duration: "6 Months",
    stipend: "$750 / mo",
    summary: "Assist in designing REST endpoints, writing unit tests, and improving query performance.",
    applyUrl: "#apply-int-102"
  },
  {
    id: "int-103",
    role: "Data Analytics Intern",
    company: "MetricPulse",
    domain: "Data",
    location: "Remote",
    duration: "3 Months",
    stipend: "$550 / mo",
    summary: "Clean datasets, build summary reports, and track product engagement metrics.",
    applyUrl: "#apply-int-103"
  },
  {
    id: "int-104",
    role: "UI/UX Design Intern",
    company: "CraftGrid Studio",
    domain: "Design",
    location: "Chennai / Remote",
    duration: "4 Months",
    stipend: "$500 / mo",
    summary: "Create wireframes, design tokens, and accessible prototypes for web applications.",
    applyUrl: "#apply-int-104"
  },
  {
    id: "int-105",
    role: "Web Accessibility Intern",
    company: "InclusiveWeb Co.",
    domain: "Frontend",
    location: "Remote",
    duration: "3 Months",
    stipend: "$650 / mo",
    summary: "Audit interfaces for keyboard navigation, screen reader support, and color contrast.",
    applyUrl: "#apply-int-105"
  },
  {
    id: "int-106",
    role: "Junior Data Engineer Intern",
    company: "StreamLine Data",
    domain: "Data",
    location: "Hyderabad / Hybrid",
    duration: "6 Months",
    stipend: "$800 / mo",
    summary: "Support data ingestion pipelines, schema validation, and documentation.",
    applyUrl: "#apply-int-106"
  }
];

const state = {
  search: "",
  domain: "all",
  hasError: false
};

const searchInput = document.getElementById("search-input");
const domainSelect = document.getElementById("domain-select");
const resetBtn = document.getElementById("reset-btn");
const simulateErrorBtn = document.getElementById("simulate-error-btn");
const cardsGrid = document.getElementById("cards-grid");
const resultsCount = document.getElementById("results-count");
const statusBanner = document.getElementById("status-banner");

function createInternshipCard(item) {
  const article = document.createElement("article");
  article.className = "card";
  article.setAttribute("aria-labelledby", `title-${item.id}`);

  article.innerHTML = `
    <div>
      <div class="card-top">
        <div>
          <p class="company">${escapeHtml(item.company)}</p>
          <h2 id="title-${escapeHtml(item.id)}" class="card-title">${escapeHtml(item.role)}</h2>
        </div>
        <span class="badge">${escapeHtml(item.domain)}</span>
      </div>
      <p class="meta">
        <span>Location: ${escapeHtml(item.location)}</span>
        <span>Duration: ${escapeHtml(item.duration)}</span>
      </p>
      <p class="description">${escapeHtml(item.summary)}</p>
    </div>
    <div class="card-footer">
      <span class="stipend">${escapeHtml(item.stipend)}</span>
      <a class="apply-link" href="${escapeHtml(item.applyUrl)}">
        View details <span class="visually-hidden">for ${escapeHtml(item.role)}</span>
      </a>
    </div>
  `;

  return article;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getFilteredInternships() {
  const query = state.search.trim().toLowerCase();

  return INTERNSHIPS.filter((item) => {
    const matchesDomain = state.domain === "all" || item.domain === state.domain;
    const matchesSearch =
      !query ||
      item.role.toLowerCase().includes(query) ||
      item.company.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.domain.toLowerCase().includes(query);

    return matchesDomain && matchesSearch;
  });
}

function render() {
  cardsGrid.innerHTML = "";

  if (state.hasError) {
    statusBanner.className = "status-banner status-error";
    statusBanner.innerHTML = `
      <strong>Unable to load internship records.</strong>
      <span>Please check your connection or click Reset to try again.</span>
    `;
    statusBanner.classList.remove("hidden");
    resultsCount.textContent = "0 internships shown due to an error.";
    return;
  }

  statusBanner.classList.add("hidden");
  statusBanner.textContent = "";

  const matches = getFilteredInternships();
  resultsCount.textContent =
    matches.length === 1
      ? "Showing 1 internship"
      : `Showing ${matches.length} internships`;

  if (matches.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    emptyBox.innerHTML = `
      <h2>No matching internships found</h2>
      <p>Try clearing your search term or selecting a different domain.</p>
      <button type="button" id="empty-reset-btn" class="btn btn-primary">Clear filters</button>
    `;
    cardsGrid.appendChild(emptyBox);

    document.getElementById("empty-reset-btn").addEventListener("click", resetFilters);
    return;
  }

  const fragment = document.createDocumentFragment();
  matches.forEach((item) => {
    fragment.appendChild(createInternshipCard(item));
  });
  cardsGrid.appendChild(fragment);
}

function resetFilters() {
  state.search = "";
  state.domain = "all";
  state.hasError = false;
  searchInput.value = "";
  domainSelect.value = "all";
  render();
  searchInput.focus();
}

searchInput.addEventListener("input", (event) => {
  state.hasError = false;
  state.search = event.target.value;
  render();
});

domainSelect.addEventListener("change", (event) => {
  state.hasError = false;
  state.domain = event.target.value;
  render();
});

resetBtn.addEventListener("click", resetFilters);

simulateErrorBtn.addEventListener("click", () => {
  state.hasError = !state.hasError;
  render();
});

render();
