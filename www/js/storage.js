const STORAGE_KEY = 'maarif11ea_v1';

const defaultState = () => ({
  version: 1,
  today: {
    paraCount: 0, paraTarget: 20, paraTime: 0,
    probCount: 0, probTarget: 20, probTime: 0,
    routineDone: false,
    campTaskDone: false,
    readingPage: 0, readingBook: 'Mai ve Siyah'
  },
  camp: {
    // subjectId -> { moduleId -> { status: 'locked'|'available'|'done'|'retry', score: number } }
    progress: {},
    // module attempts
    attempts: {}
  },
  english: {
    words: [], // {id, word, meaning, synonym, example, category, box, nextReview, reviews}
    quizStats: { correct: 0, wrong: 0 }
  },
  tools: {
    attendance: 0, // half-days
    grades: {}, // subject -> {w1,w2,perf}
    errors: [], // {id, subject, note, date}
    openEnded: {} // questionId -> answer
  },
  settings: { sound: false, bookIndex: 0 }
});

let state = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...defaultState(), ...parsed };
      // ensure nested
      state.today = { ...defaultState().today, ...(parsed.today||{}) };
      state.camp = { ...defaultState().camp, ...(parsed.camp||{}) };
      state.camp.progress = parsed.camp?.progress || {};
      state.camp.attempts = parsed.camp?.attempts || {};
      state.english = { ...defaultState().english, ...(parsed.english||{}) };
      state.english.words = parsed.english?.words || [];
      state.tools = { ...defaultState().tools, ...(parsed.tools||{}) };
      state.tools.grades = parsed.tools?.grades || {};
      state.tools.errors = parsed.tools?.errors || [];
      state.tools.openEnded = parsed.tools?.openEnded || {};
      state.settings = { ...defaultState().settings, ...(parsed.settings||{}) };
    } else {
      state = defaultState();
    }
  } catch (e) {
    console.error('loadState', e);
    state = defaultState();
  }
  return state;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { console.error('saveState', e); }
}

function getState() { if (!state) loadState(); return state; }
function setState(fn) { fn(state); saveState(); }

function exportData() {
  const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'maarif11ea-backup.json';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function importData(file, cb) {
  const r = new FileReader();
  r.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      state = { ...defaultState(), ...parsed };
      saveState();
      cb && cb(true);
    } catch (err) { cb && cb(false, err); }
  };
  r.readAsText(file);
}

// helpers
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

window.Storage = { loadState, saveState, getState, setState, exportData, importData, uid, defaultState };
Storage.loadState();
