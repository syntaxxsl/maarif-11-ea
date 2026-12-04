let selectedSubject = null;
let selectedModule = null;

function moduleStatus(modId) {
  const s = Storage.getState();
  return s.camp.progress[modId]?.status || 'available';
}
function moduleScore(modId) {
  const s = Storage.getState();
  return s.camp.progress[modId]?.score ?? null;
}

function isModuleLocked(subj, modIndex) {
  if (modIndex === 0) return false;
  const prev = subj.modules[modIndex-1];
  const st = Storage.getState().camp.progress[prev.id]?.status;
  return st !== 'done';
}

function renderCamp() {
  const s = Storage.getState();
  if (selectedModule) { renderModuleDetail(); return; }
  if (selectedSubject) { renderSubjectModules(); return; }

  let html = `<div class="space-y-3"><h2 class="text-base font-semibold mb-2">Dersler</h2>`;
  for (const subj of Data.SUBJECTS) {
    const total = subj.modules.length;
    const done = subj.modules.filter(m => Storage.getState().camp.progress[m.id]?.status === 'done').length;
    const pct = Math.round((done/total)*100);
    html += `
      <div class="card cursor-pointer subject-card" data-subj="${subj.id}">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-bg flex items-center justify-center text-lg">${subj.icon}</div>
            <div>
              <div class="font-medium text-sm">${subj.name}</div>
              <div class="text-xs muted">${done}/${total} modül</div>
            </div>
          </div>
          <div class="text-xs muted">${pct}%</div>
        </div>
        ${UI.progressHtml(pct)}
      </div>`;
  }
  html += `</div>`;
  $('#screen-camp').innerHTML = html;
  $$('.subject-card').forEach(c => {
    c.onclick = () => { selectedSubject = c.dataset.subj; renderCamp(); };
  });
}

function renderSubjectModules() {
  const subj = Data.SUBJECTS.find(x=>x.id===selectedSubject);
  let html = `
    <button class="btn btn-ghost mb-3" id="backSubjects">← Dersler</button>
    <h2 class="text-base font-semibold mb-3">${subj.name}</h2>
    <div class="space-y-2">`;
  subj.modules.forEach((mod, idx) => {
    const locked = isModuleLocked(subj, idx);
    const st = moduleStatus(mod.id);
    const score = moduleScore(mod.id);
    let badge = '';
    if (locked) badge = '<span class="chip">Kilitli</span>';
    else if (st === 'done') badge = '<span class="chip active">Tamamlandı</span>';
    else if (st === 'retry') badge = '<span class="chip" style="color:#F59E0B">Tekrar</span>';
    else badge = '<span class="chip">Açık</span>';
    html += `
      <div class="card ${locked?'opacity-40 pointer-events-none':''} module-card" data-mod="${mod.id}">
        <div class="flex items-center justify-between">
          <div class="flex-1 min-w-0">
            <div class="font-medium text-sm truncate">${idx+1}. ${mod.title}</div>
            <div class="text-xs muted mt-1">${score!==null? 'Son skor: %'+score : 'Çözülmedi'}</div>
          </div>
          ${badge}
        </div>
      </div>`;
  });
  html += `</div>`;
  $('#screen-camp').innerHTML = html;
  $('#backSubjects').onclick = () => { selectedSubject = null; renderCamp(); };
  $$('.module-card').forEach(c => {
    c.onclick = () => { selectedModule = c.dataset.mod; renderCamp(); };
  });
}

function renderModuleDetail() {
  const subj = Data.SUBJECTS.find(x=>x.id===selectedSubject);
  const mod = subj.modules.find(m=>m.id===selectedModule);
  const st = moduleStatus(mod.id);
  const score = moduleScore(mod.id);
  const locked = isModuleLocked(subj, subj.modules.indexOf(mod));
  const channels = (mod.channels||[]).map(ch => `<a href="${Data.YT(ch+' '+mod.title)}" target="_blank" class="btn btn-ghost text-xs">${ch}</a>`).join(' ');
  const channelsHtml = channels || '<span class="text-xs muted">Kanal önerisi yok</span>';

  $('#screen-camp').innerHTML = `
    <button class="btn btn-ghost mb-3" id="backMods">← Modüller</button>
    <div class="card mb-3">
      <h2 class="card-title mb-1">${mod.title}</h2>
      <div class="text-xs muted mb-3">${subj.name}</div>
      <div class="text-sm mb-3">${mod.outcome}</div>
      <div class="text-xs muted mb-1">Önerilen Hocalar</div>
      <div class="flex flex-wrap gap-2 mb-3">${channelsHtml}</div>
      <a href="${Data.MEB_TEST}" target="_blank" class="btn btn-ghost w-full text-xs mb-2">MEB OGM Materyal / 3 Adım Testi (12-15 soru)</a>
      <a href="${Data.YT(mod.title+' çıkmış sorular')}" target="_blank" class="btn btn-ghost w-full text-xs">Çıkmış ÖSYM soruları ara</a>
    </div>

    <div class="card mb-3">
      <h3 class="card-title mb-2">Modül Checklist</h3>
      <label class="flex items-center gap-3 py-2"><input type="checkbox" id="chkOutcome" class="accent"> <span class="text-sm">Öğrenme çıktısını okudum & anladım</span></label>
      <label class="flex items-center gap-3 py-2"><input type="checkbox" id="chkVideo" class="accent"> <span class="text-sm">Video dersi izledim</span></label>
      <label class="flex items-center gap-3 py-2"><input type="checkbox" id="chkTest" class="accent"> <span class="text-sm">Tarama testini çözdüm</span></label>
    </div>

    <div class="card">
      <h3 class="card-title mb-2">Test Sonucu Gir</h3>
      <div class="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label class="text-xs muted">Doğru</label>
          <input type="number" id="inpCorrect" class="input" min="0" value="0">
        </div>
        <div>
          <label class="text-xs muted">Yanlış</label>
          <input type="number" id="inpWrong" class="input" min="0" value="0">
        </div>
      </div>
      <button class="btn btn-primary w-full" id="submitScore">Sonucu Kaydet</button>
      <div id="scoreResult" class="mt-3 text-sm"></div>
      ${score!==null ? `<div class="mt-2 text-xs muted">Son skor: %${score} · Durum: ${st}</div>` : ''}
    </div>
  `;
  $('#screen-camp').innerHTML = html;
  $('#backMods').onclick = () => { selectedModule = null; renderCamp(); };
  $('#submitScore').onclick = () => {
    const c = parseInt($('#inpCorrect').value)||0;
    const w = parseInt($('#inpWrong').value)||0;
    const total = c + w;
    if (total === 0) { UI.toast('Doğru/yanlış girin'); return; }
    const pct = Math.round((c/total)*100);
    const status = pct >= 75 ? 'done' : 'retry';
    const s = Storage.getState();
    s.camp.progress[mod.id] = { status, score: pct };
    s.camp.attempts[mod.id] = s.camp.attempts[mod.id]||[];
    s.camp.attempts[mod.id].push({ date: new Date().toISOString(), correct: c, wrong: w, pct });
    Storage.saveState();
    $('#scoreResult').innerHTML = `<div class="${status==='done'?'accent':'text-warn'} font-medium">%${pct} — ${status==='done'?'Modül tamamlandı, sonraki açıldı!':'Tekrar gerekli (baraj %75).'}</div>`;
    UI.toast(status==='done'?'Tamamlandı!':'Tekrar gerekli');
  };
}

window.Screens = window.Screens || {};
window.Screens.camp = { render: renderCamp };
window.addEventListener('screenchange', e => { if (e.detail==='camp') renderCamp(); });
