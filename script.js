  // ---------- Icon glyphs (24x24, stroke style) ----------
  const ICON_COLOR = 'var(--icon-glyph)';
  const icons = {
    devlens: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="16" rx="2.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><line x1="3" y1="9.5" x2="21" y2="9.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><line x1="9" y1="9.5" x2="9" y2="20" stroke="${ICON_COLOR}" stroke-width="1.6"/></svg>`,
    stylespy: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 6L3.5 12L8.5 18" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 6L20.5 12L15.5 18" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    speedboost: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 15.5A8 8 0 0 1 19.5 15.5" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round"/><path d="M12 15.5L16 10.5" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.3" fill="${ICON_COLOR}"/></svg>`,
    jsonwizard: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 4.5C7 4.5 6.8 5.8 6.8 7.5C6.8 9.5 6.5 10.7 4.8 11.6C6.5 12.4 6.8 13.7 6.8 15.5C6.8 17.2 7 18.5 9 18.5" stroke="${ICON_COLOR}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 4.5C17 4.5 17.2 5.8 17.2 7.5C17.2 9.5 17.5 10.7 19.2 11.6C17.5 12.4 17.2 13.7 17.2 15.5C17.2 17.2 17 18.5 15 18.5" stroke="${ICON_COLOR}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    tabmaster: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 7V5.5C7 4.67 7.67 4 8.5 4H19.5C20.33 4 21 4.67 21 5.5V14.5C21 15.33 20.33 16 19.5 16H18" stroke="${ICON_COLOR}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="8" width="14" height="12" rx="2" stroke="${ICON_COLOR}" stroke-width="1.6"/></svg>`,
    viewport: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 9V5.5C4 4.67 4.67 4 5.5 4H9" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 9V5.5C20 4.67 19.33 4 18.5 4H15" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15V18.5C4 19.33 4.67 20 5.5 20H9" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 15V18.5C20 19.33 19.33 20 18.5 20H15" stroke="${ICON_COLOR}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    markup: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 20L4.8 16.4L14.9 6.3C15.5 5.7 16.5 5.7 17.1 6.3L17.7 6.9C18.3 7.5 18.3 8.5 17.7 9.1L7.6 19.2L4 20Z" stroke="${ICON_COLOR}" stroke-width="1.5" stroke-linejoin="round"/><line x1="13.3" y1="7.9" x2="16.1" y2="10.7" stroke="${ICON_COLOR}" stroke-width="1.5"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="7" height="7" rx="1.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.5" stroke="${ICON_COLOR}" stroke-width="1.6"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4C7.3 4 3.2 7.3 3.2 12C3.2 14.8 5 16.3 6.9 16.3C7.6 16.3 7.9 15.9 7.9 15.2C7.9 14.6 7.6 14.2 7.6 13.6C7.6 12.7 8.3 11.9 9.3 11.9H14C16.9 11.9 19.3 9.8 19.3 7.4C19.3 5.5 16.4 4 12 4Z" stroke="${ICON_COLOR}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8.6" cy="9.2" r="1" fill="${ICON_COLOR}"/><circle cx="12" cy="7.6" r="1" fill="${ICON_COLOR}"/><circle cx="15.4" cy="9.2" r="1" fill="${ICON_COLOR}"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 15L15 9" stroke="${ICON_COLOR}" stroke-width="1.7" stroke-linecap="round"/><path d="M10.4 6.4L11.8 5C13.3 3.5 15.6 3.5 17 5C18.5 6.4 18.5 8.7 17 10.1L15.6 11.5" stroke="${ICON_COLOR}" stroke-width="1.7" stroke-linecap="round"/><path d="M13.6 17.6L12.2 19C10.7 20.5 8.4 20.5 7 19C5.5 17.6 5.5 15.3 7 13.9L8.4 12.5" stroke="${ICON_COLOR}" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    snapshot: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="7" width="18" height="13" rx="2.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><path d="M8 7L9.4 4.6H14.6L16 7" stroke="${ICON_COLOR}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.2" stroke="${ICON_COLOR}" stroke-width="1.6"/></svg>`,
    console: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="16" rx="2.5" stroke="${ICON_COLOR}" stroke-width="1.6"/><path d="M7.3 10L10.3 13L7.3 16" stroke="${ICON_COLOR}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><line x1="12.3" y1="16" x2="16.7" y2="16" stroke="${ICON_COLOR}" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  };

  const sunIcon = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.3" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5V5M12 19V21.5M4.9 4.9L6.6 6.6M17.4 17.4L19.1 19.1M2.5 12H5M19 12H21.5M4.9 19.1L6.6 17.4M17.4 6.6L19.1 4.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const moonIcon = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 14.4C19.1 14.9 17.6 15.1 16.1 14.8C12.2 14.1 9.2 10.9 8.9 6.9C8.8 5.5 9 4.2 9.5 3C5.5 4.1 2.6 7.8 2.6 12.1C2.6 17.3 6.8 21.5 12 21.5C16.2 21.5 19.8 18.7 20.9 14.9C20.8 14.7 20.6 14.6 20.5 14.4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

  // ---------- Data ----------
  let extensions = [
    { id: 1,  name: 'DevLens',        color: 'green',      icon: 'devlens',    active: true,  description: 'Quickly inspect page layouts and visualize element boundaries.' },
    { id: 2,  name: 'StyleSpy',       color: 'teal',       icon: 'stylespy',   active: true,  description: 'Instantly analyze and copy CSS from any webpage element.' },
    { id: 3,  name: 'SpeedBoost',     color: 'salmon',     icon: 'speedboost', active: false, description: 'Optimizes browser resource usage to accelerate page loading.' },
    { id: 4,  name: 'JSONWizard',     color: 'pink',       icon: 'jsonwizard', active: true,  description: 'Formats, validates, and prettifies JSON responses in-browser.' },
    { id: 5,  name: 'TabMaster Pro',  color: 'lavender',   icon: 'tabmaster',  active: true,  description: 'Organizes browser tabs into groups and sessions.' },
    { id: 6,  name: 'ViewportBuddy',  color: 'blue',       icon: 'viewport',   active: false, description: 'Simulates various screen resolutions directly within the browser.' },
    { id: 7,  name: 'Markup Notes',   color: 'skyblue',    icon: 'markup',     active: true,  description: 'Enables annotation and notes directly onto webpages for collaborative debugging.' },
    { id: 8,  name: 'GridGuides',     color: 'periwinkle', icon: 'grid',       active: false, description: 'Overlay customizable grids and alignment guides on any webpage.' },
    { id: 9,  name: 'Palette Picker', color: 'mint',       icon: 'palette',    active: true,  description: 'Instantly extracts color palettes from any webpage.' },
    { id: 10, name: 'LinkChecker',    color: 'peach',      icon: 'link',       active: true,  description: 'Scans and highlights broken links on any page.' },
    { id: 11, name: 'DOM Snapshot',   color: 'cyan',       icon: 'snapshot',   active: false, description: 'Capture and export DOM structures quickly.' },
    { id: 12, name: 'ConsolePlus',    color: 'mintgreen',  icon: 'console',    active: true,  description: 'Enhanced developer console with advanced filtering and logging.' },
  ];

  let currentFilter = 'all';
  let isDark = true;

  const grid = document.getElementById('grid');
  const themeToggle = document.getElementById('themeToggle');
  const filtersBar = document.getElementById('filters');

  function cardTemplate(ext) {
    return `
      <article class="card" data-id="${ext.id}">
        <div class="card-top">
          <div class="card-icon icon-${ext.color}">${icons[ext.icon]}</div>
          <div class="card-info">
            <h2 class="card-name">${ext.name}</h2>
            <p class="card-desc">${ext.description}</p>
          </div>
        </div>
        <div class="card-bottom">
          <button class="remove-btn" type="button" data-action="remove">Remove</button>
          <button class="toggle ${ext.active ? 'on' : ''}" type="button" role="switch" aria-checked="${ext.active}" aria-label="Toggle ${ext.name}" data-action="toggle"></button>
        </div>
      </article>
    `;
  }

  function renderGrid() {
    const filtered = extensions.filter(ext => {
      if (currentFilter === 'active') return ext.active;
      if (currentFilter === 'inactive') return !ext.active;
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No extensions to show here.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(cardTemplate).join('');
  }

  function toggleExtension(id) {
    const ext = extensions.find(e => e.id === id);
    if (!ext) return;
    ext.active = !ext.active;
    renderGrid();
  }

  function removeExtension(id) {
    const card = grid.querySelector(`.card[data-id="${id}"]`);
    if (!card) return;
    card.classList.add('removing');
    card.addEventListener('transitionend', () => {
      extensions = extensions.filter(e => e.id !== id);
      renderGrid();
    }, { once: true });
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = Number(btn.closest('.card').dataset.id);
    if (btn.dataset.action === 'toggle') toggleExtension(id);
    if (btn.dataset.action === 'remove') removeExtension(id);
  });

  filtersBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filtersBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderGrid();
  });

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? sunIcon : moonIcon;
  }

  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme();
  });

  applyTheme();
  renderGrid();
