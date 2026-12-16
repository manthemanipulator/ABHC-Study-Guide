/* ABHC (E-7) Exam Study Guide — Client-Side App Engine (Zero Backend, Zero PII) */
(() => {
  "use strict";

  const APP_VERSION = "2026.12.15";
  const STORAGE_KEY = "abhc_e7_study_guide_v1";
  const TOPICS = window.ABHC_TOPICS || [];
  const BIB = window.ABHC_BIB || [];
  const QUESTIONS = window.ABHC_QUESTIONS || [];
  const FLASHCARDS = window.ABHC_FLASHCARDS || [];
  const CHEATSHEETS = window.ABHC_CHEATSHEETS || [];
  const WHATS_NEW = window.ABHC_WHATS_NEW || [];
  const JERSEYS = window.FLIGHT_DECK_JERSEYS || [];

  const defaultState = () => ({
    theme: "system",
    seenWelcome: false,
    lastSeenVersion: null,
    examDate: "2027-01-21",
    // Candidate enters their own NSIPS percentiles (0–99 or null) — stays strictly in their browser
    percentiles: {
      "flight-ops": null,
      "aircraft-handling": null,
      "firefighting-afloat": null,
      "aircraft-rescue": null,
      "aircraft-salvage": null,
      "shore-air-terminal": null,
      "mmm-safety": null
    },
    bibReviewed: {},
    knownCards: {},
    quizStats: {
      answered: 0,
      correct: 0,
      byTopic: {},
      missedIds: []
    }
  });

  let state = loadState();
  let currentView = "dashboard";

  // Ephemeral Quiz State
  let quiz = {
    active: false,
    pool: [],
    index: 0,
    selected: null,
    results: [],
    topicFilter: "all",
    mode: "weighted",
    count: 15
  };

  // Ephemeral Flashcard State
  let fc = {
    topicFilter: "all",
    deckFilter: "all", // all | review | known
    index: 0,
    flipped: false
  };

  // Ephemeral Bib Filter
  let bibFilter = {
    status: "all",
    query: ""
  };

  // Ephemeral Cheat Sheet Filter
  let csFilter = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        percentiles: { ...defaultState().percentiles, ...(parsed.percentiles || {}) },
        quizStats: { ...defaultState().quizStats, ...(parsed.quizStats || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function getTopic(id) {
    return TOPICS.find(t => t.id === id) || { id, name: id, shortName: id, examQuestions: 0 };
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function daysUntilExam() {
    const target = new Date(state.examDate + "T08:00:00");
    if (isNaN(target.getTime())) return null;
    const now = new Date();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return diff;
  }

  function topicAccuracy(topicId) {
    const s = state.quizStats.byTopic[topicId];
    if (!s || !s.answered) return null;
    return Math.round((s.correct / s.answered) * 100);
  }

  function topicWeight(topicId) {
    const p = state.percentiles[topicId];
    if (p === null || p === undefined || p === "") return 1;
    const num = Math.max(1, Math.min(99, Number(p)));
    // Lower percentile => higher study weight (up to ~4x)
    return Math.max(1, Math.round((100 - num) / 22));
  }

  function hasProfileData() {
    return TOPICS.some(t => state.percentiles[t.id] !== null && state.percentiles[t.id] !== undefined && state.percentiles[t.id] !== "");
  }

  function priorityTopics() {
    return [...TOPICS]
      .map(t => ({
        ...t,
        pct: state.percentiles[t.id],
        acc: topicAccuracy(t.id),
        weight: topicWeight(t.id)
      }))
      .sort((a, b) => {
        const ap = a.pct !== null ? a.pct : 50;
        const bp = b.pct !== null ? b.pct : 50;
        if (ap !== bp) return ap - bp;
        return b.examQuestions - a.examQuestions;
      });
  }

  function resolvedTheme() {
    if (state.theme === "light" || state.theme === "dark") return state.theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function applyTheme() {
    const active = resolvedTheme();
    document.documentElement.setAttribute("data-theme", active);
    const label = active === "dark" ? "Toggle Light Mode" : "Toggle Dark Mode";
    const icon = active === "dark" ? "☀" : "☾";
    const btn = document.getElementById("themeToggle");
    if (btn) btn.innerHTML = `<span id="themeIcon">${icon}</span> ${label}`;
    const mbtn = document.getElementById("mobileThemeToggle");
    if (mbtn) mbtn.textContent = icon;
  }

  function navigate(view) {
    currentView = view;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    document.getElementById("sidebar")?.classList.remove("open");
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCurrentView() {
    switch (currentView) {
      case "dashboard": return renderDashboard();
      case "quiz": return renderQuiz();
      case "flashcards": return renderFlashcards();
      case "cheatsheets": return renderCheatsheets();
      case "bib": return renderBib();
      case "profile": return renderProfile();
      case "whats-new": return renderWhatsNew();
    }
  }

  // ===================== DASHBOARD =====================
  function renderDashboard() {
    const el = document.getElementById("view-dashboard");
    const days = daysUntilExam();
    const overallAcc = state.quizStats.answered
      ? Math.round((state.quizStats.correct / state.quizStats.answered) * 100)
      : 0;
    const bibDone = BIB.filter(b => state.bibReviewed[b.id]).length;
    const pendingCount = BIB.filter(b => b.status === "pending").length;
    const missingCount = BIB.filter(b => b.status === "missing").length;
    const knownCount = FLASHCARDS.filter(c => state.knownCards[c.id]).length;
    const prioritized = priorityTopics();

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>ABHC (E-7) Exam Study Guide</h1>
          <p>Aligned to the <strong>January 2027 E-7 Bibliography</strong> · 22 Official References · 175-Question Blueprint</p>
        </div>
        <div class="row">
          <button class="btn btn-primary" data-action="quick-quiz-weighted">Start Priority Quiz</button>
          <button class="btn" data-go="profile">Calibrate My Profile</button>
        </div>
      </div>

      ${pendingCount === 0 && missingCount === 0 ? `
        <div class="banner banner-sky" style="background:var(--green-soft); border-color:rgba(34,197,94,0.38);">
          <div>✅</div>
          <div>
            <strong>Bibliography Complete:</strong> All <strong>${BIB.length} of ${BIB.length}</strong> January 2027 E-7 references are verified current in the archive.
            <a href="#" data-go="bib">Open Bib Tracker →</a>
          </div>
        </div>
      ` : `
        <div class="banner banner-amber">
          <div>⚠</div>
          <div>
            <strong>Manual Status Alert:</strong>
            ${pendingCount > 0 ? `<strong>${pendingCount} pending update${pendingCount === 1 ? "" : "s"}</strong>${missingCount > 0 ? " and " : ""}` : ""}${missingCount > 0 ? `<strong>${missingCount} missing from local archive</strong>` : ""}.
            <a href="#" data-go="bib">Open Bib Tracker →</a>
          </div>
        </div>
      `}

      <div class="grid-4 mt-2">
        <div class="card">
          <div class="stat-label">Exam Countdown</div>
          <div class="stat-value">${days !== null ? (days >= 0 ? days : "Past") : "—"}</div>
          <div class="xs muted">${days !== null && days >= 0 ? `Days until ${escapeHtml(state.examDate)}` : "Update date in My Profile"}</div>
        </div>
        <div class="card">
          <div class="stat-label">Quiz Accuracy</div>
          <div class="stat-value">${state.quizStats.answered ? overallAcc + "%" : "—"}</div>
          <div class="xs muted">${state.quizStats.correct}/${state.quizStats.answered} answered · ${state.quizStats.missedIds.length} to review</div>
        </div>
        <div class="card">
          <div class="stat-label">Flashcards Known</div>
          <div class="stat-value">${knownCount}/${FLASHCARDS.length}</div>
          <div class="xs muted">${Math.round((knownCount / Math.max(1, FLASHCARDS.length)) * 100)}% active recall mastery</div>
        </div>
        <div class="card">
          <div class="stat-label">Bib Checklist</div>
          <div class="stat-value">${bibDone}/${BIB.length}</div>
          <div class="xs muted">Reviewed locally in your browser</div>
        </div>
      </div>

      ${!hasProfileData() ? `
        <div class="banner banner-sky mt-2">
          <div>🎯</div>
          <div>
            <strong>Personalize Your Study Weighting (Private &amp; Local):</strong>
            Enter your own 7 topic percentiles from your NSIPS Profile Sheet in <a href="#" data-go="profile">My Profile</a> so quizzes automatically focus on your weak areas. Zero data is uploaded or shared.
          </div>
        </div>
      ` : ""}

      <div class="card mt-2">
        <div class="row-between">
          <h2>Exam Blueprint &amp; Topic Priority</h2>
          <span class="xs muted">${hasProfileData() ? "Sorted by your entered profile percentiles" : "Sorted by exam question weight"}</span>
        </div>
        <div class="stack mt-1">
          ${prioritized.map(t => {
            const pctBadge = t.pct !== null
              ? `<span class="badge ${t.pct < 30 ? "badge-red" : t.pct < 50 ? "badge-amber" : "badge-green"}">${t.pct}th %ile</span>`
              : `<span class="badge badge-neutral">No profile %ile</span>`;
            const barColor = t.acc === null ? "bar-sky" : t.acc >= 75 ? "bar-green" : t.acc >= 50 ? "bar-amber" : "bar-red";
            const share = Math.round((t.examQuestions / 175) * 100);
            return `
              <div class="topic-row">
                <div>
                  <div class="topic-title">${escapeHtml(t.name)}</div>
                  <div class="xs muted">~${t.examQuestions} Qs (${share}% of 175-Q exam)</div>
                </div>
                <div class="row">${pctBadge}</div>
                <div>
                  <div class="row-between xs muted" style="margin-bottom:4px;">
                    <span>Quiz Mastery</span>
                    <span>${t.acc !== null ? t.acc + "%" : "Not tested yet"}</span>
                  </div>
                  <div class="progress"><span class="${barColor}" style="width:${t.acc ?? 0}%"></span></div>
                </div>
                <button class="btn btn-sm" data-quiz-topic="${t.id}">Drill Topic</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="grid-2 mt-2">
        <div class="card-flat">
          <h3>Think Like a Chief (E-7 Focus)</h3>
          <ul class="cs-list muted">
            <li>Prioritize <strong>safety, command-and-control, and risk management</strong> over isolated trivia.</li>
            <li>Know <strong>who has authority</strong> (Air Boss vs. Handler, Safety/AMB, single crane signalman).</li>
            <li>Enforce <strong>honest 3-M reporting</strong>, spot checks, and pre-use inspections—never shortcuts.</li>
            <li>Use the <strong>Quick Ref</strong> tab for fast daily review before watch or duty.</li>
          </ul>
        </div>
        <div class="card-flat">
          <h3>Sharing With Other E-7 Candidates</h3>
          <p class="small muted">This app is built for <strong>GitHub Pages</strong> with zero backend, zero logins, and zero personal data embedded. Share your repo URL so every eligible ABH1 can track their own profile percentiles and progress privately in their own browser.</p>
          <div class="row mt-1">
            <button class="btn btn-sm" data-go="flashcards">Open Flashcards</button>
            <button class="btn btn-sm" data-go="cheatsheets">Open Quick Ref</button>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-go]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        navigate(btn.dataset.go);
      });
    });
    el.querySelector("[data-action='quick-quiz-weighted']")?.addEventListener("click", () => {
      quiz.topicFilter = "all";
      quiz.mode = hasProfileData() ? "weighted" : "all";
      quiz.count = 15;
      startQuiz();
      navigate("quiz");
    });
    el.querySelectorAll("[data-quiz-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        quiz.topicFilter = btn.dataset.quizTopic;
        quiz.mode = "all";
        quiz.count = 10;
        startQuiz();
        navigate("quiz");
      });
    });
  }

  // ===================== QUIZ =====================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuizPool() {
    let candidates = [...QUESTIONS];
    if (quiz.topicFilter !== "all") {
      candidates = candidates.filter(q => q.topic === quiz.topicFilter);
    }
    if (quiz.mode === "missed") {
      const missedSet = new Set(state.quizStats.missedIds);
      candidates = candidates.filter(q => missedSet.has(q.id));
    } else if (quiz.mode === "weak" && hasProfileData()) {
      const weakSet = new Set(TOPICS.filter(t => (state.percentiles[t.id] ?? 100) < 45).map(t => t.id));
      const filtered = candidates.filter(q => weakSet.has(q.topic));
      if (filtered.length) candidates = filtered;
    }

    if (quiz.mode === "weighted" && hasProfileData() && quiz.topicFilter === "all") {
      // Weighted sampling without replacement based on topic priority
      const weighted = [];
      candidates.forEach(q => {
        const w = topicWeight(q.topic);
        weighted.push({ q, score: Math.random() ** (1 / w) });
      });
      weighted.sort((a, b) => b.score - a.score);
      candidates = weighted.map(x => x.q);
    } else {
      candidates = shuffle(candidates);
    }

    if (quiz.count !== "all") {
      candidates = candidates.slice(0, Number(quiz.count));
    }
    // Shuffle option order per question so answer positions cannot be memorized
    return candidates.map(q => {
      const idxs = shuffle([0, 1, 2, 3]);
      return {
        ...q,
        options: idxs.map(i => q.options[i]),
        answer: idxs.indexOf(q.answer)
      };
    });
  }

  function startQuiz() {
    quiz.pool = buildQuizPool();
    quiz.index = 0;
    quiz.selected = null;
    quiz.results = [];
    quiz.active = quiz.pool.length > 0;
  }

  function answerQuestion(idx) {
    if (quiz.selected !== null) return;
    const q = quiz.pool[quiz.index];
    quiz.selected = idx;
    const isCorrect = idx === q.answer;
    quiz.results.push({ id: q.id, topic: q.topic, selected: idx, correct: isCorrect });

    // Update persistent stats
    state.quizStats.answered += 1;
    if (isCorrect) state.quizStats.correct += 1;
    if (!state.quizStats.byTopic[q.topic]) {
      state.quizStats.byTopic[q.topic] = { answered: 0, correct: 0 };
    }
    state.quizStats.byTopic[q.topic].answered += 1;
    if (isCorrect) {
      state.quizStats.byTopic[q.topic].correct += 1;
      state.quizStats.missedIds = state.quizStats.missedIds.filter(id => id !== q.id);
    } else if (!state.quizStats.missedIds.includes(q.id)) {
      state.quizStats.missedIds.push(q.id);
    }
    saveState();
    renderQuiz();
  }

  function renderQuiz() {
    const el = document.getElementById("view-quiz");

    if (!quiz.active) {
      el.innerHTML = `
        <div class="page-header">
          <div>
            <h1>Practice Quiz</h1>
            <p>${QUESTIONS.length} original E-7 supervisory &amp; technical questions with manual citations</p>
          </div>
        </div>

        <div class="card stack">
          <h2>Configure Quiz Session</h2>
          <div class="grid-3">
            <label class="stack xs muted" style="gap:6px;">
              Topic Filter
              <select id="qTopic">
                <option value="all" ${quiz.topicFilter === "all" ? "selected" : ""}>All 7 Exam Topics (${QUESTIONS.length})</option>
                ${TOPICS.map(t => `<option value="${t.id}" ${quiz.topicFilter === t.id ? "selected" : ""}>${escapeHtml(t.shortName)} (${QUESTIONS.filter(q => q.topic === t.id).length})</option>`).join("")}
              </select>
            </label>
            <label class="stack xs muted" style="gap:6px;">
              Study Mode
              <select id="qMode">
                <option value="weighted" ${quiz.mode === "weighted" ? "selected" : ""}>Weighted by My Profile</option>
                <option value="all" ${quiz.mode === "all" ? "selected" : ""}>Balanced Random</option>
                <option value="weak" ${quiz.mode === "weak" ? "selected" : ""}>Weak Areas Only (&lt;45th %ile)</option>
                <option value="missed" ${quiz.mode === "missed" ? "selected" : ""}>Missed Questions (${state.quizStats.missedIds.length})</option>
              </select>
            </label>
            <label class="stack xs muted" style="gap:6px;">
              Question Count
              <select id="qCount">
                <option value="10" ${String(quiz.count) === "10" ? "selected" : ""}>10 Questions</option>
                <option value="15" ${String(quiz.count) === "15" ? "selected" : ""}>15 Questions</option>
                <option value="25" ${String(quiz.count) === "25" ? "selected" : ""}>25 Questions</option>
                <option value="50" ${String(quiz.count) === "50" ? "selected" : ""}>50 Questions</option>
                <option value="175" ${String(quiz.count) === "175" ? "selected" : ""}>175 Questions (Full Mock Exam)</option>
                <option value="all" ${String(quiz.count) === "all" ? "selected" : ""}>All Matching (up to 350)</option>
              </select>
            </label>
          </div>
          <div class="row mt-1">
            <button class="btn btn-primary" id="startQuizBtn">Start Quiz</button>
            ${quiz.mode === "missed" && state.quizStats.missedIds.length === 0 ? `<span class="xs muted">No missed questions saved yet — great job!</span>` : ""}
          </div>
        </div>
      `;
      el.querySelector("#qTopic").addEventListener("change", e => quiz.topicFilter = e.target.value);
      el.querySelector("#qMode").addEventListener("change", e => { quiz.mode = e.target.value; renderQuiz(); });
      el.querySelector("#qCount").addEventListener("change", e => quiz.count = e.target.value);
      el.querySelector("#startQuizBtn").addEventListener("click", () => {
        startQuiz();
        if (!quiz.pool.length) {
          alert("No questions match that filter yet (for example, 0 missed questions). Try switching Study Mode.");
          return;
        }
        renderQuiz();
      });
      return;
    }

    // Quiz Summary Screen
    if (quiz.index >= quiz.pool.length) {
      const correct = quiz.results.filter(r => r.correct).length;
      const total = quiz.results.length;
      const pct = Math.round((correct / Math.max(1, total)) * 100);
      const breakdown = {};
      quiz.results.forEach(r => {
        if (!breakdown[r.topic]) breakdown[r.topic] = { c: 0, t: 0 };
        breakdown[r.topic].t += 1;
        if (r.correct) breakdown[r.topic].c += 1;
      });
      el.innerHTML = `
        <div class="page-header">
          <div>
            <h1>Quiz Complete</h1>
            <p>Results saved locally to your browser</p>
          </div>
        </div>
        <div class="card">
          <div class="row-between">
            <div>
              <div class="stat-label">Session Score</div>
              <div class="stat-value">${correct} / ${total} (${pct}%)</div>
            </div>
            <span class="badge ${pct >= 75 ? "badge-green" : pct >= 55 ? "badge-amber" : "badge-red"}">
              ${pct >= 75 ? "Solid Readiness" : pct >= 55 ? "Keep Drilling" : "Focus Review Needed"}
            </span>
          </div>
          <div class="stack mt-2">
            ${Object.entries(breakdown).map(([tid, d]) => {
              const t = getTopic(tid);
              const tp = Math.round((d.c / d.t) * 100);
              return `
                <div class="row-between small">
                  <span>${escapeHtml(t.name)}</span>
                  <strong>${d.c}/${d.t} (${tp}%)</strong>
                </div>
                <div class="progress"><span class="${tp >= 75 ? "bar-green" : tp >= 50 ? "bar-amber" : "bar-red"}" style="width:${tp}%"></span></div>
              `;
            }).join("")}
          </div>
          <div class="row mt-3">
            <button class="btn btn-primary" id="newQuizBtn">New Quiz Setup</button>
            <button class="btn" id="retryMissedBtn" ${state.quizStats.missedIds.length ? "" : "disabled"}>Review Missed (${state.quizStats.missedIds.length})</button>
            <button class="btn btn-ghost" data-go="dashboard">Back to Dashboard</button>
          </div>
        </div>
      `;
      el.querySelector("#newQuizBtn").addEventListener("click", () => { quiz.active = false; renderQuiz(); });
      el.querySelector("#retryMissedBtn").addEventListener("click", () => {
        quiz.topicFilter = "all";
        quiz.mode = "missed";
        quiz.count = "all";
        startQuiz();
        renderQuiz();
      });
      el.querySelector("[data-go='dashboard']").addEventListener("click", () => navigate("dashboard"));
      return;
    }

    // Active Question Screen
    const q = quiz.pool[quiz.index];
    const topic = getTopic(q.topic);
    const pct = Math.round(((quiz.index) / quiz.pool.length) * 100);
    const letters = ["A", "B", "C", "D"];

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Question ${quiz.index + 1} of ${quiz.pool.length}</h1>
          <p>${escapeHtml(topic.name)}</p>
        </div>
        <button class="btn btn-sm btn-ghost" id="endQuizBtn">End Session</button>
      </div>

      <div class="progress"><span class="bar-gold" style="width:${pct}%"></span></div>

      <div class="card mt-2">
        <div class="row" style="margin-bottom:10px;">
          <span class="badge badge-gold">${escapeHtml(topic.shortName)}</span>
          <span class="badge badge-sky">${escapeHtml(q.level || "E-7")}</span>
          ${q.pendingRev ? `<span class="badge badge-amber">⚠ Verify vs. updated NSTM rev</span>` : ""}
        </div>

        <h2 style="font-size:1.18rem; line-height:1.45; margin-bottom:6px;">${escapeHtml(q.question)}</h2>

        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = "option-btn";
            if (quiz.selected !== null) {
              if (idx === q.answer) cls += " correct";
              else if (idx === quiz.selected) cls += " incorrect";
            }
            return `
              <button class="${cls}" data-opt="${idx}" ${quiz.selected !== null ? "disabled" : ""}>
                <span class="option-key">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${quiz.selected !== null ? `
          <div class="rationale-box">
            <div class="row" style="margin-bottom:6px;">
              <strong style="color:${quiz.selected === q.answer ? "var(--green)" : "var(--red)"};">
                ${quiz.selected === q.answer ? "✓ Correct" : "✗ Not Quite"}
              </strong>
              <span class="badge badge-neutral">${escapeHtml(q.ref)}</span>
            </div>
            <p class="small" style="margin:0;">${escapeHtml(q.rationale)}</p>
          </div>
          <div class="row-between mt-2">
            <span class="xs muted">Tip: Press Enter for next question</span>
            <button class="btn btn-primary" id="nextQBtn">${quiz.index + 1 < quiz.pool.length ? "Next Question →" : "View Results"}</button>
          </div>
        ` : `<div class="xs muted">Tip: Keys 1–4 select an answer</div>`}
      </div>
    `;

    el.querySelector("#endQuizBtn").addEventListener("click", () => { quiz.active = false; renderQuiz(); });
    el.querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => answerQuestion(Number(btn.dataset.opt)));
    });
    el.querySelector("#nextQBtn")?.addEventListener("click", () => {
      quiz.index += 1;
      quiz.selected = null;
      renderQuiz();
    });
  }

  // ===================== FLASHCARDS =====================
  function filteredCards() {
    return FLASHCARDS.filter(c => {
      if (fc.topicFilter !== "all" && c.topic !== fc.topicFilter) return false;
      const isKnown = !!state.knownCards[c.id];
      if (fc.deckFilter === "known" && !isKnown) return false;
      if (fc.deckFilter === "review" && isKnown) return false;
      return true;
    });
  }

  function renderFlashcards() {
    const el = document.getElementById("view-flashcards");
    const deck = filteredCards();
    if (fc.index >= deck.length) fc.index = 0;
    const card = deck[fc.index];
    const knownTotal = FLASHCARDS.filter(c => state.knownCards[c.id]).length;

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Flashcards</h1>
          <p>Active recall deck · ${knownTotal}/${FLASHCARDS.length} marked Known</p>
        </div>
        <div class="row">
          <select id="fcTopic">
            <option value="all" ${fc.topicFilter === "all" ? "selected" : ""}>All Topics</option>
            ${TOPICS.map(t => `<option value="${t.id}" ${fc.topicFilter === t.id ? "selected" : ""}>${escapeHtml(t.shortName)}</option>`).join("")}
          </select>
          <select id="fcFilter">
            <option value="all" ${fc.deckFilter === "all" ? "selected" : ""}>All Cards</option>
            <option value="review" ${fc.deckFilter === "review" ? "selected" : ""}>Need Review</option>
            <option value="known" ${fc.deckFilter === "known" ? "selected" : ""}>Known Only</option>
          </select>
        </div>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center; padding:42px 24px;">
          <h3>No cards match this filter 🎉</h3>
          <p class="small muted">Switch filter back to "All Cards" to keep reviewing.</p>
          <button class="btn btn-primary mt-1" id="fcResetFilter">Show All Cards</button>
        </div>
      ` : `
        <div class="row-between small muted">
          <span>Card ${fc.index + 1} of ${deck.length}</span>
          <span>Shortcuts: Space = flip · ←/→ = move · K = known · R = review</span>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${fc.flipped ? "flipped" : ""}" id="flashcardEl" role="button" tabindex="0" aria-label="Flip flashcard">
            <div class="flashcard-face">
              <div class="row-between">
                <span class="badge badge-gold">${escapeHtml(getTopic(card.topic).shortName)}</span>
                ${state.knownCards[card.id] ? `<span class="badge badge-green">Known</span>` : `<span class="badge badge-neutral">Prompt</span>`}
              </div>
              <div class="flashcard-body">${escapeHtml(card.front)}</div>
              <div class="xs muted" style="text-align:center;">Click or press Space to reveal answer</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="row-between">
                <span class="badge badge-gold">${escapeHtml(getTopic(card.topic).shortName)}</span>
                <span class="badge badge-neutral">${escapeHtml(card.ref)}</span>
              </div>
              <div class="flashcard-body" style="white-space:pre-line;">${escapeHtml(card.back)}</div>
              <div class="xs muted" style="text-align:center;">Click or press Space to flip back</div>
            </div>
          </div>
        </div>

        <div class="row-between">
          <div class="row">
            <button class="btn" id="fcPrev">← Prev</button>
            <button class="btn" id="fcNext">Next →</button>
          </div>
          <div class="row">
            <button class="btn btn-danger" id="fcReview">Needs Review (R)</button>
            <button class="btn btn-primary" id="fcKnown">Mark Known (K)</button>
          </div>
        </div>
      `}
    `;

    el.querySelector("#fcTopic").addEventListener("change", e => { fc.topicFilter = e.target.value; fc.index = 0; fc.flipped = false; renderFlashcards(); });
    el.querySelector("#fcFilter").addEventListener("change", e => { fc.deckFilter = e.target.value; fc.index = 0; fc.flipped = false; renderFlashcards(); });
    el.querySelector("#fcResetFilter")?.addEventListener("click", () => { fc.deckFilter = "all"; fc.topicFilter = "all"; fc.index = 0; renderFlashcards(); });

    if (!card) return;
    el.querySelector("#flashcardEl").addEventListener("click", () => {
      fc.flipped = !fc.flipped;
      el.querySelector("#flashcardEl").classList.toggle("flipped", fc.flipped);
    });
    el.querySelector("#fcPrev").addEventListener("click", () => {
      fc.index = (fc.index - 1 + deck.length) % deck.length;
      fc.flipped = false;
      renderFlashcards();
    });
    el.querySelector("#fcNext").addEventListener("click", () => {
      fc.index = (fc.index + 1) % deck.length;
      fc.flipped = false;
      renderFlashcards();
    });
    el.querySelector("#fcKnown").addEventListener("click", () => {
      state.knownCards[card.id] = true;
      saveState();
      fc.index = (fc.index + 1) % Math.max(1, deck.length);
      fc.flipped = false;
      renderFlashcards();
    });
    el.querySelector("#fcReview").addEventListener("click", () => {
      delete state.knownCards[card.id];
      saveState();
      fc.index = (fc.index + 1) % Math.max(1, deck.length);
      fc.flipped = false;
      renderFlashcards();
    });
  }

  // ===================== QUICK REFERENCE =====================
  function renderCheatsheets() {
    const el = document.getElementById("view-cheatsheets");
    const sheets = csFilter === "all" ? CHEATSHEETS : CHEATSHEETS.filter(s => s.topic === csFilter);

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Quick-Reference Study Sheets</h1>
          <p>High-yield E-7 bullet summaries for all 7 exam topics</p>
        </div>
      </div>

      <div class="chip-row" style="margin-bottom:18px;">
        <button class="chip ${csFilter === "all" ? "active" : ""}" data-cs="all">All Topics</button>
        ${TOPICS.map(t => `<button class="chip ${csFilter === t.id ? "active" : ""}" data-cs="${t.id}">${escapeHtml(t.shortName)}</button>`).join("")}
      </div>

      <div class="stack">
        ${sheets.map(s => `
          <div class="card">
            <div class="row-between">
              <h2 style="margin:0;">${escapeHtml(s.title)}</h2>
              ${s.pendingRev ? `<span class="badge badge-amber">⚠ Verify vs. updated NSTM</span>` : ""}
            </div>
            <div class="xs muted" style="margin:4px 0 12px;">${escapeHtml(s.pubs)}</div>
            <ul class="cs-list">
              ${s.bullets.map(b => `<li>${b}</li>`).join("")}
            </ul>
            ${s.showJerseys ? `
              <h3 class="mt-2" style="font-size:0.95rem;">Flight Deck Jersey Reference</h3>
              <div class="jersey-grid mt-1">
                ${JERSEYS.map(j => `
                  <div class="jersey-card">
                    <span class="swatch" style="background:${j.color};"></span>
                    <div><strong>${escapeHtml(j.name)}</strong><div class="xs muted">${escapeHtml(j.role)}</div></div>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>
    `;

    el.querySelectorAll("[data-cs]").forEach(btn => {
      btn.addEventListener("click", () => { csFilter = btn.dataset.cs; renderCheatsheets(); });
    });
  }

  // ===================== BIB TRACKER =====================
  function renderBib() {
    const el = document.getElementById("view-bib");
    const counts = {
      all: BIB.length,
      current: BIB.filter(b => b.status === "current").length,
      pending: BIB.filter(b => b.status === "pending").length,
      missing: BIB.filter(b => b.status === "missing").length
    };
    const rows = BIB.filter(b => {
      if (bibFilter.status !== "all" && b.status !== bibFilter.status) return false;
      if (bibFilter.query) {
        const hay = `${b.pub} ${b.title} ${b.scope} ${b.localNote}`.toLowerCase();
        if (!hay.includes(bibFilter.query.toLowerCase())) return false;
      }
      return true;
    });

    const statusBadge = st => {
      if (st === "current") return `<span class="badge badge-green">Current</span>`;
      if (st === "pending") return `<span class="badge badge-amber">Pending Rev</span>`;
      return `<span class="badge badge-red">Missing Locally</span>`;
    };

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>January 2027 Bibliography Tracker</h1>
          <p>All 22 official ABH E-7 references with exact chapter/WP scopes and archive status</p>
        </div>
        <input type="text" id="bibSearch" placeholder="Search pub, title, WP..." value="${escapeHtml(bibFilter.query)}" />
      </div>

      <div class="chip-row" style="margin-bottom:16px;">
        <button class="chip ${bibFilter.status === "all" ? "active" : ""}" data-bs="all">All (${counts.all})</button>
        <button class="chip ${bibFilter.status === "current" ? "active" : ""}" data-bs="current">Current (${counts.current})</button>
        <button class="chip ${bibFilter.status === "pending" ? "active" : ""}" data-bs="pending">Pending Update (${counts.pending})</button>
        <button class="chip ${bibFilter.status === "missing" ? "active" : ""}" data-bs="missing">Missing Locally (${counts.missing})</button>
      </div>

      <div class="card" style="padding:0; overflow:hidden;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:44px;">Done</th>
                <th>Publication</th>
                <th>Exam Scope</th>
                <th>Status &amp; Note</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(b => `
                <tr>
                  <td>
                    <input type="checkbox" data-bib-chk="${b.id}" ${state.bibReviewed[b.id] ? "checked" : ""} aria-label="Mark ${escapeHtml(b.pub)} reviewed" />
                  </td>
                  <td>
                    <strong>${escapeHtml(b.pub)}</strong>
                    <div class="xs muted">${escapeHtml(b.title)}</div>
                  </td>
                  <td class="small">${escapeHtml(b.scope)}</td>
                  <td>
                    ${statusBadge(b.status)}
                    <div class="xs muted" style="margin-top:4px;">${escapeHtml(b.localNote)}</div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <p class="xs muted mt-2">
        <strong>OPSEC / Distribution Note:</strong> Official Navy PDFs are <em>not</em> hosted in this Git repo. Several manuals carry Distribution Statement C or CUI markings. Keep official pubs on authorized local storage.
      </p>
    `;

    el.querySelector("#bibSearch").addEventListener("input", e => {
      bibFilter.query = e.target.value;
      renderBib();
    });
    el.querySelectorAll("[data-bs]").forEach(btn => {
      btn.addEventListener("click", () => { bibFilter.status = btn.dataset.bs; renderBib(); });
    });
    el.querySelectorAll("[data-bib-chk]").forEach(chk => {
      chk.addEventListener("change", () => {
        state.bibReviewed[chk.dataset.bibChk] = chk.checked;
        saveState();
      });
    });
  }

  // ===================== MY PROFILE (CLIENT-SIDE ONLY) =====================
  function renderProfile() {
    const el = document.getElementById("view-profile");
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>My Profile Sheet Calibrator</h1>
          <p>Enter <strong>your own</strong> NSIPS topic percentiles to weight quizzes toward your weak areas. Stored 100% locally in your browser.</p>
        </div>
      </div>

      <div class="banner banner-sky">
        <div>🔒</div>
        <div>
          <strong>Zero PII Guarantee:</strong> Never commit your personal name, UIC, exam serial number, or profile sheet PDF to GitHub. These numbers stay exclusively in your browser's <code>localStorage</code>.
        </div>
      </div>

      <div class="grid-2 mt-2">
        <div class="card">
          <h2>Exam Date</h2>
          <label class="stack xs muted" style="gap:6px;">
            Target January 2027 Exam Date
            <input type="date" id="examDateInput" value="${escapeHtml(state.examDate)}" />
          </label>
          <div class="row mt-2">
            <button class="btn btn-sm" id="clearPctBtn">Clear All Percentiles</button>
          </div>
          <hr style="border:none; border-top:1px solid var(--border); margin:18px 0;" />
          <h3>Sync / Backup Progress</h3>
          <p class="xs muted">Move your quiz stats, flashcards, bib checklist, and percentiles between phone and laptop using a local JSON file.</p>
          <div class="row">
            <button class="btn btn-sm" id="exportBtn">Export JSON</button>
            <label class="btn btn-sm" style="cursor:pointer;">
              Import JSON
              <input type="file" id="importInput" accept="application/json" style="display:none;" />
            </label>
            <button class="btn btn-sm btn-danger" id="resetAllBtn">Reset Everything</button>
          </div>
        </div>

        <div class="card">
          <h2>Topic Percentiles (0–99)</h2>
          <p class="xs muted" style="margin-top:-4px;">Lower percentile = higher quiz weighting (up to 4× more frequent in Weighted mode).</p>
          <div class="stack" style="gap:10px;">
            ${TOPICS.map(t => {
              const val = state.percentiles[t.id] ?? "";
              return `
                <div class="row-between" style="gap:10px;">
                  <div style="min-width:0; flex:1;">
                    <div class="small" style="font-weight:600;">${escapeHtml(t.name)}</div>
                    <div class="xs muted">Weight: ${topicWeight(t.id)}×</div>
                  </div>
                  <input type="number" min="1" max="99" placeholder="—" data-pct="${t.id}" value="${val}" style="width:76px; text-align:center;" />
                </div>
              `;
            }).join("")}
          </div>
          <button class="btn btn-primary mt-2 full-width" id="saveProfileBtn">Save &amp; Return to Dashboard</button>
        </div>
      </div>
    `;

    el.querySelector("#examDateInput").addEventListener("change", e => {
      state.examDate = e.target.value;
      saveState();
    });
    el.querySelectorAll("[data-pct]").forEach(inp => {
      inp.addEventListener("input", () => {
        const raw = inp.value.trim();
        if (raw === "") {
          state.percentiles[inp.dataset.pct] = null;
        } else {
          const n = Math.max(1, Math.min(99, Number(raw)));
          state.percentiles[inp.dataset.pct] = n;
        }
        saveState();
      });
    });
    el.querySelector("#clearPctBtn").addEventListener("click", () => {
      TOPICS.forEach(t => state.percentiles[t.id] = null);
      saveState();
      renderProfile();
    });
    el.querySelector("#saveProfileBtn").addEventListener("click", () => {
      saveState();
      navigate("dashboard");
    });
    el.querySelector("#exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "abhc-e7-study-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });
    el.querySelector("#importInput").addEventListener("change", e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = {
            ...defaultState(),
            ...parsed,
            percentiles: { ...defaultState().percentiles, ...(parsed.percentiles || {}) },
            quizStats: { ...defaultState().quizStats, ...(parsed.quizStats || {}) }
          };
          saveState();
          applyTheme();
          renderProfile();
          alert("Progress imported successfully!");
        } catch {
          alert("Could not import that file. Make sure it is a valid exported JSON.");
        }
      };
      reader.readAsText(file);
    });
    el.querySelector("#resetAllBtn").addEventListener("click", () => {
      if (!confirm("Reset all saved quiz scores, flashcards, bib checkmarks, and profile percentiles?")) return;
      state = defaultState();
      saveState();
      applyTheme();
      renderProfile();
    });
  }

  // ===================== WHAT'S NEW =====================
  function renderWhatsNew() {
    const el = document.getElementById("view-whats-new");
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h1>What's New</h1>
          <p>Current Version: <strong>${escapeHtml(APP_VERSION)}</strong> · Plain-English update guide</p>
        </div>
        <button class="btn btn-primary" data-go="quiz">Start Practice Quiz</button>
      </div>

      <div class="banner banner-sky">
        <div>💡</div>
        <div>
          <strong>Seeing an old version on your phone?</strong> Pull down to refresh the page (or close and reopen the browser tab). Check the bottom of the menu — it should say <strong>${escapeHtml(APP_VERSION)}</strong>. Your saved progress will stay safe.
        </div>
      </div>

      <div class="stack mt-2">
        ${WHATS_NEW.map(rel => `
          <div class="card">
            <div class="row-between" style="margin-bottom:12px;">
              <h2 style="margin:0;">Version ${escapeHtml(rel.version)}</h2>
              <span class="badge ${rel.version === APP_VERSION ? "badge-green" : "badge-neutral"}">${escapeHtml(rel.label)}</span>
            </div>
            <div class="stack" style="gap:10px;">
              ${rel.highlights.map(h => `
                <div class="wn-item">
                  <strong>${escapeHtml(h.title)}</strong>
                  <div class="small muted">${escapeHtml(h.detail)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div class="card-flat mt-2">
        <h3>Quick Start Tips (No Account Needed)</h3>
        <ul class="cs-list small muted">
          <li><strong>Step 1:</strong> Open <strong>My Profile</strong> and type your percentiles from your last NSIPS Profile Sheet (stays only on your device).</li>
          <li><strong>Step 2:</strong> Tap <strong>Start Priority Quiz</strong> — weaker topics show up more often automatically.</li>
          <li><strong>Step 3:</strong> Use <strong>Flashcards</strong> and <strong>Quick Ref</strong> for fast daily review before watch.</li>
          <li><strong>Switching Devices?</strong> Use <strong>Export JSON / Import JSON</strong> in <strong>My Profile</strong> to copy your progress between phone and laptop.</li>
        </ul>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.go));
    });
  }

  // ===================== GLOBAL LISTENERS =====================
  function init() {
    applyTheme();
    const versionEl = document.getElementById("appVersion");
    if (versionEl) versionEl.textContent = APP_VERSION;
    document.getElementById("bibCountPill").textContent = String(BIB.length);

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });

    const toggleTheme = () => {
      state.theme = resolvedTheme() === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    };
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      const onSystemChange = () => {
        if (state.theme === "system") applyTheme();
      };
      if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
      else if (mq.addListener) mq.addListener(onSystemChange);
    }
    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    document.getElementById("mobileThemeToggle").addEventListener("click", toggleTheme);
    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.addEventListener("keydown", e => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;

      if (currentView === "quiz" && quiz.active && quiz.index < quiz.pool.length) {
        if (quiz.selected === null && ["1", "2", "3", "4"].includes(e.key)) {
          answerQuestion(Number(e.key) - 1);
        } else if (quiz.selected !== null && e.key === "Enter") {
          quiz.index += 1;
          quiz.selected = null;
          renderQuiz();
        }
      } else if (currentView === "flashcards") {
        const deck = filteredCards();
        if (!deck.length) return;
        if (e.key === " ") {
          e.preventDefault();
          fc.flipped = !fc.flipped;
          document.getElementById("flashcardEl")?.classList.toggle("flipped", fc.flipped);
        } else if (e.key === "ArrowRight") {
          fc.index = (fc.index + 1) % deck.length;
          fc.flipped = false;
          renderFlashcards();
        } else if (e.key === "ArrowLeft") {
          fc.index = (fc.index - 1 + deck.length) % deck.length;
          fc.flipped = false;
          renderFlashcards();
        } else if (e.key.toLowerCase() === "k") {
          state.knownCards[deck[fc.index].id] = true;
          saveState();
          fc.index = (fc.index + 1) % deck.length;
          fc.flipped = false;
          renderFlashcards();
        } else if (e.key.toLowerCase() === "r") {
          delete state.knownCards[deck[fc.index].id];
          saveState();
          fc.index = (fc.index + 1) % deck.length;
          fc.flipped = false;
          renderFlashcards();
        }
      }
    });

    renderDashboard();
  }

  function maybeShowWhatsNewModal() {
    if (state.lastSeenVersion === APP_VERSION || !WHATS_NEW.length) return;
    if (document.getElementById("whatsNewModal") || document.getElementById("welcomeModal")) return;

    const latest = WHATS_NEW[0];
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = "whatsNewModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "whatsNewTitle");
    backdrop.innerHTML = `
      <div class="modal-card" style="max-width:520px; max-height:86vh; overflow-y:auto;">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-green">What's New</span>
          <span class="xs muted" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">v${escapeHtml(latest.version)}</span>
        </div>
        <h2 id="whatsNewTitle">Study Guide Updated</h2>
        <p class="small">Here is what changed in this update (you can reopen this anytime from <strong>What's New</strong> in the menu):</p>
        <div class="stack" style="gap:9px; margin:12px 0;">
          ${latest.highlights.map(h => `
            <div class="wn-item">
              <strong class="small">${escapeHtml(h.title)}</strong>
              <div class="xs muted">${escapeHtml(h.detail)}</div>
            </div>
          `).join("")}
        </div>
        <p class="xs muted" style="margin:10px 0 0;">
          Tip: If a device ever shows an older date at the bottom of the menu, refresh the page — your saved scores stay safe.
        </p>
        <div class="modal-actions">
          <button class="btn btn-primary" id="wnClose" type="button">Got It</button>
          <button class="btn btn-ghost" id="wnViewAll" type="button">Open Full What's New</button>
        </div>
      </div>
    `;

    const close = openTab => {
      state.lastSeenVersion = APP_VERSION;
      saveState();
      backdrop.remove();
      document.removeEventListener("keydown", onEsc);
      if (openTab) navigate("whats-new");
    };
    const onEsc = e => {
      if (e.key === "Escape") close(false);
    };

    backdrop.querySelector("#wnClose").addEventListener("click", () => close(false));
    backdrop.querySelector("#wnViewAll").addEventListener("click", () => close(true));
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) close(false);
    });
    document.addEventListener("keydown", onEsc);
    document.body.appendChild(backdrop);
  }

  function maybeShowWelcomeModal() {
    if (state.seenWelcome || hasProfileData()) return false;
    if (document.getElementById("welcomeModal")) return true;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = "welcomeModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "welcomeTitle");
    backdrop.innerHTML = `
      <div class="modal-card">
        <span class="badge badge-gold" style="margin-bottom:10px;">Welcome, E-7 Candidate</span>
        <h2 id="welcomeTitle">Tailor This Study Guide to You</h2>
        <p>
          Plug in your topic percentiles from your last NSIPS Profile Sheet and the quiz engine will automatically focus more questions on your weakest areas.
        </p>
        <p class="small">
          🔒 <strong>100% private:</strong> Your numbers stay strictly in your own browser (<code>localStorage</code>) — nothing is uploaded or shared.
        </p>
        <div class="modal-actions">
          <button class="btn btn-primary" id="welcomeGoProfile" type="button">Enter My Percentiles</button>
          <button class="btn btn-ghost" id="welcomeDismiss" type="button">Maybe Later</button>
        </div>
      </div>
    `;

    const close = goProfile => {
      state.seenWelcome = true;
      state.lastSeenVersion = APP_VERSION;
      saveState();
      backdrop.remove();
      document.removeEventListener("keydown", onEsc);
      if (goProfile) navigate("profile");
    };
    const onEsc = e => {
      if (e.key === "Escape") close(false);
    };

    backdrop.querySelector("#welcomeGoProfile").addEventListener("click", () => close(true));
    backdrop.querySelector("#welcomeDismiss").addEventListener("click", () => close(false));
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) close(false);
    });
    document.addEventListener("keydown", onEsc);
    document.body.appendChild(backdrop);
    return true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();
    const showedWelcome = maybeShowWelcomeModal();
    if (!showedWelcome) maybeShowWhatsNewModal();
  });
})();
