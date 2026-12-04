function $(sel, root=document){ return root.querySelector(sel); }
function $$(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

function el(tag, cls='', html='') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

function showModal(html) {
  $('#modalContent').innerHTML = html;
  $('#modal').classList.remove('hidden');
}
function closeModal() {
  $('#modal').classList.add('hidden');
  $('#modalContent').innerHTML = '';
}
document.addEventListener('click', e => {
  if (e.target.id === 'modal') closeModal();
});

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 bg-card border border-white/10 text-text px-4 py-2 rounded-xl text-sm z-40 shadow-lg';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(),300); }, 1800);
}

function progressHtml(pct) {
  return `<div class="progress"><span style="width:${Math.min(100,pct)}%"></span></div>`;
}

function speak(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch(e){}
}

// bottom nav wiring
function setupNav() {
  $$('.nav-btn').forEach(b => {
    b.addEventListener('click', () => {
      const tab = b.dataset.tab;
      $$('.nav-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      $$('.screen').forEach(s=>s.classList.add('hidden'));
      $(`#screen-${tab}`).classList.remove('hidden');
      $(`#screen-${tab}`).classList.add('active');
      const titles = { today:'Bugün', camp:'Maarif Kampı', english:'İngilizce', tools:'Araçlar' };
      $('#screenTitle').textContent = titles[tab];
      window.dispatchEvent(new CustomEvent('screenchange', { detail: tab }));
    });
  });
}

window.UI = { $, $$, el, showModal, closeModal, toast, progressHtml, speak, setupNav };
