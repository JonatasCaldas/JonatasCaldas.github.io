(() => {
  'use strict';

  const STORAGE_KEY = 'pokedex_nacional_highlights_v2';
  const THEME_KEY = 'destaques_theme_v1';
  const DENSITY_KEY = 'destaques_density_v1';
  const TCGDEX_API = 'https://api.tcgdex.net/v2/en';
  const SLIDESHOW_MS = 8000;

  /* Ícones lineares uniformes (16px, traço 1.5, sem emojis e sem dependência de CDN) */
  const ICONS = {
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    puzzle: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
    banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    asterisk: '<path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/>',
    'package-x': '<path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/><path d="m17 13 5 5m-5 0 5-5"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    clover: '<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A2.827 2.827 0 1 1 4.02 12Z"/><path d="m7.83 7.83 8.34 8.34"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    'maximize-2': '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'grid-3x3': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    'panel-right': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    'image-off': '<line x1="2" x2="22" y1="2" y2="22"/><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"/><line x1="13.5" x2="6" y1="13.5" y2="21"/><line x1="18" x2="21" y1="12" y2="15"/><path d="M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/>',
    'edit-3': '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>'
  };

  /* As 12 categorias originais da view Destaques, agora com ícones lineares e sem emojis */
  const CATEGORIES = {
    favorite: { label: 'Favorita', icon: 'star', description: 'A número 1 da sua coleção' },
    rarest: { label: 'Mais rara', icon: 'gem', description: 'A carta de maior raridade que você possui' },
    achievement: { label: 'Conquista', icon: 'trophy', description: 'Fruto de esforço, troca difícil ou prêmio de torneio' },
    special: { label: 'Valor especial', icon: 'heart', description: 'Grande peso sentimental ou nostalgia' },
    wanted: { label: 'Mais desejada', icon: 'flame', description: 'Seu grande objetivo de busca por muito tempo' },
    piece_key: { label: 'Peça-chave', icon: 'puzzle', description: 'Completou um set, página do fichário ou linha evolutiva' },
    expensive: { label: 'Mais cara', icon: 'banknote', description: 'A carta de maior valor financeiro da coleção' },
    unique: { label: 'Única', icon: 'asterisk', description: 'Possui uma característica que a torna única' },
    out_of_stock: { label: 'Fora de estoque', icon: 'package-x', description: 'Difícil de encontrar nas lojas e no mercado' },
    bargain: { label: 'Pechincha', icon: 'tag', description: 'Comprada com desconto relevante ou abaixo do preço' },
    big_luck: { label: 'Sorte grande', icon: 'clover', description: 'Tirada na sorte ao abrir um booster' },
    amazing_art: { label: 'Arte incrível', icon: 'palette', description: 'Destaque pela ilustração ou pelo artista' }
  };

  const QUICK_CHIPS = new Set(['all', 'favorite', 'achievement', 'rarest', 'wanted']);

  /* Exemplos buscados dinamicamente na TCGdex somente quando o usuário clica */
  const SAMPLE_SPECS = [
    {
      query: 'Charizard',
      categories: ['favorite', 'expensive'],
      isMain: true,
      customCategory: 'Peça central',
      reason: 'A ilustração que resume o espírito da coleção e ocupa o primeiro lugar na vitrine',
      notes: 'Exemplo carregado da TCGdex. Você pode editar ou remover esta carta quando quiser.'
    },
    {
      query: 'Umbreon',
      categories: ['rarest', 'amazing_art'],
      isMain: false,
      customCategory: 'Ilustração',
      reason: 'Paleta noturna e composição silenciosa que chamam atenção de longe no fichário',
      notes: 'Exemplo carregado da TCGdex'
    },
    {
      query: 'Pikachu',
      categories: ['special', 'big_luck'],
      isMain: false,
      customCategory: 'Memória',
      reason: 'Um encontro clássico com o mascote da série, preservado com sleeve dupla',
      notes: 'Exemplo carregado da TCGdex'
    },
    {
      query: 'Mewtwo',
      categories: ['achievement', 'piece_key'],
      isMain: false,
      customCategory: 'Marco',
      reason: 'Carta conquistada após meses acompanhando listagens e trocas com colecionadores',
      notes: 'Exemplo carregado da TCGdex'
    },
    {
      query: 'Rayquaza',
      categories: ['wanted', 'rarest'],
      isMain: false,
      customCategory: 'Objetivo',
      reason: 'Durante muito tempo liderou a lista de prioridades antes de entrar no acervo',
      notes: 'Exemplo carregado da TCGdex'
    },
    {
      query: 'Lugia',
      categories: ['unique', 'amazing_art'],
      isMain: false,
      customCategory: 'Lendário',
      reason: 'Presença serena e traço equilibrado que justificam um espaço permanente em destaque',
      notes: 'Exemplo carregado da TCGdex'
    }
  ];

  const state = {
    highlights: [],
    heroIndex: 0,
    activeChip: 'all',
    searchQuery: '',
    categoryFilter: '',
    setFilter: '',
    rarityFilter: '',
    sortBy: 'newest',
    density: loadDensity(),
    detailUid: null,
    confirmDeleteUid: null,
    wizard: {
      step: 1,
      editingUid: null,
      source: 'manual',
      draft: {},
      searchResults: [],
      searchLoading: false,
      searchError: '',
      selectedCardId: ''
    },
    showcase: {
      open: false,
      items: [],
      index: 0,
      infoVisible: true,
      playing: false,
      timer: null,
      progressRaf: 0,
      startedAt: 0
    },
    loadingSamples: false,
    lastFocused: null
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (id) => document.getElementById(id);

  const escapeHtml = (value = '') =>
    String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));

  const iconSvg = (name, size = 16) => {
    const body = ICONS[name] || ICONS.asterisk;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  const hydrateStaticIcons = () => {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = iconSvg(el.dataset.icon);
    });
  };

  const safeImageUrl = (raw) => {
    const value = String(raw || '').trim();
    if (!value) return '';
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
    } catch {
      return '';
    }
  };

  const formatCardNumber = (value) => {
    const clean = String(value || '').trim();
    if (!clean) return '—';
    return clean.startsWith('#') ? clean : `#${clean}`;
  };

  const formatDate = (value) => {
    if (!value) return 'Não informada';
    const raw = String(value).trim();
    const parsed = raw.includes('T') ? new Date(raw) : new Date(`${raw}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) return 'Não informada';
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(parsed);
  };

  const toTimestamp = (item) => {
    const raw = item?.highlightDate || item?.createdAt || '';
    if (!raw) return 0;
    const parsed = raw.includes('T') ? new Date(raw) : new Date(`${raw}T12:00:00`);
    return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
  };

  const todayIso = () => new Date().toISOString().slice(0, 10);

  function normalizeHighlight(raw, fallbackIndex = 0) {
    if (!raw || typeof raw !== 'object') return null;
    const name = String(raw.name || '').trim();
    if (!name) return null;
    const rawCats = Array.isArray(raw.categories) ? raw.categories : [];
    const categories = [...new Set(rawCats.filter((key) => Boolean(CATEGORIES[key])))];
    const number = String(raw.number || raw.localId || '').trim();
    const image = safeImageUrl(raw.image);
    return {
      uid: String(raw.uid || `hl_${Date.now()}_${fallbackIndex}`),
      cardId: String(raw.cardId || `manual_${Date.now()}_${fallbackIndex}`),
      name,
      number,
      localId: number,
      setName: String(raw.setName || '').trim(),
      rarity: String(raw.rarity || '').trim(),
      image,
      categories,
      isMain: Boolean(raw.isMain),
      reason: String(raw.reason || '').trim(),
      highlightDate: String(raw.highlightDate || '').trim(),
      customCategory: String(raw.customCategory || '').trim(),
      notes: String(raw.notes || '').trim(),
      createdAt: String(raw.createdAt || new Date().toISOString())
    };
  }

  function loadHighlights() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item, index) => normalizeHighlight(item, index)).filter(Boolean);
    } catch {
      return [];
    }
  }

  function saveHighlights() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.highlights));
  }

  function loadTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const safeTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', safeTheme);
    localStorage.setItem(THEME_KEY, safeTheme);
    const meta = $('themeColorMeta');
    if (meta) meta.setAttribute('content', safeTheme === 'light' ? '#f6f5f0' : '#131312');
    const toggleBtn = $('themeToggleBtn');
    const toggleIcon = $('themeToggleIcon');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        safeTheme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro'
      );
    }
    if (toggleIcon) {
      toggleIcon.dataset.icon = safeTheme === 'dark' ? 'sun' : 'moon';
      toggleIcon.innerHTML = iconSvg(toggleIcon.dataset.icon);
    }
  }

  function loadDensity() {
    try {
      return localStorage.getItem(DENSITY_KEY) === 'large' ? 'large' : 'compact';
    } catch {
      return 'compact';
    }
  }

  function applyDensity(mode) {
    state.density = mode === 'large' ? 'large' : 'compact';
    localStorage.setItem(DENSITY_KEY, state.density);
    const grid = $('highlightsGallery');
    if (grid) {
      grid.classList.toggle('density-large', state.density === 'large');
      grid.classList.toggle('density-compact', state.density === 'compact');
    }
    $('densityLargeBtn')?.setAttribute('aria-pressed', String(state.density === 'large'));
    $('densityCompactBtn')?.setAttribute('aria-pressed', String(state.density === 'compact'));
  }

  let toastTimer = null;
  function showToast(message, type = 'ok') {
    const toast = $('toast');
    const text = $('toastText');
    const icon = $('toastIcon');
    if (!toast || !text || !icon) return;
    text.textContent = message;
    toast.classList.toggle('is-error', type === 'error');
    icon.innerHTML = iconSvg(type === 'error' ? 'alert-circle' : 'check');
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  function renderTagHtml(key, accent = false) {
    const cat = CATEGORIES[key];
    if (!cat) return '';
    return `<span class="tag-item${accent ? ' tag-item-accent' : ''}">${iconSvg(cat.icon, 14)}<span>${escapeHtml(cat.label)}</span></span>`;
  }

  function renderCardFallbackHtml(item) {
    return `
      <div class="card-fallback" aria-label="Imagem indisponível para ${escapeHtml(item.name || 'carta')}">
        <div class="card-fallback-top mono">
          <span>${escapeHtml(formatCardNumber(item.number))}</span>
          <span>Sem imagem</span>
        </div>
        <div class="card-fallback-center">
          <div class="card-fallback-mark">${iconSvg('image-off', 20)}</div>
          <span class="card-fallback-name">${escapeHtml(item.name || 'Carta sem título')}</span>
        </div>
        <div class="card-fallback-bottom">
          <span>${escapeHtml(item.setName || 'Expansão não informada')}</span>
          <span>${escapeHtml(item.rarity || '—')}</span>
        </div>
      </div>
    `;
  }

  function renderCardMediaHtml(item, { lazy = false } = {}) {
    const url = safeImageUrl(item.image);
    if (!url) return renderCardFallbackHtml(item);
    return `<img src="${escapeHtml(url)}" alt="${escapeHtml(item.name)}" ${lazy ? 'loading="lazy"' : 'decoding="async"'} data-fallback-name="${escapeHtml(item.name)}" data-fallback-number="${escapeHtml(item.number)}" data-fallback-set="${escapeHtml(item.setName)}" data-fallback-rarity="${escapeHtml(item.rarity)}">`;
  }

  /* Trata falhas de carregamento de imagem em todo o documento sem deixar caixas vazias */
  document.addEventListener('error', (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.fallbackName) return;
    const parent = img.parentElement;
    if (!parent) return;
    parent.innerHTML = renderCardFallbackHtml({
      name: img.dataset.fallbackName,
      number: img.dataset.fallbackNumber,
      setName: img.dataset.fallbackSet,
      rarity: img.dataset.fallbackRarity
    });
  }, true);

  function getOrderedForHero() {
    if (!state.highlights.length) return [];
    const main = state.highlights.find((item) => item.isMain);
    const others = state.highlights
      .filter((item) => item !== main)
      .sort((a, b) => toTimestamp(b) - toTimestamp(a));
    return main ? [main, ...others] : others;
  }

  function renderHero() {
    const container = $('heroStage');
    const showcaseBtn = $('openShowcaseHeaderBtn');
    if (!container) return;

    const ordered = getOrderedForHero();
    if (showcaseBtn) showcaseBtn.disabled = ordered.length === 0;

    if (!ordered.length) {
      container.innerHTML = `
        <div class="empty-hero enter-item">
          <div class="empty-plinth" aria-hidden="true">
            <svg class="empty-sleeve-svg" viewBox="0 0 245 342" fill="none" stroke="currentColor" stroke-width="1.2">
              <rect x="8" y="8" width="229" height="326" rx="14" stroke-dasharray="5 5" opacity="0.5"/>
              <rect x="26" y="26" width="193" height="134" rx="6" opacity="0.45"/>
              <circle cx="122.5" cy="93" r="24" opacity="0.35"/>
              <line x1="26" y1="186" x2="152" y2="186" stroke-width="1.5" opacity="0.45"/>
              <line x1="26" y1="208" x2="219" y2="208" opacity="0.28"/>
              <line x1="26" y1="224" x2="196" y2="224" opacity="0.28"/>
              <line x1="26" y1="286" x2="96" y2="286" opacity="0.3"/>
              <line x1="176" y1="286" x2="219" y2="286" opacity="0.3"/>
            </svg>
          </div>

          <div class="empty-copy">
            <p class="hero-eyebrow">
              <span class="status-dot status-dot-muted" aria-hidden="true"></span>
              <span>Coleção vazia</span>
            </p>
            <h1 class="empty-title">Um lugar calmo para as cartas que definem sua coleção</h1>
            <p class="empty-desc">
              Cadastre manualmente uma carta ou busque na TCGdex para montar sua galeria pessoal. Todos os dados permanecem no seu navegador no formato compatível com a Pokédex Nacional.
            </p>
            <div class="empty-actions">
              <button class="btn-primary btn-lg" type="button" data-action="add-highlight">
                ${iconSvg('plus')}
                <span>Adicionar destaque</span>
              </button>
              <button class="btn-secondary btn-lg" type="button" data-action="open-backup">
                ${iconSvg('upload')}
                <span>Importar backup</span>
              </button>
            </div>
            <div class="empty-sample-row">
              <button class="text-link-btn" type="button" data-action="load-samples" ${state.loadingSamples ? 'disabled' : ''}>
                ${iconSvg('layers')}
                <span>${state.loadingSamples ? 'Buscando exemplos na TCGdex' : 'Carregar 6 exemplos da TCGdex'}</span>
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (state.heroIndex >= ordered.length) state.heroIndex = 0;
    if (state.heroIndex < 0) state.heroIndex = ordered.length - 1;

    const current = ordered[state.heroIndex];
    const isMainCard = current.isMain || (state.heroIndex === 0 && !state.highlights.some((h) => h.isMain));
    const idxLabel = `${String(state.heroIndex + 1).padStart(2, '0')} / ${String(ordered.length).padStart(2, '0')}`;

    const tagsHtml = current.categories
      .map((key, idx) => renderTagHtml(key, idx === 0))
      .join('');

    const extraMeta = [
      current.customCategory ? escapeHtml(current.customCategory) : '',
      current.highlightDate ? `Entrou para coleção em ${escapeHtml(formatDate(current.highlightDate))}` : ''
    ].filter(Boolean);

    container.innerHTML = `
      <div class="hero-frame enter-item">
        <div class="hero-visual-col">
          <div class="card-plinth card-plinth-hero">
            <div class="card-plinth-tilt" data-tilt-card>
              <div class="card-media-box" role="button" tabindex="0" aria-label="Ampliar ${escapeHtml(current.name)} no modo vitrine" data-action="open-showcase-hero">
                <div class="card-sheen" aria-hidden="true"></div>
                ${renderCardMediaHtml(current)}
              </div>
            </div>
          </div>

          ${ordered.length > 1 ? `
            <div class="stage-pager" aria-label="Alternar carta em exibição">
              <span class="stage-pager-info mono">${idxLabel} · ${escapeHtml(formatCardNumber(current.number))}</span>
              <div class="stage-pager-btns">
                <button class="pager-btn" type="button" data-action="hero-prev" aria-label="Carta anterior">${iconSvg('chevron-left')}</button>
                <button class="pager-btn" type="button" data-action="hero-next" aria-label="Próxima carta">${iconSvg('chevron-right')}</button>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="hero-copy-col">
          <p class="hero-eyebrow">
            <span class="status-dot${isMainCard ? '' : ' status-dot-muted'}" aria-hidden="true"></span>
            <span>${isMainCard ? 'Destaque principal' : 'Em exibição'}</span>
          </p>

          <h1 class="hero-title">${escapeHtml(current.name)}</h1>

          <div class="hero-meta-row">
            <span class="hero-meta-item mono">${escapeHtml(formatCardNumber(current.number))}</span>
            ${current.setName ? `<span class="meta-sep" aria-hidden="true">·</span><span class="hero-meta-item">${escapeHtml(current.setName)}</span>` : ''}
            ${current.rarity ? `<span class="meta-sep" aria-hidden="true">·</span><span class="hero-meta-item">${escapeHtml(current.rarity)}</span>` : ''}
          </div>

          ${tagsHtml ? `<div class="hero-tags">${tagsHtml}</div>` : ''}

          ${current.reason ? `<blockquote class="hero-quote">${escapeHtml(current.reason)}</blockquote>` : ''}

          ${extraMeta.length ? `<p class="hero-detail-line">${extraMeta.join(' · ')}</p>` : ''}

          <div class="hero-actions">
            <button class="btn-primary btn-lg" type="button" data-action="open-showcase-hero">
              ${iconSvg('maximize-2')}
              <span>Ver na vitrine</span>
            </button>
            <button class="btn-secondary btn-lg" type="button" data-action="open-detail" data-uid="${escapeHtml(current.uid)}">
              <span>Ver detalhes</span>
            </button>
          </div>
        </div>
      </div>
    `;

    attachTiltListeners(container);
  }

  function renderOverview() {
    const band = $('overviewBand');
    if (!band) return;
    const total = state.highlights.length;
    band.hidden = total === 0;
    if (!total) return;

    const setsCount = new Set(state.highlights.map((h) => h.setName).filter(Boolean)).size;
    const raritiesCount = new Set(state.highlights.map((h) => h.rarity).filter(Boolean)).size;
    const achievementsCount = state.highlights.filter((h) => h.categories.includes('achievement')).length;
    const achievementPct = Math.round((achievementsCount / total) * 100);

    const summaryData = [
      { label: 'Destaques', value: total, note: total === 1 ? '1 carta no acervo' : `${total} cartas no acervo`, accent: false },
      { label: 'Expansões', value: setsCount, note: setsCount === 1 ? '1 coleção representada' : `${setsCount} coleções representadas`, accent: false },
      { label: 'Raridades', value: raritiesCount, note: raritiesCount === 1 ? '1 classificação distinta' : `${raritiesCount} classificações distintas`, accent: false },
      { label: 'Conquistas', value: achievementsCount, note: `${achievementPct}% do acervo atual`, accent: achievementsCount > 0 }
    ];

    $('highlightsSummary').innerHTML = summaryData
      .map(
        (cell) => `
        <div class="stat-cell">
          <span class="stat-label">${escapeHtml(cell.label)}</span>
          <strong class="stat-value mono${cell.accent ? ' stat-value-accent' : ''}">${cell.value}</strong>
          <span class="stat-note">${escapeHtml(cell.note)}</span>
        </div>`
      )
      .join('');

    /* Linha do tempo (mais recente e mais antigo, clicáveis) */
    const sortedByDate = [...state.highlights].sort((a, b) => toTimestamp(b) - toTimestamp(a));
    const latest = sortedByDate[0];
    const oldest = sortedByDate[sortedByDate.length - 1];

    $('timelineSummary').innerHTML = `
      <h3 class="panel-mini-title">Linha do tempo</h3>
      <div class="timeline-list">
        <button class="timeline-row" type="button" data-action="open-detail" data-uid="${escapeHtml(latest.uid)}">
          <span class="timeline-role">${total === 1 ? 'Destaque cadastrado' : 'Último destaque'}</span>
          <span class="timeline-name">${escapeHtml(latest.name)} <span class="mono">${escapeHtml(formatCardNumber(latest.number))}</span></span>
          <span class="timeline-date mono">${escapeHtml(formatDate(latest.highlightDate || latest.createdAt))}</span>
        </button>
        ${total > 1 ? `
          <button class="timeline-row" type="button" data-action="open-detail" data-uid="${escapeHtml(oldest.uid)}">
            <span class="timeline-role">Mais antigo</span>
            <span class="timeline-name">${escapeHtml(oldest.name)} <span class="mono">${escapeHtml(formatCardNumber(oldest.number))}</span></span>
            <span class="timeline-date mono">${escapeHtml(formatDate(oldest.highlightDate || oldest.createdAt))}</span>
          </button>
        ` : ''}
      </div>
    `;

    /* Distribuição por categoria com barras finas e apenas 1 barra em acento */
    const counts = new Map();
    state.highlights.forEach((item) => {
      item.categories.forEach((key) => {
        counts.set(key, (counts.get(key) || 0) + 1);
      });
    });

    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxCount = ranked[0]?.[1] || 1;

    $('categoryBreakdown').innerHTML = `
      <h3 class="panel-mini-title">Categorias mais presentes</h3>
      <div class="breakdown-list">
        ${ranked
          .map(([key, count], idx) => {
            const cat = CATEGORIES[key];
            const widthPct = Math.max(6, Math.round((count / maxCount) * 100));
            const isSelected = state.categoryFilter === key;
            return `
              <button class="breakdown-row${idx === 0 ? ' is-top' : ''}" type="button" data-action="filter-category" data-category="${escapeHtml(key)}" aria-pressed="${String(isSelected)}">
                <span class="breakdown-label">${iconSvg(cat.icon, 14)}<span>${escapeHtml(cat.label)}</span></span>
                <span class="breakdown-bar-track" aria-hidden="true">
                  <span class="breakdown-bar-fill" style="display:block;width:${widthPct}%"></span>
                </span>
                <span class="breakdown-count mono">${count}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function populateFilterOptions() {
    const catSelect = $('highlightCategoryFilter');
    const setSelect = $('highlightSetFilter');
    const rarSelect = $('highlightRarityFilter');
    if (!catSelect || !setSelect || !rarSelect) return;

    const sets = [...new Set(state.highlights.map((h) => h.setName).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, 'pt-BR')
    );
    const rarities = [...new Set(state.highlights.map((h) => h.rarity).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, 'pt-BR')
    );

    catSelect.innerHTML =
      '<option value="">Categoria</option>' +
      Object.entries(CATEGORIES)
        .map(([key, info]) => `<option value="${escapeHtml(key)}">${escapeHtml(info.label)}</option>`)
        .join('');

    setSelect.innerHTML =
      '<option value="">Expansão</option>' +
      sets.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');

    rarSelect.innerHTML =
      '<option value="">Raridade</option>' +
      rarities.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');

    catSelect.value = state.categoryFilter;
    setSelect.value = state.setFilter;
    rarSelect.value = state.rarityFilter;
  }

  function getFilteredHighlights() {
    const query = state.searchQuery.trim().toLocaleLowerCase('pt-BR');
    let list = state.highlights.filter((item) => {
      if (query) {
        const haystack = `${item.name} ${item.number} ${item.setName} ${item.rarity} ${item.customCategory} ${item.reason}`.toLocaleLowerCase('pt-BR');
        if (!haystack.includes(query)) return false;
      }
      if (state.activeChip !== 'all' && !item.categories.includes(state.activeChip)) return false;
      if (state.categoryFilter && !item.categories.includes(state.categoryFilter)) return false;
      if (state.setFilter && item.setName !== state.setFilter) return false;
      if (state.rarityFilter && item.rarity !== state.rarityFilter) return false;
      return true;
    });

    const sortFn = {
      oldest: (a, b) => toTimestamp(a) - toTimestamp(b),
      name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
      rarity: (a, b) => a.rarity.localeCompare(b.rarity, 'pt-BR'),
      set: (a, b) => a.setName.localeCompare(b.setName, 'pt-BR'),
      newest: (a, b) => toTimestamp(b) - toTimestamp(a)
    }[state.sortBy] || ((a, b) => toTimestamp(b) - toTimestamp(a));

    return list.sort(sortFn);
  }

  function syncQuickChipsUI() {
    document.querySelectorAll('#highlightChips .filter-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.chip === state.activeChip));
    });
  }

  function renderGallery() {
    const section = $('gallerySection');
    const grid = $('highlightsGallery');
    const countEl = $('galleryCount');
    const clearBtn = $('clearFiltersBtn');
    if (!section || !grid || !countEl) return;

    const total = state.highlights.length;
    section.hidden = total === 0;
    if (!total) return;

    const filtered = getFilteredHighlights();
    const hasActiveFilters = Boolean(
      state.searchQuery ||
        state.activeChip !== 'all' ||
        state.categoryFilter ||
        state.setFilter ||
        state.rarityFilter
    );
    if (clearBtn) clearBtn.hidden = !hasActiveFilters;

    countEl.textContent = hasActiveFilters
      ? `${filtered.length} de ${total} ${total === 1 ? 'carta' : 'cartas'}`
      : `${total} ${total === 1 ? 'carta' : 'cartas'}`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="gallery-empty">
          <h3>Nenhuma carta corresponde aos filtros</h3>
          <p>Ajuste a busca ou remova os filtros ativos para visualizar toda a coleção</p>
          <button class="btn-secondary" type="button" data-action="clear-filters">Limpar filtros</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const visibleTags = item.categories.slice(0, 2);
        const overflowCount = Math.max(0, item.categories.length - visibleTags.length);
        return `
          <button class="gallery-card${item.isMain ? ' is-main' : ''}" type="button" data-action="open-detail" data-uid="${escapeHtml(item.uid)}" aria-label="Ver detalhes de ${escapeHtml(item.name)}">
            <div class="gallery-card-media">
              ${item.isMain ? '<span class="gallery-card-main-dot" title="Destaque principal" aria-hidden="true"></span>' : ''}
              ${renderCardMediaHtml(item, { lazy: true })}
            </div>
            <div class="gallery-card-body">
              <h3 class="gallery-card-title">${escapeHtml(item.name)}</h3>
              <p class="gallery-card-meta"><span class="mono">${escapeHtml(formatCardNumber(item.number))}</span>${item.setName ? ` · ${escapeHtml(item.setName)}` : ''}</p>
              <p class="gallery-card-rarity">${escapeHtml(item.rarity || 'Raridade não informada')}</p>
              <div class="gallery-card-tags">
                ${visibleTags.map((key) => renderTagHtml(key, key === 'favorite')).join('')}
                ${overflowCount > 0 ? `<span class="tag-overflow mono">+${overflowCount}</span>` : ''}
              </div>
            </div>
          </button>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderHero();
    renderOverview();
    populateFilterOptions();
    syncQuickChipsUI();
    applyDensity(state.density);
    renderGallery();
  }

  /* ========================================================================
     Inclinação física sutil nas cartas em exibição (máx. ±4°, sem elástico)
     ======================================================================== */
  function attachTiltListeners(root = document) {
    if (prefersReducedMotion()) return;
    root.querySelectorAll('[data-tilt-card]').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        const rotateY = (px - 0.5) * 8;
        const rotateX = (0.5 - py) * 7;
        card.classList.add('is-tilting');
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ========================================================================
     Modais — utilitários
     ======================================================================== */
  function syncBodyScrollLock() {
    const anyOpen =
      !$('highlightDetailModal').hidden ||
      !$('highlightWizardModal').hidden ||
      !$('backupModal').hidden ||
      !$('showcaseOverlay').hidden;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function restoreFocus() {
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
      state.lastFocused = null;
    }
  }

  /* ========================================================================
     Modal de detalhes (exibe TODOS os campos salvos, incluindo notas e data)
     ======================================================================== */
  function buildDetailSpecsHtml(item) {
    const rows = [
      { label: 'Número', value: formatCardNumber(item.number), mono: true },
      { label: 'Expansão', value: item.setName || 'Não informada', mono: false },
      { label: 'Raridade', value: item.rarity || 'Não informada', mono: false },
      { label: 'Data do destaque', value: formatDate(item.highlightDate || item.createdAt), mono: true }
    ];
    if (item.customCategory) {
      rows.push({ label: 'Categoria personalizada', value: item.customCategory, mono: false });
    }
    return `
      <dl class="detail-specs">
        ${rows
          .map(
            (row) => `
            <div class="detail-spec">
              <dt>${escapeHtml(row.label)}</dt>
              <dd class="${row.mono ? 'mono' : ''}">${escapeHtml(row.value)}</dd>
            </div>`
          )
          .join('')}
      </dl>
    `;
  }

  function renderDetailBody(item) {
    const isConfirming = state.confirmDeleteUid === item.uid;
    $('highlightDetailEyebrow').textContent = item.isMain ? 'Destaque principal' : 'Ficha da carta';
    $('highlightDetailTitle').textContent = item.name;

    $('highlightDetailContent').innerHTML = `
      <div class="detail-grid">
        <div class="detail-card-col">
          <div class="detail-media-box">
            ${renderCardMediaHtml(item)}
          </div>
          <button class="btn-secondary" type="button" data-action="open-showcase-uid" data-uid="${escapeHtml(item.uid)}">
            ${iconSvg('maximize-2')}
            <span>Ver na vitrine</span>
          </button>
        </div>

        <div>
          <h3 class="detail-info-title">${escapeHtml(item.name)}</h3>
          ${buildDetailSpecsHtml(item)}

          ${item.categories.length ? `
            <div class="detail-section">
              <p class="detail-section-label">Classificações</p>
              <div class="detail-tags">
                ${item.categories.map((key, idx) => renderTagHtml(key, idx === 0)).join('')}
              </div>
            </div>
          ` : ''}

          ${item.reason ? `
            <div class="detail-section">
              <p class="detail-section-label">Motivo do destaque</p>
              <blockquote class="detail-reason">${escapeHtml(item.reason)}</blockquote>
            </div>
          ` : ''}

          ${item.notes ? `
            <div class="detail-section">
              <p class="detail-section-label">Observações</p>
              <p class="detail-notes">${escapeHtml(item.notes)}</p>
            </div>
          ` : ''}

          <div class="detail-actions">
            ${isConfirming ? `
              <div class="confirm-bar" role="group" aria-label="Confirmar remoção">
                <span>Remover esta carta dos destaques?</span>
                <button class="btn-danger" type="button" data-action="confirm-remove" data-uid="${escapeHtml(item.uid)}">Confirmar</button>
                <button class="btn-ghost" type="button" data-action="cancel-remove">Cancelar</button>
              </div>
            ` : `
              <button class="btn-danger" type="button" data-action="ask-remove" data-uid="${escapeHtml(item.uid)}">
                ${iconSvg('trash-2')}
                <span>Remover</span>
              </button>
            `}

            <div class="detail-actions-right">
              ${!item.isMain ? `
                <button class="btn-secondary" type="button" data-action="set-main" data-uid="${escapeHtml(item.uid)}">
                  <span>Definir como principal</span>
                </button>
              ` : ''}
              <button class="btn-primary" type="button" data-action="edit-highlight" data-uid="${escapeHtml(item.uid)}">
                ${iconSvg('edit-3')}
                <span>Editar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function openDetail(uid) {
    const item = state.highlights.find((entry) => entry.uid === uid);
    if (!item) return;
    state.lastFocused = document.activeElement;
    state.detailUid = uid;
    state.confirmDeleteUid = null;
    renderDetailBody(item);
    $('highlightDetailModal').hidden = false;
    syncBodyScrollLock();
    $('closeDetailBtn')?.focus();
  }

  function closeDetail() {
    if ($('highlightDetailModal').hidden) return;
    $('highlightDetailModal').hidden = true;
    state.detailUid = null;
    state.confirmDeleteUid = null;
    syncBodyScrollLock();
    restoreFocus();
  }

  /* ========================================================================
     Wizard em 3 etapas (Manual + Busca TCGdex + Prévia ao vivo)
     ======================================================================== */
  function openWizard(uid = null) {
    state.lastFocused = state.lastFocused || document.activeElement;
    const existing = uid ? state.highlights.find((entry) => entry.uid === uid) : null;
    state.wizard = {
      step: 1,
      editingUid: existing ? existing.uid : null,
      source: 'manual',
      draft: existing
        ? { ...existing, categories: [...existing.categories] }
        : {
            name: '',
            number: '',
            setName: '',
            rarity: '',
            image: '',
            categories: [],
            isMain: state.highlights.length === 0,
            reason: '',
            highlightDate: todayIso(),
            customCategory: '',
            notes: ''
          },
      searchResults: [],
      searchLoading: false,
      searchError: '',
      selectedCardId: ''
    };

    $('wizardModeLabel').textContent = existing ? 'Editar destaque' : 'Novo destaque';
    $('wizardTitle').textContent = existing ? 'Atualizar destaque' : 'Adicionar destaque';
    $('wizardError').textContent = '';
    $('highlightWizardModal').hidden = false;
    syncBodyScrollLock();
    renderWizard();
  }

  function closeWizard() {
    if ($('highlightWizardModal').hidden) return;
    $('highlightWizardModal').hidden = true;
    syncBodyScrollLock();
    restoreFocus();
  }

  function updateWizardStepper() {
    const step = state.wizard.step;
    document.querySelectorAll('#wizardProgress .step-item').forEach((item) => {
      const idx = Number(item.dataset.step);
      item.classList.toggle('is-active', idx === step);
      item.classList.toggle('is-done', idx < step);
      const dot = item.querySelector('.step-dot');
      if (dot) dot.innerHTML = idx < step ? iconSvg('check', 14) : String(idx);
    });
    $('wizardBackBtn').hidden = step === 1;
    $('wizardNextBtn').textContent = step === 3 ? 'Salvar destaque' : 'Continuar';
  }

  function updateWizardPreview() {
    const box = $('wizardPreviewArea');
    if (!box) return;
    const d = state.wizard.draft;
    box.innerHTML = `
      <div class="wizard-preview-box">
        <p class="wizard-preview-label">Pré-visualização</p>
        <div class="wizard-preview-media">
          ${renderCardMediaHtml({
            name: d.name || 'Carta sem título',
            number: d.number || '—',
            setName: d.setName || 'Expansão',
            rarity: d.rarity || 'Raridade',
            image: d.image
          })}
        </div>
        <div class="wizard-preview-caption">
          <p class="wizard-preview-name">${escapeHtml(d.name || 'Nome da carta')}</p>
          <p class="wizard-preview-meta">${escapeHtml(formatCardNumber(d.number))} · ${escapeHtml(d.setName || 'Expansão')}</p>
        </div>
      </div>
    `;
  }

  function renderWizardTcgdexResults() {
    const list = $('tcgdexResultsList');
    if (!list) return;
    const w = state.wizard;
    if (w.searchLoading) {
      list.innerHTML = '<div class="tcgdex-status">Buscando cartas na TCGdex</div>';
      return;
    }
    if (w.searchError) {
      list.innerHTML = `<div class="tcgdex-status">${escapeHtml(w.searchError)}</div>`;
      return;
    }
    if (!w.searchResults.length) {
      list.innerHTML = '<div class="tcgdex-status">Digite o nome de uma carta em inglês (ex.: Charizard, Umbreon) e clique em buscar</div>';
      return;
    }
    list.innerHTML = w.searchResults
      .map((card) => {
        const thumb = card.image ? `${card.image}/low.webp` : '';
        const selected = w.selectedCardId === card.id;
        return `
          <button class="tcgdex-result-card" type="button" data-action="pick-tcgdex" data-card-id="${escapeHtml(card.id)}" aria-selected="${String(selected)}">
            <div class="tcgdex-result-img">
              ${thumb ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(card.name)}" loading="lazy">` : renderCardFallbackHtml({ name: card.name, number: card.localId })}
            </div>
            <span class="tcgdex-result-name">${escapeHtml(card.name)}</span>
            <span class="tcgdex-result-meta mono">#${escapeHtml(card.localId || card.id)}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderWizard() {
    updateWizardStepper();
    $('wizardError').textContent = '';
    const content = $('wizardContent');
    const w = state.wizard;
    const d = w.draft;

    if (w.step === 1) {
      content.innerHTML = `
        <div class="wizard-step1-grid">
          <div>
            <div class="source-toggle" role="group" aria-label="Origem dos dados da carta">
              <button class="source-tab" type="button" data-action="wizard-source" data-source="manual" aria-pressed="${String(w.source === 'manual')}">Preenchimento manual</button>
              <button class="source-tab" type="button" data-action="wizard-source" data-source="tcgdex" aria-pressed="${String(w.source === 'tcgdex')}">Buscar na TCGdex</button>
            </div>

            ${w.source === 'tcgdex' ? `
              <div class="tcgdex-search-bar">
                <input class="field-input" id="tcgdexQueryInput" type="search" placeholder="Ex.: Charizard" autocomplete="off">
                <button class="btn-secondary" id="tcgdexSearchBtn" type="button" style="height:40px">Buscar</button>
              </div>
              <div class="tcgdex-results" id="tcgdexResultsList" aria-live="polite"></div>
            ` : `
              <div class="form-grid">
                <label class="field">
                  <span class="field-label">Nome da carta</span>
                  <input class="field-input" id="manualName" type="text" value="${escapeHtml(d.name || '')}" placeholder="Ex.: Charizard ex" required>
                </label>
                <label class="field">
                  <span class="field-label">Número da carta</span>
                  <input class="field-input mono" id="manualNumber" type="text" value="${escapeHtml(d.number || '')}" placeholder="Ex.: 199/165" required>
                </label>
                <label class="field">
                  <span class="field-label">Expansão</span>
                  <input class="field-input" id="manualSet" type="text" value="${escapeHtml(d.setName || '')}" placeholder="Ex.: 151" required>
                </label>
                <label class="field">
                  <span class="field-label">Raridade</span>
                  <input class="field-input" id="manualRarity" type="text" value="${escapeHtml(d.rarity || '')}" placeholder="Ex.: Special Illustration Rare" required>
                </label>
                <label class="field field-full">
                  <span class="field-label">URL da imagem da carta</span>
                  <input class="field-input" id="manualImage" type="url" value="${escapeHtml(d.image || '')}" placeholder="https://..." required>
                  <span class="field-hint">Use um link direto da imagem em alta resolução para manter a nitidez na vitrine</span>
                </label>
              </div>
            `}
          </div>

          <div id="wizardPreviewArea"></div>
        </div>
      `;

      updateWizardPreview();
      if (w.source === 'tcgdex') {
        renderWizardTcgdexResults();
        $('tcgdexQueryInput')?.focus();
      } else {
        ['manualName', 'manualNumber', 'manualSet', 'manualRarity', 'manualImage'].forEach((id) => {
          $(id)?.addEventListener('input', () => {
            captureCurrentStepFields(false);
            updateWizardPreview();
          });
        });
        $('manualName')?.focus();
      }
      return;
    }

    if (w.step === 2) {
      content.innerHTML = `
        <fieldset class="wizard-fieldset">
          <legend class="wizard-legend">Por que esta carta merece destaque?</legend>
          <p class="wizard-legend-desc">Selecione uma ou mais classificações</p>

          <div class="categories-grid">
            ${Object.entries(CATEGORIES)
              .map(([key, info]) => {
                const checked = Array.isArray(d.categories) && d.categories.includes(key);
                return `
                  <label class="category-option">
                    <input type="checkbox" name="categories" value="${escapeHtml(key)}" ${checked ? 'checked' : ''}>
                    <span class="category-option-head">
                      <span class="category-option-label">${iconSvg(info.icon)}<span>${escapeHtml(info.label)}</span></span>
                      <span class="category-check-dot" aria-hidden="true"></span>
                    </span>
                    <span class="category-option-desc">${escapeHtml(info.description)}</span>
                  </label>
                `;
              })
              .join('')}
          </div>

          <label class="main-switch-row">
            <span class="main-switch-copy">
              <strong>Destaque principal</strong>
              <span>Exibir esta carta na abertura da galeria</span>
            </span>
            <span class="switch-control">
              <input id="wizardIsMain" type="checkbox" role="switch" aria-checked="${String(Boolean(d.isMain))}" ${d.isMain ? 'checked' : ''}>
              <span class="switch-track"><span class="switch-thumb"></span></span>
            </span>
          </label>
        </fieldset>
      `;

      const mainToggle = $('wizardIsMain');
      mainToggle?.addEventListener('change', () => {
        mainToggle.setAttribute('aria-checked', String(mainToggle.checked));
      });
      return;
    }

    content.innerHTML = `
      <div class="form-grid">
        <label class="field field-full">
          <span class="field-label">Motivo do destaque</span>
          <textarea class="field-textarea" id="wizardReason" placeholder="Conte por que esta carta é especial na sua coleção">${escapeHtml(d.reason || '')}</textarea>
        </label>
        <label class="field">
          <span class="field-label">Data</span>
          <input class="field-input mono" id="wizardDate" type="date" value="${escapeHtml(d.highlightDate || todayIso())}">
        </label>
        <label class="field">
          <span class="field-label">Categoria personalizada</span>
          <input class="field-input" id="wizardCustom" type="text" value="${escapeHtml(d.customCategory || '')}" placeholder="Ex.: Presente de aniversário">
        </label>
        <label class="field field-full">
          <span class="field-label">Observações</span>
          <textarea class="field-textarea" id="wizardNotes" placeholder="Estado de conservação, origem, detalhes da troca ou nota pessoal">${escapeHtml(d.notes || '')}</textarea>
        </label>
      </div>
    `;
    $('wizardReason')?.focus();
  }

  function captureCurrentStepFields(validate = true) {
    const w = state.wizard;
    const d = w.draft;
    const errEl = $('wizardError');

    if (w.step === 1) {
      if (w.source === 'manual') {
        const name = ($('manualName')?.value || '').trim();
        const number = ($('manualNumber')?.value || '').trim();
        const setName = ($('manualSet')?.value || '').trim();
        const rarity = ($('manualRarity')?.value || '').trim();
        const image = ($('manualImage')?.value || '').trim();
        Object.assign(d, { name, number, localId: number, setName, rarity, image });
      }
      if (!validate) return true;
      if (!d.name || !d.number || !d.setName || !d.rarity || !d.image) {
        errEl.textContent =
          w.source === 'tcgdex'
            ? 'Selecione uma carta da busca ou alterne para preenchimento manual'
            : 'Preencha todos os dados da carta e a URL da imagem';
        return false;
      }
      if (!safeImageUrl(d.image)) {
        errEl.textContent = 'Informe uma URL de imagem válida iniciando com https:// ou http://';
        return false;
      }
      return true;
    }

    if (w.step === 2) {
      const selected = [...document.querySelectorAll('#wizardContent input[name="categories"]:checked')].map(
        (el) => el.value
      );
      d.categories = selected;
      d.isMain = Boolean($('wizardIsMain')?.checked);
      if (validate && !selected.length) {
        errEl.textContent = 'Selecione ao menos uma categoria';
        return false;
      }
      return true;
    }

    d.reason = ($('wizardReason')?.value || '').trim();
    d.highlightDate = ($('wizardDate')?.value || '').trim() || todayIso();
    d.customCategory = ($('wizardCustom')?.value || '').trim();
    d.notes = ($('wizardNotes')?.value || '').trim();
    return true;
  }

  function handleWizardSubmit(event) {
    event.preventDefault();
    if (!captureCurrentStepFields(true)) return;

    if (state.wizard.step < 3) {
      state.wizard.step += 1;
      renderWizard();
      return;
    }

    const existing = state.highlights.find((entry) => entry.uid === state.wizard.editingUid);
    const saved = normalizeHighlight({
      ...state.wizard.draft,
      uid: existing?.uid || `hl_${Date.now()}`,
      cardId: existing?.cardId || state.wizard.draft.cardId || `manual_${Date.now()}`,
      createdAt: existing?.createdAt || new Date().toISOString()
    });

    if (!saved) return;
    if (saved.isMain) {
      state.highlights.forEach((entry) => {
        entry.isMain = false;
      });
    }

    if (existing) {
      state.highlights = state.highlights.map((entry) => (entry.uid === existing.uid ? saved : entry));
    } else {
      state.highlights.push(saved);
    }

    if (saved.isMain) state.heroIndex = 0;
    saveHighlights();
    closeWizard();
    renderAll();
    showToast(existing ? 'Destaque atualizado' : 'Destaque adicionado');
  }

  async function runTcgdexSearch() {
    const query = ($('tcgdexQueryInput')?.value || '').trim();
    if (!query) {
      state.wizard.searchError = 'Digite um nome para pesquisar';
      renderWizardTcgdexResults();
      return;
    }
    state.wizard.searchLoading = true;
    state.wizard.searchError = '';
    renderWizardTcgdexResults();
    try {
      const response = await fetch(`${TCGDEX_API}/cards?name=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      const withImages = Array.isArray(data) ? data.filter((card) => Boolean(card.image)).slice(0, 18) : [];
      state.wizard.searchResults = withImages;
      if (!withImages.length) {
        state.wizard.searchError = 'Nenhuma carta com imagem encontrada para essa busca';
      }
    } catch {
      state.wizard.searchResults = [];
      state.wizard.searchError = 'Não foi possível consultar a TCGdex agora. Use o preenchimento manual';
    } finally {
      state.wizard.searchLoading = false;
      renderWizardTcgdexResults();
    }
  }

  async function selectTcgdexCard(cardId) {
    state.wizard.selectedCardId = cardId;
    renderWizardTcgdexResults();
    $('wizardError').textContent = '';
    try {
      const response = await fetch(`${TCGDEX_API}/cards/${encodeURIComponent(cardId)}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const detail = await response.json();
      const imageBase = detail.image || '';
      const number = detail.localId && detail.set?.cardCount?.official
        ? `${detail.localId}/${detail.set.cardCount.official}`
        : String(detail.localId || detail.id || '');
      Object.assign(state.wizard.draft, {
        cardId: detail.id || cardId,
        name: detail.name || '',
        number,
        localId: number,
        setName: detail.set?.name || '',
        rarity: detail.rarity || 'Não informada',
        image: imageBase ? `${imageBase}/high.webp` : ''
      });
      updateWizardPreview();
      showToast(`${detail.name || 'Carta'} selecionada`);
    } catch {
      $('wizardError').textContent = 'Não foi possível carregar os detalhes dessa carta';
    }
  }

  /* Carregamento opcional de 6 cartas reais direto da TCGdex (somente por ação do usuário) */
  async function loadSampleHighlights() {
    if (state.loadingSamples) return;
    state.loadingSamples = true;
    renderHero();

    const imported = [];
    const today = Date.now();
    try {
      for (let i = 0; i < SAMPLE_SPECS.length; i += 1) {
        const spec = SAMPLE_SPECS[i];
        const searchRes = await fetch(`${TCGDEX_API}/cards?name=${encodeURIComponent(spec.query)}`);
        if (!searchRes.ok) throw new Error('Falha na busca');
        const list = await searchRes.json();
        const candidates = Array.isArray(list) ? list.filter((c) => Boolean(c.image)) : [];
        if (!candidates.length) continue;

        /* Prioriza cartas mais recentes/com imagem disponível */
        const picked = candidates[candidates.length - 1];
        const detailRes = await fetch(`${TCGDEX_API}/cards/${encodeURIComponent(picked.id)}`);
        if (!detailRes.ok) continue;
        const detail = await detailRes.json();
        const date = new Date(today - i * 86400000 * 14).toISOString().slice(0, 10);
        const number =
          detail.localId && detail.set?.cardCount?.official
            ? `${detail.localId}/${detail.set.cardCount.official}`
            : String(detail.localId || picked.id);

        const item = normalizeHighlight({
          uid: `hl_sample_${Date.now()}_${i}`,
          cardId: detail.id || picked.id,
          name: detail.name || picked.name,
          number,
          setName: detail.set?.name || '',
          rarity: detail.rarity || 'Rare',
          image: detail.image ? `${detail.image}/high.webp` : '',
          categories: spec.categories,
          isMain: spec.isMain,
          reason: spec.reason,
          highlightDate: date,
          customCategory: spec.customCategory,
          notes: spec.notes,
          createdAt: new Date(today - i * 86400000 * 14).toISOString()
        });
        if (item) imported.push(item);
      }

      if (!imported.length) {
        throw new Error('Sem resultados');
      }
      state.highlights = imported;
      state.heroIndex = 0;
      saveHighlights();
      showToast(`${imported.length} exemplos carregados da TCGdex`);
    } catch {
      showToast('Sem conexão com a TCGdex. Adicione uma carta manualmente ou importe um backup.', 'error');
    } finally {
      state.loadingSamples = false;
      renderAll();
    }
  }

  /* ========================================================================
     Backup JSON compatível com a Pokédex Nacional
     ======================================================================== */
  function openBackupModal() {
    state.lastFocused = document.activeElement;
    const total = state.highlights.length;
    $('backupExportMeta').textContent =
      total === 1 ? '1 carta pronta para exportação' : `${total} cartas prontas para exportação`;
    $('backupFeedback').textContent = '';
    $('backupFeedback').classList.remove('is-error');
    $('backupModal').hidden = false;
    syncBodyScrollLock();
    $('closeBackupBtn')?.focus();
  }

  function closeBackupModal() {
    if ($('backupModal').hidden) return;
    $('backupModal').hidden = true;
    syncBodyScrollLock();
    restoreFocus();
  }

  function exportHighlightsJson() {
    const payload = {
      metadata: {
        app: 'Destaques da coleção — Pokédex Nacional',
        version: 2,
        storageKey: STORAGE_KEY,
        exportedAt: new Date().toISOString()
      },
      highlights: state.highlights
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `destaques-colecao-${todayIso()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup JSON exportado');
  }

  function extractHighlightsFromBackup(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.highlights)) return data.highlights;
    const snapshot = data?.localStorageSnapshot?.[STORAGE_KEY];
    if (typeof snapshot === 'string') {
      const parsed = JSON.parse(snapshot);
      if (Array.isArray(parsed)) return parsed;
    }
    return null;
  }

  function handleImportFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const feedback = $('backupFeedback');
    const mode = document.querySelector('input[name="importMode"]:checked')?.value || 'merge';

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const rawList = extractHighlightsFromBackup(parsed);
        if (!rawList) throw new Error('Formato não reconhecido');
        const normalized = rawList.map((item, idx) => normalizeHighlight(item, idx)).filter(Boolean);
        if (!normalized.length) {
          throw new Error('Nenhuma carta válida encontrada no arquivo');
        }

        if (mode === 'replace') {
          state.highlights = normalized;
          state.heroIndex = 0;
        } else {
          const existingIds = new Set(state.highlights.map((item) => item.uid));
          const hasMain = state.highlights.some((item) => item.isMain);
          let added = 0;
          normalized.forEach((item) => {
            if (existingIds.has(item.uid)) return;
            if (hasMain) item.isMain = false;
            state.highlights.push(item);
            existingIds.add(item.uid);
            added += 1;
          });
          feedback.classList.remove('is-error');
          feedback.textContent = added === 1 ? '1 carta nova adicionada' : `${added} cartas novas adicionadas`;
          saveHighlights();
          renderAll();
          showToast(
            added === 0
              ? 'Nenhum destaque novo encontrado'
              : added === 1
                ? '1 destaque importado'
                : `${added} destaques importados`
          );
          return;
        }

        saveHighlights();
        renderAll();
        feedback.classList.remove('is-error');
        feedback.textContent = normalized.length === 1 ? '1 carta restaurada' : `${normalized.length} cartas restauradas`;
        showToast(normalized.length === 1 ? '1 destaque restaurado' : `${normalized.length} destaques restaurados`);
      } catch (err) {
        feedback.classList.add('is-error');
        feedback.textContent = err?.message || 'Arquivo JSON incompatível';
        showToast('Falha ao importar backup', 'error');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  /* ========================================================================
     Modo Vitrine / Contemplação (tela cheia silenciosa + atalhos)
     ======================================================================== */
  function openShowcase(items, startUid = null) {
    if (!items.length) return;
    if (!$('highlightDetailModal').hidden) {
      $('highlightDetailModal').hidden = true;
      state.detailUid = null;
      state.confirmDeleteUid = null;
    }
    state.lastFocused = state.lastFocused || document.activeElement;
    const startIdx = startUid ? Math.max(0, items.findIndex((item) => item.uid === startUid)) : 0;
    state.showcase.open = true;
    state.showcase.items = [...items];
    state.showcase.index = startIdx;
    state.showcase.playing = false;
    stopSlideshow();
    $('showcaseOverlay').hidden = false;
    syncBodyScrollLock();
    renderShowcaseSlide();
    attachTiltListeners($('showcaseOverlay'));
    $('showcaseCloseBtn')?.focus();
  }

  function closeShowcase() {
    if (!state.showcase.open) return;
    stopSlideshow();
    state.showcase.open = false;
    $('showcaseOverlay').hidden = true;
    syncBodyScrollLock();
    restoreFocus();
  }

  function renderShowcaseSlide() {
    const sc = state.showcase;
    const item = sc.items[sc.index];
    if (!item) return;

    $('showcaseCounter').textContent = `${String(sc.index + 1).padStart(2, '0')} / ${String(sc.items.length).padStart(2, '0')}`;
    $('showcaseTopTitle').textContent = item.name;
    $('showcasePrevBtn').disabled = sc.items.length <= 1;
    $('showcaseNextBtn').disabled = sc.items.length <= 1;
    $('showcaseCardMedia').innerHTML = renderCardMediaHtml(item);

    $('showcaseInfoRail').innerHTML = `
      <p class="hero-eyebrow" style="color:#b4b1a7">
        <span class="status-dot${item.isMain ? '' : ' status-dot-muted'}" aria-hidden="true"></span>
        <span>${item.isMain ? 'Destaque principal' : 'Acervo pessoal'}</span>
      </p>
      <h2 class="detail-info-title">${escapeHtml(item.name)}</h2>
      ${buildDetailSpecsHtml(item)}
      ${item.categories.length ? `
        <div class="detail-section">
          <p class="detail-section-label">Classificações</p>
          <div class="detail-tags">
            ${item.categories.map((key, idx) => renderTagHtml(key, idx === 0)).join('')}
          </div>
        </div>
      ` : ''}
      ${item.reason ? `
        <div class="detail-section">
          <p class="detail-section-label">Motivo do destaque</p>
          <blockquote class="detail-reason">${escapeHtml(item.reason)}</blockquote>
        </div>
      ` : ''}
      ${item.notes ? `
        <div class="detail-section">
          <p class="detail-section-label">Observações</p>
          <p class="detail-notes">${escapeHtml(item.notes)}</p>
        </div>
      ` : ''}
    `;

    $('showcaseStage').classList.toggle('info-hidden', !sc.infoVisible);
    $('showcaseToggleInfoBtn').setAttribute('aria-pressed', String(sc.infoVisible));
    fitShowcaseInfoRail();
  }

  function fitShowcaseInfoRail() {
    const rail = $('showcaseInfoRail');
    if (!rail) return;

    rail.style.setProperty('--rail-scale', '1');
    rail.classList.remove('is-dense');

    if (!state.showcase.open || !state.showcase.infoVisible) return;
    if (window.innerWidth <= 820) return;

    // Mede sempre a partir do topo para evitar distorção do justify-content: center
    rail.classList.add('is-dense');

    const minScale = 0.55;
    let scale = 1;
    while (rail.scrollHeight > rail.clientHeight + 1 && scale > minScale) {
      scale = Math.max(minScale, Number((scale - 0.04).toFixed(2)));
      rail.style.setProperty('--rail-scale', String(scale));
    }

    if (scale >= 0.85) {
      rail.classList.remove('is-dense');
    }
  }

  function stepShowcase(delta) {
    const sc = state.showcase;
    if (sc.items.length <= 1) return;
    sc.index = (sc.index + delta + sc.items.length) % sc.items.length;
    renderShowcaseSlide();
    if (sc.playing) restartSlideshowTimer();
  }

  function updateProgressLoop(now) {
    const sc = state.showcase;
    if (!sc.playing) return;
    const elapsed = now - sc.startedAt;
    const ratio = Math.min(1, elapsed / SLIDESHOW_MS);
    $('showcaseProgressBar').style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (ratio < 1) {
      sc.progressRaf = requestAnimationFrame(updateProgressLoop);
    }
  }

  function restartSlideshowTimer() {
    const sc = state.showcase;
    clearTimeout(sc.timer);
    cancelAnimationFrame(sc.progressRaf);
    sc.startedAt = performance.now();
    $('showcaseProgressBar').style.width = '100%';
    $('showcaseProgressBar').style.transform = 'scaleX(0)';
    sc.progressRaf = requestAnimationFrame(updateProgressLoop);
    sc.timer = setTimeout(() => {
      sc.index = (sc.index + 1) % sc.items.length;
      renderShowcaseSlide();
      if (sc.playing) restartSlideshowTimer();
    }, SLIDESHOW_MS);
  }

  function stopSlideshow() {
    const sc = state.showcase;
    sc.playing = false;
    clearTimeout(sc.timer);
    cancelAnimationFrame(sc.progressRaf);
    $('showcaseProgressBar').style.transform = 'scaleX(0)';
    $('showcasePlayBtn').setAttribute('aria-pressed', 'false');
    $('showcasePlayText').textContent = 'Apresentar';
    $('showcasePlayIcon').innerHTML = iconSvg('play');
    $('showcaseStatusDot').classList.remove('is-playing');
  }

  function toggleSlideshow() {
    const sc = state.showcase;
    if (sc.items.length <= 1) {
      showToast('Adicione mais cartas para iniciar a apresentação');
      return;
    }
    if (sc.playing) {
      stopSlideshow();
      return;
    }
    sc.playing = true;
    $('showcasePlayBtn').setAttribute('aria-pressed', 'true');
    $('showcasePlayText').textContent = 'Pausar';
    $('showcasePlayIcon').innerHTML = iconSvg('pause');
    $('showcaseStatusDot').classList.add('is-playing');
    restartSlideshowTimer();
  }

  function clearAllFilters() {
    state.activeChip = 'all';
    state.searchQuery = '';
    state.categoryFilter = '';
    state.setFilter = '';
    state.rarityFilter = '';
    $('highlightSearch').value = '';
    $('highlightCategoryFilter').value = '';
    $('highlightSetFilter').value = '';
    $('highlightRarityFilter').value = '';
    syncQuickChipsUI();
    renderOverview();
    renderGallery();
  }

  /* ========================================================================
     Eventos globais (delegação limpa)
     ======================================================================== */
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'add-highlight') return openWizard();
    if (action === 'open-backup') return openBackupModal();
    if (action === 'load-samples') return loadSampleHighlights();

    if (action === 'hero-prev') {
      state.heroIndex -= 1;
      return renderHero();
    }
    if (action === 'hero-next') {
      state.heroIndex += 1;
      return renderHero();
    }
    if (action === 'open-showcase-hero') {
      const ordered = getOrderedForHero();
      return openShowcase(ordered, ordered[state.heroIndex]?.uid || null);
    }
    if (action === 'open-showcase-uid') {
      const filtered = getFilteredHighlights();
      const list = filtered.length ? filtered : getOrderedForHero();
      return openShowcase(list, target.dataset.uid);
    }

    if (action === 'open-detail') return openDetail(target.dataset.uid);

    if (action === 'edit-highlight') {
      const uid = target.dataset.uid;
      $('highlightDetailModal').hidden = true;
      state.detailUid = null;
      return openWizard(uid);
    }

    if (action === 'set-main') {
      const uid = target.dataset.uid;
      state.highlights.forEach((entry) => {
        entry.isMain = entry.uid === uid;
      });
      state.heroIndex = 0;
      saveHighlights();
      renderAll();
      const updated = state.highlights.find((entry) => entry.uid === uid);
      if (updated) renderDetailBody(updated);
      return showToast('Destaque principal atualizado');
    }

    if (action === 'ask-remove') {
      state.confirmDeleteUid = target.dataset.uid;
      const item = state.highlights.find((entry) => entry.uid === state.detailUid);
      if (item) renderDetailBody(item);
      return;
    }

    if (action === 'cancel-remove') {
      state.confirmDeleteUid = null;
      const item = state.highlights.find((entry) => entry.uid === state.detailUid);
      if (item) renderDetailBody(item);
      return;
    }

    if (action === 'confirm-remove') {
      const uid = target.dataset.uid;
      state.highlights = state.highlights.filter((entry) => entry.uid !== uid);
      saveHighlights();
      closeDetail();
      renderAll();
      return showToast('Destaque removido');
    }

    if (action === 'filter-category') {
      const key = target.dataset.category;
      state.categoryFilter = state.categoryFilter === key ? '' : key;
      state.activeChip = state.categoryFilter && QUICK_CHIPS.has(state.categoryFilter) ? state.categoryFilter : 'all';
      $('highlightCategoryFilter').value = state.categoryFilter;
      syncQuickChipsUI();
      renderOverview();
      renderGallery();
      $('gallerySection')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }

    if (action === 'clear-filters') return clearAllFilters();

    if (action === 'wizard-source') {
      if (state.wizard.step === 1 && state.wizard.source === 'manual') {
        captureCurrentStepFields(false);
      }
      state.wizard.source = target.dataset.source === 'tcgdex' ? 'tcgdex' : 'manual';
      return renderWizard();
    }

    if (action === 'pick-tcgdex') return selectTcgdexCard(target.dataset.cardId);
  });

  /* Listeners de controles fixos */
  $('addHighlightBtn').addEventListener('click', () => openWizard());
  $('openBackupBtn').addEventListener('click', openBackupModal);
  $('footerExportBtn').addEventListener('click', exportHighlightsJson);
  $('footerImportBtn').addEventListener('click', openBackupModal);
  $('exportJsonBtn').addEventListener('click', exportHighlightsJson);
  $('triggerImportBtn').addEventListener('click', () => $('importJsonInput').click());
  $('importJsonInput').addEventListener('change', handleImportFile);

  $('themeToggleBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });

  $('openShowcaseHeaderBtn').addEventListener('click', () => {
    const ordered = getOrderedForHero();
    openShowcase(ordered, ordered[state.heroIndex]?.uid || null);
  });

  $('densityLargeBtn').addEventListener('click', () => applyDensity('large'));
  $('densityCompactBtn').addEventListener('click', () => applyDensity('compact'));

  $('highlightChips').addEventListener('click', (event) => {
    const tab = event.target.closest('.filter-tab');
    if (!tab) return;
    state.activeChip = tab.dataset.chip || 'all';
    if (state.activeChip !== 'all' && state.categoryFilter && state.categoryFilter !== state.activeChip) {
      state.categoryFilter = '';
      $('highlightCategoryFilter').value = '';
    }
    syncQuickChipsUI();
    renderOverview();
    renderGallery();
  });

  $('highlightSearch').addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderGallery();
  });

  $('highlightCategoryFilter').addEventListener('change', (event) => {
    state.categoryFilter = event.target.value;
    state.activeChip = state.categoryFilter && QUICK_CHIPS.has(state.categoryFilter) ? state.categoryFilter : 'all';
    syncQuickChipsUI();
    renderOverview();
    renderGallery();
  });

  $('highlightSetFilter').addEventListener('change', (event) => {
    state.setFilter = event.target.value;
    renderGallery();
  });

  $('highlightRarityFilter').addEventListener('change', (event) => {
    state.rarityFilter = event.target.value;
    renderGallery();
  });

  $('highlightSort').addEventListener('change', (event) => {
    state.sortBy = event.target.value;
    renderGallery();
  });

  $('clearFiltersBtn').addEventListener('click', clearAllFilters);

  /* Modais */
  $('closeDetailBtn').addEventListener('click', closeDetail);
  $('highlightDetailModal').addEventListener('click', (event) => {
    if (event.target === $('highlightDetailModal')) closeDetail();
  });

  $('closeWizardBtn').addEventListener('click', closeWizard);
  $('highlightWizardModal').addEventListener('click', (event) => {
    if (event.target === $('highlightWizardModal')) closeWizard();
  });

  $('wizardBackBtn').addEventListener('click', () => {
    if (state.wizard.step <= 1) return;
    captureCurrentStepFields(false);
    state.wizard.step -= 1;
    renderWizard();
  });

  $('highlightWizardForm').addEventListener('submit', handleWizardSubmit);
  $('wizardContent').addEventListener('click', (event) => {
    if (event.target.closest('#tcgdexSearchBtn')) runTcgdexSearch();
  });
  $('wizardContent').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.id === 'tcgdexQueryInput') {
      event.preventDefault();
      runTcgdexSearch();
    }
  });

  $('closeBackupBtn').addEventListener('click', closeBackupModal);
  $('backupModal').addEventListener('click', (event) => {
    if (event.target === $('backupModal')) closeBackupModal();
  });

  /* Vitrine */
  $('showcaseCloseBtn').addEventListener('click', closeShowcase);
  $('showcasePrevBtn').addEventListener('click', () => stepShowcase(-1));
  $('showcaseNextBtn').addEventListener('click', () => stepShowcase(1));
  $('showcasePlayBtn').addEventListener('click', toggleSlideshow);
  $('showcaseToggleInfoBtn').addEventListener('click', () => {
    state.showcase.infoVisible = !state.showcase.infoVisible;
    renderShowcaseSlide();
  });

  window.addEventListener('resize', () => {
    if (state.showcase.open) fitShowcaseInfoRail();
  });

  /* Gesto de deslize no modo vitrine (mobile) */
  let touchStartX = null;
  $('showcaseOverlay').addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  $('showcaseOverlay').addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    touchStartX = null;
    if (Math.abs(delta) > 48) stepShowcase(delta < 0 ? 1 : -1);
  }, { passive: true });

  /* Atalhos de teclado */
  document.addEventListener('keydown', (event) => {
    if (state.showcase.open) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeShowcase();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepShowcase(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepShowcase(1);
      } else if (event.key === ' ' || event.code === 'Space') {
        event.preventDefault();
        toggleSlideshow();
      } else if (event.key.toLowerCase() === 'i') {
        event.preventDefault();
        state.showcase.infoVisible = !state.showcase.infoVisible;
        renderShowcaseSlide();
      }
      return;
    }

    if (event.key === 'Escape') {
      if (!$('highlightWizardModal').hidden) closeWizard();
      else if (!$('backupModal').hidden) closeBackupModal();
      else if (!$('highlightDetailModal').hidden) closeDetail();
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && event.target.dataset?.action === 'open-showcase-hero') {
      event.preventDefault();
      const ordered = getOrderedForHero();
      openShowcase(ordered, ordered[state.heroIndex]?.uid || null);
    }
  });

  /* Inicialização */
  applyTheme(loadTheme());
  hydrateStaticIcons();
  state.highlights = loadHighlights();
  renderAll();
})();
