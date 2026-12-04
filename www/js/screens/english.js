let englishMode = 'cards';
let currentCardIndex = 0;
let cardFlipped = false;

function ensureSeedWords() {
  const s = Storage.getState();
  if (!s.english.words || s.english.words.length === 0) {
    const seed = [...Data.ENGLISH_SEED, ...Data.ENGLISH_MEB].map(w => ({
      id: Storage.uid(),
      word: w.word, meaning: w.meaning, synonym: w.synonym, example: w.example,
      category: w.category, box: 1, nextReview: Date.now(), reviews: 0
    }));
    s.english.words = seed;
    Storage.saveState();
  }
}

function dueWords() {
  const s = Storage.getState();
  const now = Date.now();
  return s.english.words.filter(w => (w.nextReview||0) <= now).sort((a,b)=> (a.nextReview||0)-(b.nextReview||0));
}

function schedule(word, rating) {
  const intervals = [1, 3, 7, 14, 30];
  let box = word.box || 1;
  if (rating === 0) box = 1;
  else if (rating === 1) box = Math.min(box+0? box : box, box+1);
  else box = Math.min(5, box+1);
  if (rating === 0) box = 1;
  word.box = box;
  const days = intervals[Math.min(box-1, intervals.length-1)];
  word.nextReview = Date.now() + days*24*60*60*1000;
  word.reviews = (word.reviews||0)+1;
}

function renderEnglish() {
  ensureSeedWords();
  const s = Storage.getState();
  if (englishMode === 'add') { renderAddWord(); return; }
  if (englishMode === 'quiz') { renderQuiz(); return; }
  renderCards();
}

function renderCards() {
  const due = dueWords();
  const s = Storage.getState();
  const total = s.english.words.length;
  const learned = s.english.words.filter(w=>w.box>=4).length;
  if (due.length === 0) {
    $('#screen-english').innerHTML = `
      <div class="space-y-4">
        <div class="flex gap-2">
          <button class="btn btn-ghost flex-1 modeBtn" data-m="cards">Kartlar</button>
          <button class="btn btn-ghost flex-1 modeBtn" data-m="quiz">Quiz</button>
          <button class="btn btn-ghost flex-1 modeBtn" data-m="add">+ Kelime</button>
        </div>
        <div class="card text-center py-10">
          <div class="text-4xl mb-3">✓</div>
          <div class="font-medium mb-1">Bugün tekrar edilecek kelime yok</div>
          <div class="text-xs muted">Toplam ${total} kelime · ${learned} öğrenildi</div>
        </div>
      </div>`;
    bindModeBtns();
    return;
  }
  if (currentCardIndex >= due.length) currentCardIndex = 0;
  const w = due[currentCardIndex];
  $('#screen-english').innerHTML = `
    <div class="space-y-4">
      <div class="flex gap-2">
        <button class="btn btn-ghost flex-1 modeBtn" data-m="cards">Kartlar</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="quiz">Quiz</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="add">+ Kelime</button>
      </div>
      <div class="text-xs muted text-center">${currentCardIndex+1} / ${due.length} · Toplam ${total}</div>
      <div class="card min-h-[260px] flex flex-col justify-center cursor-pointer" id="flashCard">
        <div class="text-center">
          <div class="text-3xl font-bold mb-2">${w.word}</div>
          <div class="text-xs muted mb-4">${w.category}</div>
          <div id="cardBack" class="${cardFlipped?'':'hidden'}">
            <div class="text-lg font-medium accent mb-2">${w.meaning}</div>
            ${w.synonym ? `<div class="text-xs muted mb-2">Syn: ${w.synonym}</div>` : ''}
            ${w.example ? `<div class="text-sm mt-3 italic">"${w.example}"</div>` : ''}
          </div>
          <div id="cardHint" class="${cardFlipped?'hidden':''} text-xs muted mt-6">Anlamı görmek için tıkla</div>
        </div>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-danger flex-1" id="btnHard">Zorlandım</button>
        <button class="btn btn-ghost flex-1" id="btnMed">Orta</button>
        <button class="btn btn-primary flex-1" id="btnEasy">Kolay</button>
      </div>
      <button class="btn btn-ghost w-full" id="speakBtn">🔊 Telaffuz</button>
    </div>`;
  bindModeBtns();
  $('#flashCard').onclick = () => { cardFlipped = !cardFlipped; renderCards(); };
  $('#speakBtn').onclick = () => UI.speak(w.word);
  $('#btnHard').onclick = () => rateCard(w, 0);
  $('#btnMed').onclick = () => rateCard(w, 1);
  $('#btnEasy').onclick = () => rateCard(w, 2);
}

function rateCard(w, rating) {
  schedule(w, rating);
  Storage.saveState();
  cardFlipped = false;
  currentCardIndex++;
  renderCards();
}

function renderQuiz() {
  const s = Storage.getState();
  const words = s.english.words;
  if (words.length < 4) { UI.toast('Yeterli kelime yok'); englishMode='cards'; renderEnglish(); return; }
  const idx = Math.floor(Math.random()*words.length);
  const correct = words[idx];
  const opts = [correct];
  while (opts.length < 4) {
    const r = words[Math.floor(Math.random()*words.length)];
    if (!opts.find(o=>o.id===r.id)) opts.push(r);
  }
  opts.sort(()=>Math.random()-0.5);
  $('#screen-english').innerHTML = `
    <div class="space-y-4">
      <div class="flex gap-2">
        <button class="btn btn-ghost flex-1 modeBtn" data-m="cards">Kartlar</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="quiz">Quiz</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="add">+ Kelime</button>
      </div>
      <div class="card">
        <div class="text-xs muted mb-2">Boşluğu doldur</div>
        <div class="text-base mb-4">${correct.example.replace(new RegExp(correct.word,'i'),'_____')}</div>
        <div class="space-y-2" id="quizOpts">
          ${opts.map(o=>`<button class="btn btn-ghost w-full quizOpt" data-id="${o.id}">${o.word}</button>`).join('')}
        </div>
        <div id="quizFeedback" class="mt-3 text-sm"></div>
      </div>
      <div class="text-xs muted text-center">Doğru: ${s.english.quizStats.correct} · Yanlış: ${s.english.quizStats.wrong}</div>
    </div>`;
  bindModeBtns();
  $$('.quizOpt').forEach(b => {
    b.onclick = () => {
      const ok = b.dataset.id === correct.id;
      const st = Storage.getState();
      if (ok) { st.english.quizStats.correct++; UI.toast('Doğru!'); }
      else { st.english.quizStats.wrong++; UI.toast('Yanlış: '+correct.word); }
      Storage.saveState();
      $('#quizFeedback').innerHTML = `<span class="${ok?'accent':'text-danger'}">${ok?'Doğru':'Doğru cevap: '+correct.word+' ('+correct.meaning+')'}</span>`;
      setTimeout(renderQuiz, 1200);
    };
  });
}

function renderAddWord() {
  $('#screen-english').innerHTML = `
    <div class="space-y-4">
      <div class="flex gap-2">
        <button class="btn btn-ghost flex-1 modeBtn" data-m="cards">Kartlar</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="quiz">Quiz</button>
        <button class="btn btn-ghost flex-1 modeBtn" data-m="add">+ Kelime</button>
      </div>
      <div class="card space-y-3">
        <h3 class="card-title">Yeni Kelime Ekle</h3>
        <input id="wWord" class="input" placeholder="İngilizce kelime">
        <input id="wMeaning" class="input" placeholder="Türkçe anlam">
        <input id="wSyn" class="input" placeholder="Eş anlamlı (synonym)">
        <input id="wEx" class="input" placeholder="Örnek cümle">
        <select id="wCat" class="input">
          <option>Akademik</option>
          <option>MEB 11</option>
          <option>Dizi/Film</option>
          <option>Kişisel</option>
        </select>
        <button class="btn btn-primary w-full" id="saveWord">Kaydet</button>
      </div>
    </div>`;
  bindModeBtns();
  $('#saveWord').onclick = () => {
    const word = $('#wWord').value.trim();
    const meaning = $('#wMeaning').value.trim();
    if (!word || !meaning) { UI.toast('Kelime ve anlam gerekli'); return; }
    const s = Storage.getState();
    s.english.words.push({
      id: Storage.uid(), word, meaning,
      synonym: $('#wSyn').value.trim(),
      example: $('#wEx').value.trim(),
      category: $('#wCat').value,
      box: 1, nextReview: Date.now(), reviews: 0
    });
    Storage.saveState();
    UI.toast('Kelime eklendi');
    englishMode = 'cards';
    renderEnglish();
  };
}

function bindModeBtns() {
  $$('.modeBtn').forEach(b => {
    b.onclick = () => { englishMode = b.dataset.m; currentCardIndex = 0; cardFlipped = false; renderEnglish(); };
  });
}

window.Screens = window.Screens || {};
window.Screens.english = { render: renderEnglish };
window.addEventListener('screenchange', e => { if (e.detail==='english') renderEnglish(); });
