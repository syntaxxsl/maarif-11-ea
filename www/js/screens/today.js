let timerInterval = null;
let timerState = { type:'para', running:false, seconds:0, target:20*60 };

function renderToday() {
  const s = Storage.getState();
  const t = s.today;
  const book = Data.BOOKS[s.settings.bookIndex || 0];
  const bookPage = t.readingPage || 0;
  const bookPct = Math.min(100, Math.round((bookPage/15)*100));
  const totalBookPages = 300;
  const bookTotalPct = Math.min(100, Math.round((bookPage/totalBookPages)*100));

  const campTask = getNextCampTask();

  $('#screen-today').innerHTML = `
    <div class="space-y-4">
      <div class="card">
        <div class="flex items-center justify-between mb-3">
          <h2 class="card-title">Günlük Rutin</h2>
          <span class="chip ${t.routineDone?'active':''}">${t.routineDone?'Tamamlandı':'Devam'}</span>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-3">
          <div class="bg-bg rounded-xl p-3 text-center">
            <div class="muted text-xs mb-1">Paragraf</div>
            <div class="text-2xl font-bold">${t.paraCount}<span class="text-sm muted">/${t.paraTarget}</span></div>
            <div class="muted text-xs mt-1">${t.paraTime} dk</div>
          </div>
          <div class="bg-bg rounded-xl p-3 text-center">
            <div class="muted text-xs mb-1">Problem</div>
            <div class="text-2xl font-bold">${t.probCount}<span class="text-sm muted">/${t.probTarget}</span></div>
            <div class="muted text-xs mt-1">${t.probTime} dk</div>
          </div>
        </div>
        <div class="timer-display text-center my-2" id="timerDisplay">00:00</div>
        <div class="text-center text-xs muted mb-3">Hedef: Paragraf 22 dk · Problem 28 dk</div>
        <div class="bg-bg/60 rounded-xl p-3 text-xs muted mb-3">
          💡 1,5 dakikayı geçen soruda inatlaşma, işaret koy ve turla!
        </div>
        <div class="flex gap-2 mb-3">
          <button class="btn btn-ghost flex-1" id="timerTypePara">Paragraf</button>
          <button class="btn btn-ghost flex-1" id="timerTypeProb">Problem</button>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary flex-1" id="timerToggle">Başlat</button>
          <button class="btn btn-ghost" id="timerReset">Sıfırla</button>
        </div>
        <div class="flex items-center justify-between mt-3">
          <span class="text-xs muted">Arka plan sesi (yağmur)</span>
          <label class="toggle"><input type="checkbox" id="soundToggle" ${s.settings.sound?'checked':''}><span class="slider"></span></label>
        </div>
        <div class="flex gap-2 mt-3">
          <button class="btn btn-ghost flex-1" id="incPara">+1 Paragraf</button>
          <button class="btn btn-ghost flex-1" id="incProb">+1 Problem</button>
        </div>
        <button class="btn btn-ghost w-full mt-2" id="routineDoneBtn">${t.routineDone?'Rutini Geri Al':'Rutini Tamamla'}</button>
      </div>

      <div class="card">
        <div class="flex items-center justify-between mb-2">
          <h2 class="card-title">Günün Kamp Görevi</h2>
          <span class="chip">1 modül</span>
        </div>
        ${campTask ? `
          <div class="bg-bg rounded-xl p-3">
            <div class="text-xs muted mb-1">${campTask.subjectName}</div>
            <div class="font-medium mb-2">${campTask.module.title}</div>
            <div class="text-xs muted mb-3">${campTask.module.outcome}</div>
            <button class="btn btn-primary w-full" id="goCampBtn">Kampa Git</button>
          </div>
        ` : `<div class="empty">Tüm modüller tamamlandı! 🎉</div>`}
      </div>

      <div class="card">
        <div class="flex items-center justify-between mb-2">
          <h2 class="card-title">Günlük Kitap Okuma</h2>
          <span class="chip">15 sayfa/gün</span>
        </div>
        <div class="mb-2">
          <div class="flex items-center justify-between text-sm mb-1">
            <span class="font-medium">${book.title}</span>
            <span class="muted text-xs">${book.author}</span>
          </div>
          ${progressHtml(bookTotalPct)}
          <div class="flex items-center justify-between text-xs muted mt-1">
            <span>${bookPage} / ${totalBookPages} sayfa</span>
            <span>${bookTotalPct}%</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-ghost flex-1" id="readPrev">-5 sayfa</button>
          <button class="btn btn-ghost flex-1" id="readNext">+5 sayfa</button>
          <button class="btn btn-ghost" id="changeBook">Kitap</button>
        </div>
        <div class="mt-3">
          <div class="text-xs muted mb-1">Eser Özeti (karakter/not)</div>
          <textarea id="bookNote" class="input" rows="2" placeholder="Karakterler, olay, tema..."></textarea>
        </div>
      </div>
    </div>
  `;

  $('#timerTypePara').onclick = () => { timerState.type='para'; updateTimerTypeUI(); };
  $('#timerTypeProb').onclick = () => { timerState.type='prob'; updateTimerTypeUI(); };
  $('#timerToggle').onclick = toggleTimer;
  $('#timerReset').onclick = resetTimer;
  $('#soundToggle').onchange = e => { Storage.getState().settings.sound = e.target.checked; Storage.saveState(); };
  $('#incPara').onclick = () => { Storage.getState().today.paraCount++; Storage.saveState(); renderToday(); };
  $('#incProb').onclick = () => { Storage.getState().today.probCount++; Storage.saveState(); renderToday(); };
  $('#routineDoneBtn').onclick = () => { const s=Storage.getState(); s.today.routineDone = !s.today.routineDone; Storage.saveState(); renderToday(); };
  $('#readPrev').onclick = () => { const s=Storage.getState(); s.today.readingPage = Math.max(0, (s.today.readingPage||0)-5); Storage.saveState(); renderToday(); };
  $('#readNext').onclick = () => { const s=Storage.getState(); s.today.readingPage = (s.today.readingPage||0)+5; Storage.saveState(); renderToday(); };
  $('#changeBook').onclick = () => {
    const s = Storage.getState();
    s.settings.bookIndex = ((s.settings.bookIndex||0)+1) % Data.BOOKS.length;
    Storage.saveState();
    renderToday();
  };
  $('#goCampBtn') && ($('#goCampBtn').onclick = () => {
    document.querySelector('[data-tab="camp"]').click();
  });
  updateTimerTypeUI();
  updateTimerDisplay();
}

function updateTimerTypeUI() {
  $('#timerTypePara').classList.toggle('active', timerState.type==='para');
  $('#timerTypeProb').classList.toggle('active', timerState.type==='prob');
  $('#timerTypePara').classList.toggle('btn-primary', timerState.type==='para');
  $('#timerTypePara').classList.toggle('btn-ghost', timerState.type!=='para');
  $('#timerTypeProb').classList.toggle('btn-primary', timerState.type==='prob');
  $('#timerTypeProb').classList.toggle('btn-ghost', timerState.type!=='prob');
}

function toggleTimer() {
  if (timerState.running) {
    clearInterval(timerInterval);
    timerState.running = false;
    $('#timerToggle').textContent = 'Devam Et';
    const s = Storage.getState();
    if (timerState.type==='para') s.today.paraTime += Math.round(timerState.seconds/60);
    else s.today.probTime += Math.round(timerState.seconds/60);
    Storage.saveState();
  } else {
    timerState.running = true;
    $('#timerToggle').textContent = 'Durdur';
    timerInterval = setInterval(() => {
      timerState.seconds++;
      updateTimerDisplay();
    }, 1000);
  }
}

function resetTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerState.running = false;
  timerState.seconds = 0;
  $('#timerToggle').textContent = 'Başlat';
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(timerState.seconds/60);
  const sec = timerState.seconds % 60;
  $('#timerDisplay').textContent = `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}

function getNextCampTask() {
  const s = Storage.getState();
  const prog = s.camp.progress;
  for (const subj of Data.SUBJECTS) {
    for (const mod of subj.modules) {
      const st = prog[mod.id]?.status;
      if (st !== 'done') {
        return { subjectName: subj.name, subjectId: subj.id, module: mod };
      }
    }
  }
  return null;
}

window.Screens = window.Screens || {};
window.Screens.today = { render: renderToday };
window.addEventListener('screenchange', e => { if (e.detail==='today') renderToday(); });
