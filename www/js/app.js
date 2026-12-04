const App = {
  currentTab: 'today',
  init() {
    this.bindNav();
    this.bindBackup();
    this.render();
    if (window.lucide) lucide.createIcons();
  },
  bindNav() {
    document.querySelectorAll('[data-tab]').forEach(b => {
      b.addEventListener('click', () => { this.switchTab(b.dataset.tab); });
    });
  },
  bindBackup() {
    const btn = document.getElementById('backupBtn');
    if (btn) btn.addEventListener('click', () => Storage.exportData());
  },
  switchTab(tab) {
    this.currentTab = tab;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('screen-' + tab);
    if (el) { el.classList.add('active'); el.classList.remove('hidden'); }
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    const titles = { today:'Bugün', camp:'Maarif Kampı', english:'İngilizce', tools:'Araçlar' };
    const t = document.getElementById('screenTitle');
    if (t) t.textContent = titles[tab] || 'Maarif 11 EA';
    this.render();
    if (window.lucide) lucide.createIcons();
  },
  render() {
    const tab = this.currentTab;
    const el = document.getElementById('screen-' + tab);
    if (!el) return;
    if (tab === 'today') Today.render(el);
    else if (tab === 'camp') Camp.render(el);
    else if (tab === 'english') English.render(el);
    else if (tab === 'tools') Tools.render(el);
    if (window.lucide) lucide.createIcons();
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
