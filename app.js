(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Persistence helpers
  const S = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v == null ? fallback : JSON.parse(v);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    }
  };

  // THEME
  const themeToggle = $('#themeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialDark = S.get('darkMode', null);
  const isDark = initialDark === null ? prefersDark : !!initialDark;
  document.body.classList.toggle('dark', isDark);
  updateThemeButton();

  themeToggle.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    document.body.classList.toggle('dark', dark);
    S.set('darkMode', dark);
    updateThemeButton();
  });

  function updateThemeButton() {
    const dark = document.body.classList.contains('dark');
    themeToggle.textContent = dark ? '☀️ Light' : '🌙 Dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
  }

  // COUNTER
  const counterEl = $('#counterValue');
  let count = S.get('count', 0);
  renderCount();

  $('#incrementBtn').addEventListener('click', () => { count++; persistCount(); });
  $('#decrementBtn').addEventListener('click', () => { count--; persistCount(); });
  $('#resetBtn').addEventListener('click', () => { count = 0; persistCount(); });

  function persistCount() { S.set('count', count); renderCount(); }
  function renderCount() { counterEl.textContent = String(count); }

  // TODO LIST
  const form = $('#todoForm');
  const input = $('#todoInput');
  const list = $('#todoList');
  const clearBtn = $('#clearCompleted');
  const itemsLeftEl = $('#itemsLeft');

  let todos = S.get('todos', []);
  renderTodos();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    todos.push({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), text, done: false });
    input.value = '';
    persistTodos();
  });

  list.addEventListener('click', (e) => {
    const li = e.target.closest('li[data-id]');
    if (!li) return;
    const id = li.getAttribute('data-id');
    if (e.target.matches('input[type="checkbox"]')) {
      const t = todos.find(t => t.id === id); if (t) t.done = e.target.checked; persistTodos();
    } else if (e.target.matches('button.remove')) {
      todos = todos.filter(t => t.id !== id); persistTodos();
    }
  });

  clearBtn.addEventListener('click', () => {
    const hadCompleted = todos.some(t => t.done);
    if (!hadCompleted) return;
    todos = todos.filter(t => !t.done);
    persistTodos();
  });

  function persistTodos() { S.set('todos', todos); renderTodos(); }

  function renderTodos() {
    list.innerHTML = '';
    for (const t of todos) {
      const li = document.createElement('li');
      li.dataset.id = t.id;
      if (t.done) li.classList.add('completed');

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!t.done;
      cb.setAttribute('aria-label', 'Mark done');

      const span = document.createElement('span');
      span.className = 'text';
      span.textContent = t.text;

      const rm = document.createElement('button');
      rm.className = 'remove';
      rm.textContent = 'Remove';
      rm.setAttribute('aria-label', 'Remove task');

      li.append(cb, span, rm);
      list.appendChild(li);
    }

    const remaining = todos.filter(t => !t.done).length;
    itemsLeftEl.textContent = remaining === 1 ? '1 item left' : `${remaining} items left`;
  }
})();
