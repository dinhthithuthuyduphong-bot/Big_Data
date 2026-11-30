/* ===== Ôn tập Big Data – script dùng chung ===== */
(function () {
  'use strict';

  // ---------- Lưu trữ an toàn ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
  };

  // ---------- Theme sáng / tối ----------
  const savedTheme = store.get('bd-theme', null);
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
  function currentTheme() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setupThemeButton() {
    const b = document.getElementById('themeBtn');
    if (!b) return;
    const label = () => { b.textContent = currentTheme() === 'dark' ? '☀️ Sáng' : '🌙 Tối'; };
    label();
    b.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('bd-theme', next);
      label();
    });
  }

  // ---------- KaTeX ----------
  function renderMath(el) {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    } catch (e) { /* bỏ qua */ }
  }
  window.BD = { renderMath, store };

  // ---------- Mục lục tự động từ các h2 của trang lý thuyết ----------
  function buildAutoToc() {
    const nav = document.querySelector('nav[data-auto-toc]');
    if (!nav) return;
    const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    document.querySelectorAll('main h2').forEach((h, i) => {
      if (!h.id) h.id = 's' + (i + 1) + '-' + slug(h.textContent).slice(0, 40);
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      nav.appendChild(a);
    });
  }

  // ---------- Mục lục: tô sáng mục đang xem ----------
  function setupScrollSpy() {
    const links = document.querySelectorAll('.sidebar nav a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map();
    links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) map.set(s, a); });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const a = map.get(en.target); if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, s) => io.observe(s));
    links.forEach(a => a.addEventListener('click', () => {
      const s = document.querySelector(a.getAttribute('href'));
      if (s && s.tagName === 'DETAILS') s.open = true;
    }));
  }

  // ---------- Nút mở / đóng tất cả chương ----------
  function setupExpand() {
    const b = document.getElementById('toggleAll');
    if (!b) return;
    b.addEventListener('click', () => {
      const ds = document.querySelectorAll('details.chapter');
      const anyClosed = Array.from(ds).some(d => !d.open);
      ds.forEach(d => { d.open = anyClosed; });
      b.textContent = anyClosed ? 'Thu gọn tất cả' : 'Mở tất cả';
    });
  }

  // ---------- Engine trắc nghiệm + tự luận ----------
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  function el(tag, attrs, html) {
    const e = document.createElement(tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => { if (k === 'class') e.className = v; else e.setAttribute(k, v); });
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function parseNum(s) {
    if (s === null || s === undefined) return NaN;
    s = String(s).trim().replace(/\s+/g, '');
    if (!s) return NaN;
    // chấp nhận phân số a/b và dấu phẩy thập phân
    if (/^-?\d+(?:[.,]\d+)?\/-?\d+(?:[.,]\d+)?$/.test(s)) {
      const [a, b] = s.split('/').map(x => parseFloat(x.replace(',', '.')));
      return a / b;
    }
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.');
    if (/%$/.test(s)) return parseFloat(s) / 100;
    return Number(s);
  }

  function norm(x) { return String(x).toLowerCase().replace(/[\s\[\]\(\)\{\}]/g, '').replace(/;/g, ','); }

  function buildPractice(data) {
    const root = document.getElementById('app');
    if (!root) return;
    const key = 'bd-practice-' + data.id;
    const saved = store.get(key, { mcq: {}, done: {}, essay: {}, checks: {}, shown: {} });

    // Tabs
    const tabs = el('div', { class: 'tabs', role: 'tablist' });
    const tMcq = el('button', { class: 'btn active', type: 'button' }, '📝 Trắc nghiệm (' + data.mcq.length + ')');
    const tEss = el('button', { class: 'btn', type: 'button' }, '✍️ Tự luận / Bài tập (' + data.essay.length + ')');
    tabs.append(tMcq, tEss);
    root.append(tabs);

    const secM = el('section', { id: 'sec-mcq' });
    const secE = el('section', { id: 'sec-essay' });
    secE.hidden = true;
    root.append(secM, secE);
    tMcq.onclick = () => { secM.hidden = false; secE.hidden = true; tMcq.classList.add('active'); tEss.classList.remove('active'); };
    tEss.onclick = () => { secE.hidden = false; secM.hidden = true; tEss.classList.add('active'); tMcq.classList.remove('active'); };
    if (location.hash === '#tu-luan') tEss.onclick();

    // ----- Trắc nghiệm -----
    const head = el('div', { class: 'card scorebar' });
    const prog = el('div', { class: 'progress' }); const bar = el('div'); prog.append(bar);
    const scoreTxt = el('span', { class: 'verdict' }, '');
    const submitAll = el('button', { class: 'btn primary', type: 'button' }, '✅ Nộp bài (OK tất cả)');
    const resetBtn = el('button', { class: 'btn', type: 'button' }, '↺ Làm lại');
    head.append(prog, scoreTxt, submitAll, resetBtn);
    secM.append(head);

    const qEls = [];
    function updateScore() {
      const done = Object.keys(saved.done).length;
      let correct = 0;
      Object.keys(saved.done).forEach(i => { if (saved.mcq[i] === data.mcq[i].answer) correct++; });
      bar.style.width = (100 * done / data.mcq.length) + '%';
      scoreTxt.textContent = 'Đã chấm ' + done + '/' + data.mcq.length + ' · Đúng ' + correct;
      return { done, correct };
    }

    data.mcq.forEach((item, i) => {
      const q = el('div', { class: 'q', id: 'q' + (i + 1) });
      const h = el('div', { class: 'q-head' });
      h.append(el('span', { class: 'qn' }, 'Câu ' + (i + 1) + '.'));
      const qt = el('div', { class: 'q-text' }, item.q);
      h.append(qt);
      if (item.tag) h.append(el('span', { class: 'chip tag' }, item.tag));
      q.append(h);
      const opts = el('div', { class: 'opts' });
      const optEls = item.options.map((o, j) => {
        const lab = el('label', { class: 'opt' });
        const inp = el('input', { type: 'radio', name: 'q' + i, value: j });
        if (saved.mcq[i] === j) inp.checked = true;
        inp.addEventListener('change', () => { saved.mcq[i] = j; store.set(key, saved); });
        lab.append(inp, el('span', { class: 'letter' }, LETTERS[j] + '.'), el('span', null, o));
        opts.append(lab);
        return { lab, inp };
      });
      q.append(opts);
      const act = el('div', { class: 'q-actions' });
      const ok = el('button', { class: 'btn primary small', type: 'button' }, 'OK');
      const verdict = el('span', { class: 'verdict' });
      act.append(ok, verdict);
      q.append(act);
      const ex = el('div', { class: 'explain' }, '<h4>Đáp án: ' + LETTERS[item.answer] + '</h4>' + (item.explain || ''));
      q.append(ex);
      secM.append(q);

      function grade(silent) {
        const sel = saved.mcq[i];
        if (sel === undefined && !silent) { verdict.className = 'verdict bad'; verdict.textContent = 'Hãy chọn một đáp án trước khi bấm OK.'; return false; }
        saved.done[i] = true;
        optEls.forEach(({ lab, inp }, j) => {
          inp.disabled = true;
          if (j === item.answer) lab.classList.add('correct');
          else if (j === sel) lab.classList.add('wrong');
        });
        q.classList.add('locked');
        ok.disabled = true;
        if (sel === item.answer) { verdict.className = 'verdict ok'; verdict.textContent = '✔ Chính xác!'; }
        else if (sel === undefined) { verdict.className = 'verdict bad'; verdict.textContent = '✘ Chưa trả lời'; }
        else { verdict.className = 'verdict bad'; verdict.textContent = '✘ Chưa đúng – bạn chọn ' + LETTERS[sel]; }
        ex.classList.add('show');
        store.set(key, saved);
        updateScore();
        return true;
      }
      ok.addEventListener('click', () => grade(false));
      qEls.push({ grade, i });
      if (saved.done[i]) grade(true);
    });

    const result = el('div', { class: 'card result-card' }); result.hidden = true;
    secM.append(result);
    submitAll.addEventListener('click', () => {
      qEls.forEach(({ grade, i }) => { if (!saved.done[i]) grade(true); });
      const { correct } = updateScore();
      const n = data.mcq.length;
      const pct = Math.round(100 * correct / n);
      result.hidden = false;
      result.innerHTML = '<div class="big">' + correct + ' / ' + n + '</div><p>Điểm quy đổi: <strong>' + (10 * correct / n).toFixed(2) + ' / 10</strong> (' + pct + '%)</p>' +
        '<p class="muted">' + (pct >= 80 ? 'Rất tốt! Bạn đã nắm chắc chương này.' : pct >= 50 ? 'Khá ổn – xem lại lời giải các câu sai nhé.' : 'Nên đọc lại phần tóm tắt lý thuyết của chương rồi làm lại.') + '</p>';
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    resetBtn.addEventListener('click', () => {
      if (!confirm('Xoá toàn bộ câu trả lời trắc nghiệm của chương này?')) return;
      saved.mcq = {}; saved.done = {}; store.set(key, saved); location.hash = ''; location.reload();
    });
    updateScore();

    // ----- Tự luận -----
    secE.append(el('div', { class: 'card muted' }, 'Tự làm bài vào ô bên dưới (có thể nhập đáp số vào các ô kiểm tra nếu có), sau đó bấm <strong>OK</strong> để hiện đáp án và lời giải chi tiết. Bài làm được lưu tạm trên trình duyệt của bạn.'));
    data.essay.forEach((item, i) => {
      const q = el('div', { class: 'q essay', id: 'bt' + (i + 1) });
      const h = el('div', { class: 'q-head' });
      h.append(el('span', { class: 'qn' }, 'Bài ' + (i + 1) + '.'));
      h.append(el('strong', null, item.title || ''));
      if (item.tag) h.append(el('span', { class: 'chip tag' }, item.tag));
      q.append(h);
      q.append(el('div', { class: 'q-text' }, item.q));
      const ta = el('textarea', { placeholder: 'Bài làm của bạn…' });
      ta.value = saved.essay[i] || '';
      let t;
      ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { saved.essay[i] = ta.value; store.set(key, saved); }, 400); });
      q.append(ta);
      const checkInputs = [];
      if (item.checks && item.checks.length) {
        const cw = el('div', { class: 'checks' });
        item.checks.forEach((c, k) => {
          const row = el('div', { class: 'check-row' });
          const lab = el('label', null, c.label);
          const inp = el('input', { type: 'text', inputmode: 'decimal', placeholder: 'đáp số' });
          const res = el('span', { class: 'res' });
          const ck = i + '-' + k;
          if (saved.checks[ck] !== undefined) inp.value = saved.checks[ck];
          inp.addEventListener('input', () => { saved.checks[ck] = inp.value; store.set(key, saved); });
          row.append(lab, inp, res);
          cw.append(row);
          checkInputs.push({ c, inp, res });
        });
        q.append(cw);
      }
      const act = el('div', { class: 'q-actions' });
      const ok = el('button', { class: 'btn primary', type: 'button' }, 'OK – Xem đáp án & lời giải');
      const hide = el('button', { class: 'btn small', type: 'button' }, 'Ẩn lời giải');
      hide.hidden = true;
      act.append(ok, hide);
      q.append(act);
      const sol = el('div', { class: 'solution' }, '<h4>Lời giải chi tiết</h4>' + item.solution);
      q.append(sol);
      secE.append(q);

      function show() {
        checkInputs.forEach(({ c, inp, res }) => {
          const v = parseNum(inp.value);
          const tol = c.tol !== undefined ? c.tol : 0.01;
          if (inp.value.trim() === '') { inp.className = ''; res.innerHTML = 'Đáp số: <strong>' + (c.show || c.ans) + '</strong>'; return; }
          const good = typeof c.ans === 'number' ? Math.abs(v - c.ans) <= tol * Math.max(1, Math.abs(c.ans)) : norm(inp.value) === norm(c.ans);
          inp.className = good ? 'ok' : 'bad';
          res.innerHTML = (good ? '✔ Đúng' : '✘ Đáp số: <strong>' + (c.show || c.ans) + '</strong>');
        });
        sol.classList.add('show'); hide.hidden = false;
        saved.shown[i] = true; store.set(key, saved);
      }
      ok.addEventListener('click', show);
      hide.addEventListener('click', () => { sol.classList.remove('show'); hide.hidden = true; delete saved.shown[i]; store.set(key, saved); });
      if (saved.shown[i]) show();
    });
  }

  // Đọc dữ liệu câu hỏi viết bằng HTML trong <div id="data">
  function readData() {
    const d = document.getElementById('data');
    if (!d) return null;
    const html = (node, sel) => { const x = node.querySelector(sel); return x ? x.innerHTML : ''; };
    const data = { id: d.dataset.id || location.pathname, mcq: [], essay: [] };
    d.querySelectorAll('.mcq').forEach(m => {
      const opts = Array.from(m.querySelectorAll('.choices > li')).map(li => li.innerHTML);
      const a = (m.dataset.answer || 'A').trim().toUpperCase();
      data.mcq.push({ q: html(m, '.stem'), options: opts, answer: LETTERS.indexOf(a), explain: html(m, '.why'), tag: m.dataset.tag });
    });
    d.querySelectorAll('.ex').forEach(x => {
      const checks = Array.from(x.querySelectorAll('.checks > li')).map(li => {
        const raw = li.dataset.ans;
        const n = Number(raw);
        return { label: li.innerHTML, ans: raw !== '' && !isNaN(n) ? n : raw, tol: li.dataset.tol !== undefined ? Number(li.dataset.tol) : undefined, show: li.dataset.show };
      });
      data.essay.push({ title: x.dataset.title, tag: x.dataset.tag, q: html(x, '.stem'), checks, solution: html(x, '.sol') });
    });
    d.remove();
    return data;
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupThemeButton();
    buildAutoToc();
    setupScrollSpy();
    setupExpand();
    const data = window.CHAPTER || readData();
    if (data) buildPractice(data);
    if (typeof window.renderMathInElement === 'function') renderMath(document.body);
    else window.addEventListener('load', () => renderMath(document.body));
  });
})();
