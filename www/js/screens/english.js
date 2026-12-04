const English = {
  render(container) {
    const s = Storage.getState();
    let html = '<div class="space-y-3">';
    html += '<div class="card"><div class="card-title mb-2"><i data-lucide="languages" class="w-4 h-4 inline"></i> İngilizce Kelime</div>';
    html += '<div class="muted text-xs">Kelime ekle, quiz çöz.</div>';
    html += '<div class="row mt-2"><input id="enWord" class="input" placeholder="Kelime" /><input id="enMean" class="input" placeholder="Anlamı" /><button id="enAdd" class="btn btn-primary">Ekle</button></div>';
    html += '</div>';
    html += '<div class="card"><div class="card-title mb-2">Kelime Listesi</div>';
    if (!s.english.words.length) html += '<div class="empty">Henüz kelime yok.</div>';
    else {
      html += '<div class="space-y-1 max-h-48 overflow-y-auto">';
      s.english.words.forEach(w => {
        html += '<div class="list-item text-xs"><span class="flex-1">' + w.word + ' - ' + w.mean + '</span><button class="btn btn-danger" data-del="' + w.id + '">Sil</button></div>';
      });
      html += '</div>';
    }
    html += '</div>';
    html += '<div class="card"><div class="card-title mb-2">Quiz</div>';
    html += '<div class="muted text-xs mb-2">Doğru: ' + s.english.quizStats.correct + ' | Yanlış: ' + s.english.quizStats.wrong + '</div>';
    html += '<button id="enQuiz" class="btn btn-primary">Quiz Başlat</button>';
    html += '</div>';
    html += '</div>';
    container.innerHTML = html;
    const addBtn = container.querySelector('#enAdd');
    if (addBtn) addBtn.addEventListener('click', () => {
      const w = container.querySelector('#enWord').value.trim();
      const m = container.querySelector('#enMean').value.trim();
      if (!w || !m) return;
      Storage.setState(st => { st.english.words.push({ id: Storage.uid(), word: w, mean: m }); });
      this.render(container);
    });
    container.querySelectorAll('[data-del]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.del;
        Storage.setState(st => { st.english.words = st.english.words.filter(w => w.id !== id); });
        this.render(container);
      });
    });
    const qBtn = container.querySelector('#enQuiz');
    if (qBtn) qBtn.addEventListener('click', () => this.startQuiz(container));
    if (window.lucide) lucide.createIcons();
  },
  startQuiz(container) {
    const s = Storage.getState();
    if (s.english.words.length < 4) { alert('En az 4 kelime gerekli.'); return; }
    const shuffled = [...s.english.words].sort(() => Math.random() - .5);
    const q = shuffled[0];
    const opts = [q, ...shuffled.slice(1,4)].sort(() => Math.random() - .5);
    const modal = document.getElementById('modalContent');
    modal.innerHTML = '';
    const title = document.createElement('div'); title.className='card-title mb-3'; title.textContent = 'Anlamı nedir: ' + q.word;
    modal.appendChild(title);
    opts.forEach(o => {
      const b = document.createElement('button'); b.className='btn btn-ghost w-full mb-2'; b.textContent = o.mean;
      b.addEventListener('click', () => {
        if (o.id === q.id) { Storage.setState(st => { st.english.quizStats.correct++; }); alert('Doğru!'); }
        else { Storage.setState(st => { st.english.quizStats.wrong++; }); alert('Yanlış! Doğru: ' + q.mean); }
        document.getElementById('modal').classList.add('hidden');
        this.render(container);
      });
      modal.appendChild(b);
    });
    document.getElementById('modal').classList.remove('hidden');
  }
};
window.English = English;
