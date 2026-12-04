const Tools = {
  subjects: ['Matematik','Edebiyat','Tarih','Coğrafya','Geometri','Felsefe','İngilizce'],
  render(container) {
    const s = Storage.getState();
    let html = '<div class="space-y-3">';
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="book-open" class="w-4 h-4 inline"></i> Edebiyat Kartları</div>';
    html += '<div class="muted text-xs mb-2">Yazar - Eser - Dönem (40 kart)</div>';
    html += '<input id="litSearch" class="input mb-2" placeholder="Ara..." />';
    html += '<div id="litCards" class="space-y-2 max-h-64 overflow-y-auto"></div>';
    html += '</div>';
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="clipboard-list" class="w-4 h-4 inline"></i> Deneme Net Takipçisi</div>';
    html += '<div class="row mb-2"><input id="trialName" class="input" placeholder="Deneme adı" /><input id="trialDate" class="input" type="date" /></div>';
    html += '<div class="row mb-2"><input id="trialNet" class="input" type="number" step="0.25" placeholder="Net" /><button id="trialAdd" class="btn btn-primary">Ekle</button></div>';
    html += '<div id="trialList" class="space-y-1"></div>';
    html += '<canvas id="trialChart" height="120"></canvas>';
    html += '</div>';
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="calendar" class="w-4 h-4 inline"></i> Devamsızlık</div>';
    html += '<div class="row"><span class="muted text-xs">Toplam:</span><span class="font-semibold">' + s.tools.attendance + '</span><button id="attInc" class="btn btn-primary ml-auto">+1</button></div>';
    html += '</div>';
    html += '</div>';
    container.innerHTML = html;

    const cards = (window.Data && Data.EDEBIYAT_CARDS) ? Data.EDEBIYAT_CARDS : [];
    const renderCards = (q='') => {
      const el = container.querySelector('#litCards');
      if (!el) return;
      const filtered = cards.filter(c => (c.author + c.work + c.period).toLowerCase().includes(q.toLowerCase()));
      el.innerHTML = filtered.map(c => 
        '<div class="card" style="padding:8px"><div class="text-xs font-semibold">' + c.author + ' - ' + c.work + '</div><div class="text-[11px] muted">' + c.period + '</div><div class="text-[11px] mt-1">' + c.note + '</div></div>'
      ).join('');
      if (!filtered.length) el.innerHTML = '<div class="empty">Sonuç yok.</div>';
    };
    renderCards();
    const search = container.querySelector('#litSearch');
    if (search) search.addEventListener('input', () => renderCards(search.value));

    const trialAdd = container.querySelector('#trialAdd');
    if (trialAdd) trialAdd.addEventListener('click', () => {
      const name = container.querySelector('#trialName').value.trim();
      const date = container.querySelector('#trialDate').value || new Date().toISOString().slice(0,10);
      const net = parseFloat(container.querySelector('#trialNet').value);
      if (!name || isNaN(net)) return;
      Storage.setState(st => { st.tools.trials.push({ id: Storage.uid(), name, date, net }); });
      this.render(container);
    });
    const trialList = container.querySelector('#trialList');
    if (trialList) {
      const trials = [...s.tools.trials].sort((a,b) => a.date.localeCompare(b.date));
      trialList.innerHTML = trials.map(t => 
        '<div class="list-item text-xs"><span class="flex-1">' + t.date + ' - ' + t.name + '</span><span class="font-semibold">' + t.net + '</span><button class="btn btn-danger" data-trialdel="' + t.id + '">Sil</button></div>'
      ).join('') || '<div class="empty">Henüz deneme yok.</div>';
      trialList.querySelectorAll('[data-trialdel]').forEach(b => {
        b.addEventListener('click', () => {
          const id = b.dataset.trialdel;
          Storage.setState(st => { st.tools.trials = st.tools.trials.filter(t => t.id !== id); });
          this.render(container);
        });
      });
    }
    const attInc = container.querySelector('#attInc');
    if (attInc) attInc.addEventListener('click', () => {
      Storage.setState(st => { st.tools.attendance = (st.tools.attendance||0)+1; });
      this.render(container);
    });

    const ctx = container.querySelector('#trialChart');
    if (ctx && window.Chart) {
      const trials = [...s.tools.trials].sort((a,b) => a.date.localeCompare(b.date));
      new Chart(ctx, {
        type:'line',
        data:{ labels: trials.map(t=>t.date.slice(5)), datasets:[{ label:'Net', data: trials.map(t=>t.net), borderColor:'#10B981', backgroundColor:'rgba(16,185,129,.1)', tension:.3 }] },
        options:{ plugins:{ legend:{ display:false } }, scales:{ x:{ ticks:{ color:'#A1A1AA', font:{size:10} } }, y:{ ticks:{ color:'#A1A1AA', font:{size:10} } } } }
      });
    }
    if (window.lucide) lucide.createIcons();
  }
};
window.Tools = Tools;
