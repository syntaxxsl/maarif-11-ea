const STORAGE_KEY = 'maarif11ea_v2';

const defaultState = () => ({
  version: 2,
  today: {
    paraCount: 0, paraTarget: 20, paraTime: 0,
    probCount: 0, probTarget: 20, probTime: 0,
    routineDone: false,
    campTaskDone: false,
    readingPage: 0, readingBook: 'Mai ve Siyah',
    paraRecords: [],
    probRecords: []
  },
  camp: {
    progress: {},
    attempts: {},
    notes: {}
  },
  english: {
    words: [],
    quizStats: { correct: 0, wrong: 0 }
  },
  tools: {
    attendance: 0,
    grades: {},
    errors: [],
    openEnded: {},
    trials: []
  },
  activities: [],
  settings: { sound: false, bookIndex: 0 }
});

let state = null;

function migrate(old) {
  const d = defaultState();
  if (!old) return d;
  const s = { ...d, ...old };
  s.today = { ...d.today, ...(old.today||{}) };
  s.today.paraRecords = old.today?.paraRecords || [];
  s.today.probRecords = old.today?.probRecords || [];
  s.camp = { ...d.camp, ...(old.camp||{}) };
  s.camp.progress = old.camp?.progress || {};
  s.camp.attempts = old.camp?.attempts || {};
  s.camp.notes = old.camp?.notes || {};
  s.english = { ...d.english, ...(old.english||{}) };
  s.english.words = old.english?.words || [];
  s.tools = { ...d.tools, ...(old.tools||{}) };
  s.tools.grades = old.tools?.grades || {};
  s.tools.errors = old.tools?.errors || [];
  s.tools.openEnded = old.tools?.openEnded || {};
  s.tools.trials = old.tools?.trials || [];
  s.activities = old.activities || [];
  s.settings = { ...d.settings, ...(old.settings||{}) };
  s.version = 2;
  return s;
}

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) raw = localStorage.getItem('maarif11ea_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      state = migrate(parsed);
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
      state = migrate(parsed);
      saveState();
      cb && cb(true);
    } catch (err) { cb && cb(false, err); }
  };
  r.readAsText(file);
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

function logActivity(entry) {
  const s = getState();
  const now = new Date();
  const rec = {
    id: uid(),
    ts: now.toISOString(),
    date: now.toISOString().slice(0,10),
    time: now.toTimeString().slice(0,5),
    subject: entry.subject || '',
    type: entry.type || 'Çalışma',
    duration: entry.duration || 0,
    questions: entry.questions || 0,
    correct: entry.correct || 0,
    wrong: entry.wrong || 0,
    net: entry.net != null ? entry.net : 0,
    note: entry.note || ''
  };
  s.activities.unshift(rec);
  if (s.activities.length > 500) s.activities = s.activities.slice(0,500);
  saveState();
  return rec;
}

function activitiesByDate(date) {
  return getState().activities.filter(a => a.date === date).sort((a,b)=> a.time.localeCompare(b.time));
}

function lastNDaysActivities(n) {
  const out = {};
  const today = new Date();
  for (let i=0;i<n;i++){
    const d = new Date(today); d.setDate(d.getDate()-i);
    const key = d.toISOString().slice(0,10);
    out[key] = activitiesByDate(key);
  }
  return out;
}

window.Storage = { loadState, saveState, getState, setState, exportData, importData, uid, defaultState, logActivity, activitiesByDate, lastNDaysActivities };
Storage.loadState();
