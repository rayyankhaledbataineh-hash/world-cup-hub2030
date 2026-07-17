// --- THEME TOGGLE (persisted) ---
const themeToggleBtn = document.getElementById("themeToggle");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

applyTheme(localStorage.getItem("theme") === "dark");

themeToggleBtn.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark-theme");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// --- COUNTDOWN TO KICKOFF (June 8, 2030) ---
const KICKOFF = new Date("2030-06-08T00:00:00");
const cdDays = document.getElementById("cd-days");
const cdHours = document.getElementById("cd-hours");
const cdMinutes = document.getElementById("cd-minutes");
const cdSeconds = document.getElementById("cd-seconds");

function updateCountdown() {
  const diff = KICKOFF.getTime() - Date.now();

  if (diff <= 0) {
    cdDays.textContent = "0";
    cdHours.textContent = "0";
    cdMinutes.textContent = "0";
    cdSeconds.textContent = "0";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  cdDays.textContent = Math.floor(totalSeconds / 86400);
  cdHours.textContent = Math.floor((totalSeconds % 86400) / 3600);
  cdMinutes.textContent = Math.floor((totalSeconds % 3600) / 60);
  cdSeconds.textContent = totalSeconds % 60;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --- HOST COUNTRIES & VENUES ---
const hostRegions = [
  {
    name: "Morocco",
    flagCode: "MA",
    cities: [
      { city: "Agadir", stadium: "Adrar Stadium", capacity: 46000 },
      { city: "Casablanca", stadium: "Hassan II Stadium", capacity: 115000 },
      { city: "Fez", stadium: "Fez Stadium", capacity: 55800 },
      { city: "Marrakesh", stadium: "Marrakesh Stadium", capacity: 45860 },
      { city: "Rabat", stadium: "Prince Moulay Abdellah Stadium", capacity: 69500 },
      { city: "Tangier", stadium: "Ibn Batouta Stadium", capacity: 75500 },
    ],
  },
  {
    name: "Portugal",
    flagCode: "PT",
    cities: [
      { city: "Lisbon", stadium: "Estádio da Luz", capacity: 68100 },
      { city: "Lisbon", stadium: "Estádio José Alvalade", capacity: 52095 },
      { city: "Porto", stadium: "Estádio do Dragão", capacity: 50033 },
    ],
  },
  {
    name: "Spain",
    flagCode: "ES",
    cities: [
      { city: "Barcelona", stadium: "Camp Nou", capacity: 105000 },
      { city: "Barcelona", stadium: "RCDE Stadium", capacity: 40500 },
      { city: "Bilbao", stadium: "San Mamés", capacity: 53331 },
      { city: "Las Palmas", stadium: "Estadio Gran Canaria", capacity: 44500 },
      { city: "Madrid", stadium: "Santiago Bernabéu", capacity: 83186 },
      { city: "Madrid", stadium: "Metropolitano Stadium", capacity: 70692 },
      { city: "San Sebastián", stadium: "Anoeta Stadium", capacity: 42300 },
      { city: "Seville", stadium: "Estadio de La Cartuja", capacity: 70000 },
      { city: "Valencia", stadium: "Nou Mestalla", capacity: 70044 },
      { city: "Vigo", stadium: "Balaídos Stadium", capacity: 44000 },
      { city: "Zaragoza", stadium: "Nueva Romareda", capacity: 43110 },
    ],
  },
  {
    name: "Centenary Matches",
    flagCode: null,
    flagOverride: "🎉",
    cities: [
      { city: "Montevideo, Uruguay", stadium: "Estadio Centenario", capacity: 62782 },
      { city: "Buenos Aires, Argentina", stadium: "Estadio Monumental", capacity: 100000 },
      { city: "Asunción, Paraguay", stadium: "Estadio Osvaldo Domínguez Dibb", capacity: 46000 },
    ],
  },
];

function flagEmoji(isoCode) {
  return isoCode
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

function formatCapacity(n) {
  return n.toLocaleString("en-US");
}

function mapsUrl(stadium, city) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${stadium}, ${city}`)}`;
}

const hostRegionsContainer = document.getElementById("hostRegions");

hostRegions.forEach((region) => {
  const card = document.createElement("div");
  card.className = "region-card";

  const flag = region.flagOverride || flagEmoji(region.flagCode);
  const cityCount = new Set(region.cities.map((c) => c.city)).size;

  card.innerHTML = `
    <h3><span class="region-flag">${flag}</span> ${region.name}</h3>
    <p class="region-meta">${region.cities.length} stadium${region.cities.length !== 1 ? "s" : ""} · ${cityCount} cit${cityCount !== 1 ? "ies" : "y"}</p>
    <ul>
      ${region.cities
        .map(
          (c) => `
        <li>
          <span class="venue-city">${c.city}</span>
          <span class="venue-name">
            <a href="${mapsUrl(c.stadium, c.city)}" target="_blank" rel="noopener noreferrer">${c.stadium} ↗</a>
            (${formatCapacity(c.capacity)})
          </span>
        </li>`
        )
        .join("")}
    </ul>
  `;

  hostRegionsContainer.appendChild(card);
});

// --- MATCH SCHEDULE (BRACKET PREVIEW) ---
const bracketContainer = document.getElementById("bracket");

const bracketRounds = [
  { label: "Round of 16", matchCount: 8 },
  { label: "Quarterfinals", matchCount: 4 },
  { label: "Semifinals", matchCount: 2 },
  { label: "Final — Jul 21", matchCount: 1 },
];

const MATCH_HTML = `<div class="bracket-match"><div class="bracket-team">TBD</div><div class="bracket-team">TBD</div></div>`;
const CHAMPION_HTML = `<div class="bracket-match bracket-champion"><div class="bracket-team">🏆 TBD</div></div>`;

bracketRounds.forEach((round, roundIndex) => {
  const roundEl = document.createElement("div");
  roundEl.className = "bracket-round";

  const isFinal = roundIndex === bracketRounds.length - 1;
  let matchesHtml;

  if (isFinal) {
    matchesHtml = CHAMPION_HTML;
  } else {
    // Pair matches up so CSS can draw a bracket connector spanning each pair.
    matchesHtml = Array.from({ length: round.matchCount / 2 })
      .map(() => `<div class="bracket-pair">${MATCH_HTML}${MATCH_HTML}</div>`)
      .join("");
  }

  roundEl.innerHTML = `
    <p class="bracket-round-label">${round.label}</p>
    <div class="bracket-matches">${matchesHtml}</div>
  `;

  bracketContainer.appendChild(roundEl);
});

// --- FOLLOW YOUR FAVORITE TEAM ---
const nationalTeams = [
  // The 48 nations that qualified for the 2026 World Cup (Canada/Mexico/USA).
  { name: "Algeria", code: "DZ" }, { name: "Argentina", code: "AR" },
  { name: "Australia", code: "AU" }, { name: "Austria", code: "AT" },
  { name: "Belgium", code: "BE" },
  { name: "Bosnia and Herzegovina", code: "BA" },
  { name: "Brazil", code: "BR" }, { name: "Cabo Verde", code: "CV" },
  { name: "Canada", code: "CA" }, { name: "Colombia", code: "CO" },
  { name: "Croatia", code: "HR" }, { name: "Curaçao", code: "CW" },
  { name: "Czechia", code: "CZ" }, { name: "DR Congo", code: "CD" },
  { name: "Ecuador", code: "EC" }, { name: "Egypt", code: "EG" },
  { name: "England", code: null, flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "France", code: "FR" }, { name: "Germany", code: "DE" },
  { name: "Ghana", code: "GH" }, { name: "Haiti", code: "HT" },
  { name: "Iran", code: "IR" }, { name: "Iraq", code: "IQ" },
  { name: "Ivory Coast", code: "CI" }, { name: "Japan", code: "JP" },
  { name: "Jordan", code: "JO" }, { name: "Mexico", code: "MX" },
  { name: "Morocco", code: "MA" }, { name: "Netherlands", code: "NL" },
  { name: "New Zealand", code: "NZ" }, { name: "Norway", code: "NO" },
  { name: "Panama", code: "PA" }, { name: "Paraguay", code: "PY" },
  { name: "Portugal", code: "PT" }, { name: "Qatar", code: "QA" },
  { name: "Saudi Arabia", code: "SA" },
  { name: "Scotland", code: null, flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { name: "Senegal", code: "SN" }, { name: "South Africa", code: "ZA" },
  { name: "South Korea", code: "KR" }, { name: "Spain", code: "ES" },
  { name: "Sweden", code: "SE" }, { name: "Switzerland", code: "CH" },
  { name: "Tunisia", code: "TN" }, { name: "Türkiye", code: "TR" },
  { name: "United States", code: "US" }, { name: "Uruguay", code: "UY" },
  { name: "Uzbekistan", code: "UZ" },
].sort((a, b) => a.name.localeCompare(b.name));

const FOLLOWED_KEY = "followedTeams";
const teamGrid = document.getElementById("teamGrid");
const teamSearch = document.getElementById("teamSearch");
const followedCountEl = document.getElementById("followedCount");
const myTeamsSection = document.getElementById("myTeams");
const myTeamsList = document.getElementById("myTeamsList");

function getFollowedTeams() {
  try {
    return JSON.parse(localStorage.getItem(FOLLOWED_KEY)) || [];
  } catch {
    return [];
  }
}

function setFollowedTeams(names) {
  localStorage.setItem(FOLLOWED_KEY, JSON.stringify(names));
}

function toggleFollow(name) {
  const followed = getFollowedTeams();
  const index = followed.indexOf(name);
  if (index === -1) {
    followed.push(name);
  } else {
    followed.splice(index, 1);
  }
  setFollowedTeams(followed);
  renderFollowState();
}

function renderFollowState() {
  const followed = getFollowedTeams();

  document.querySelectorAll(".star-button").forEach((btn) => {
    const isFollowed = followed.includes(btn.dataset.team);
    btn.classList.toggle("is-active", isFollowed);
    btn.setAttribute("aria-pressed", String(isFollowed));
    btn.textContent = isFollowed ? "★" : "☆";
  });

  followedCountEl.textContent = `${followed.length} team${followed.length === 1 ? "" : "s"} followed`;

  myTeamsSection.hidden = followed.length === 0;
  myTeamsList.innerHTML = followed
    .map((name) => `<span class="my-team-chip">${name}</span>`)
    .join("");
}

nationalTeams.forEach((team) => {
  const card = document.createElement("div");
  card.className = "team-card";
  card.dataset.name = team.name.toLowerCase();

  const flag = team.flag || flagEmoji(team.code);

  card.innerHTML = `
    <span class="team-card-info">
      <span class="team-flag">${flag}</span>
      <span class="team-name">${team.name}</span>
    </span>
    <button class="star-button" type="button" data-team="${team.name}" aria-label="Follow ${team.name}" aria-pressed="false">☆</button>
  `;

  teamGrid.appendChild(card);
});

teamGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".star-button");
  if (!button) return;
  toggleFollow(button.dataset.team);
});

teamSearch.addEventListener("input", () => {
  const query = teamSearch.value.trim().toLowerCase();
  document.querySelectorAll(".team-card").forEach((card) => {
    card.classList.toggle("is-hidden", !card.dataset.name.includes(query));
  });
});

renderFollowState();

// --- STAY UPDATED / RSVP FORM ---
const rsvpForm = document.getElementById("rsvpForm");
const participantList = document.getElementById("participantList");
const rsvpCountSpan = document.getElementById("rsvpCount");
const rsvpModal = document.getElementById("rsvpModal");
const modalMessage = document.getElementById("modalMessage");
const modalSubMessage = document.getElementById("modalSubMessage");
const modalTrophy = document.getElementById("modalTrophy");

let rsvpCount = participantList.getElementsByTagName("li").length;
let modalTimer = null;
updateRsvpCount();

rsvpForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const teamInput = document.getElementById("teamInput");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const team = teamInput.value.trim();

  let isValid = true;

  [nameInput, emailInput, teamInput].forEach(function (input) {
    input.classList.remove("invalid-input");
  });

  if (!name) {
    nameInput.classList.add("invalid-input");
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    emailInput.classList.add("invalid-input");
    isValid = false;
  }

  if (!team) {
    teamInput.classList.add("invalid-input");
    isValid = false;
  }

  if (!isValid) return;

  const newEntry = document.createElement("li");
  newEntry.innerHTML = `${name} <span class="team-tag">${team}</span>`;
  participantList.appendChild(newEntry);

  rsvpCount++;
  updateRsvpCount();

  nameInput.value = "";
  emailInput.value = "";
  teamInput.value = "";

  showModal(name, team);
});

function showModal(name, team) {
  modalMessage.textContent = `You're in, ${name}! 🏆`;
  modalSubMessage.textContent = `Cheering for ${team}? We'll keep you posted as 2030 details drop.`;

  modalTrophy.classList.remove("spin");
  void modalTrophy.offsetWidth; // force reflow to restart animation
  modalTrophy.classList.add("spin");

  rsvpModal.classList.add("active");

  if (modalTimer) clearTimeout(modalTimer);

  modalTimer = setTimeout(function () {
    rsvpModal.classList.remove("active");
    modalTrophy.classList.remove("spin");
  }, 5000);
}

function updateRsvpCount() {
  rsvpCountSpan.textContent = rsvpCount;
}
