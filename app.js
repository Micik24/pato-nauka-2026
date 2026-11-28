/* ==========================================================================
   Patomorfologia — Clean Offline Study Application
   Pure vanilla ES6+, zero external dependencies, file:// safe
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "patomorfologia_study_progress_v1";
  const SETTINGS_KEY = "patomorfologia_study_settings_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;

  // ---------- Crisp Clinical SVG Icons per Organ ----------
  const ORGAN_ICONS = {
    cell: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="11" cy="11" r="3.5"/><circle cx="16.5" cy="15" r="1.2" fill="currentColor"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c2 3.5 5 5.5 5 10a5 5 0 11-10 0c0-2.5 1.3-4.6 2.5-6 .2 1.8 1.2 2.7 2.5 3 0-2.5-.5-4.8 0-7z" stroke-linejoin="round"/></svg>`,
    droplet: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.5C12 3.5 6 10.2 6 14.5a6 6 0 0012 0C18 10.2 12 3.5 12 3.5z" stroke-linejoin="round"/></svg>`,
    dna: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3c0 5 10 5 10 10s-10 5-10 8M17 3c0 5-10 5-10 10s10 5 10 8M8.5 7h7M8.5 17h7" stroke-linecap="round"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" stroke-linejoin="round"/></svg>`,
    vessel: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19c2-6 5-11 7-15M19 19c-2-6-5-11-7-15M8 14c2.5 1 5.5 1 8 0" stroke-linecap="round"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0112 6.8 4.5 4.5 0 0120 9.5c0 5.7-8 11-8 11z" stroke-linejoin="round"/></svg>`,
    lungs: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v8M12 10L7 12.5M12 10l5 2.5M9.5 9C6 9 4 12.5 4 16.5c0 2 1.2 3 2.8 3 1.8 0 2.7-1.2 2.7-3.5V9zM14.5 9c3.5 0 5.5 3.5 5.5 7.5 0 2-1.2 3-2.8 3-1.8 0-2.7-1.2-2.7-3.5V9z" stroke-linejoin="round"/></svg>`,
    blood: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="10" r="4.5"/><circle cx="16.5" cy="14.5" r="3.5"/><circle cx="9" cy="10" r="1.5"/></svg>`,
    gi: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4v4c0 2-3 2.5-3 5.5S8.5 19 12.5 19c3.5 0 5.5-2.2 5.5-5.5 0-3.5-2.5-5.5-5-5.5-1.5 0-2.5.8-2.5 2" stroke-linecap="round"/></svg>`,
    liver: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 13c0-4.2 3.8-7 10-7 3.8 0 6 1.5 6 4 0 3.2-3 4.5-6.5 4.5-2.5 0-4.2 2.5-6.5 2.5-2 0-3-1.5-3-4z" stroke-linejoin="round"/></svg>`,
    kidney: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 5c-4 0-7 3-7 7s3 7 7 7c2.5 0 4-1.5 4-3.5 0-1.5-1-2.5-2-3.5 1-1 2-2 2-3.5C17 6.5 15.5 5 13 5z" stroke-linejoin="round"/></svg>`,
    male: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="14" r="5"/><path d="M13.8 10.2L19 5M14.5 5H19v4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    female: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6" stroke-linecap="round"/></svg>`,
    endocrine: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 7c-1-2.5-5-3-6.5-.5-1.5 2.5 0 6.5 2 8.5 1.5 1.5 3.5.5 4.5-1.5 1 2 3 3 4.5 1.5 2-2 3.5-6 2-8.5C17 4 13 4.5 12 7z" stroke-linejoin="round"/></svg>`,
    brain: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5a3.5 3.5 0 00-6.5 1.5A3.5 3.5 0 004 10a3.5 3.5 0 001.5 6.2A3.5 3.5 0 0012 18V5zm0 0a3.5 3.5 0 016.5 1.5A3.5 3.5 0 0120 10a3.5 3.5 0 01-1.5 6.2A3.5 3.5 0 0112 18V5z" stroke-linejoin="round"/></svg>`,
    skin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9c3-1.5 5 1.5 8 0s5 1.5 8 0M4 14c3-1.5 5 1.5 8 0s5 1.5 8 0M4 19c3-1.5 5 1.5 8 0s5 1.5 8 0" stroke-linecap="round"/></svg>`,
    bone: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7.5 6.5a2 2 0 11-2 2 2 2 0 112 2l6 6a2 2 0 112 2 2 2 0 11-2-2l-6-6a2 2 0 010-4z" stroke-linejoin="round"/></svg>`,
  };

  // ---------- Helpers ----------
  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normPl(str) {
    if (!str) return "";
    return String(str)
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function pluralPytania(n) {
    if (n === 1) return "1 pytanie";
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${n} pytania`;
    return `${n} pytań`;
  }

  function pluralPreparaty(n) {
    if (n === 1) return "1 preparat";
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${n} preparaty`;
    return `${n} preparatów`;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  // ---------- IndexedDB Mirror (resilient persistence on iPadOS Safari / PWA) ----------
  const IDB_NAME = "patomorfologia_db_v1";
  const IDB_STORE = "kv";

  function openIdb() {
    return new Promise((resolve) => {
      if (typeof indexedDB === "undefined") return resolve(null);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbPut(key, val) {
    const db = await openIdb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(val, key);
    } catch {
      // ignore
    }
  }

  async function idbGet(key) {
    const db = await openIdb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  function detectStorageWarning() {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    const isInApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|WhatsApp|Line\/|MicroMessenger|Snapchat/i.test(ua);
    if (isInApp) {
      return "Otwierasz bazę w oknie innej aplikacji (np. Messengera) — po zamknięciu postęp się zresetuje. Kliknij ikonę kompasu / „Otwórz w Safari”, a potem „Dodaj do ekranu początkowego”.";
    }
    try {
      const testKey = "__pato_storage_check__";
      localStorage.setItem(testKey, "1");
      const ok = localStorage.getItem(testKey) === "1";
      localStorage.removeItem(testKey);
      if (!ok) throw new Error("readback failed");
    } catch {
      return "Przeglądarka blokuje zapisywanie postępu (prawdopodobnie Tryb prywatny). Otwórz link w zwykłej karcie Safari i dodaj do ekranu początkowego.";
    }
    return null;
  }

  const STORAGE_WARNING = detectStorageWarning();

  // ---------- Load Dataset ----------
  const DATA = window.PATOMORFOLOGIA_DATA || {
    meta: { title: "Brak danych", unique_question_count: 0, slide_count: 0, practical_count: 0 },
    organs: [],
    questions: [],
    slides: [],
    practicals: [],
  };

  const ORGAN_MAP = Object.fromEntries(DATA.organs.map((o) => [o.id, o]));
  const QUESTION_MAP = Object.fromEntries(DATA.questions.map((q) => [q.id, q]));
  const ACTIVE_QUESTIONS = DATA.questions.filter((q) => !q.isolated);
  const ISOLATED_QUESTIONS = DATA.questions.filter((q) => q.isolated);
  const ISOLATION_REASON_LABELS = {
    missing_image: "Brak wymaganego zdjęcia / preparatu",
    incomplete_question: "Niepełna treść w pliku",
    single_option_mcq: "Brakujące opcje wyboru",
  };

  // Precompute normalized search blobs for instant Ctrl+K filtering (active questions only)
  const SEARCH_INDEX = {
    questions: ACTIVE_QUESTIONS.map((q) => ({
      item: q,
      blob: normPl([
        q.stem,
        q.subtopic,
        ORGAN_MAP[q.primary_organ]?.name || "",
        (q.tags || []).join(" "),
        (q.options || []).map((o) => o.text).join(" "),
        q.verified_explanation || "",
        q.student_notes || "",
      ].join(" ")),
    })),
    slides: DATA.slides.map((s) => ({
      item: s,
      blob: normPl([
        s.code,
        s.name_pl,
        s.name_lat,
        s.lab_section,
        s.subtopic,
        (s.key_features || []).join(" "),
        s.clinical_notes || "",
      ].join(" ")),
    })),
    practicals: DATA.practicals.map((p) => ({
      item: p,
      blob: normPl([
        p.examiner,
        p.title,
        p.diagnosis,
        p.prompt_or_case,
        (p.slide_codes || []).join(" "),
        (p.microscopy_features || []).join(" "),
        p.clinical_notes || "",
      ].join(" ")),
    })),
  };

  // ---------- Persistent State ----------
  let progress = loadJSON(STORAGE_KEY, { q: {}, sessions: [], activeQuiz: null, updatedAt: 0 });
  if (!progress.q) progress.q = {};

  let settings = loadJSON(SETTINGS_KEY, {
    theme: "light",
    blurSpoilers: true,
  });

  // UI Navigation State
  let ui = {
    view: "hub", // 'hub' | 'mindmap' | 'atlas' | 'analytics' | 'isolated' | 'organ' | 'quiz'
    organId: null,
    organTab: "quiz", // 'quiz' | 'browse' | 'slides' | 'practicals'
    filtersOpen: false,
    modeFilter: "all", // 'all' | 'unseen' | 'frequent' | 'images' | 'mistakes' | 'bookmarked'
    includeSecondary: false,
    shuffleQuiz: false,
    browseRevealAll: false,
    browseQuery: "",
    slideFlashcardMode: false,
    practicalFlashcardMode: false,
    atlasTab: "slides",
    atlasOrganFilter: "__all__",
    atlasQuery: "",
    isolatedFilter: "all",
    isolatedOrganFilter: "__all__",
    isolatedQuery: "",
    searchScope: "all",
    quiz: null,
  };

  function persistProgress() {
    progress.updatedAt = Date.now();
    saveJSON(STORAGE_KEY, progress);
    idbPut(STORAGE_KEY, progress);
  }
  function persistSettings() {
    saveJSON(SETTINGS_KEY, settings);
    idbPut(SETTINGS_KEY, settings);
  }
  function saveActiveQuizSnapshot() {
    if (!ui.quiz || ui.quiz.finished || !ui.quiz.questions.length) {
      progress.activeQuiz = null;
    } else {
      progress.activeQuiz = {
        title: ui.quiz.title,
        subtitle: ui.quiz.subtitle || "",
        backView: ui.quiz.backView || "hub",
        backOrganId: ui.quiz.backOrganId || null,
        questionIds: ui.quiz.questions.map((q) => q.id),
        index: ui.quiz.index,
        selected: ui.quiz.selected || [],
        answered: !!ui.quiz.answered,
        wasCorrect: !!ui.quiz.wasCorrect,
        openGraded: !!ui.quiz.openGraded,
        srsChosen: ui.quiz.srsChosen ?? null,
        results: ui.quiz.results || [],
        savedAt: Date.now(),
      };
    }
    persistProgress();
  }
  function resumeSavedQuiz() {
    const snap = progress.activeQuiz;
    if (!snap || !Array.isArray(snap.questionIds) || !snap.questionIds.length) return false;
    const qs = snap.questionIds.map((id) => QUESTION_MAP[id]).filter((q) => q && !q.isolated);
    if (!qs.length) {
      progress.activeQuiz = null;
      persistProgress();
      return false;
    }
    const targetId = snap.questionIds[snap.index || 0];
    let safeIdx = targetId ? qs.findIndex((q) => q.id === targetId) : -1;
    if (safeIdx === -1) safeIdx = Math.min(Math.max(0, snap.index || 0), qs.length - 1);
    const sameCurrent = !!(targetId && qs[safeIdx] && qs[safeIdx].id === targetId);
    ui.view = "quiz";
    ui.quiz = {
      title: snap.title || "Wznowiony quiz",
      subtitle: snap.subtitle || "",
      backView: snap.backView || "hub",
      backOrganId: snap.backOrganId || null,
      questions: qs,
      index: safeIdx,
      selected: sameCurrent && Array.isArray(snap.selected) ? snap.selected.slice() : [],
      answered: sameCurrent ? !!snap.answered : false,
      wasCorrect: sameCurrent ? !!snap.wasCorrect : false,
      openGraded: sameCurrent ? !!snap.openGraded : false,
      prevIntervalForCard: 0,
      srsChosen: sameCurrent ? (snap.srsChosen ?? null) : null,
      showHint: false,
      unblurredImgs: new Set(),
      results: Array.isArray(snap.results) ? snap.results.slice() : [],
      finished: false,
    };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", settings.theme || "light");
  }

  // ---------- Progress & Spaced Repetition ----------
  function getQProg(qId) {
    return progress.q[qId] || null;
  }
  function isMastered(qId) {
    const p = getQProg(qId);
    return !!(p && p.lastCorrect && p.correct >= 1);
  }
  function isDue(qId) {
    const p = getQProg(qId);
    return !!(p && p.dueAt && p.dueAt <= Date.now());
  }
  function isMistake(qId) {
    const p = getQProg(qId);
    return !!(p && p.attempts > 0 && !p.lastCorrect);
  }

  function isOpenRecallCard(q) {
    return !q || !q.options || q.options.length <= 1;
  }

  function applySrsSchedule(next, prevInterval, qual, now) {
    if (qual === 1) {
      next.intervalDays = 0;
      next.dueAt = now + 2 * 60 * 60 * 1000;
      next.ease = Math.max(1.5, (next.ease || 2.3) - 0.2);
    } else if (qual === 2) {
      next.intervalDays = Math.max(1, Math.round((prevInterval || 1) * 1.2));
      next.dueAt = now + next.intervalDays * DAY_MS;
      next.ease = Math.max(1.6, (next.ease || 2.3) - 0.1);
    } else if (qual === 3) {
      next.intervalDays = prevInterval ? Math.round(prevInterval * (next.ease || 2.3)) : 3;
      next.dueAt = now + next.intervalDays * DAY_MS;
    } else {
      next.intervalDays = prevInterval ? Math.round(prevInterval * (next.ease || 2.3) * 1.35) : 7;
      next.dueAt = now + next.intervalDays * DAY_MS;
      next.ease = Math.min(2.8, (next.ease || 2.3) + 0.1);
    }
  }

  function recordAnswer(qId, wasCorrect, explicitQuality = null) {
    const now = Date.now();
    const prev = progress.q[qId] || {
      attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0,
      intervalDays: 0, dueAt: 0, ease: 2.3, bookmarked: false,
    };

    const q = explicitQuality || (wasCorrect ? 3 : 1);
    const next = { ...prev };
    if (explicitQuality === null) {
      next.attempts += 1;
      if (wasCorrect) next.correct += 1;
      next.lastCorrect = wasCorrect;
    }
    next.lastSeen = now;
    applySrsSchedule(next, prev.intervalDays || 0, q, now);

    progress.q[qId] = next;
    persistProgress();
  }

  function toggleBookmark(qId) {
    const prev = progress.q[qId] || {
      attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0,
      intervalDays: 0, dueAt: 0, ease: 2.3, bookmarked: false,
    };
    prev.bookmarked = !prev.bookmarked;
    progress.q[qId] = prev;
    persistProgress();
    return prev.bookmarked;
  }

  // ---------- Query & Statistics Helpers ----------
  function getOrganQuestions(organId, includeSecondary = false) {
    return ACTIVE_QUESTIONS.filter(
      (q) => q.primary_organ === organId || (includeSecondary && (q.secondary_organs || []).includes(organId))
    );
  }
  function getOrganSlides(organId) {
    return DATA.slides.filter(
      (s) => s.primary_organ === organId || (s.secondary_organs || []).includes(organId)
    );
  }
  function getOrganPracticals(organId) {
    return DATA.practicals.filter(
      (p) => p.primary_organ === organId || (p.secondary_organs || []).includes(organId)
    );
  }

  function getOrganStats(organId) {
    const qs = getOrganQuestions(organId, false);
    const total = qs.length;
    let seen = 0, mastered = 0;
    const subMap = new Map();

    for (const q of qs) {
      const p = getQProg(q.id);
      if (p && p.attempts > 0) seen++;
      if (isMastered(q.id)) mastered++;

      const st = q.subtopic || "Ogólne";
      if (!subMap.has(st)) subMap.set(st, { name: st, total: 0, seen: 0, mastered: 0, attempts: 0, correct: 0 });
      const entry = subMap.get(st);
      entry.total++;
      if (p && p.attempts > 0) {
        entry.seen++;
        entry.attempts += p.attempts;
        entry.correct += p.correct;
      }
      if (isMastered(q.id)) entry.mastered++;
    }

    const subtopics = Array.from(subMap.values()).sort((a, b) => b.total - a.total);
    return {
      total,
      seen,
      mastered,
      pct: total ? Math.round((mastered / total) * 100) : 0,
      slides: getOrganSlides(organId).length,
      practicals: getOrganPracticals(organId).length,
      subtopics,
    };
  }

  function getGlobalStats() {
    let mastered = 0, due = 0, mistakes = 0, bookmarked = 0;
    const studiedOrgans = new Set();

    for (const q of ACTIVE_QUESTIONS) {
      const p = getQProg(q.id);
      if (p && p.attempts > 0) studiedOrgans.add(q.primary_organ);
      if (isMastered(q.id)) mastered++;
      if (isDue(q.id)) due++;
      if (isMistake(q.id)) mistakes++;
      if (p && p.bookmarked) bookmarked++;
    }

    return {
      total: ACTIVE_QUESTIONS.length,
      mastered,
      due,
      mistakes,
      bookmarked,
      studiedOrgans: Array.from(studiedOrgans),
    };
  }

  function getEffectiveAnswerLabels(q) {
    if (q.verified_answer_labels && q.verified_answer_labels.length) return q.verified_answer_labels;
    return [];
  }

  function hasActiveFilters() {
    return ui.modeFilter !== "all" || ui.includeSecondary || ui.shuffleQuiz;
  }

  function filterOrganQuestions(organId, subtopicName = null) {
    let qs = getOrganQuestions(organId, ui.includeSecondary);
    if (subtopicName) {
      qs = qs.filter((q) => (q.subtopic || "Ogólne") === subtopicName);
    }
    if (ui.modeFilter === "unseen") {
      qs = qs.filter((q) => !getQProg(q.id) || getQProg(q.id).attempts === 0);
    } else if (ui.modeFilter === "frequent") {
      qs = qs.filter((q) => q.frequency >= 2 || q.repeated_hint);
    } else if (ui.modeFilter === "images") {
      qs = qs.filter((q) => q.images && q.images.length > 0);
    } else if (ui.modeFilter === "mistakes") {
      qs = qs.filter((q) => isMistake(q.id));
    } else if (ui.modeFilter === "bookmarked") {
      qs = qs.filter((q) => getQProg(q.id)?.bookmarked);
    }
    return qs;
  }

  // ---------- Quiz Engine ----------
  function startQuizSession({ title, subtitle, questions, backView, backOrganId }) {
    const cleanQuestions = (questions || []).filter((q) => q && !q.isolated);
    if (!cleanQuestions.length) {
      alert("Brak pytań spełniających wybrane filtry.");
      return;
    }
    let list;
    if (ui.shuffleQuiz) {
      list = shuffleArray(cleanQuestions);
    } else if (cleanQuestions.length > 1) {
      // Put unanswered & not-yet-mastered questions first so re-entering a topic continues seamlessly
      const unseen = cleanQuestions.filter((q) => !getQProg(q.id) || getQProg(q.id).attempts === 0);
      const unmastered = cleanQuestions.filter((q) => getQProg(q.id)?.attempts > 0 && !isMastered(q.id));
      const mastered = cleanQuestions.filter((q) => isMastered(q.id));
      list = [...unseen, ...unmastered, ...mastered];
    } else {
      list = cleanQuestions.slice();
    }
    ui.view = "quiz";
    ui.quiz = {
      title,
      subtitle,
      backView: backView || "hub",
      backOrganId: backOrganId || null,
      questions: list,
      index: 0,
      selected: [],
      answered: false,
      wasCorrect: false,
      openGraded: false,
      prevIntervalForCard: 0,
      srsChosen: null,
      showHint: false,
      unblurredImgs: new Set(),
      results: [],
      finished: false,
    };
    saveActiveQuizSnapshot();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- View Renderers ----------
  function setActiveNav() {
    document.querySelectorAll(".nav-pill").forEach((btn) => {
      const target = btn.dataset.view;
      const isActive =
        (target === "hub" && (ui.view === "hub" || ui.view === "organ")) ||
        (target === "analytics" && (ui.view === "analytics" || ui.view === "isolated")) ||
        ui.view === target;
      btn.classList.toggle("active", isActive);
    });
  }

  // 1. HUB VIEW (Calm & Scannable)
  function renderHub() {
    const g = getGlobalStats();
    const generalOrgans = DATA.organs.filter((o) => o.group === "general");
    const systemOrgans = DATA.organs.filter((o) => o.group === "organs");
    const overallPct = g.total ? Math.round((g.mastered / g.total) * 100) : 0;

    const renderOrganCard = (organ) => {
      const st = getOrganStats(organ.id);
      const subtitle = st.slides
        ? `${pluralPytania(st.total)} · ${pluralPreparaty(st.slides)}`
        : pluralPytania(st.total);
      const shownCount = st.mastered > 0 ? st.mastered : st.seen;
      const barPct = st.total ? Math.round((shownCount / st.total) * 100) : 0;
      const barLabel = st.mastered > 0
        ? `${st.mastered}/${st.total}`
        : st.seen > 0
          ? `przerob. ${st.seen}/${st.total}`
          : "";
      return `
        <article class="organ-card ${organ.group === "general" ? "is-general" : ""}" data-open-organ="${organ.id}">
          <div class="organ-card-top">
            <div class="organ-icon-box">${ORGAN_ICONS[organ.icon] || ORGAN_ICONS.cell}</div>
            <div class="organ-title-wrap">
              <h3 class="organ-title">${esc(organ.name)}</h3>
              <div class="organ-count-line tnum">${subtitle}</div>
            </div>
          </div>
          <div class="organ-card-bar">
            <div class="slim-track"><div class="slim-fill" style="width:${barPct}%"></div></div>
            ${barLabel ? `<span class="organ-bar-txt tnum">${barLabel}</span>` : ""}
          </div>
        </article>
      `;
    };

    const snap = progress.activeQuiz;
    const snapActiveIds = (snap && Array.isArray(snap.questionIds))
      ? snap.questionIds.filter((id) => QUESTION_MAP[id] && !QUESTION_MAP[id].isolated)
      : [];
    const resumeHtml = snapActiveIds.length ? `
      <div class="resume-banner">
        <div class="resume-banner-info">
          <strong>Wznów niedokończony quiz: ${esc(snap.title || "Ostatni zestaw")}</strong>
          <small class="tnum">Zapisane na pytaniu ${Math.min((snap.index || 0) + 1, snapActiveIds.length)} z ${snapActiveIds.length}</small>
        </div>
        <div class="btn-row">
          <button class="btn btn-sm btn-primary" id="btn-resume-quiz">Wznów →</button>
          <button class="btn btn-sm btn-ghost" id="btn-discard-resume" title="Usuń zapisaną sesję">✕</button>
        </div>
      </div>
    ` : "";

    return `
      ${STORAGE_WARNING ? `<div class="storage-alert"><strong>Uwaga — zapisywanie postępu:</strong> ${esc(STORAGE_WARNING)}</div>` : ""}
      ${resumeHtml}

      <section class="hero-slim">
        <div class="hero-slim-main">
          <h1 class="hero-title">Wybierz narząd i ćwicz pytania</h1>
          <p class="hero-sub">Przerób materiał z danego działu, a potem sprawdź się na pytaniach z ukrytymi odpowiedziami.</p>
          <div class="overall-bar-wrap">
            <div class="slim-track"><div class="slim-fill" style="width:${overallPct}%"></div></div>
            <span class="overall-bar-label tnum">${g.mastered} / ${g.total} opanowanych</span>
          </div>
        </div>

        <div class="quick-actions">
          ${g.due > 0 ? `<button class="btn btn-primary" id="btn-due-review">Powtórki na dziś (${g.due})</button>` : ""}
          ${g.mistakes > 0 ? `<button class="btn btn-soft" id="btn-mistakes-review">Błędne (${g.mistakes})</button>` : ""}
          ${g.bookmarked > 0 ? `<button class="btn btn-secondary" id="btn-bookmarked-quiz">Zakładki (${g.bookmarked})</button>` : ""}
          <button class="btn ${g.due > 0 ? "btn-secondary" : "btn-primary"}" id="btn-mixed-quiz">
            ${g.studiedOrgans.length ? "Quiz mieszany" : "Losowy quiz (20)"}
          </button>
        </div>
      </section>

      <div class="section-head">
        <h2>Patologia ogólna</h2>
      </div>
      <div class="organ-grid">
        ${generalOrgans.map(renderOrganCard).join("")}
      </div>

      <div class="section-head">
        <h2>Narządy i układy</h2>
      </div>
      <div class="organ-grid">
        ${systemOrgans.map(renderOrganCard).join("")}
      </div>
    `;
  }

  // 2. MIND MAP VIEW (Clean Topic Map)
  function renderMindMap() {
    const groups = [
      { label: "Patologia ogólna", items: DATA.organs.filter((o) => o.group === "general") },
      { label: "Narządy i układy", items: DATA.organs.filter((o) => o.group === "organs") },
    ];

    const renderGroup = (grp) => `
      <div>
        <h3 class="mm-group-title">${esc(grp.label)}</h3>
        ${grp.items.map((organ) => {
          const st = getOrganStats(organ.id);
          return `
            <div class="mm-branch">
              <button class="mm-organ-node" data-open-organ="${organ.id}">
                <strong>${esc(organ.name)}</strong>
                <small class="tnum">${pluralPytania(st.total)}</small>
              </button>
              <div class="mm-subtopics">
                ${st.subtopics.map((sub) => {
                  let cls = "";
                  if (sub.attempts > 0) {
                    const acc = Math.round((sub.correct / sub.attempts) * 100);
                    cls = acc >= 80 ? "mastery-strong" : acc >= 55 ? "mastery-mid" : "mastery-weak";
                  }
                  return `
                    <button class="mm-leaf ${cls}" data-mm-organ="${organ.id}" data-mm-sub="${esc(sub.name)}" title="${pluralPytania(sub.total)}">
                      <span>${esc(sub.name)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    return `
      <div class="mindmap-wrap">
        <div class="section-head" style="margin-top:0">
          <h2>Mapa tematów</h2>
          <span class="section-meta">Kliknij dowolny podtemat, aby uruchomić quiz</span>
        </div>
        <div class="mindmap-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:var(--border-strong)"></span> Niećwiczone</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--success)"></span> Opanowane</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--warning)"></span> Do utrwalenia</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--danger)"></span> Słaby punkt</span>
        </div>
        <div class="mm-tree">
          ${groups.map(renderGroup).join("")}
        </div>
      </div>
    `;
  }

  // 2B. UNIFIED PREPARATY & PRACTICALS VIEW
  function renderAtlas() {
    const qNorm = normPl(ui.atlasQuery);
    const isSlides = ui.atlasTab === "slides";

    const organFilterOpts = [
      { id: "__all__", label: "Wszystkie narządy" },
      ...DATA.organs.map((o) => ({ id: o.id, label: o.short || o.name })),
    ];

    let items = [];
    if (isSlides) {
      items = DATA.slides.filter((s) => {
        if (ui.atlasOrganFilter !== "__all__" && s.primary_organ !== ui.atlasOrganFilter && !(s.secondary_organs || []).includes(ui.atlasOrganFilter)) return false;
        if (!qNorm) return true;
        return normPl([s.code, s.name_pl, s.name_lat, s.lab_section, s.subtopic, (s.key_features || []).join(" "), s.clinical_notes].join(" ")).includes(qNorm);
      });
    } else {
      items = DATA.practicals.filter((p) => {
        if (ui.atlasOrganFilter !== "__all__" && p.primary_organ !== ui.atlasOrganFilter && !(p.secondary_organs || []).includes(ui.atlasOrganFilter)) return false;
        if (!qNorm) return true;
        return normPl([p.examiner, p.title, p.diagnosis, p.prompt_or_case, (p.slide_codes || []).join(" "), (p.microscopy_features || []).join(" "), p.clinical_notes].join(" ")).includes(qNorm);
      });
    }

    return `
      <div class="section-head" style="margin-top:0">
        <h2>Preparaty mikroskopowe i zaliczenie praktyczne</h2>
      </div>

      <div class="organ-header-card" style="padding:16px 20px">
        <div class="tabs-bar" style="border-top:none;padding-top:0;margin-bottom:14px">
          <div class="tabs-left">
            <button class="tab-btn ${isSlides ? "active" : ""}" data-atlas-tab="slides">Preparaty mikroskopowe</button>
            <button class="tab-btn ${!isSlides ? "active" : ""}" data-atlas-tab="practicals">Zaliczenie praktyczne</button>
          </div>
        </div>

        <div class="list-toolbar" style="margin-bottom:0">
          <input type="text" class="inline-search" id="input-atlas-search" placeholder="${isSlides ? "Szukaj kodu (np. ZW 1) lub nazwy preparatu…" : "Szukaj prowadzącego, preparatu lub rozpoznania…"}" value="${esc(ui.atlasQuery)}" />
          <div class="btn-row">
            <select id="select-atlas-organ" class="inline-search" style="min-width:185px;max-width:230px;flex:0">
              ${organFilterOpts.map((o) => `<option value="${o.id}" ${ui.atlasOrganFilter === o.id ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
            </select>
            ${isSlides ? `
              <button class="btn btn-sm ${ui.slideFlashcardMode ? "btn-primary" : "btn-secondary"}" id="btn-toggle-slide-fc">
                ${ui.slideFlashcardMode ? "Tryb fiszek: WŁ." : "Ukryj rozpoznania"}
              </button>
            ` : `
              <button class="btn btn-sm ${ui.practicalFlashcardMode ? "btn-primary" : "btn-secondary"}" id="btn-toggle-prac-fc">
                ${ui.practicalFlashcardMode ? "Ukrywanie: WŁ." : "Ukryj rozpoznania"}
              </button>
            `}
          </div>
        </div>
      </div>

      ${items.length === 0
        ? `<div class="empty-state">Brak pozycji dla wybranych kryteriów.</div>`
        : `<div class="slides-grid">${isSlides ? items.map(renderSlideCard).join("") : items.map(renderPracticalCard).join("")}</div>`}
    `;
  }

  // 3. POSTĘPY VIEW (Clean Plain-Polish Progress)
  function renderAnalytics() {
    const allSubs = [];
    for (const organ of DATA.organs) {
      const st = getOrganStats(organ.id);
      for (const sub of st.subtopics) {
        if (sub.attempts > 0) {
          allSubs.push({
            organId: organ.id,
            organName: organ.short || organ.name,
            subtopic: sub.name,
            total: sub.total,
            seen: sub.seen,
            acc: Math.round((sub.correct / sub.attempts) * 100),
          });
        }
      }
    }

    const toReview = allSubs.filter((s) => s.acc < 75).sort((a, b) => a.acc - b.acc).slice(0, 12);
    const mastered = allSubs.filter((s) => s.acc >= 75).sort((a, b) => b.acc - a.acc).slice(0, 12);
    const isoMissingImg = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "missing_image").length;
    const isoIncomplete = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "incomplete_question").length;
    const isoSingleOpt = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "single_option_mcq").length;

    const renderRow = (s) => `
      <div class="glow-row">
        <div class="glow-row-info">
          <strong>${esc(s.subtopic)}</strong>
          <small>${esc(s.organName)} · trafność ${s.acc}%</small>
        </div>
        <button class="btn btn-sm btn-secondary" data-mm-organ="${s.organId}" data-mm-sub="${esc(s.subtopic)}">Ćwicz</button>
      </div>
    `;

    return `
      <div class="section-head" style="margin-top:0">
        <h2>Twoje postępy</h2>
      </div>
      <div class="analytics-grid">
        <div class="panel-card">
          <h3>Do powtórki</h3>
          ${toReview.length
            ? toReview.map(renderRow).join("")
            : `<p class="muted-sm">Rozwiąż kilka pytań w quizie, a tutaj pojawią się tematy, które warto jeszcze raz powtórzyć.</p>`}
        </div>
        <div class="panel-card">
          <h3>Dobrze opanowane</h3>
          ${mastered.length
            ? mastered.map(renderRow).join("")
            : `<p class="muted-sm">Tutaj trafią podtematy, z których osiągasz co najmniej 75% poprawnych odpowiedzi.</p>`}
        </div>
      </div>

      ${ISOLATED_QUESTIONS.length ? `
        <div class="panel-card" style="margin-top:18px">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px">
            <h3 style="margin:0">Odizolowane pytania (${ISOLATED_QUESTIONS.length})</h3>
            <button class="btn btn-sm btn-secondary" id="btn-open-isolated">Przejrzyj osobno →</button>
          </div>
          <p class="muted-sm" style="margin-bottom:0">
            Pytania z oryginalnego PDF-a, na które nie da się odpowiedzieć (brak wymaganego zdjęcia lub preparatu: ${isoMissingImg}, urwana treść: ${isoIncomplete}, brakujące opcje wyboru: ${isoSingleOpt}).
            Są wyłączone z quizów i nie psują postępów, ale możesz je tu przejrzeć jako notatki.
          </p>
        </div>
      ` : ""}
    `;
  }

  // 3B. QUARANTINED / ISOLATED QUESTIONS VIEW (Read-Only Study Notes)
  function renderIsolatedView() {
    const qNorm = normPl(ui.isolatedQuery);
    const isoMissingImg = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "missing_image").length;
    const isoIncomplete = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "incomplete_question").length;
    const isoSingleOpt = ISOLATED_QUESTIONS.filter((q) => q.isolation_reason === "single_option_mcq").length;

    const organFilterOpts = [
      { id: "__all__", label: "Wszystkie narządy" },
      ...DATA.organs.map((o) => ({ id: o.id, label: o.short || o.name })),
    ];

    const list = ISOLATED_QUESTIONS.filter((q) => {
      if (ui.isolatedFilter !== "all" && q.isolation_reason !== ui.isolatedFilter) return false;
      if (ui.isolatedOrganFilter !== "__all__" && q.primary_organ !== ui.isolatedOrganFilter) return false;
      if (!qNorm) return true;
      return normPl([
        q.stem,
        q.subtopic,
        ORGAN_MAP[q.primary_organ]?.name || "",
        (q.options || []).map((o) => o.text).join(" "),
        q.verified_explanation || "",
        q.student_notes || "",
      ].join(" ")).includes(qNorm);
    });

    return `
      <div class="breadcrumb">
        <button id="btn-back-analytics">← Postępy</button>
        <span>/</span>
        <strong>Odizolowane pytania</strong>
      </div>

      <section class="organ-header-card" style="padding:18px 22px">
        <h1 style="font-family:var(--font-serif);font-size:22px;margin:0 0 6px">Odizolowane pytania (${ISOLATED_QUESTIONS.length})</h1>
        <p class="muted-sm" style="margin:0 0 14px">
          Te pytania pochodziły z oryginalnego pliku bez wymaganego zdjęcia preparatu albo z urwaną treścią/opcjami, dlatego zostały całkowicie wyłączone z quizów i nie wpływają na statystyki. Możesz je przejrzeć poniżej wraz z krótkimi wyjaśnieniami z podręcznika.
        </p>

        <div class="filter-group" style="margin-bottom:12px">
          ${[
            ["all", `Wszystkie (${ISOLATED_QUESTIONS.length})`],
            ["missing_image", `Brak zdjęcia (${isoMissingImg})`],
            ["incomplete_question", `Niepełna treść (${isoIncomplete})`],
            ["single_option_mcq", `Urwany test (${isoSingleOpt})`],
          ].map(([val, lbl]) => `<button class="chip ${ui.isolatedFilter === val ? "active" : ""}" data-isolated-filter="${val}">${lbl}</button>`).join("")}
        </div>

        <div class="list-toolbar" style="margin-bottom:0">
          <input type="text" class="inline-search" id="input-isolated-search" placeholder="Szukaj w odizolowanych pytaniach…" value="${esc(ui.isolatedQuery)}" />
          <select id="select-isolated-organ" class="inline-search" style="min-width:185px;max-width:230px;flex:0">
            ${organFilterOpts.map((o) => `<option value="${o.id}" ${ui.isolatedOrganFilter === o.id ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
          </select>
        </div>
      </section>

      ${list.length === 0 ? `<div class="empty-state">Brak odizolowanych pytań pasujących do wybranych filtrów.</div>` : `
        <div class="cards-stack">
          ${list.map((q, idx) => {
            const organ = ORGAN_MAP[q.primary_organ];
            const reasonLbl = ISOLATION_REASON_LABELS[q.isolation_reason] || "Odizolowane";
            const sourcesText = (q.sources && q.sources.length)
              ? q.sources.map((s) => `${s.exam} (str. ${s.page})`).join(" · ")
              : `${q.source_exam || "PDF"} (str. ${q.source_page || "?"})`;
            return `
              <article class="browse-card">
                <div class="browse-card-head">
                  <span class="quiz-crumb">
                    <span class="mono">#${idx + 1}</span> ·
                    <strong>${esc(organ?.short || organ?.name || "")}</strong> ·
                    <span>${esc(q.subtopic)}</span>
                  </span>
                  <span class="isolated-reason-badge">${esc(reasonLbl)}</span>
                </div>
                <p class="browse-stem">${esc(q.stem)}</p>
                ${(q.images && q.images.length) ? `
                  <div class="img-gallery">
                    ${q.images.map((im) => `
                      <figure class="img-figure">
                        <img src="assets/images/${esc(im.file)}" alt="${esc(im.caption || "Preparat")}" loading="lazy" data-lightbox-src="assets/images/${esc(im.file)}" data-lightbox-cap="${esc(im.caption || "")}" />
                        ${im.caption ? `<figcaption class="img-caption">${esc(im.caption)}</figcaption>` : ""}
                      </figure>
                    `).join("")}
                  </div>
                ` : ""}
                ${(q.options && q.options.length) ? `
                  <ul class="browse-opts">
                    ${q.options.map((o) => {
                      const isVer = getEffectiveAnswerLabels(q).includes(o.label);
                      return `<li class="${isVer ? "revealed-correct" : ""}"><strong>${esc(o.label.toUpperCase())}.</strong> ${esc(o.text)}</li>`;
                    }).join("")}
                  </ul>
                ` : ""}
                ${q.verified_explanation ? `
                  <div class="explanation-box" style="margin-top:10px">${esc(q.verified_explanation)}</div>
                ` : ""}
                <div class="pdf-notes-body" style="margin-top:8px;font-size:12.5px">
                  <strong>Źródło:</strong> ${esc(sourcesText)}
                  ${q.student_notes ? ` · <strong>Notatka:</strong> ${esc(q.student_notes)}` : ""}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `}
    `;
  }

  // 4. ORGAN WORKSPACE VIEW (Unified & Uncluttered)
  function renderOrganWorkspace() {
    const organ = ORGAN_MAP[ui.organId];
    if (!organ) {
      ui.view = "hub";
      return renderHub();
    }
    const st = getOrganStats(organ.id);
    const filteredAll = filterOrganQuestions(organ.id);
    const slides = getOrganSlides(organ.id);
    const practicals = getOrganPracticals(organ.id);

    // Fallback to quiz tab if user navigated to an empty slides/practicals tab
    if (ui.organTab === "slides" && !slides.length) ui.organTab = "quiz";
    if (ui.organTab === "practicals" && !practicals.length) ui.organTab = "quiz";

    const filterDrawerHtml = ui.filtersOpen ? `
      <div class="filter-drawer">
        <div class="filter-group">
          ${[
            ["all", "Wszystkie"],
            ["unseen", "Nieprzerobione"],
            ["frequent", "Częste na egzaminach"],
            ["images", "Ze zdjęciami"],
            ["mistakes", "Błędne"],
            ["bookmarked", "Zakładki"],
          ].map(([val, lbl]) => `<button class="chip ${ui.modeFilter === val ? "active" : ""}" data-mode-filter="${val}">${lbl}</button>`).join("")}
        </div>
        <div class="filter-group">
          <label class="chip" style="user-select:none">
            <input type="checkbox" id="chk-secondary" ${ui.includeSecondary ? "checked" : ""} /> + powiązane
          </label>
          <label class="chip" style="user-select:none">
            <input type="checkbox" id="chk-shuffle" ${ui.shuffleQuiz ? "checked" : ""} /> Losuj kolejność
          </label>
        </div>
      </div>
    ` : "";

    let tabBody = "";
    if (ui.organTab === "quiz") {
      tabBody = `
        <div class="subtopic-list">
          ${st.subtopics.map((sub) => {
            const subQs = filterOrganQuestions(organ.id, sub.name);
            const dotCls = !sub.attempts ? "" : (sub.correct / sub.attempts) >= 0.8 ? "strong" : (sub.correct / sub.attempts) >= 0.55 ? "mid" : "weak";
            const metaLine = sub.mastered > 0
              ? `${pluralPytania(subQs.length)} · opanowane ${sub.mastered}/${sub.total}`
              : pluralPytania(subQs.length);
            return `
              <div class="subtopic-row">
                <div class="subtopic-row-left">
                  <span class="subtopic-dot ${dotCls}"></span>
                  <div>
                    <div class="subtopic-name">${esc(sub.name)}</div>
                    <div class="subtopic-meta tnum">${metaLine}</div>
                  </div>
                </div>
                <button class="btn btn-sm btn-soft" data-drill-subtopic="${esc(sub.name)}" ${subQs.length === 0 ? "disabled" : ""}>Ćwicz</button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (ui.organTab === "browse") {
      const qNorm = normPl(ui.browseQuery);
      const list = filteredAll.filter((q) => {
        if (!qNorm) return true;
        return normPl([q.stem, q.subtopic, (q.options || []).map((o) => o.text).join(" "), q.verified_explanation].join(" ")).includes(qNorm);
      });
      tabBody = `
        <div class="list-toolbar">
          <input type="text" class="inline-search" id="input-browse-search" placeholder="Szukaj w tym dziale…" value="${esc(ui.browseQuery)}" />
          <button class="btn btn-sm ${ui.browseRevealAll ? "btn-primary" : "btn-secondary"}" id="btn-toggle-reveal-all">
            ${ui.browseRevealAll ? "Ukryj odpowiedzi" : "Pokaż odpowiedzi"}
          </button>
        </div>
        ${list.length === 0 ? `<div class="empty-state">Brak pytań pasujących do wyszukiwania.</div>` : `
          <div class="cards-stack">
            ${list.map((q, idx) => renderBrowseCard(q, idx + 1)).join("")}
          </div>
        `}
      `;
    } else if (ui.organTab === "slides") {
      tabBody = `
        <div class="list-toolbar">
          <span class="section-meta">${pluralPreparaty(slides.length)} z tego działu</span>
          <button class="btn btn-sm ${ui.slideFlashcardMode ? "btn-primary" : "btn-secondary"}" id="btn-toggle-slide-fc">
            ${ui.slideFlashcardMode ? "Tryb fiszek: WŁ." : "Ukryj rozpoznania (fiszki)"}
          </button>
        </div>
        <div class="slides-grid">${slides.map(renderSlideCard).join("")}</div>
      `;
    } else if (ui.organTab === "practicals") {
      tabBody = `
        <div class="list-toolbar">
          <span class="section-meta">Przypadki z zaliczenia praktycznego (${practicals.length})</span>
          <button class="btn btn-sm ${ui.practicalFlashcardMode ? "btn-primary" : "btn-secondary"}" id="btn-toggle-prac-fc">
            ${ui.practicalFlashcardMode ? "Ukrywanie: WŁ." : "Ukryj rozpoznania"}
          </button>
        </div>
        <div class="slides-grid">${practicals.map(renderPracticalCard).join("")}</div>
      `;
    }

    const headerSub = st.mastered > 0
      ? `${pluralPytania(st.total)} · opanowane ${st.mastered}/${st.total}`
      : pluralPytania(st.total);

    return `
      <div class="breadcrumb">
        <button id="btn-back-hub">← Wszystkie narządy</button>
        <span>/</span>
        <strong>${esc(organ.name)}</strong>
      </div>

      <section class="organ-header-card">
        <div class="organ-header-top">
          <div class="organ-header-title">
            <div class="organ-icon-box">${ORGAN_ICONS[organ.icon] || ORGAN_ICONS.cell}</div>
            <div>
              <h1>${esc(organ.name)}</h1>
              <div class="organ-header-sub tnum">${headerSub}</div>
            </div>
          </div>

          <div class="btn-row">
            <button class="btn btn-primary" id="btn-launch-organ-quiz" ${filteredAll.length === 0 ? "disabled" : ""}>
              Rozpocznij quiz${hasActiveFilters() ? ` (${filteredAll.length})` : ""}
            </button>
            ${filteredAll.length > 20 ? `<button class="btn btn-secondary" id="btn-launch-organ-quiz-20">Seria 20 pytań</button>` : ""}
          </div>
        </div>

        <div class="tabs-bar">
          <div class="tabs-left">
            <button class="tab-btn ${ui.organTab === "quiz" ? "active" : ""}" data-organ-tab="quiz">Podtematy</button>
            <button class="tab-btn ${ui.organTab === "browse" ? "active" : ""}" data-organ-tab="browse">Lista pytań</button>
            ${slides.length ? `<button class="tab-btn ${ui.organTab === "slides" ? "active" : ""}" data-organ-tab="slides">Preparaty (${slides.length})</button>` : ""}
            ${practicals.length ? `<button class="tab-btn ${ui.organTab === "practicals" ? "active" : ""}" data-organ-tab="practicals">Praktyczne (${practicals.length})</button>` : ""}
          </div>
          ${(ui.organTab === "quiz" || ui.organTab === "browse") ? `
            <button class="btn btn-sm btn-ghost" id="btn-toggle-filters">
              ${hasActiveFilters() ? `<span class="filter-toggle-dot"></span>` : ""}
              Filtry ${ui.filtersOpen ? "▴" : "▾"}
            </button>
          ` : ""}
        </div>

        ${(ui.organTab === "quiz" || ui.organTab === "browse") ? filterDrawerHtml : ""}
      </section>

      ${tabBody}
    `;
  }

  function renderBrowseCard(q, num) {
    const rev = ui.browseRevealAll;
    const ans = getEffectiveAnswerLabels(q);
    const isOpenCard = isOpenRecallCard(q);
    return `
      <article class="browse-card">
        <div class="browse-card-head">
          <span class="quiz-crumb"><span class="mono">#${num}</span> · <strong>${esc(q.subtopic)}</strong>${q.frequency >= 2 ? ` · częste na egzaminach` : ""}${isOpenCard ? ` · pytanie otwarte` : ""}</span>
          <button class="btn btn-sm btn-soft" data-jump-question="${q.id}">Ćwicz</button>
        </div>
        <p class="browse-stem">${esc(q.stem)}</p>
        ${(q.images && q.images.length) ? `
          <div class="img-gallery">
            ${q.images.map((im) => `
              <figure class="img-figure">
                <img src="assets/images/${esc(im.file)}" alt="${esc(im.caption || "Preparat")}" loading="lazy" data-lightbox-src="assets/images/${esc(im.file)}" data-lightbox-cap="${esc(im.caption || "")}" />
                ${im.caption ? `<figcaption class="img-caption">${esc(im.caption)}</figcaption>` : ""}
              </figure>
            `).join("")}
          </div>
        ` : ""}
        ${!isOpenCard ? `
          <ul class="browse-opts">
            ${q.options.map((o) => {
              const isVer = rev && ans.includes(o.label);
              return `
                <li class="${isVer ? "revealed-correct" : ""}">
                  <strong>${esc(o.label.toUpperCase())}.</strong> ${esc(o.text)}
                </li>
              `;
            }).join("")}
          </ul>
        ` : (rev && q.options && q.options.length === 1 ? `
          <div class="open-answer-box" style="margin-top:8px"><strong>Odpowiedź:</strong> ${esc(q.options[0].text)}</div>
        ` : (!rev ? `<p class="muted-sm" style="margin:6px 0 0">Pytanie otwarte — kliknij „Pokaż odpowiedzi” lub „Ćwicz”.</p>` : ""))}
        ${rev && q.verified_explanation ? `
          <div class="explanation-box" style="margin-top:10px">${esc(q.verified_explanation)}</div>
        ` : ""}
      </article>
    `;
  }

  function renderSlideCard(s) {
    const fc = ui.slideFlashcardMode;
    return `
      <article class="slide-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span class="slide-code">${esc(s.code || "PREPARAT")}</span>
          <span style="font-size:12px;color:var(--ink-muted)">${esc(ORGAN_MAP[s.primary_organ]?.short || "")}</span>
        </div>
        <div class="${fc ? "flashcard-hidden" : ""}" ${fc ? `onclick="this.classList.remove('flashcard-hidden')"` : ""}>
          <h3 class="slide-title-pl">${esc(s.name_pl)}</h3>
          ${s.name_lat ? `<p class="slide-title-lat">${esc(s.name_lat)}</p>` : ""}
        </div>
        ${(s.images && s.images.length) ? `
          <div class="img-gallery" style="margin-bottom:4px">
            ${s.images.map((fname) => `
              <figure class="img-figure">
                <img src="assets/images/${esc(fname)}" alt="${esc(s.name_pl)}" loading="lazy" style="max-height:210px" data-lightbox-src="assets/images/${esc(fname)}" data-lightbox-cap="${esc(s.code ? s.code + " — " : "")}${esc(s.name_pl)}" />
              </figure>
            `).join("")}
          </div>
        ` : ""}
        ${(s.key_features && s.key_features.length) ? `
          <ul class="slide-features">
            ${s.key_features.map((f) => `<li>${esc(f)}</li>`).join("")}
          </ul>
        ` : ""}
        ${s.clinical_notes ? `<div class="pdf-notes-body">${esc(s.clinical_notes)}</div>` : ""}
      </article>
    `;
  }

  function renderPracticalCard(p) {
    const fc = ui.practicalFlashcardMode;
    return `
      <article class="slide-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span class="badge badge-neutral">${esc(p.examiner || "Praktyczne")}</span>
          ${(p.slide_codes && p.slide_codes.length) ? `<span class="slide-code">${esc(p.slide_codes.join(", "))}</span>` : ""}
        </div>
        <p style="margin:0;font-size:14px;font-weight:500">${esc(p.prompt_or_case || p.title)}</p>
        ${(p.images && p.images.length) ? `
          <div class="img-gallery" style="margin-bottom:4px">
            ${p.images.map((fname) => `
              <figure class="img-figure">
                <img src="assets/images/${esc(fname)}" alt="${esc(p.title || "Praktyczne")}" loading="lazy" style="max-height:220px" data-lightbox-src="assets/images/${esc(fname)}" data-lightbox-cap="${esc(p.diagnosis || p.title || "")}" />
              </figure>
            `).join("")}
          </div>
        ` : ""}
        <div class="${fc ? "flashcard-hidden" : ""}" ${fc ? `onclick="this.classList.remove('flashcard-hidden')"` : ""}>
          <div style="padding:8px 11px;border-radius:8px;background:var(--success-soft);border:1px solid var(--success-border);font-size:13.5px">
            <strong style="color:var(--success)">Rozpoznanie:</strong> ${esc(p.diagnosis || p.title)}
          </div>
          ${(p.microscopy_features && p.microscopy_features.length) ? `
            <ul class="slide-features" style="margin-top:8px">
              ${p.microscopy_features.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
          ` : ""}
          ${p.clinical_notes ? `<div class="pdf-notes-body" style="margin-top:8px">${esc(p.clinical_notes)}</div>` : ""}
        </div>
      </article>
    `;
  }

  // 5. ACTIVE QUIZ VIEW (Distraction-Free)
  function renderQuiz() {
    const qz = ui.quiz;
    if (!qz) {
      ui.view = "hub";
      return renderHub();
    }

    // Session Complete Summary
    if (qz.finished) {
      const total = qz.results.length;
      const correctCount = qz.results.filter((r) => r.correct).length;
      const pct = total ? Math.round((correctCount / total) * 100) : 0;
      const wrongIds = qz.results.filter((r) => !r.correct).map((r) => r.qId);

      const subMap = new Map();
      for (const r of qz.results) {
        if (!subMap.has(r.subtopic)) subMap.set(r.subtopic, { name: r.subtopic, ok: 0, tot: 0 });
        const e = subMap.get(r.subtopic);
        e.tot++;
        if (r.correct) e.ok++;
      }
      const subs = Array.from(subMap.values()).sort((a, b) => (a.ok / a.tot) - (b.ok / b.tot));
      const weakSubs = subs.filter((s) => (s.ok / s.tot) < 0.75);
      const goodSubs = subs.filter((s) => (s.ok / s.tot) >= 0.75);

      return `
        <div class="summary-card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:20px">
            <div>
              <h1 style="font-family:var(--font-serif);margin:0 0 4px;font-size:23px">${esc(qz.title)}</h1>
              <p class="muted-sm" style="margin:0">Podsumowanie sesji</p>
            </div>
            <div style="text-align:right">
              <div class="summary-score-big tnum">${pct}%</div>
              <div class="muted-sm tnum" style="margin:2px 0 0">${correctCount} z ${total} poprawnych</div>
            </div>
          </div>

          ${weakSubs.length ? `
            <h3 style="font-size:15px;margin:16px 0 8px">Do powtórzenia</h3>
            ${weakSubs.map((s) => `
              <div class="glow-row">
                <strong>${esc(s.name)}</strong>
                <span class="badge badge-danger tnum">${s.ok}/${s.tot}</span>
              </div>
            `).join("")}
          ` : ""}

          ${goodSubs.length ? `
            <h3 style="font-size:15px;margin:16px 0 8px">Opanowane</h3>
            ${goodSubs.map((s) => `
              <div class="glow-row">
                <strong>${esc(s.name)}</strong>
                <span class="badge badge-success tnum">${s.ok}/${s.tot}</span>
              </div>
            `).join("")}
          ` : ""}

          <div class="btn-row" style="margin-top:22px">
            ${wrongIds.length ? `<button class="btn btn-primary" id="btn-retry-session-wrong">Powtórz błędne (${wrongIds.length})</button>` : ""}
            <button class="btn btn-secondary" id="btn-exit-quiz">Wróć</button>
          </div>
        </div>
      `;
    }

    const q = qz.questions[qz.index];
    const organ = ORGAN_MAP[q.primary_organ];
    const isOpenCard = isOpenRecallCard(q);
    const effAns = getEffectiveAnswerLabels(q);
    const isMulti = !isOpenCard && (q.question_type === "multi_choice" || effAns.length > 1);
    const isBookmarked = !!getQProg(q.id)?.bookmarked;
    const pctBar = Math.round(((qz.index + (qz.answered ? 1 : 0)) / qz.questions.length) * 100);

    const sourcesText = (q.sources && q.sources.length)
      ? q.sources.map((s) => `${s.exam} (str. ${s.page})`).join(" · ")
      : `${q.source_exam || "PDF"} (str. ${q.source_page || "?"})`;

    return `
      <div class="quiz-shell">
        <div class="quiz-progress-header">
          <button class="btn btn-sm btn-ghost" id="btn-exit-quiz">← Zapisz i wyjdź</button>
          <div class="progress-track"><div class="progress-fill" style="width:${pctBar}%"></div></div>
          <span class="mono" style="font-weight:600">${qz.index + 1} / ${qz.questions.length}</span>
        </div>

        <section class="quiz-card">
          <div class="quiz-card-meta">
            <div class="quiz-crumb">
              <strong>${esc(organ?.short || organ?.name || "")}</strong>
              <span>·</span>
              <span>${esc(q.subtopic)}</span>
              ${q.frequency >= 2 ? `<span class="badge badge-hot">Częste</span>` : ""}
              ${isMulti ? `<span class="badge badge-indigo">Wielokrotny wybór</span>` : ""}
              ${isOpenCard ? `<span class="badge badge-indigo">Pytanie otwarte</span>` : ""}
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              ${q.memory_aid && !qz.answered ? `<button class="btn btn-sm btn-ghost" id="btn-toggle-hint" title="Podpowiedź (H)">Podpowiedź</button>` : ""}
              <button class="icon-btn" id="btn-bookmark-q" title="Zapisz do zakładek (F)" style="${isBookmarked ? "color:var(--warning);border-color:var(--warning-border);background:var(--warning-soft)" : ""}">
                ${isBookmarked ? "★" : "☆"}
              </button>
            </div>
          </div>

          <h2 class="quiz-stem">${esc(q.stem)}</h2>

          ${(q.images && q.images.length) ? `
            <div class="img-gallery">
              ${q.images.map((im, i) => {
                const blurred = settings.blurSpoilers && im.has_spoiler_text && !qz.answered && !qz.unblurredImgs.has(i);
                return `
                  <figure class="img-figure ${blurred ? "spoiler-blurred" : ""}">
                    <img src="assets/images/${esc(im.file)}" alt="${esc(im.caption || "Zdjęcie preparatu")}"
                      ${blurred ? `data-unblur-idx="${i}"` : `data-lightbox-src="assets/images/${esc(im.file)}" data-lightbox-cap="${esc(im.caption || "")}"`} />
                    ${blurred ? `
                      <div class="spoiler-overlay" data-unblur-idx="${i}">
                        <span>Zdjęcie ma dopiski — kliknij, aby odsłonić</span>
                      </div>
                    ` : ""}
                    <figcaption class="img-caption">
                      <span>${esc(im.caption || "Zdjęcie z pytania")}</span>
                      ${!blurred ? `<button class="btn-ghost-sm" data-lightbox-src="assets/images/${esc(im.file)}" data-lightbox-cap="${esc(im.caption || "")}">Powiększ</button>` : ""}
                    </figcaption>
                  </figure>
                `;
              }).join("")}
            </div>
          ` : ""}

          ${qz.showHint && q.memory_aid && !qz.answered ? `
            <div class="memory-aid-box" style="margin-bottom:14px">
              <strong>Podpowiedź:</strong> ${esc(q.memory_aid)}
            </div>
          ` : ""}

          ${!isOpenCard ? `
            <div class="options-list">
              ${q.options.map((opt) => {
                const isSel = qz.selected.includes(opt.label);
                let cls = "";
                if (!qz.answered && isSel) cls = "selected";
                if (qz.answered) {
                  const isRight = effAns.includes(opt.label);
                  if (isRight) cls = "is-correct";
                  else if (isSel && !isRight) cls = "is-wrong";
                }
                return `
                  <button class="option-btn ${cls}" data-opt-label="${esc(opt.label)}" ${qz.answered ? "disabled" : ""}>
                    <span class="option-key">${esc(opt.label)}</span>
                    <div class="option-body">
                      <div>${esc(opt.text)}</div>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
            ${isMulti && !qz.answered ? `
              <div style="margin-top:14px;display:flex;justify-content:flex-end">
                <button class="btn btn-primary" id="btn-submit-multi" ${qz.selected.length === 0 ? "disabled" : ""}>Sprawdź</button>
              </div>
            ` : ""}
          ` : `
            ${!qz.answered ? `
              <div class="open-card-prompt">
                <span class="muted-sm" style="margin:0">Przypomnij sobie odpowiedź w głowie, a potem odsłoń klucz.</span>
                <button class="btn btn-primary" id="btn-reveal-open">Pokaż odpowiedź</button>
              </div>
            ` : ""}
          `}

          ${qz.answered ? renderFeedbackPanel(q, qz, sourcesText) : ""}

          <div class="quiz-footer-nav">
            ${!qz.answered && !isOpenCard && !isMulti ? `<button class="btn btn-sm btn-ghost" id="btn-reveal-open">Nie wiem — pokaż odpowiedź</button>` : ""}
            ${qz.answered ? `
              <button class="btn btn-primary" id="btn-next-q">
                ${qz.index + 1 < qz.questions.length ? "Następne pytanie →" : "Podsumowanie →"}
              </button>
            ` : ""}
          </div>
        </section>
      </div>
    `;
  }

  function renderFeedbackPanel(q, qz, sourcesText) {
    const effAns = getEffectiveAnswerLabels(q);
    const isOpenCard = isOpenRecallCard(q);
    const singleOpenAnswer = (isOpenCard && q.options && q.options.length === 1) ? q.options[0].text : null;

    let verdictHtml = "";
    if (!isOpenCard && effAns.length) {
      const verdictCls = qz.wasCorrect ? "correct" : "wrong";
      const verdictTxt = qz.wasCorrect
        ? "✓ Dobrze!"
        : `✕ Poprawna odpowiedź: ${effAns.map((l) => l.toUpperCase()).join(", ")}`;
      verdictHtml = `<div class="verdict-line ${verdictCls}">${esc(verdictTxt)}</div>`;
    } else if (isOpenCard && qz.openGraded) {
      const verdictCls = qz.wasCorrect ? "correct" : "wrong";
      const verdictTxt = qz.wasCorrect
        ? "✓ Oznaczono jako opanowane"
        : "Do powtórki — wróci w dzisiejszych powtórkach";
      verdictHtml = `<div class="verdict-line ${verdictCls}">${esc(verdictTxt)}</div>`;
    } else if (isOpenCard && !singleOpenAnswer) {
      verdictHtml = `<div class="verdict-line info">Porównaj swoją odpowiedź z wyjaśnieniem:</div>`;
    }

    const optNotes = (q.options || [])
      .filter((o) => o.option_note)
      .map((o) => `${o.label.toUpperCase()}: ${o.option_note}`);

    const srsChoices = isOpenCard
      ? [
          [1, "Nie pamiętam"],
          [2, "Trudne"],
          [3, "Umiem ✓"],
          [4, "Łatwe"],
        ]
      : [
          [1, "Powtórz dziś"],
          [2, "Trudne"],
          [3, "OK"],
          [4, "Łatwe"],
        ];

    return `
      <div class="feedback-panel">
        ${singleOpenAnswer ? `
          <div class="open-answer-box"><strong>Odpowiedź:</strong> ${esc(singleOpenAnswer)}</div>
        ` : ""}

        ${verdictHtml}

        ${q.verified_explanation ? `
          <div class="explanation-box">${esc(q.verified_explanation)}</div>
        ` : ""}

        ${(q.timeline_steps && q.timeline_steps.length) ? `
          <div class="timeline-box">
            <h4>Kolejność zmian</h4>
            <div class="timeline-steps">
              ${q.timeline_steps.map((step, i) => `
                ${i > 0 ? `<span class="timeline-arrow">→</span>` : ""}
                <span class="timeline-step"><span class="step-num">${i + 1}</span> ${esc(step)}</span>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${q.memory_aid ? `
          <div class="memory-aid-box">
            <strong>Jak zapamiętać:</strong> ${esc(q.memory_aid)}
          </div>
        ` : ""}

        <details class="pdf-notes-details">
          <summary>Notatki i źródło z oryginalnego PDF-a</summary>
          <div class="pdf-notes-body">
            <div><strong>Źródło:</strong> ${esc(sourcesText)}</div>
            ${q.student_notes ? `<div style="margin-top:6px"><strong>Komentarze studentów:</strong> ${esc(q.student_notes)}</div>` : ""}
            ${optNotes.length ? `<div style="margin-top:6px"><strong>Dopiski przy opcjach:</strong> ${esc(optNotes.join(" | "))}</div>` : ""}
          </div>
        </details>

        <div class="srs-bar ${isOpenCard && !qz.openGraded ? "srs-bar-highlight" : ""}">
          <span style="font-size:12.5px;color:var(--ink-muted)">${isOpenCard ? "Czy pamiętałaś odpowiedź?" : "Jak dobrze pamiętasz?"}</span>
          <div class="srs-buttons">
            ${srsChoices.map(([qual, label]) => `
              <button class="srs-btn ${qz.srsChosen === qual ? "active" : ""}" data-srs-qual="${qual}">${label}</button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- Quiz Interaction Handlers ----------
  function revealOpenCard() {
    const qz = ui.quiz;
    if (!qz || qz.answered) return;
    qz.answered = true;
    qz.openGraded = false;
    qz.wasCorrect = false;
    qz.srsChosen = null;
    saveActiveQuizSnapshot();
    render();
  }

  function gradeOpenCard(qual, shouldRender = true) {
    const qz = ui.quiz;
    if (!qz || !qz.answered) return;
    const q = qz.questions[qz.index];
    const wasCorrect = qual >= 2;
    const now = Date.now();
    const prev = progress.q[q.id] || {
      attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0,
      intervalDays: 0, dueAt: 0, ease: 2.3, bookmarked: false,
    };
    const next = { ...prev };
    if (!qz.openGraded) {
      qz.prevIntervalForCard = prev.intervalDays || 0;
      next.attempts += 1;
      if (wasCorrect) next.correct += 1;
      next.lastCorrect = wasCorrect;
      qz.results.push({
        qId: q.id,
        subtopic: q.subtopic || "Ogólne",
        organId: q.primary_organ,
        correct: wasCorrect,
      });
    } else if (qz.wasCorrect !== wasCorrect) {
      next.correct = Math.max(0, next.correct + (wasCorrect ? 1 : -1));
      next.lastCorrect = wasCorrect;
      const lastRes = qz.results[qz.results.length - 1];
      if (lastRes && lastRes.qId === q.id) lastRes.correct = wasCorrect;
    }
    next.lastSeen = now;
    applySrsSchedule(next, qz.prevIntervalForCard || 0, qual, now);
    progress.q[q.id] = next;
    qz.openGraded = true;
    qz.wasCorrect = wasCorrect;
    qz.srsChosen = qual;
    saveActiveQuizSnapshot();
    if (shouldRender) render();
  }

  function submitQuizAnswer(labels) {
    const qz = ui.quiz;
    if (!qz || qz.answered) return;
    const q = qz.questions[qz.index];
    const eff = getEffectiveAnswerLabels(q).slice().sort();
    const sel = labels.slice().sort();

    const wasCorrect = eff.length > 0 && eff.length === sel.length && eff.every((v, i) => v === sel[i]);
    qz.selected = sel;
    qz.answered = true;
    qz.wasCorrect = wasCorrect;
    qz.srsChosen = wasCorrect ? 3 : 1;

    recordAnswer(q.id, wasCorrect, null);
    qz.results.push({
      qId: q.id,
      subtopic: q.subtopic || "Ogólne",
      organId: q.primary_organ,
      correct: wasCorrect,
    });
    saveActiveQuizSnapshot();
    render();
  }

  function advanceQuiz() {
    const qz = ui.quiz;
    if (!qz) return;
    const curQ = qz.questions[qz.index];
    if (curQ && isOpenRecallCard(curQ) && qz.answered && !qz.openGraded) {
      gradeOpenCard(3, false);
    }
    if (qz.index + 1 < qz.questions.length) {
      qz.index += 1;
      qz.selected = [];
      qz.answered = false;
      qz.wasCorrect = false;
      qz.openGraded = false;
      qz.prevIntervalForCard = 0;
      qz.srsChosen = null;
      qz.showHint = false;
      qz.unblurredImgs = new Set();
      saveActiveQuizSnapshot();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      qz.finished = true;
      progress.activeQuiz = null;
      persistProgress();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ---------- Search Modal ----------
  function renderSearchResults() {
    const input = document.getElementById("global-search-input");
    const box = document.getElementById("search-results");
    const raw = (input.value || "").trim();
    const q = normPl(raw);
    const terms = q.split(/\s+/).filter(Boolean);
    const scope = ui.searchScope;

    const hits = [];
    const matchBlob = (blob) => terms.every((t) => blob.includes(t));

    if (scope === "all" || scope === "questions") {
      for (const entry of SEARCH_INDEX.questions) {
        if (!terms.length || matchBlob(entry.blob)) {
          hits.push({ kind: "question", item: entry.item });
          if (hits.length >= 45) break;
        }
      }
    }
    if ((scope === "all" || scope === "slides") && hits.length < 60) {
      for (const entry of SEARCH_INDEX.slides) {
        if (!terms.length || matchBlob(entry.blob)) {
          hits.push({ kind: "slide", item: entry.item });
          if (hits.length >= 60) break;
        }
      }
    }
    if ((scope === "all" || scope === "practicals") && hits.length < 75) {
      for (const entry of SEARCH_INDEX.practicals) {
        if (!terms.length || matchBlob(entry.blob)) {
          hits.push({ kind: "practical", item: entry.item });
          if (hits.length >= 75) break;
        }
      }
    }

    if (!hits.length) {
      box.innerHTML = `<div class="empty-state" style="border:none;padding:28px">Brak wyników dla „${esc(raw)}”.</div>`;
      return;
    }

    box.innerHTML = hits.map((h) => {
      if (h.kind === "question") {
        const it = h.item;
        return `
          <button class="search-hit" data-search-jump-q="${it.id}">
            <div class="search-hit-title">${esc(it.stem.slice(0, 145))}${it.stem.length > 145 ? "…" : ""}</div>
            <div class="search-hit-meta">
              <span>${esc(ORGAN_MAP[it.primary_organ]?.short || "")} · ${esc(it.subtopic)}</span>
            </div>
          </button>
        `;
      }
      if (h.kind === "slide") {
        const it = h.item;
        return `
          <button class="search-hit" data-search-jump-organ="${it.primary_organ}" data-search-tab="slides">
            <div class="search-hit-title">${esc(it.code ? it.code + " — " : "")}${esc(it.name_pl)}</div>
            <div class="search-hit-meta">
              <span>Preparat · ${esc(ORGAN_MAP[it.primary_organ]?.short || "")}</span>
            </div>
          </button>
        `;
      }
      const it = h.item;
      return `
        <button class="search-hit" data-search-jump-organ="${it.primary_organ}" data-search-tab="practicals">
          <div class="search-hit-title">${esc(it.diagnosis || it.title)}</div>
          <div class="search-hit-meta">
            <span>Praktyczne · ${esc(it.examiner || "")} · ${esc(ORGAN_MAP[it.primary_organ]?.short || "")}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
  }
  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
  }
  function openLightbox(src, caption) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-caption").textContent = caption || "";
    openModal("lightbox-modal");
  }

  // ---------- Master Render & Event Delegation ----------
  function render() {
    setActiveNav();
    const main = document.getElementById("main-content");
    if (ui.view === "hub") main.innerHTML = renderHub();
    else if (ui.view === "mindmap") main.innerHTML = renderMindMap();
    else if (ui.view === "atlas") main.innerHTML = renderAtlas();
    else if (ui.view === "analytics") main.innerHTML = renderAnalytics();
    else if (ui.view === "isolated") main.innerHTML = renderIsolatedView();
    else if (ui.view === "organ") main.innerHTML = renderOrganWorkspace();
    else if (ui.view === "quiz") main.innerHTML = renderQuiz();
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    const main = document.getElementById("main-content");

    // Hub quick actions
    main.querySelector("#btn-resume-quiz")?.addEventListener("click", () => {
      resumeSavedQuiz();
    });
    main.querySelector("#btn-discard-resume")?.addEventListener("click", () => {
      progress.activeQuiz = null;
      persistProgress();
      render();
    });
    main.querySelector("#btn-due-review")?.addEventListener("click", () => {
      const dueQs = ACTIVE_QUESTIONS.filter((q) => isDue(q.id));
      startQuizSession({ title: "Powtórki na dziś", subtitle: "", questions: dueQs, backView: "hub" });
    });
    main.querySelector("#btn-mistakes-review")?.addEventListener("click", () => {
      const errQs = ACTIVE_QUESTIONS.filter((q) => isMistake(q.id));
      startQuizSession({ title: "Błędne odpowiedzi", subtitle: "", questions: errQs, backView: "hub" });
    });
    main.querySelector("#btn-bookmarked-quiz")?.addEventListener("click", () => {
      const bmQs = ACTIVE_QUESTIONS.filter((q) => getQProg(q.id)?.bookmarked);
      startQuizSession({ title: "Zakładki", subtitle: "", questions: bmQs, backView: "hub" });
    });
    main.querySelector("#btn-mixed-quiz")?.addEventListener("click", () => {
      const g = getGlobalStats();
      let pool = g.studiedOrgans.length
        ? ACTIVE_QUESTIONS.filter((q) => g.studiedOrgans.includes(q.primary_organ))
        : ACTIVE_QUESTIONS.filter((q) => q.frequency >= 2 || q.repeated_hint);
      if (pool.length < 15) pool = ACTIVE_QUESTIONS;
      const sample = shuffleArray(pool).slice(0, 20);
      startQuizSession({
        title: g.studiedOrgans.length ? "Quiz mieszany" : "Losowy quiz (20)",
        subtitle: "",
        questions: sample,
        backView: "hub",
      });
    });

    // Open organ
    main.querySelectorAll("[data-open-organ]").forEach((el) => {
      el.addEventListener("click", () => {
        ui.view = "organ";
        ui.organId = el.dataset.openOrgan;
        ui.organTab = "quiz";
        ui.filtersOpen = false;
        ui.modeFilter = "all";
        ui.browseQuery = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Mind map & analytics subtopic drill
    main.querySelectorAll("[data-mm-organ]").forEach((el) => {
      el.addEventListener("click", () => {
        const oid = el.dataset.mmOrgan;
        const sub = el.dataset.mmSub;
        const qs = getOrganQuestions(oid, false).filter((q) => (q.subtopic || "Ogólne") === sub);
        startQuizSession({
          title: `${ORGAN_MAP[oid]?.short || ""}: ${sub}`,
          subtitle: "",
          questions: qs,
          backView: "organ",
          backOrganId: oid,
        });
      });
    });

    // Open isolated questions quarantine view
    main.querySelector("#btn-open-isolated")?.addEventListener("click", () => {
      ui.view = "isolated";
      ui.isolatedFilter = "all";
      ui.isolatedOrganFilter = "__all__";
      ui.isolatedQuery = "";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    main.querySelector("#btn-back-analytics")?.addEventListener("click", () => {
      ui.view = "analytics";
      render();
    });
    main.querySelectorAll("[data-isolated-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.isolatedFilter = btn.dataset.isolatedFilter;
        render();
      });
    });
    main.querySelector("#select-isolated-organ")?.addEventListener("change", (e) => {
      ui.isolatedOrganFilter = e.target.value;
      render();
    });
    main.querySelector("#input-isolated-search")?.addEventListener("input", (e) => {
      ui.isolatedQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("input-isolated-search");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    // Jump to single question
    main.querySelectorAll("[data-jump-question]").forEach((el) => {
      el.addEventListener("click", () => {
        const q = QUESTION_MAP[el.dataset.jumpQuestion];
        if (!q) return;
        startQuizSession({
          title: `${ORGAN_MAP[q.primary_organ]?.short || "Pytanie"}: ${q.subtopic}`,
          subtitle: "",
          questions: [q],
          backView: ui.view === "organ" ? "organ" : "analytics",
          backOrganId: q.primary_organ,
        });
      });
    });

    // Organ workspace controls
    main.querySelector("#btn-back-hub")?.addEventListener("click", () => {
      ui.view = "hub";
      render();
    });
    main.querySelectorAll("[data-organ-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.organTab = btn.dataset.organTab;
        render();
      });
    });
    main.querySelector("#btn-toggle-filters")?.addEventListener("click", () => {
      ui.filtersOpen = !ui.filtersOpen;
      render();
    });
    main.querySelectorAll("[data-mode-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.modeFilter = btn.dataset.modeFilter;
        render();
      });
    });
    main.querySelector("#chk-secondary")?.addEventListener("change", (e) => {
      ui.includeSecondary = e.target.checked;
      render();
    });
    main.querySelector("#chk-shuffle")?.addEventListener("change", (e) => {
      ui.shuffleQuiz = e.target.checked;
      render();
    });
    main.querySelector("#btn-launch-organ-quiz")?.addEventListener("click", () => {
      const organ = ORGAN_MAP[ui.organId];
      const qs = filterOrganQuestions(ui.organId);
      startQuizSession({
        title: organ.name,
        subtitle: "",
        questions: qs,
        backView: "organ",
        backOrganId: ui.organId,
      });
    });
    main.querySelector("#btn-launch-organ-quiz-20")?.addEventListener("click", () => {
      const organ = ORGAN_MAP[ui.organId];
      const qs = shuffleArray(filterOrganQuestions(ui.organId)).slice(0, 20);
      startQuizSession({
        title: `${organ.name} (20 pytań)`,
        subtitle: "",
        questions: qs,
        backView: "organ",
        backOrganId: ui.organId,
      });
    });
    main.querySelectorAll("[data-drill-subtopic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sub = btn.dataset.drillSubtopic;
        const organ = ORGAN_MAP[ui.organId];
        const qs = filterOrganQuestions(ui.organId, sub);
        startQuizSession({
          title: `${organ.short || organ.name}: ${sub}`,
          subtitle: "",
          questions: qs,
          backView: "organ",
          backOrganId: ui.organId,
        });
      });
    });
    main.querySelector("#input-browse-search")?.addEventListener("input", (e) => {
      ui.browseQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("input-browse-search");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    main.querySelector("#btn-toggle-reveal-all")?.addEventListener("click", () => {
      ui.browseRevealAll = !ui.browseRevealAll;
      render();
    });
    main.querySelector("#btn-toggle-slide-fc")?.addEventListener("click", () => {
      ui.slideFlashcardMode = !ui.slideFlashcardMode;
      render();
    });
    main.querySelector("#btn-toggle-prac-fc")?.addEventListener("click", () => {
      ui.practicalFlashcardMode = !ui.practicalFlashcardMode;
      render();
    });
    main.querySelectorAll("[data-atlas-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.atlasTab = btn.dataset.atlasTab;
        render();
      });
    });
    main.querySelector("#select-atlas-organ")?.addEventListener("change", (e) => {
      ui.atlasOrganFilter = e.target.value;
      render();
    });
    main.querySelector("#input-atlas-search")?.addEventListener("input", (e) => {
      ui.atlasQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("input-atlas-search");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    // Quiz view controls
    main.querySelector("#btn-exit-quiz")?.addEventListener("click", () => {
      const backView = ui.quiz?.backView || "hub";
      const backOrganId = ui.quiz?.backOrganId;
      if (ui.quiz && !ui.quiz.finished) saveActiveQuizSnapshot();
      ui.quiz = null;
      if (backView === "organ" && backOrganId) {
        ui.view = "organ";
        ui.organId = backOrganId;
      } else {
        ui.view = backView;
      }
      render();
    });
    main.querySelector("#btn-retry-session-wrong")?.addEventListener("click", () => {
      const wrongQs = ui.quiz.results.filter((r) => !r.correct).map((r) => QUESTION_MAP[r.qId]).filter((q) => q && !q.isolated);
      startQuizSession({
        title: `Powtórka błędów: ${ui.quiz.title}`,
        subtitle: "",
        questions: wrongQs,
        backView: ui.quiz.backView,
        backOrganId: ui.quiz.backOrganId,
      });
    });
    main.querySelector("#btn-bookmark-q")?.addEventListener("click", () => {
      const q = ui.quiz.questions[ui.quiz.index];
      toggleBookmark(q.id);
      render();
    });
    main.querySelector("#btn-toggle-hint")?.addEventListener("click", () => {
      ui.quiz.showHint = !ui.quiz.showHint;
      render();
    });
    main.querySelectorAll("[data-unblur-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        ui.quiz.unblurredImgs.add(Number(el.dataset.unblurIdx));
        render();
      });
    });
    main.querySelectorAll("[data-opt-label]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qz = ui.quiz;
        if (!qz || qz.answered) return;
        const q = qz.questions[qz.index];
        const lbl = btn.dataset.optLabel;
        const isMulti = q.question_type === "multi_choice" || getEffectiveAnswerLabels(q).length > 1;
        if (isMulti) {
          if (qz.selected.includes(lbl)) qz.selected = qz.selected.filter((x) => x !== lbl);
          else qz.selected.push(lbl);
          render();
        } else {
          submitQuizAnswer([lbl]);
        }
      });
    });
    main.querySelector("#btn-submit-multi")?.addEventListener("click", () => {
      submitQuizAnswer(ui.quiz.selected);
    });
    main.querySelector("#btn-reveal-open")?.addEventListener("click", () => {
      const q = ui.quiz?.questions[ui.quiz.index];
      if (q && isOpenRecallCard(q)) revealOpenCard();
      else submitQuizAnswer([]);
    });
    main.querySelectorAll("[data-srs-qual]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qual = Number(btn.dataset.srsQual);
        const q = ui.quiz.questions[ui.quiz.index];
        if (isOpenRecallCard(q)) {
          gradeOpenCard(qual, true);
        } else {
          ui.quiz.srsChosen = qual;
          recordAnswer(q.id, qual >= 2, qual);
          saveActiveQuizSnapshot();
          render();
        }
      });
    });
    main.querySelector("#btn-next-q")?.addEventListener("click", advanceQuiz);

    // Lightbox triggers
    main.querySelectorAll("[data-lightbox-src]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxCap);
      });
    });
  }

  // ---------- Global Static Event Bindings ----------
  function init() {
    applyTheme();
    document.getElementById("toggle-spoiler-blur").checked = !!settings.blurSpoilers;

    document.getElementById("btn-home").addEventListener("click", () => {
      if (ui.quiz && !ui.quiz.finished) saveActiveQuizSnapshot();
      ui.view = "hub";
      ui.quiz = null;
      render();
    });

    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (ui.quiz && !ui.quiz.finished) saveActiveQuizSnapshot();
        ui.view = btn.dataset.view;
        ui.quiz = null;
        render();
      });
    });

    document.getElementById("btn-theme").addEventListener("click", () => {
      settings.theme = settings.theme === "dark" ? "light" : "dark";
      persistSettings();
      applyTheme();
    });

    document.getElementById("btn-guide").addEventListener("click", () => openModal("guide-modal"));
    document.getElementById("btn-settings").addEventListener("click", () => openModal("settings-modal"));

    document.getElementById("btn-open-search").addEventListener("click", () => {
      openModal("search-modal");
      const inp = document.getElementById("global-search-input");
      inp.focus();
      inp.select();
      renderSearchResults();
    });
    document.getElementById("btn-close-search").addEventListener("click", () => closeModal("search-modal"));

    document.getElementById("global-search-input").addEventListener("input", renderSearchResults);
    document.querySelectorAll("[data-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.searchScope = btn.dataset.scope;
        document.querySelectorAll("[data-scope]").forEach((b) => b.classList.toggle("active", b === btn));
        renderSearchResults();
      });
    });

    document.getElementById("search-results").addEventListener("click", (e) => {
      const hitQ = e.target.closest("[data-search-jump-q]");
      if (hitQ) {
        const q = QUESTION_MAP[hitQ.dataset.searchJumpQ];
        if (q) {
          closeModal("search-modal");
          startQuizSession({
            title: `${ORGAN_MAP[q.primary_organ]?.short || "Pytanie"}: ${q.subtopic}`,
            subtitle: "",
            questions: [q],
            backView: "organ",
            backOrganId: q.primary_organ,
          });
        }
        return;
      }
      const hitOrg = e.target.closest("[data-search-jump-organ]");
      if (hitOrg) {
        closeModal("search-modal");
        ui.view = "organ";
        ui.organId = hitOrg.dataset.searchJumpOrgan;
        ui.organTab = hitOrg.dataset.searchTab || "quiz";
        render();
      }
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.getElementById("btn-close-lightbox").addEventListener("click", () => closeModal("lightbox-modal"));

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.add("hidden");
      });
    });

    document.getElementById("toggle-spoiler-blur").addEventListener("change", (e) => {
      settings.blurSpoilers = e.target.checked;
      persistSettings();
      if (ui.view === "quiz") render();
    });

    document.getElementById("btn-export-progress").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ progress, settings, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `patomorfologia-postep-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    document.getElementById("input-import-progress").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.progress && parsed.progress.q) {
            progress = parsed.progress;
            persistProgress();
            closeModal("settings-modal");
            render();
            alert("Postęp został wczytany.");
          } else {
            alert("Nieprawidłowy format pliku.");
          }
        } catch {
          alert("Nie udało się wczytać pliku JSON.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (confirm("Czy na pewno chcesz wyzerować cały swój postęp nauki?")) {
        progress = { q: {}, sessions: [], activeQuiz: null, updatedAt: Date.now() };
        persistProgress();
        closeModal("settings-modal");
        render();
      }
    });

    // Request persistent browser storage & flush progress when iPad suspends/closes tab
    if (navigator.storage && typeof navigator.storage.persist === "function") {
      navigator.storage.persist().catch(() => {});
    }
    const flushState = () => {
      if (ui.quiz && !ui.quiz.finished) saveActiveQuizSnapshot();
      else persistProgress();
    };
    window.addEventListener("pagehide", flushState);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushState();
    });

    // Hydrate from IndexedDB backup if localStorage was evicted on iPadOS
    idbGet(STORAGE_KEY).then((idbProg) => {
      if (!idbProg || !idbProg.q) return;
      const localCount = Object.keys(progress.q || {}).length;
      const idbCount = Object.keys(idbProg.q || {}).length;
      const idbNewer = (idbProg.updatedAt || 0) > (progress.updatedAt || 0);
      if (idbCount > localCount || (idbCount === localCount && idbNewer && idbProg.activeQuiz && !progress.activeQuiz)) {
        progress = idbProg;
        saveJSON(STORAGE_KEY, progress);
        render();
      }
    }).catch(() => {});

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal("search-modal");
        const inp = document.getElementById("global-search-input");
        inp.focus();
        inp.select();
        renderSearchResults();
        return;
      }
      if (e.key === "Escape") {
        ["lightbox-modal", "search-modal", "guide-modal", "settings-modal"].forEach(closeModal);
        return;
      }
      if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (ui.view !== "quiz" || !ui.quiz || ui.quiz.finished) return;

      const qz = ui.quiz;
      const q = qz.questions[qz.index];
      const key = e.key.toLowerCase();

      if (key === "f") {
        toggleBookmark(q.id);
        render();
      } else if (key === "h" && q.memory_aid && !qz.answered) {
        qz.showHint = !qz.showHint;
        render();
      } else if (key === "enter") {
        e.preventDefault();
        if (qz.answered) advanceQuiz();
        else if (isOpenRecallCard(q)) revealOpenCard();
        else if (qz.selected.length) submitQuizAnswer(qz.selected);
      } else if (!qz.answered && !isOpenRecallCard(q)) {
        let idx = -1;
        if (key >= "1" && key <= "9") idx = Number(key) - 1;
        else if (key >= "a" && key <= "g") idx = key.charCodeAt(0) - 97;
        if (idx >= 0 && idx < q.options.length) {
          const lbl = q.options[idx].label;
          const isMulti = q.question_type === "multi_choice" || getEffectiveAnswerLabels(q).length > 1;
          if (isMulti) {
            if (qz.selected.includes(lbl)) qz.selected = qz.selected.filter((x) => x !== lbl);
            else qz.selected.push(lbl);
            render();
          } else {
            submitQuizAnswer([lbl]);
          }
        }
      }
    });

    // Register PWA Service Worker for iPad/mobile offline support (http/https only)
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      const statusEl = document.getElementById("offline-status-text");
      const cacheBtn = document.getElementById("btn-cache-offline");
      let swReloading = false;
      const hadController = !!navigator.serviceWorker.controller;

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!hadController || swReloading || ui.quiz) return;
        swReloading = true;
        location.reload();
      });

      navigator.serviceWorker.register("./sw.js").then((reg) => {
        reg.update().catch(() => {});
        // Trigger gentle background caching once active
        const triggerCache = () => {
          const sw = reg.active || navigator.serviceWorker.controller;
          if (sw) sw.postMessage({ type: "CACHE_ALL_IMAGES" });
        };
        if (cacheBtn) {
          cacheBtn.addEventListener("click", () => {
            if (statusEl) statusEl.textContent = "Pobieranie zdjęć do pamięci offline…";
            triggerCache();
          });
        }
        // Auto-cache images gently 3s after load so iPad has everything offline automatically
        setTimeout(triggerCache, 3000);
      }).catch(() => {});

      navigator.serviceWorker.addEventListener("message", (event) => {
        if (event.data && event.data.type === "OFFLINE_PROGRESS") {
          const { done, total } = event.data;
          if (statusEl) {
            statusEl.textContent = done >= total
              ? `Gotowe do nauki offline — zapisano wszystkie ${total} zdjęć i całą bazę pytań.`
              : `Zapisywanie zdjęć offline: ${done} / ${total}…`;
          }
          if (cacheBtn && done >= total) {
            cacheBtn.textContent = "✓ Zapisano offline";
            cacheBtn.disabled = true;
          }
        }
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
