const Camp = {
  modules: [
    { id:'m1', title:'1. Modül - Temel Kavramlar', topics:['Sayılar','Kümeler','Fonksiyonlar'] },
    { id:'m2', title:'2. Modül - Cebir', topics:['Denklemler','Eşitsizlikler','Polinomlar'] },
    { id:'m3', title:'3. Modül - Geometri', topics:['Üçgenler','Çember','Dörtgenler'] },
    { id:'m4', title:'4. Modül - Trigonometri', topics:['Birim Çember','Trig. Oranlar','Trig. Denklemler'] },
    { id:'m5', title:'5. Modül - Analitik Geometri', topics:['Nokta-Doğru','Çember-Elips','Parabol-Hiperbol'] },
    { id:'m6', title:'6. Modül - Türev', topics:['Limit','Süreklilik','Türev Kuralları'] },
    { id:'m7', title:'7. Modül - İntegral', topics:['Belirsiz İntegral','Belirli İntegral','Uygulamalar'] },
    { id:'m8', title:'8. Modül - Olasılık & İstatistik', topics:['Permütasyon','Kombinasyon','Olasılık'] }
  ],
  render(container) {
    const s = Storage.getState();
    let html = '<div class="space-y-3">';
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="tent" class="w-4 h-4 inline"></i> Maarif Kampı</div>';
    html += '<div class="muted text-xs">Modülleri tamamla, notlarını kaydet.</div></div>';
    this.modules.forEach(m => {
      const prog = s.camp.progress[m.id] || 0;
      const note = s.camp.notes[m.id] || '';
      html += '<div class="card">';
      html += '<div class="flex items-center justify-between mb-2"><div class="card-title">' + m.title + '</div><span class="chip">%' + prog + '</span></div>';
      html += '<div class="progress mb-2"><span style="width:' + prog + '%"></span></div>';
      html += '<div class="flex gap-2 mb-2">';
      html += '<button class="btn btn-ghost" data-camp="' + m.id + '" data-act="dec">-</button>';
      html += '<button class="btn btn-primary" data-camp="' + m.id + '" data-act="inc">+</button>';
      html += '</div>';
      html += '<details class="text-xs"><summary class="muted cursor-pointer">Modül Notu</summary>';
      html += '<textarea class="input mt-2" rows="3" data-note="' + m.id + '" placeholder="Kısa not/formül...">' + note + '</textarea>';
      html += '</details>';
      html += '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
    container.querySelectorAll('[data-camp]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.camp; const act = b.dataset.act;
        Storage.setState(st => {
          const cur = st.camp.progress[id] || 0;
          st.camp.progress[id] = act === 'inc' ? Math.min(100, cur + 10) : Math.max(0, cur - 10);
        });
        this.render(container);
      });
    });
    container.querySelectorAll('[data-note]').forEach(ta => {
      ta.addEventListener('change', () => {
        const id = ta.dataset.note;
        Storage.setState(st => { st.camp.notes[id] = ta.value; });
      });
    });
  }
};
window.Camp = Camp;
