const Today = {
  routineOpen: false,
  subjects: ['Matematik','Edebiyat','Tarih','Coğrafya','Geometri','Felsefe','İngilizce'],
  types: ['Konu Tekrarı','Soru Çözümü','Video İzleme','Deneme','Okuma'],
  render(container) {
    const s = Storage.getState();
    const todayStr = new Date().toISOString().slice(0,10);
    const acts = Storage.activitiesByDate(todayStr);
    let html = '<div class="space-y-3">';

    // Smart Coach
    const coach = this.coachMessage();
    if (coach) {
      html += '<div class="card" style="border-color:rgba(16,185,129,.3)"><div class="row mb-1"><i data-lucide="sparkles" class="w-4 h-4 text-emerald-400"></i><span class="card-title text-sm">Akıllı Koç</span></div>';
      html += '<div class="text-xs">' + coach + '</div></div>';
    }

    // Routine summary card (accordion)
    html += '<div class="card"><div class="flex items-center justify-between cursor-pointer" id="routineToggle">';
    html += '<div class="row"><i data-lucide="target" class="w-4 h-4"></i><span class="card-title">Günlük Rutin</span></div>';
    html += '<span class="muted text-xs">' + s.today.paraCount + '/' + s.today.paraTarget + ' par · ' + s.today.probCount + '/' + s.today.probTarget + ' prob</span>';
    html += '<i data-lucide="chevron-down" class="w-4 h-4"></i></div>';
    html += '<div class="accordion-body' + (this.routineOpen ? ' open' : '') + '" id="routineBody">';
    html += this.routineBody(s);
    html += '</div></div>';

    // Activity logger
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="plus-circle" class="w-4 h-4 inline"></i> Çalışma Ekle</div>';
    html += '<div class="space-y-2">';
    html += '<select id="actSubject" class="input">' + this.subjects.map(x=>'<option>'+x+'</option>').join('') + '</select>';
    html += '<select id="actType" class="input">' + this.types.map(x=>'<option>'+x+'</option>').join('') + '</select>';
    html += '<div class="row"><input id="actDur" class="input" type="number" placeholder="Süre (dk)" /><input id="actQ" class="input" type="number" placeholder="Soru" /><input id="actC" class="input" type="number" placeholder="Doğru" /><input id="actW" class="input" type="number" placeholder="Yanlış" /></div>';
    html += '<button id="actSave" class="btn btn-primary w-full">Kaydet</button>';
    html += '</div></div>';

    // Timeline
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="clock" class="w-4 h-4 inline"></i> Bugün Zaman Çizelgesi</div>';
    if (!acts.length) html += '<div class="empty">Henüz kayıt yok.</div>';
    else {
      acts.forEach(a => {
        html += '<div class="list-item text-xs"><span class="muted w-12">' + a.time + '</span><span class="flex-1">' + a.subject + ' - ' + a.type + (a.questions ? ' (' + a.questions + ' soru)' : '') + '</span><span class="font-semibold">' + a.duration + ' dk' + (a.net ? ' · ' + a.net.toFixed(1) + ' net' : '') + '</span></div>';
      });
    }
    html += '</div>';

    // Daily report
    html += this.dailyReportHtml(acts);

    // Smart paragraph/problem recording
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="bar-chart-2" class="w-4 h-4 inline"></i> Paragraf & Problem Kaydı</div>';
    html += '<div class="row mb-2"><input id="paraQ" class="input" type="number" placeholder="Paragraf soru" /><input id="paraT" class="input" type="number" placeholder="Süre dk" /><input id="paraC" class="input" type="number" placeholder="Doğru" /><input id="paraW" class="input" type="number" placeholder="Yanlış" /><button id="paraSave" class="btn btn-primary">Kaydet</button></div>';
    html += '<div class="row mb-2"><input id="probQ" class="input" type="number" placeholder="Problem soru" /><input id="probT" class="input" type="number" placeholder="Süre dk" /><input id="probC" class="input" type="number" placeholder="Doğru" /><input id="probW" class="input" type="number" placeholder="Yanlış" /><button id="probSave" class="btn btn-primary">Kaydet</button></div>';
    html += '<canvas id="weekChart" height="140"></canvas>';
    html += '</div>';

    html += '</div>';
    container.innerHTML = html;

    // events
    const toggle = container.querySelector('#routineToggle');
    if (toggle) toggle.addEventListener('click', () => { this.routineOpen = !this.routineOpen; this.render(container); });
    const actSave = container.querySelector('#actSave');
    if (actSave) actSave.addEventListener('click', () => {
      const subject = container.querySelector('#actSubject').value;
      const type = container.querySelector('#actType').value;
      const duration = parseInt(container.querySelector('#actDur').value) || 0;
      const questions = parseInt(container.querySelector('#actQ').value) || 0;
      const correct = parseInt(container.querySelector('#actC').value) || 0;
      const wrong = parseInt(container.querySelector('#actW').value) || 0;
      const net = questions ? (correct - wrong/4) : 0;
      Storage.logActivity({ subject, type, duration, questions, correct, wrong, net });
      this.render(container);
    });
    const paraSave = container.querySelector('#paraSave');
    if (paraSave) paraSave.addEventListener('click', () => {
      const q = parseInt(container.querySelector('#paraQ').value) || 0;
      const t = parseInt(container.querySelector('#paraT').value) || 0;
      const c = parseInt(container.querySelector('#paraC').value) || 0;
      const w = parseInt(container.querySelector('#paraW').value) || 0;
      const net = c - w/4;
      Storage.setState(st => {
        st.today.paraCount += q; st.today.paraTime += t;
        st.today.paraRecords.push({ ts: Date.now(), q, t, c, w, net });
      });
      Storage.logActivity({ subject:'Türkçe', type:'Paragraf', duration:t, questions:q, correct:c, wrong:w, net, note:'Paragraf' });
      this.render(container);
    });
    const probSave = container.querySelector('#probSave');
    if (probSave) probSave.addEventListener('click', () => {
      const q = parseInt(container.querySelector('#probQ').value) || 0;
      const t = parseInt(container.querySelector('#probT').value) || 0;
      const c = parseInt(container.querySelector('#probC').value) || 0;
      const w = parseInt(container.querySelector('#probW').value) || 0;
      const net = c - w/4;
      Storage.setState(st => {
        st.today.probCount += q; st.today.probTime += t;
        st.today.probRecords.push({ ts: Date.now(), q, t, c, w, net });
      });
      Storage.logActivity({ subject:'Matematik', type:'Problem', duration:t, questions:q, correct:c, wrong:w, net, note:'Problem' });
      this.render(container);
    });

    // week chart
    const wc = container.querySelector('#weekChart');
    if (wc && window.Chart) {
      const recs = s.today.paraRecords || [];
      new Chart(wc, {
        type:'bar',
        data:{ labels: recs.map((r,i)=>'K'+(i+1)), datasets:[
          { label:'Net', data: recs.map(r=>r.net), backgroundColor:'rgba(16,185,129,.6)' },
          { label:'Süre', data: recs.map(r=>r.t), backgroundColor:'rgba(255,255,255,.15)' }
        ]},
        options:{ plugins:{ legend:{ labels:{ color:'#A1A1AA', font:{size:10} } } }, scales:{ x:{ ticks:{ color:'#A1A1AA', font:{size:10} } }, y:{ ticks:{ color:'#A1A1AA', font:{size:10} } } } }
      });
    }
    if (window.lucide) lucide.createIcons();
  },
  routineBody(s) {
    return '<div class="space-y-2 mt-2">' +
      '<div class="row text-xs"><span class="muted">Paragraf:</span><span>' + s.today.paraCount + '/' + s.today.paraTarget + '</span><span class="muted ml-auto">' + s.today.paraTime + ' dk</span></div>' +
      '<div class="progress"><span style="width:' + Math.min(100, s.today.paraCount/s.today.paraTarget*100) + '%"></span></div>' +
      '<div class="row text-xs"><span class="muted">Problem:</span><span>' + s.today.probCount + '/' + s.today.probTarget + '</span><span class="muted ml-auto">' + s.today.probTime + ' dk</span></div>' +
      '<div class="progress"><span style="width:' + Math.min(100, s.today.probCount/s.today.probTarget*100) + '%"></span></div>' +
      '</div>';
  },
  dailyReportHtml(acts) {
    const totalMin = acts.reduce((a,b)=>a+(b.duration||0),0);
    const totalQ = acts.reduce((a,b)=>a+(b.questions||0),0);
    const totalNet = acts.reduce((a,b)=>a+(b.net||0),0);
    const subj = {};
    acts.forEach(a => { subj[a.subject] = (subj[a.subject]||0) + (a.duration||0); });
    const dist = Object.entries(subj).map(([k,v]) => k + ' %' + (totalMin ? Math.round(v/totalMin*100) : 0)).join(', ');
    let html = '<div class="card"><div class="card-title mb-2"><i data-lucide="file-text" class="w-4 h-4 inline"></i> Gün Sonu Raporu</div>';
    html += '<div class="grid grid-cols-3 gap-2 text-center mb-2">';
    html += '<div><div class="text-lg font-bold">' + totalMin + '</div><div class="muted text-[10px]">dk</div></div>';
    html += '<div><div class="text-lg font-bold">' + totalQ + '</div><div class="muted text-[10px]">soru</div></div>';
    html += '<div><div class="text-lg font-bold">' + totalNet.toFixed(1) + '</div><div class="muted text-[10px]">net</div></div>';
    html += '</div>';
    if (dist) html += '<div class="muted text-xs">' + dist + '</div>';
    html += '</div>';
    return html;
  },
  coachMessage() {
    const s = Storage.getState();
    const today = new Date();
    const last4 = [];
    for (let i=1;i<=4;i++){ const d=new Date(today); d.setDate(d.getDate()-i); last4.push(d.toISOString().slice(0,10)); }
    // subject neglect
    for (const sub of this.subjects) {
      const recent = s.activities.filter(a => a.subject === sub && last4.includes(a.date));
      if (!recent.length) {
        return '4 gündür ' + sub + ' çalışmadın, bugün 25 dk konu tekrarı yapmalısın.';
      }
    }
    // topic review -> question solving
    const yesterday = new Date(today); yesterday.setDate(yesterday.getDate()-1);
    const yKey = yesterday.toISOString().slice(0,10);
    const yReview = s.activities.filter(a => a.date === yKey && a.type === 'Konu Tekrarı');
    if (yReview.length && !s.activities.some(a => a.date === today.toISOString().slice(0,10) && a.type === 'Soru Çözümü')) {
      const sub = yReview[0].subject;
      return 'Dün ' + yReview[0].duration + ' dk ' + sub + ' konu tekrarı yaptın, bilgilerin kalıcı olması için bugün o konudan 20 soru çöz!';
    }
    // paragraph speed/net warning
    const paraActs = s.activities.filter(a => a.note === 'Paragraf').slice(0,3);
    if (paraActs.length >= 2) {
      const avgTime = paraActs.reduce((a,b)=>a+(b.duration||0),0)/paraActs.length;
      const avgNet = paraActs.reduce((a,b)=>a+(b.net||0),0)/paraActs.length;
      if (avgTime > 25) return 'Son günlerde paragraf süren 25 dk\'yı aşıyor, bugün turlama tekniğiyle süreye odaklan.';
      if (avgNet < 10) return 'Paragraf netin düşük, bugün kolay sorulardan başlayıp hız kazan.';
    }
    return 'Bugün düzenli çalış, hedeflerine odaklan!';
  }
};
window.Today = Today;
