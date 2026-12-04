const Components = {
  card(title, body, opts={}) {
    const div = document.createElement('div');
    div.className = 'card' + (opts.className ? ' ' + opts.className : '');
    if (title) {
      const h = document.createElement('div');
      h.className = 'card-title mb-2 flex items-center gap-2';
      h.innerHTML = title;
      div.appendChild(h);
    }
    const b = document.createElement('div');
    b.innerHTML = body;
    div.appendChild(b);
    return div;
  },
  empty(text) {
    const d = document.createElement('div');
    d.className = 'empty';
    d.textContent = text;
    return d;
  },
  btn(label, cls='btn-ghost', onClick) {
    const b = document.createElement('button');
    b.className = 'btn ' + cls;
    b.innerHTML = label;
    if (onClick) b.addEventListener('click', onClick);
    return b;
  },
  input(placeholder, type='text', value='') {
    const i = document.createElement('input');
    i.className = 'input';
    i.placeholder = placeholder;
    i.type = type;
    i.value = value;
    return i;
  },
  chip(label, active=false) {
    const c = document.createElement('span');
    c.className = 'chip' + (active ? ' active' : '');
    c.textContent = label;
    return c;
  }
};
window.Components = Components;
