UI.setupNav();

// Backup button
$('#backupBtn').onclick = () => {
  UI.showModal(`
    <h3 class="card-title mb-3">Yedekle / Geri Yükle</h3>
    <div class="space-y-2">
      <button class="btn btn-primary w-full" id="doExport">Dışa Aktar (JSON)</button>
      <button class="btn btn-ghost w-full" id="doImport">İçe Aktar (JSON)</button>
      <button class="btn btn-ghost w-full" id="closeModalBtn">Kapat</button>
    </div>
  `);
  $('#doExport').onclick = () => { Storage.exportData(); UI.toast('Yedek indirildi'); };
  $('#doImport').onclick = () => { $('#importFile').click(); };
  $('#closeModalBtn').onclick = UI.closeModal;
};

$('#importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  Storage.importData(f, (ok) => {
    if (ok) { UI.toast('Veri yüklendi'); UI.closeModal(); renderCurrent(); }
    else UI.toast('Hata: geçersiz dosya');
  });
  e.target.value = '';
};

function renderCurrent() {
  const active = document.querySelector('.nav-btn.active')?.dataset.tab || 'today';
  const map = { today: window.Screens.today, camp: window.Screens.camp, english: window.Screens.english, tools: window.Screens.tools };
  map[active]?.render();
}

// initial render
renderCurrent();

// re-render on screen change (handled by screenchange listeners too)
window.addEventListener('screenchange', () => setTimeout(renderCurrent, 0));
