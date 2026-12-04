let toolsTab = 'written';

function renderTools() {
  const s = Storage.getState();
  $('#screen-tools').innerHTML = `
    <div class="flex gap-1 overflow-x-auto pb-2 mb-3">
      <button class="chip tabChip ${toolsTab==='written'?'active':''}" data-t="written">Yazılı</button>
      <button class="chip tabChip ${toolsTab==='speaking'?'active':''}" data-t="speaking">Konuşma</button>
      <button class="chip tabChip ${toolsTab==='errors'?'active':''}" data-t="errors">Hata</button>
      <button class="chip tabChip ${toolsTab==='grades'?'active':''}" data-t="grades">Notlar</button>
      <button class="chip tabChip ${toolsTab==='attendance'?'active':''}" data-t="attendance">Devamsızlık</button>
    </div>
    <div id="toolsBody"></div>
  `;
  $$('.tabChip').forEach(c => c.onclick = () => { toolsTab = c.dataset.t; renderTools(); });
  const body = $('#toolsBody');
  if (toolsTab === 'written') renderWritten(body);
  else if (toolsTab === 'speaking') renderSpeaking(body);
  else if (toolsTab === 'errors') renderErrors(body);
  else if (toolsTab === 'grades') renderGrades(body);
  else if (toolsTab === 'attendance') renderAttendance(body);
}

function renderWritten(body) {
  const s = Storage.getState();
  let html = `<div class="space-y-3"><h2 class="text-base font-semibold">Açık Uçlu Yazılı Simülatörü</h2>`;
  for (const q of Data.OPEN_ENDED) {
    const subj = Data.SUBJECTS.find(x=>x.id===q.subject);
    const saved = s.tools.openEnded[q.id];
    html += `
      <div class="card">
        <div class="text-xs muted mb-1">${subj?subj.name:q.subject}</div>
        <div class="text-sm font-medium mb-2">${q.q}</div>
        <textarea class="input" rows="3" placeholder="Cevabınızı yazın..." data-q="${q.id}">${saved?.answer||''}</textarea>
        <div class="flex gap-2 mt-2">
          <button class="btn btn-ghost flex-1 showKey" data-q="${q.id}">Anahtar Cevabı Gör</button>
          <button class="btn btn-primary saveAns" data-q="${q.id}">Kaydet</button>
        </div>
        <div class="keyBox hidden mt-2 text-xs bg-bg rounded-xl p-3" id="key-${q.id}">${q.key}</div>
      </div>`;
  }
  html += `</div>`;
  body.innerHTML = html;
  $$('.showKey').forEach(b => b.onclick = () => {
    const k = $('#key-'+b.dataset.q);
    k.classList.toggle('hidden');
    b.textContent = k.classList.contains('hidden') ? 'Anahtar Cevabı Gör' : 'Gizle';
  });
  $$('.saveAns').forEach(b => b.onclick = () => {
    const qid = b.dataset.q;
    const ta = $(`textarea[data-q="${qid}"]`);
    const s = Storage.getState();
    s.tools.openEnded[qid] = { answer: ta.value, date: new Date().toISOString() };
    Storage.saveState();
    UI.toast('Kaydedildi');
  });
}

function renderSpeaking(body) {
  let html = `<div class="space-y-3"><h2 class="text-base font-semibold">Konuşma / Dinleme Sınavı Kartları</h2>`;
  for (const t of Data.SPEAKING_TEMPLATES) {
    html += `<div class="card">
      <div class="font-medium mb-2">${t.title}</div>
      <pre class="text-xs muted whitespace-pre-wrap">${t.body}</pre>
    </div>`;
  }
  html += `</div>`;
  body.innerHTML = html;
}

function renderErrors(body) {
  const s = Storage.getState();
  let html = `<div class="space-y-3">
    <h2 class="text-base font-semibold">Hata Kumbarası</h2>
    <div class="card space-y-3">
      <select id="errSubject" class="input">${Data.SUBJECTS.map(x=>`<option value="${x.id}">${x.name}</option>`).join('')}</select>
      <select id="errReason" class="input">${Data.ERROR_REASONS.map(r=>`<option>${r}</option>`).join('')}</select>
      <textarea id="errNote" class="input" rows="2" placeholder="Yanlış detayı (soru no, konu...)"></textarea>
      <button class="btn btn-primary w-full" id="addErr">Ekle</button>
    </div>
    <div id="errList"></div>
  </div>`;
  body.innerHTML = html;
  $('#addErr').onclick = () => {
    const note = $('#errNote').value.trim();
    if (!note) { UI.toast('Not girin'); return; }
    const s = Storage.getState();
    s.tools.errors.unshift({
      id: Storage.uid(),
      subject: $('#errSubject').value,
      reason: $('#errReason').value,
      note, date: new Date().toISOString().slice(0,10)
    });
    Storage.saveState();
    $('#errNote').value = '';
    renderErrorsList();
    UI.toast('Eklendi');
  };
  renderErrorsList();
}

function renderErrorsList() {
  const s = Storage.getState();
  const list = $('#errList');
  if (!list) return;
  if (s.tools.errors.length === 0) { list.innerHTML = '<div class="empty">Henüz hata kaydı yok.</div>'; return; }
  let html = '';
  for (const e of s.tools.errors) {
    const subj = Data.SUBJECTS.find(x=>x.id===e.subject);
    html += `<div class="card mb-2">
      <div class="flex items-center justify-between mb-1">
        <span class="text-xs muted">${subj?subj.name:e.subject} · ${e.date}</span>
        <button class="text-xs text-danger delErr" data-id="${e.id}">Sil</button>
      </div>
      <div class="text-sm font-medium">${e.reason}</div>
      <div class="text-xs muted mt-1">${e.note}</div>
    </div>`;
  }
  list.innerHTML = html;
  $$('.delErr').forEach(b => b.onclick = () => {
    const s = Storage.getState();
    s.tools.errors = s.tools.errors.filter(x=>x.id!==b.dataset.id);
    Storage.saveState();
    renderErrorsList();
  });
}

function renderGrades(body) {
  const s = Storage.getState();
  const subjects = ['Matematik','Edebiyat','Tarih','Coğrafya','Felsefe','Din Kültürü'];
  let html = `<div class="space-y-3">
    <h2 class="text-base font-semibold">Yazılı & Not Takibi</h2>
    <div class="text-xs muted">1. ve 2. yazılı + performans/konuşma notlarını girin. Dönem sonu ortalaması hesaplanır.</div>`;
  for (const sub of subjects) {
    const g = s.tools.grades[sub] || { w1:'', w2:'', perf:'' };
    const avg = calcAvg(g);
    html += `<div class="card">
      <div class="flex items-center justify-between mb-2">
        <span class="font-medium text-sm">${sub}</span>
        <span class="accent text-sm font-semibold">${avg!==null?avg.toFixed(1):'-'}</span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <input class="input gradeInp" data-sub="${sub}" data-f="w1" placeholder="1. Yazılı" value="${g.w1}">
        <input class="input gradeInp" data-sub="${sub}" data-f="w2" placeholder="2. Yazılı" value="${g.w2}">
        <input class="input gradeInp" data-sub="${sub}" data-f="perf" placeholder="Perf/Konuşma" value="${g.perf}">
      </div>
    </div>`;
  }
  html += `<div class="card text-xs muted">Edebiyat geçme barajı: dönem sonu ortalaması en az 50 olmalı. Yazılılar klasik (açık uçlu) ve metin karşılaştırma ağırlıklı.</div>`;
  html += `</div>`;
  body.innerHTML = html;
  $$('.gradeInp').forEach(inp => {
    inp.onchange = () => {
      const s = Storage.getState();
      const sub = inp.dataset.sub;
      s.tools.grades[sub] = s.tools.grades[sub] || { w1:'', w2:'', perf:'' };
      s.tools.grades[sub][inp.dataset.f] = inp.value;
      Storage.saveState();
      renderTools();
    };
  });
}

function calcAvg(g) {
  const vals = [g.w1, g.w2, g.perf].map(v=>parseFloat(v)).filter(v=>!isNaN(v));
  if (vals.length === 0) return null;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}

function renderAttendance(body) {
  const s = Storage.getState();
  const days = s.tools.attendance || 0;
  const remaining = 10 - days;
  const pct = Math.min(100, (days/10)*100);
  body.innerHTML = `
    <div class="space-y-3">
      <h2 class="text-base font-semibold">Devamsızlık Sayacı</h2>
      <div class="card text-center">
        <div class="text-5xl font-bold mb-2 ${remaining<=2?'text-danger':'accent'}">${days}</div>
        <div class="text-xs muted mb-3">kullanılan yarım gün (özürsüz)</div>
        ${UI.progressHtml(pct)}
        <div class="text-xs muted mt-2">Limit: 10 gün özürsüz · Kalan: ${remaining} gün</div>
        <div class="flex gap-2 mt-4">
          <button class="btn btn-ghost flex-1" id="attMinus">-0.5 gün</button>
          <button class="btn btn-primary flex-1" id="attPlus">+0.5 gün</button>
        </div>
        ${remaining <= 2 ? '<div class="text-xs text-danger mt-3">⚠ Limit yaklaşıyor!</div>' : ''}
      </div>
      <div class="card text-xs muted">
        MEB\'in sıkı 10 gün özürsüz devamsızlık sınırını takip eder. Yarım gün destekli (+0.5 / -0.5).
      </div>
    </div>`;
  $('#attPlus').onclick = () => { const s=Storage.getState(); s.tools.attendance = (s.tools.attendance||0)+0.5; Storage.saveState(); renderTools(); };
  $('#attMinus').onclick = () => { const s=Storage.getState(); s.tools.attendance = Math.max(0,(s.tools.attendance||0)-0.5); Storage.saveState(); renderTools(); };
}

window.Screens = window.Screens || {};
window.Screens.tools = { render: renderTools };
window.addEventListener('screenchange', e => { if (e.detail==='tools') renderTools(); });
