/* ReadyToBuild.io — Shared Platform JS */

const NAV = [
  { id: 'dashboard',    icon: '⊞',  label: 'Dashboard',      href: 'index.html' },
  { id: 'agents',       icon: '🤖', label: 'AI Agents',       href: 'agents.html',       badge: '5' },
  { id: 'campaigns',    icon: '📣', label: 'Campaigns',       href: 'campaigns.html' },
  { id: 'content',      icon: '✍️', label: 'Content Engine',  href: 'content.html' },
  { id: 'analytics',    icon: '📊', label: 'Growth Intel',    href: 'analytics.html' },
  { id: 'integrations', icon: '🔗', label: 'Integrations',    href: 'integrations.html', badge: '2', badgeClass: 'warn' },
  { id: 'settings',     icon: '⚙️', label: 'Settings',        href: 'settings.html' },
];

function buildSidebar(activeId) {
  const items = NAV.map(n => `
    <a href="${n.href}" class="nav-item ${n.id === activeId ? 'active' : ''}">
      <span class="nav-icon">${n.icon}</span>
      ${n.label}
      ${n.badge ? `<span class="nav-badge ${n.badgeClass || ''}">${n.badge}</span>` : ''}
    </a>`).join('');

  return `
    <div class="sidebar-logo">
      <div class="logo-mark">R2B</div>
      <div>
        <div class="logo-wordmark">ReadyTo<span>Build</span>.io</div>
        <div class="logo-sub">Operating Platform</div>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Workspace</div>
      ${items}
    </nav>
    <div class="sidebar-footer">
      <a href="settings.html" class="user-card" style="text-decoration:none">
        <div class="user-avatar">M</div>
        <div class="user-info">
          <div class="user-name">Mo Connor</div>
          <div class="user-plan">Builder Plan ✦</div>
        </div>
      </a>
    </div>`;
}

function buildHeader(title, extra = '') {
  return `
    <div class="page-title">${title}</div>
    <div class="header-search">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--text-muted);flex-shrink:0">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input type="text" placeholder="Search…" />
    </div>
    <div class="header-actions">
      ${extra}
      <button class="icon-btn" title="Notifications" onclick="showToast('No new notifications', 'info')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <span class="notif-dot"></span>
      </button>
      <a href="../index.html" class="icon-btn" title="Back to site">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
      </a>
    </div>`;
}

function initPlatform(pageId, title, extra = '') {
  /* inject fonts */
  if (!document.querySelector('link[data-r2b-fonts]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.dataset.r2bFonts = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap';
    document.head.appendChild(l);
  }
  const sb = document.getElementById('sidebar');
  if (sb) sb.innerHTML = buildSidebar(pageId);
  const hd = document.getElementById('app-header');
  if (hd) hd.innerHTML = buildHeader(title, extra);
}

/* ── Toast ─────────────────────────────────────────────── */
function showToast(msg, type = 'success') {
  let t = document.getElementById('_toast');
  if (!t) { t = document.createElement('div'); t.id = '_toast'; document.body.appendChild(t); }
  t.className = `toast ${type}`;
  t.textContent = msg;
  requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ── Modal helpers ──────────────────────────────────────── */
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

/* ── Tabs ────────────────────────────────────────────────── */
function initTabs(wrapEl) {
  if (!wrapEl) return;
  const tabs = wrapEl.querySelectorAll('.tab');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    wrapEl.querySelectorAll('.tab-pane').forEach(p => {
      p.style.display = (p.id === target) ? '' : 'none';
    });
  }));
}

/* ── Number animation ──────────────────────────────────── */
function animNum(el, target, pfx = '', sfx = '', dur = 900) {
  const t0 = performance.now();
  function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = pfx + Math.round(target * e).toLocaleString() + sfx;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ── SVG Line Chart ─────────────────────────────────────── */
function drawLineChart(svgEl, data, labels = [], opts = {}) {
  const {
    color = '#00d4ff',
    color2 = '#7c3aed',
    dual = false,
    data2 = [],
    padT = 12, padB = 30, padL = 10, padR = 10
  } = opts;

  const W = svgEl.clientWidth || 600;
  const H = svgEl.clientHeight || 180;
  const cW = W - padL - padR;
  const cH = H - padT - padB;
  const allData = dual ? [...data, ...data2] : data;
  const maxV = Math.max(...allData) * 1.12;

  const px = (i) => padL + (i / (data.length - 1)) * cW;
  const py = (v) => padT + cH - (v / maxV) * cH;

  const line = (d) => d.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area = (d, c) => {
    const l = line(d);
    return `${l} L${px(d.length-1).toFixed(1)},${(padT+cH).toFixed(1)} L${padL},${(padT+cH).toFixed(1)} Z`;
  };

  const id1 = `lg${Math.random().toString(36).slice(2)}`;
  const id2 = `lg2${Math.random().toString(36).slice(2)}`;

  const dots = (d, c) => d.map((v, i) => `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="3" fill="${c}" stroke="var(--bg)" stroke-width="1.5"/>`).join('');

  const labelEls = labels.map((l, i) => {
    if (labels.length <= 12 && i % Math.ceil(labels.length / 6) !== 0 && i !== labels.length - 1) return '';
    return `<text x="${px(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${l}</text>`;
  }).join('');

  svgEl.innerHTML = `
    <defs>
      <linearGradient id="${id1}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
      </linearGradient>
      ${dual ? `<linearGradient id="${id2}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${color2}" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="${color2}" stop-opacity="0"/>
      </linearGradient>` : ''}
    </defs>
    <path d="${area(data)}" fill="url(#${id1})"/>
    ${dual ? `<path d="${area(data2)}" fill="url(#${id2})"/>` : ''}
    <path d="${line(data)}" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${dual ? `<path d="${line(data2)}" stroke="${color2}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0"/>` : ''}
    ${dots(data, color)}
    ${dual ? dots(data2, color2) : ''}
    ${labelEls}
  `;
}

/* ── Bar Chart ─────────────────────────────────────────── */
function drawBarChart(svgEl, data, labels = [], opts = {}) {
  const { color = '#00d4ff', horizontal = false } = opts;
  const W = svgEl.clientWidth || 300;
  const H = svgEl.clientHeight || 160;
  const padL = horizontal ? 80 : 10;
  const padB = horizontal ? 10 : 28;
  const padT = 8; const padR = 10;
  const cW = W - padL - padR;
  const cH = H - padT - padB;
  const maxV = Math.max(...data) * 1.1;

  if (horizontal) {
    const rowH = cH / data.length;
    const barH = rowH * 0.5;
    const bars = data.map((v, i) => {
      const bW = (v / maxV) * cW;
      const y = padT + i * rowH + (rowH - barH) / 2;
      const pct = Math.round((v / data.reduce((a,b)=>a+b,0)) * 100);
      return `
        <rect x="${padL}" y="${y.toFixed(1)}" width="${bW.toFixed(1)}" height="${barH}" rx="2" fill="${color}" opacity="0.85"/>
        <text x="${padL - 6}" y="${(y + barH/2 + 4).toFixed(1)}" text-anchor="end" fill="var(--text-secondary)" font-size="11">${labels[i] || ''}</text>
        <text x="${(padL + bW + 4).toFixed(1)}" y="${(y + barH/2 + 4).toFixed(1)}" fill="var(--text-muted)" font-size="10">${pct}%</text>`;
    }).join('');
    svgEl.innerHTML = bars;
  } else {
    const barW = (cW / data.length) * 0.6;
    const gap = cW / data.length;
    const bars = data.map((v, i) => {
      const bH = (v / maxV) * cH;
      const x = padL + i * gap + (gap - barW) / 2;
      const y = padT + cH - bH;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bH.toFixed(1)}" rx="3" fill="${color}" opacity="0.85"/>
        <text x="${(x + barW/2).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${labels[i] || ''}</text>`;
    }).join('');
    svgEl.innerHTML = bars;
  }
}
