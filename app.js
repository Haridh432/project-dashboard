'use strict';

const STORAGE_KEY = 'forge_projects_v4';

// ── REAL PROJECT DATA from Squad.Forge.Labs Weekly Priority ──────
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

const SEED_PROJECTS = [
  // ── GENESIS (Technical Projects) — FH ──────────────────────────
  {
    id: uid(), name: 'IndusIQ Technologies', category: 'Genesis', initiative: 'FH',
    owner: 'Abhishek PK', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Live', progress: 20, milestone: 'M1',
    notes: 'BOM Completion Proposal submission'
  },
  {
    id: uid(), name: 'Kinexus Robotic', category: 'Genesis', initiative: 'FH',
    owner: 'Guna D', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Live', progress: 20, milestone: 'M1',
    notes: 'Pitch presentation to EIR Evaluation committee'
  },
  {
    id: uid(), name: 'Power Probe Engineering', category: 'Genesis', initiative: 'FH',
    owner: 'Sabareesh G', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Live', progress: 20, milestone: 'M1',
    notes: '1. BOM Completion Proposal submission'
  },
  {
    id: uid(), name: 'AutoSagra Solutions', category: 'Genesis', initiative: 'FH',
    owner: 'Alben David', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Yet to Start', progress: 10, milestone: 'M1',
    notes: 'Product Concept, Budget and BoM validation pending from potential startup'
  },
  {
    id: uid(), name: 'TerraDrive', category: 'Genesis', initiative: 'FH',
    owner: 'Mukeshkumar R', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Live', progress: 20, milestone: 'M1',
    notes: 'Progress Tracker — Mechanical Design in progress'
  },
  {
    id: uid(), name: 'Cognit Mobility', category: 'Genesis', initiative: 'FH',
    owner: 'Manikandan R', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Yet to Start', progress: 0, milestone: 'M1',
    notes: '1. Product Concept Finalization  2. BOM Completion'
  },

  // ── SPAs (Startup Product Acceleration) ────────────────────────
  {
    id: uid(), name: 'HearSight', category: 'SPAs', initiative: 'FF',
    owner: 'Selva J', startDate: '2026-02-23', targetDate: '2026-03-28',
    status: 'Live', progress: 60, milestone: 'M3',
    notes: 'VVDN – presentation of PCB, BSP, IDMD. Station: ITN Madurai'
  },
  {
    id: uid(), name: 'TriNano', category: 'SPAs', initiative: 'FF',
    owner: 'Charath Chandar Natarajan', startDate: '2026-02-01', targetDate: '2026-02-28',
    status: 'Live', progress: 40, milestone: 'M2',
    notes: '1. Revised BoM  2. Motor Control System – fix and purchase'
  },
  {
    id: uid(), name: 'Epixo Robotics', category: 'SPAs', initiative: 'FF',
    owner: 'Alben David', startDate: '2026-01-20', targetDate: '2026-02-24',
    status: 'Live', progress: 45, milestone: 'M2',
    notes: 'Pilot ready design for Trommel Base Structure Design. Under review.'
  },

  // ── FORGE LABS PROJECTS ─────────────────────────────────────────
  {
    id: uid(), name: '"Innoventory" Inventory Management', category: 'Forge Labs', initiative: 'FH',
    owner: 'Guna D', startDate: '2025-12-20', targetDate: '2026-03-20',
    status: 'Live', progress: 70, milestone: 'M4',
    notes: 'Building new AI voice assistant'
  },
  {
    id: uid(), name: 'Indoor AMR for Material Movement', category: 'Forge Labs', initiative: 'FH',
    owner: 'Guna D', startDate: '2025-12-15', targetDate: '2026-03-20',
    status: 'Live', progress: 85, milestone: 'M5',
    notes: 'Work on odometry drift inside COE'
  },
  {
    id: uid(), name: 'Low Cost Modular Pick and Place Robot', category: 'Forge Labs', initiative: 'FH',
    owner: 'Guna D', startDate: '2025-12-20', targetDate: '2026-03-20',
    status: 'Yet to Start', progress: 0, milestone: 'M4',
    notes: '1. Initialize the BOM for Upgrade the project'
  },
];

// ── STATE ─────────────────────────────────────────────────────────
let projects = [], filterText = '', filterInit = '', filterStatus = '', filterCategory = '';
let sortCol = '', sortDir = 'asc', editingId = null, deleteTargetId = null;

function loadProjects() {
  try { const r = localStorage.getItem(STORAGE_KEY); if (r) { projects = JSON.parse(r); return; } } catch (_) { }
  projects = SEED_PROJECTS.map(p => ({ ...p, id: uid() }));
  saveProjects();
}
function saveProjects() { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); }

// ── COMPUTED ──────────────────────────────────────────────────────
function getFiltered() {
  const q = filterText.toLowerCase();
  return projects.filter(p => {
    if (filterInit && p.initiative !== filterInit) return false;
    if (filterStatus && p.status !== filterStatus) return false;
    if (filterCategory && p.category !== filterCategory) return false;
    if (q && !`${p.name} ${p.owner} ${p.notes}`.toLowerCase().includes(q)) return false;
    return true;
  }).sort((a, b) => {
    if (!sortCol) return 0;
    let av = a[sortCol] ?? '', bv = b[sortCol] ?? '';
    if (sortCol === 'progress') { av = +av; bv = +bv; }
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });
}

function counts() {
  return {
    total: projects.length,
    live: projects.filter(p => p.status === 'Live').length,
    stuck: projects.filter(p => p.status === 'Stuck').length,
    yts: projects.filter(p => p.status === 'Yet to Start').length,
    completed: projects.filter(p => p.status === 'Completed').length,
    ff: projects.filter(p => p.initiative === 'FF').length,
    fh: projects.filter(p => p.initiative === 'FH').length,
    avg: projects.length ? Math.round(projects.reduce((s, p) => s + (+p.progress || 0), 0) / projects.length) : 0,
    genesis: projects.filter(p => p.category === 'Genesis').length,
    spas: projects.filter(p => p.category === 'SPAs').length,
    forgelabs: projects.filter(p => p.category === 'Forge Labs').length,
    protosem: projects.filter(p => p.category === 'Protosem').length,
  };
}

// ── HELPERS ───────────────────────────────────────────────────────
function statusClass(s) { return { 'Live': 'status-live', 'Stuck': 'status-stuck', 'Yet to Start': 'status-yet-to-start', 'Completed': 'status-completed' }[s] || ''; }
function initClass(i) { return i === 'FF' ? 'badge-ff' : 'badge-fh'; }
function catClass(c) { return { 'Genesis': 'badge-genesis', 'SPAs': 'badge-spas', 'Forge Labs': 'badge-forgelabs', 'Protosem': 'badge-protosem' }[c] || ''; }
function isOverdue(p) { if (!p.targetDate || p.status === 'Completed') return false; return new Date(p.targetDate) < new Date(); }
function formatDate(d) {
  if (!d) return '—';
  try { return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); } catch (_) { return d; }
}
function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function updateTimestamp() {
  document.getElementById('last-updated-time').textContent = 'Last updated: ' + new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ── ANIMATE ───────────────────────────────────────────────────────
function animateCount(id, target) {
  const el = document.getElementById(id); const start = parseInt(el.textContent) || 0;
  const t0 = performance.now();
  (function step(now) {
    const p = Math.min((now - t0) / 500, 1); const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(start + (target - start) * e); if (p < 1) requestAnimationFrame(step);
  })(performance.now());
}

// ── RENDER METRICS ────────────────────────────────────────────────
function renderMetrics() {
  const c = counts();
  animateCount('count-total', c.total); animateCount('count-live', c.live);
  animateCount('count-stuck', c.stuck); animateCount('count-yts', c.yts);
  animateCount('count-completed', c.completed);
  document.getElementById('count-avg').textContent = c.avg + '%';
}

// ── RENDER DONUT ──────────────────────────────────────────────────
function renderDonut() {
  const c = counts(), total = c.total || 1, R = 70, CIRC = 2 * Math.PI * R;
  const slices = [
    { id: 'd-completed', count: c.completed, color: 'var(--clr-completed)', pctId: 'pct-completed' },
    { id: 'd-live', count: c.live, color: 'var(--clr-live)', pctId: 'pct-live' },
    { id: 'd-yts', count: c.yts, color: 'var(--clr-yts)', pctId: 'pct-yts' },
    { id: 'd-stuck', count: c.stuck, color: 'var(--clr-stuck)', pctId: 'pct-stuck' },
  ];
  let offset = 0;
  slices.forEach(s => {
    const frac = s.count / total, dash = CIRC * frac, gap = CIRC - dash;
    const el = document.getElementById(s.id);
    el.setAttribute('stroke', s.color);
    el.setAttribute('stroke-dasharray', `${dash} ${gap}`);
    el.setAttribute('stroke-dashoffset', -offset * CIRC);
    offset += frac;
    // Update legend percentage label
    const pct = Math.round(frac * 100);
    const pctEl = document.getElementById(s.pctId);
    if (pctEl) pctEl.textContent = s.count > 0 ? `(${pct}%)` : '';
  });
  // Center shows average progress across all projects
  document.getElementById('donut-pct').textContent = c.avg + '%';
}

// ── RENDER PROGRESS BARS ──────────────────────────────────────────
function renderProgressBars() {
  const el = document.getElementById('progress-bars-list');
  const sorted = [...projects].sort((a, b) => (+b.progress || 0) - (+a.progress || 0));
  if (!sorted.length) { el.innerHTML = '<p class="empty-msg">No projects yet.</p>'; return; }
  el.innerHTML = sorted.map(p => {
    const fc = p.status === 'Stuck' ? 'stuck-fill' : p.status === 'Completed' ? 'completed-fill' : '';
    return `<div class="prj-bar-row">
      <div class="prj-bar-meta">
        <span class="prj-bar-name" title="${esc(p.name)}">${esc(p.name)}</span>
        <span class="prj-bar-pct">${p.progress}%</span>
      </div>
      <div class="prj-bar-track"><div class="prj-bar-fill ${fc}" style="width:${p.progress}%"></div></div>
    </div>`;
  }).join('');
}

// ── RENDER CATEGORY SPLIT ─────────────────────────────────────────
function renderInitiativeSplit() {
  const c = counts();
  document.getElementById('count-genesis').textContent = c.genesis;
  document.getElementById('count-spas').textContent = c.spas;
  document.getElementById('count-forgelabs').textContent = c.forgelabs;
  document.getElementById('count-protosem').textContent = c.protosem;
  document.getElementById('count-ff').textContent = c.ff;
  document.getElementById('count-fh').textContent = c.fh;
}


// ── RENDER TABLE ──────────────────────────────────────────────────
function renderTable() {
  const rows = getFiltered();
  const tbody = document.getElementById('table-body');
  const empty = document.getElementById('table-empty-msg');
  if (!rows.length) { tbody.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  tbody.innerHTML = rows.map(p => {
    const overdue = isOverdue(p);
    const fc = p.status === 'Stuck' ? 'prog-stuck' : p.status === 'Completed' ? 'prog-completed' : '';
    return `<tr class="${overdue ? 'overdue-row' : ''}" data-id="${p.id}">
      <td class="td-name">${esc(p.name)}</td>
      <td><span class="badge-category ${catClass(p.category)}">${esc(p.category)}</span></td>
      <td><span class="badge-initiative ${initClass(p.initiative)}">${esc(p.initiative)}</span></td>
      <td>${esc(p.owner)}</td>
      <td>${formatDate(p.targetDate)}${overdue ? ' <span style="color:var(--clr-stuck);font-size:0.7rem">⚠</span>' : ''}</td>
      <td><span class="badge-status ${statusClass(p.status)}">${esc(p.status)}</span></td>
      <td>${p.milestone ? `<span class="badge-milestone">${esc(p.milestone)}</span>` : '—'}</td>
      <td class="td-progress">
        <div class="prog-row">
          <div class="prog-track"><div class="prog-fill ${fc}" style="width:${p.progress}%"></div></div>
          <span class="prog-num">${p.progress}%</span>
        </div>
      </td>
      <td class="td-notes"><div class="notes-text" title="${esc(p.notes)}">${esc(p.notes) || '—'}</div></td>
      <td class="td-actions">
        <button class="btn-icon btn-edit" data-id="${p.id}" title="Edit">✏️</button>
        <button class="btn-icon btn-delete" data-id="${p.id}" title="Delete">🗑️</button>
      </td>
    </tr>`;
  }).join('');
  document.querySelectorAll('.sortable').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
    if (th.dataset.col === sortCol) th.classList.add(sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
  });
}

function renderAll() { renderMetrics(); renderDonut(); renderProgressBars(); renderInitiativeSplit(); renderTable(); }

// ── MODAL ─────────────────────────────────────────────────────────
function openModal(project = null) {
  editingId = project ? project.id : null;
  document.getElementById('modal-title').textContent = project ? 'Edit Project' : 'Add Project';
  document.getElementById('form-id').value = project?.id ?? '';
  document.getElementById('form-name').value = project?.name ?? '';
  document.getElementById('form-category').value = project?.category ?? '';
  document.getElementById('form-initiative').value = project?.initiative ?? '';
  document.getElementById('form-owner').value = project?.owner ?? '';
  document.getElementById('form-status').value = project?.status ?? '';
  document.getElementById('form-milestone').value = project?.milestone ?? '';
  document.getElementById('form-start').value = project?.startDate ?? '';
  document.getElementById('form-target').value = project?.targetDate ?? '';
  document.getElementById('form-progress').value = project?.progress ?? 0;
  document.getElementById('form-notes').value = project?.notes ?? '';
  document.getElementById('progress-display').textContent = project?.progress ?? 0;
  document.getElementById('modal-overlay').style.display = 'grid';
  setTimeout(() => document.getElementById('form-name').focus(), 80);
}
function closeModal() { document.getElementById('modal-overlay').style.display = 'none'; editingId = null; }
function openDeleteModal(id) { deleteTargetId = id; document.getElementById('delete-overlay').style.display = 'grid'; }
function closeDeleteModal() { document.getElementById('delete-overlay').style.display = 'none'; deleteTargetId = null; }

// ── FORM SUBMIT ───────────────────────────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('form-name').value.trim();
  const category = document.getElementById('form-category').value;
  const initiative = document.getElementById('form-initiative').value;
  const owner = document.getElementById('form-owner').value.trim();
  const status = document.getElementById('form-status').value;
  if (!name || !category || !initiative || !owner || !status) { flashInvalid(); return; }
  const payload = {
    id: editingId || uid(), name, category, initiative, owner, status,
    milestone: document.getElementById('form-milestone').value,
    startDate: document.getElementById('form-start').value,
    targetDate: document.getElementById('form-target').value,
    progress: parseInt(document.getElementById('form-progress').value) || 0,
    notes: document.getElementById('form-notes').value.trim(),
  };
  if (editingId) { const i = projects.findIndex(p => p.id === editingId); if (i !== -1) projects[i] = payload; }
  else { projects.unshift(payload); }
  saveProjects(); renderAll(); closeModal(); updateTimestamp();
}

function flashInvalid() {
  const btn = document.getElementById('form-submit');
  btn.textContent = 'Fill required fields ⚠'; btn.style.background = 'var(--clr-stuck)';
  setTimeout(() => { btn.textContent = 'Save Project'; btn.style.background = ''; }, 1800);
}

function confirmDelete() {
  if (!deleteTargetId) return;
  projects = projects.filter(p => p.id !== deleteTargetId);
  saveProjects(); renderAll(); closeDeleteModal(); updateTimestamp();
}

function handleSort(col) {
  if (sortCol === col) sortDir = sortDir === 'asc' ? 'desc' : 'asc'; else { sortCol = col; sortDir = 'asc'; }
  renderTable();
}

// ── EVENTS ────────────────────────────────────────────────────────
function wireEvents() {
  document.getElementById('btn-add-project').addEventListener('click', () => openModal());
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.getElementById('delete-close').addEventListener('click', closeDeleteModal);
  document.getElementById('delete-cancel').addEventListener('click', closeDeleteModal);
  document.getElementById('delete-confirm').addEventListener('click', confirmDelete);
  document.getElementById('delete-overlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeDeleteModal(); });
  document.getElementById('project-form').addEventListener('submit', handleFormSubmit);
  document.getElementById('form-progress').addEventListener('input', function () { document.getElementById('progress-display').textContent = this.value; });
  document.querySelectorAll('.sortable').forEach(th => th.addEventListener('click', () => handleSort(th.dataset.col)));
  document.getElementById('search-input').addEventListener('input', function () { filterText = this.value; renderTable(); });
  document.getElementById('filter-category').addEventListener('change', function () { filterCategory = this.value; renderTable(); });
  document.getElementById('filter-initiative').addEventListener('change', function () { filterInit = this.value; renderTable(); });
  document.getElementById('filter-status').addEventListener('change', function () { filterStatus = this.value; renderTable(); });
  document.getElementById('btn-reset-filters').addEventListener('click', () => {
    filterText = ''; filterInit = ''; filterStatus = ''; filterCategory = '';
    document.getElementById('search-input').value = '';
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-initiative').value = '';
    document.getElementById('filter-status').value = '';
    renderTable();
  });
  document.getElementById('table-body').addEventListener('click', e => {
    const ed = e.target.closest('.btn-edit'), del = e.target.closest('.btn-delete');
    if (ed) { const p = projects.find(x => x.id === ed.dataset.id); if (p) openModal(p); }
    if (del) openDeleteModal(del.dataset.id);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDeleteModal(); } });
}

// ── INIT ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => { loadProjects(); wireEvents(); renderAll(); updateTimestamp(); });
