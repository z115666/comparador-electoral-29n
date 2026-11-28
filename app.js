/**
 * Lógica principal — Comparador Electoral 29N (España 2026)
 * Diseño editorial vanguardista · Vanilla JS moderno sin dependencias de compilación.
 */
(function () {
  'use strict';

  const DATA = window.ELECTORAL_DATA;
  if (!DATA) {
    console.error('No se pudo cargar window.ELECTORAL_DATA desde data.js');
    return;
  }

  // -------------------------
  // Application State
  // -------------------------
  const state = {
    activeView: 'compare', // 'compare' | 'tracker' | 'directory' | 'quiz'
    selectedPartyIds: ['pp', 'psoe', 'vox', 'frente-amplio'],
    activeCategoryId: 'all', // 'all' or category.id
    compareSearch: '',
    trackerQuery: 'toros',
    trackerScope: 'all', // 'all' | 'estatal' | 'autonomico' | 'extraparlamentario'
    directoryScope: 'all', // 'all' | 'estatal' | 'autonomico' | 'extraparlamentario'
    directorySearch: '',
    expandedParties: new Set(['pp']),
    quizDepth: 10, // 10 | 20 | 30
    quizLayout: 'step', // 'step' | 'list'
    quizCurrentIndex: 0,
    quizAnswers: {}, // { q1: 1 | 0 | -1 | 'skip' }
    quizPriorities: new Set(), // question ids with x2 weight
    quizExpandedResultParties: new Set(), // party ids with open breakdown
    quizResultScope: 'all',
    quizSubmitted: false,
    pollsIncludeCis: true,
    pollsSigma: 2.4
  };

  const PRESETS = {
    principales: ['pp', 'psoe', 'vox', 'frente-amplio'],
    izquierdas: ['psoe', 'frente-amplio', 'podemos', 'eh-bildu'],
    'derechas-centro': ['pp', 'vox', 'd21', 'junts'],
    extraparlamentarios: ['d21', 'plib', 'salf', 'pacma']
  };

  // -------------------------
  // Helpers
  // -------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function getContrastColor(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62 ? '#161513' : '#FBF9F4';
  }

  function highlightText(text, query) {
    const trimmed = query.trim();
    if (!trimmed) return escapeHtml(text);

    const normQuery = normalizeText(trimmed);
    if (!normQuery) return escapeHtml(text);

    const origChars = Array.from(text);
    let normStr = '';
    const normToOrig = [];

    origChars.forEach((ch, idx) => {
      const n = normalizeText(ch);
      for (let i = 0; i < n.length; i++) {
        normStr += n[i];
        normToOrig.push(idx);
      }
    });

    const ranges = [];
    let pos = 0;
    while (pos <= normStr.length - normQuery.length) {
      const found = normStr.indexOf(normQuery, pos);
      if (found === -1) break;
      const startOrig = normToOrig[found];
      const endOrig = normToOrig[found + normQuery.length - 1] + 1;
      ranges.push([startOrig, endOrig]);
      pos = found + normQuery.length;
    }

    if (ranges.length === 0) return escapeHtml(text);

    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      if (ranges[i][0] <= prev[1]) {
        prev[1] = Math.max(prev[1], ranges[i][1]);
      } else {
        merged.push(ranges[i]);
      }
    }

    let html = '';
    let cursor = 0;
    merged.forEach(([start, end]) => {
      html += escapeHtml(origChars.slice(cursor, start).join(''));
      html += `<mark class="search-hit">${escapeHtml(origChars.slice(start, end).join(''))}</mark>`;
      cursor = end;
    });
    html += escapeHtml(origChars.slice(cursor).join(''));
    return html;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function getPartyById(id) {
    return DATA.parties.find((p) => p.id === id);
  }

  function getCategoryById(id) {
    return DATA.categories.find((c) => c.id === id);
  }

  function getActiveQuizQuestions() {
    return DATA.quizQuestions.filter((q) => (q.tier || 10) <= state.quizDepth);
  }

  function positionLabel(val) {
    if (val === 1) return 'De acuerdo';
    if (val === -1) return 'En desacuerdo';
    if (val === 0) return 'Neutral / matizado';
    return 'Omitida';
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;
    msgEl.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3200);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // -------------------------
  // Theme Toggle
  // -------------------------
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('comparador29n-theme', isDark ? 'dark' : 'light');
      } catch (e) {}
    });
  }

  // -------------------------
  // View Navigation
  // -------------------------
  function setView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== `view-${viewName}`);
    });

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const isActive = tab.dataset.view === viewName;
      tab.setAttribute('aria-selected', String(isActive));
      if (isActive) {
        tab.classList.add('text-ink', 'dark:text-[#F2EEE5]', 'border-b-2', 'border-vermilion', 'dark:border-vermilion-dark');
        tab.classList.remove('text-ink-soft', 'dark:text-[#8E887C]', 'hover:text-ink', 'dark:hover:text-[#F2EEE5]');
      } else {
        tab.classList.remove('text-ink', 'dark:text-[#F2EEE5]', 'border-b-2', 'border-vermilion', 'dark:border-vermilion-dark');
        tab.classList.add('text-ink-soft', 'dark:text-[#8E887C]', 'hover:text-ink', 'dark:hover:text-[#F2EEE5]');
      }
    });

    if (viewName === 'compare') {
      renderCompareView();
    } else if (viewName === 'tracker') {
      renderTrackerView();
    } else if (viewName === 'directory') {
      renderDirectoryView();
    } else if (viewName === 'quiz') {
      renderQuizView();
    } else if (viewName === 'polls') {
      renderPollsView();
    }
    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // -------------------------
  // VIEW 1: COMPARATOR
  // -------------------------
  function togglePartySelection(partyId) {
    const idx = state.selectedPartyIds.indexOf(partyId);
    if (idx > -1) {
      if (state.selectedPartyIds.length <= 2) {
        showToast('Mantén al menos 2 partidos en mesa para comparar.');
        return;
      }
      state.selectedPartyIds.splice(idx, 1);
    } else {
      if (state.selectedPartyIds.length >= 4) {
        showToast('Máximo 4 partidos simultáneos. Retira uno antes de añadir otro.');
        return;
      }
      state.selectedPartyIds.push(partyId);
    }
    renderCompareView();
    refreshIcons();
  }

  function renderPartySelector() {
    const container = document.getElementById('party-selector-groups');
    const badge = document.getElementById('selected-count-badge');
    if (!container) return;

    if (badge) {
      badge.textContent = `${state.selectedPartyIds.length} / 4 EN MESA`;
    }

    const scopeOrder = ['estatal', 'autonomico', 'extraparlamentario'];
    container.innerHTML = scopeOrder
      .map((scopeKey) => {
        const scopeInfo = DATA.scopes[scopeKey];
        const parties = DATA.parties.filter((p) => p.scope === scopeKey);
        const chipsHtml = parties
          .map((party) => {
            const isSelected = state.selectedPartyIds.includes(party.id);
            const textColor = getContrastColor(party.color);
            const activeStyle = isSelected
              ? `background-color: ${party.color}; color: ${textColor}; border-color: #161513;`
              : '';
            const classes = isSelected
              ? 'ink-shadow-sm -translate-y-[1px]'
              : 'bg-paper dark:bg-obsidian text-ink dark:text-[#E5E0D5] border-[var(--rule)] hover:border-ink dark:hover:border-[#F2EEE5]';

            return `
              <button type="button"
                data-party-chip="${party.id}"
                aria-pressed="${isSelected}"
                style="${activeStyle}"
                class="inline-flex items-center gap-2 px-2.5 py-1.5 border text-xs font-semibold transition-all cursor-pointer ${classes}">
                <span class="w-2 h-2 shrink-0" style="background-color: ${isSelected ? textColor : party.color};"></span>
                <span>${escapeHtml(party.siglas)}</span>
                ${isSelected ? '<i data-lucide="check" class="w-3 h-3 shrink-0"></i>' : ''}
              </button>
            `;
          })
          .join('');

        return `
          <div class="flex flex-col sm:flex-row sm:items-baseline gap-2">
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint dark:text-[#8E887C] sm:w-44 shrink-0">
              ${escapeHtml(scopeInfo.label)}
            </span>
            <div class="flex flex-wrap gap-1.5">${chipsHtml}</div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-party-chip]').forEach((btn) => {
      btn.addEventListener('click', () => togglePartySelection(btn.dataset.partyChip));
    });
  }

  function countMatchesInCategory(categoryId, selectedParties, normQuery) {
    if (!normQuery) return 0;
    let matches = 0;
    selectedParties.forEach((party) => {
      const list = party.proposals[categoryId] || [];
      list.forEach((item) => {
        if (normalizeText(item).includes(normQuery)) matches++;
      });
    });
    return matches;
  }

  function renderCategoryFilters(selectedParties, normQuery) {
    const desktopNav = document.getElementById('desktop-category-nav');
    const mobileBar = document.getElementById('mobile-category-bar');
    if (!desktopNav || !mobileBar) return;

    const totalMatches = normQuery
      ? DATA.categories.reduce((acc, c) => acc + countMatchesInCategory(c.id, selectedParties, normQuery), 0)
      : 0;

    const allActive = state.activeCategoryId === 'all';
    const desktopAllBtn = `
      <button type="button" data-cat-filter="all"
        class="w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left text-sm transition-colors border-l-2 ${
          allActive
            ? 'border-vermilion dark:border-vermilion-dark bg-paper-card dark:bg-obsidian-card font-semibold text-ink dark:text-[#F2EEE5]'
            : 'border-transparent text-ink-soft dark:text-[#A8A296] hover:text-ink dark:hover:text-[#F2EEE5]'
        }">
        <span class="flex items-center gap-2.5 truncate">
          <span class="font-mono text-[11px] opacity-55">00</span>
          <span class="truncate">Todas las temáticas</span>
        </span>
        ${normQuery ? `<span class="font-mono text-[11px] px-1.5 py-0.5 bg-paper-muted dark:bg-obsidian-muted">${totalMatches}</span>` : ''}
      </button>
    `;

    const desktopItems = DATA.categories
      .map((cat, idx) => {
        const isActive = state.activeCategoryId === cat.id;
        const mCount = countMatchesInCategory(cat.id, selectedParties, normQuery);
        const dimmed = normQuery && mCount === 0 ? 'opacity-40' : '';
        return `
          <button type="button" data-cat-filter="${cat.id}"
            class="w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left text-sm transition-colors border-l-2 ${dimmed} ${
              isActive
                ? 'border-vermilion dark:border-vermilion-dark bg-paper-card dark:bg-obsidian-card font-semibold text-ink dark:text-[#F2EEE5]'
                : 'border-transparent text-ink-soft dark:text-[#A8A296] hover:text-ink dark:hover:text-[#F2EEE5]'
            }">
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="font-mono text-[11px] opacity-55">${pad2(idx + 1)}</span>
              <span class="truncate">${escapeHtml(cat.shortName)}</span>
            </span>
            ${
              normQuery && mCount > 0
                ? `<span class="font-mono text-[11px] font-semibold px-1.5 py-0.5 bg-vermilion/15 text-vermilion dark:text-vermilion-dark">${mCount}</span>`
                : ''
            }
          </button>
        `;
      })
      .join('');

    desktopNav.innerHTML = desktopAllBtn + desktopItems;

    const mobileAllBtn = `
      <button type="button" data-cat-filter="all"
        class="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap border transition-colors ${
          allActive
            ? 'bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5]'
            : 'bg-paper-card dark:bg-obsidian-card text-ink-soft dark:text-[#A8A296] border-[var(--rule)]'
        }">
        00 · Todas
      </button>
    `;

    const mobileItems = DATA.categories
      .map((cat, idx) => {
        const isActive = state.activeCategoryId === cat.id;
        const mCount = countMatchesInCategory(cat.id, selectedParties, normQuery);
        return `
          <button type="button" data-cat-filter="${cat.id}"
            class="px-3 py-1.5 font-mono text-[11px] whitespace-nowrap border transition-colors ${
              isActive
                ? 'bg-vermilion text-white border-vermilion dark:bg-vermilion-dark dark:border-vermilion-dark'
                : 'bg-paper-card dark:bg-obsidian-card text-ink-soft dark:text-[#A8A296] border-[var(--rule)]'
            }">
            ${pad2(idx + 1)} · ${escapeHtml(cat.shortName)}${normQuery && mCount > 0 ? ` (${mCount})` : ''}
          </button>
        `;
      })
      .join('');

    mobileBar.innerHTML = mobileAllBtn + mobileItems;

    document.querySelectorAll('[data-cat-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategoryId = btn.dataset.catFilter;
        renderCompareView();
        refreshIcons();
      });
    });
  }

  function renderComparisonMatrix(selectedParties, normQuery) {
    const container = document.getElementById('comparison-container');
    const statusEl = document.getElementById('search-status');
    if (!container) return;

    const categoriesToRender =
      state.activeCategoryId === 'all'
        ? DATA.categories
        : DATA.categories.filter((c) => c.id === state.activeCategoryId);

    const colClasses = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
    };
    const gridClass = colClasses[selectedParties.length] || 'grid-cols-1 md:grid-cols-2';

    let visibleCategoriesCount = 0;
    let totalProposalMatches = 0;

    const sectionsHtml = categoriesToRender
      .map((cat) => {
        const catIndex = DATA.categories.findIndex((c) => c.id === cat.id) + 1;
        const catMatches = countMatchesInCategory(cat.id, selectedParties, normQuery);
        if (normQuery && catMatches === 0) return '';

        visibleCategoriesCount++;
        totalProposalMatches += catMatches;

        const cardsHtml = selectedParties
          .map((party) => {
            const proposals = party.proposals[cat.id] || [];
            const filteredProposals = normQuery
              ? proposals.filter((p) => normalizeText(p).includes(normQuery))
              : proposals;

            const listHtml =
              filteredProposals.length > 0
                ? `<ul class="space-y-3 text-[13.5px] text-ink/90 dark:text-[#E5E0D5] leading-relaxed">
                    ${filteredProposals
                      .map(
                        (item) => `
                        <li class="flex items-start gap-2.5">
                          <span class="w-1.5 h-1.5 mt-2 shrink-0" style="background-color: ${party.color};"></span>
                          <span>${highlightText(item, state.compareSearch)}</span>
                        </li>
                      `
                      )
                      .join('')}
                  </ul>`
                : `<p class="font-mono text-xs italic text-ink-faint dark:text-[#7A756B]">
                    Sin coincidencias para "${escapeHtml(state.compareSearch)}" en ${escapeHtml(party.siglas)}.
                  </p>`;

            return `
              <article class="flex flex-col bg-paper-card dark:bg-obsidian-card rule-all">
                <div class="h-1.5 w-full" style="background-color: ${party.color};"></div>
                <div class="p-4 sm:p-5 flex-1 flex flex-col">
                  <div class="pb-3 mb-3.5 rule-b">
                    <div class="flex items-baseline justify-between gap-2">
                      <h4 class="font-serif font-bold text-lg leading-tight text-ink dark:text-[#F2EEE5]">
                        ${escapeHtml(party.siglas)}
                      </h4>
                      <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint dark:text-[#8E887C]">
                        ${escapeHtml(DATA.scopes[party.scope].shortLabel)}
                      </span>
                    </div>
                    <p class="font-mono text-[11px] text-ink-soft dark:text-[#A8A296] mt-1 truncate" title="${escapeHtml(party.candidato)}">
                      ${escapeHtml(party.candidato)}
                    </p>
                  </div>
                  <div class="flex-1">${listHtml}</div>
                </div>
              </article>
            `;
          })
          .join('');

        return `
          <section class="space-y-4" aria-labelledby="cat-heading-${cat.id}">
            <div class="flex flex-wrap items-baseline justify-between gap-3 pb-2.5 rule-strong-b">
              <div class="flex items-baseline gap-3">
                <span class="font-mono text-sm font-semibold text-vermilion dark:text-vermilion-dark">
                  ${pad2(catIndex)}
                </span>
                <h3 id="cat-heading-${cat.id}" class="font-serif font-semibold text-xl sm:text-2xl tracking-tight text-ink dark:text-[#F2EEE5]">
                  ${escapeHtml(cat.name)}
                </h3>
              </div>
              ${
                normQuery
                  ? `<span class="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 bg-vermilion/15 text-vermilion dark:text-vermilion-dark font-semibold">
                      ${catMatches} ${catMatches === 1 ? 'coincidencia' : 'coincidencias'}
                    </span>`
                  : `<i data-lucide="${cat.icon}" class="w-4 h-4 text-ink-faint dark:text-[#7A756B]"></i>`
              }
            </div>
            <div class="grid ${gridClass} gap-4">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join('');

    if (statusEl) {
      if (normQuery) {
        statusEl.textContent = `${totalProposalMatches} ${totalProposalMatches === 1 ? 'propuesta' : 'propuestas'} · ${visibleCategoriesCount} ${visibleCategoriesCount === 1 ? 'eje' : 'ejes'}`;
      } else {
        statusEl.textContent = `${selectedParties.length} formaciones · ${categoriesToRender.length} ${categoriesToRender.length === 1 ? 'eje' : 'ejes'}`;
      }
    }

    if (visibleCategoriesCount === 0) {
      container.innerHTML = `
        <div class="bg-paper-card dark:bg-obsidian-card rule-all p-10 text-center space-y-4">
          <p class="font-serif text-xl text-ink dark:text-[#F2EEE5]">
            Sin coincidencias para <em>"${escapeHtml(state.compareSearch)}"</em>
          </p>
          <p class="text-sm text-ink-soft dark:text-[#A8A296] max-w-md mx-auto">
            Prueba con otro término (alquiler, IRPF, OTAN, pensiones, nuclear) o cambia los partidos seleccionados en la mesa.
          </p>
          <button type="button" id="reset-search-empty"
            class="inline-flex items-center gap-2 px-4 py-2 bg-ink text-paper dark:bg-[#F2EEE5] dark:text-obsidian font-mono text-xs uppercase tracking-wider font-semibold">
            Restablecer búsqueda
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-search-empty');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.compareSearch = '';
          state.activeCategoryId = 'all';
          const input = document.getElementById('compare-search');
          if (input) input.value = '';
          document.getElementById('clear-compare-search')?.classList.add('hidden');
          renderCompareView();
          refreshIcons();
        });
      }
    } else {
      container.innerHTML = sectionsHtml;
    }
  }

  function renderCompareView() {
    const selectedParties = state.selectedPartyIds.map(getPartyById).filter(Boolean);
    const normQuery = normalizeText(state.compareSearch.trim());
    renderPartySelector();
    renderCategoryFilters(selectedParties, normQuery);
    renderComparisonMatrix(selectedParties, normQuery);
  }

  // -------------------------
  // FULL-TEXT PDF INDEXER (PDF.js + IndexedDB)
  // -------------------------
  const PDF_DB_NAME = 'comparador29n_fulltext_v1';
  const PDF_STORE = 'pdfs';
  const pdfIndexCache = new Map(); // partyId -> { partyId, fileName, pageCount, pages: [{ page, text }] }
  const expandedPdfParties = new Set();

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  function openPdfDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(PDF_DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(PDF_STORE)) {
          db.createObjectStore(PDF_STORE, { keyPath: 'partyId' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadCachedPdfs() {
    // 1. Load pre-generated fulltext-index.js if bundled with the site (GitHub Pages / Netlify)
    if (Array.isArray(window.PRELOADED_PDF_INDEX)) {
      window.PRELOADED_PDF_INDEX.forEach((doc) => {
        if (doc && doc.partyId && Array.isArray(doc.pages)) {
          pdfIndexCache.set(doc.partyId, doc);
        }
      });
    }
    // 2. Overlay any locally indexed PDFs from IndexedDB
    try {
      const db = await openPdfDb();
      if (!db) return;
      const tx = db.transaction(PDF_STORE, 'readonly');
      const store = tx.objectStore(PDF_STORE);
      const items = await new Promise((resolve, reject) => {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      items.forEach((doc) => pdfIndexCache.set(doc.partyId, doc));
    } catch (e) {
      console.warn('IndexedDB no disponible:', e);
    }
  }

  function exportFulltextIndexJs() {
    if (pdfIndexCache.size === 0) {
      showToast('Primero indexa los PDFs para poder exportar el índice.');
      return;
    }
    const payload = Array.from(pdfIndexCache.values()).map((d) => ({
      partyId: d.partyId,
      fileName: d.fileName,
      pageCount: d.pageCount,
      pages: d.pages
    }));
    const content = 'window.PRELOADED_PDF_INDEX = ' + JSON.stringify(payload) + ';\n';
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fulltext-index.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exportado fulltext-index.js (${payload.length} programas, ${(blob.size / (1024 * 1024)).toFixed(2)} MB).`);
  }

  async function saveCachedPdf(doc) {
    pdfIndexCache.set(doc.partyId, doc);
    try {
      const db = await openPdfDb();
      if (!db) return;
      const tx = db.transaction(PDF_STORE, 'readwrite');
      tx.objectStore(PDF_STORE).put(doc);
    } catch (e) {
      console.warn('No se pudo guardar en IndexedDB:', e);
    }
  }

  async function clearCachedPdfs() {
    pdfIndexCache.clear();
    expandedPdfParties.clear();
    try {
      const db = await openPdfDb();
      if (!db) return;
      const tx = db.transaction(PDF_STORE, 'readwrite');
      tx.objectStore(PDF_STORE).clear();
    } catch (e) {}
  }

  function detectPartyIdFromFilename(filename) {
    const clean = normalizeText(filename).replace(/\.pdf$/i, '');
    const rules = [
      { id: 'frente-amplio', match: ['frente-amplio', 'frenteamplio', 'sumar', 'comuns'] },
      { id: 'frente-obrero', match: ['frente-obrero', 'frenteobrero'] },
      { id: 'eh-bildu', match: ['eh-bildu', 'bildu', 'posibleegin'] },
      { id: 'escanos-en-blanco', match: ['escanos', 'blanco'] },
      { id: 'compromis', match: ['compromis', 'front-valencia', 'frontvalencia'] },
      { id: 'podemos', match: ['podemos'] },
      { id: 'psoe', match: ['psoe'] },
      { id: 'vox', match: ['vox'] },
      { id: 'erc', match: ['erc', 'esquerra', 'e2026'] },
      { id: 'junts', match: ['junts', 'tualcentre'] },
      { id: 'pnv', match: ['pnv', 'eaj'] },
      { id: 'bng', match: ['bng'] },
      { id: 'cca', match: ['cca', 'coalicioncanaria', 'canaria'] },
      { id: 'd21', match: ['d21', 'democracia21'] },
      { id: 'plib', match: ['plib', 'p-lib', 'libertario'] },
      { id: 'salf', match: ['salf', 'seacabolafiesta', 'contrato_electoral'] },
      { id: 'pacma', match: ['pacma', 'pe_generales'] },
      { id: 'pp', match: ['reconstruccion', 'pp'] }
    ];
    for (const r of rules) {
      if (r.match.some((token) => clean === token || clean.includes(token))) {
        return r.id;
      }
    }
    return null;
  }

  async function indexPdfFileList(fileList) {
    if (!window.pdfjsLib) {
      showToast('PDF.js no se cargó (se requiere conexión para la librería de lectura PDF).');
      return;
    }
    const files = Array.from(fileList || []).filter((f) => f.name.toLowerCase().endsWith('.pdf'));
    if (files.length === 0) {
      showToast('No se encontraron archivos .pdf en la selección.');
      return;
    }

    const wrap = document.getElementById('pdf-progress-wrap');
    const label = document.getElementById('pdf-progress-label');
    const pctEl = document.getElementById('pdf-progress-pct');
    const bar = document.getElementById('pdf-progress-bar');
    wrap?.classList.remove('hidden');

    let indexedCount = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const partyId = detectPartyIdFromFilename(file.name);
      if (!partyId) continue;

      const party = getPartyById(partyId);
      if (label) label.textContent = `Leyendo ${party ? party.siglas : file.name} (${i + 1}/${files.length})…`;

      try {
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        const pages = [];
        for (let p = 1; p <= pdf.numPages; p++) {
          const page = await pdf.getPage(p);
          const tc = await page.getTextContent();
          const text = tc.items.map((it) => it.str).join(' ').replace(/\s+/g, ' ').trim();
          if (text) pages.push({ page: p, text });

          if (p % 5 === 0 || p === pdf.numPages) {
            const overall = Math.round(((i + p / pdf.numPages) / files.length) * 100);
            if (pctEl) pctEl.textContent = `${overall}%`;
            if (bar) bar.style.width = `${overall}%`;
            if (label) label.textContent = `Indexando ${party ? party.siglas : file.name} · pág. ${p}/${pdf.numPages}`;
          }
        }
        await saveCachedPdf({
          partyId,
          fileName: file.name,
          pageCount: pdf.numPages,
          pages,
          indexedAt: Date.now()
        });
        indexedCount++;
      } catch (err) {
        console.error('Error leyendo PDF', file.name, err);
      }
    }

    wrap?.classList.add('hidden');
    if (bar) bar.style.width = '0%';
    renderTrackerView();
    refreshIcons();
    showToast(
      indexedCount > 0
        ? `Indexados ${indexedCount} PDFs completos en caché local. Ya puedes buscar cualquier palabra.`
        : 'No se pudo asociar ningún PDF a un partido reconocido.'
    );
  }

  function extractPdfSnippets(doc, terms) {
    const snippets = [];
    if (!doc || !Array.isArray(doc.pages)) return snippets;

    for (const pageObj of doc.pages) {
      const text = pageObj.text;
      const norm = normalizeText(text);
      let firstPos = -1;
      for (const term of terms) {
        const idx = norm.indexOf(term);
        if (idx !== -1 && (firstPos === -1 || idx < firstPos)) {
          firstPos = idx;
        }
      }
      if (firstPos !== -1) {
        const start = Math.max(0, firstPos - 95);
        const end = Math.min(text.length, firstPos + 165);
        const prefix = start > 0 ? '…' : '';
        const suffix = end < text.length ? '…' : '';
        snippets.push({
          page: pageObj.page,
          text: prefix + text.slice(start, end).trim() + suffix
        });
      }
    }
    return snippets;
  }

  function renderPdfIndexerStatus() {
    const badge = document.getElementById('pdf-index-badge');
    const listEl = document.getElementById('pdf-indexed-list');
    const clearBtn = document.getElementById('pdf-clear-cache-btn');
    const exportBtn = document.getElementById('pdf-export-index-btn');
    if (!badge || !listEl) return;

    const count = pdfIndexCache.size;
    if (count > 0) {
      const totalPages = Array.from(pdfIndexCache.values()).reduce((acc, d) => acc + (d.pageCount || 0), 0);
      badge.textContent = `${count} PDFs indexados · ${totalPages} págs.`;
      badge.className = 'font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#1D6B4B]/15 text-[#1D6B4B] dark:text-emerald-400 font-semibold';
      clearBtn?.classList.remove('hidden');
      exportBtn?.classList.remove('hidden');
    } else {
      badge.textContent = '0 PDFs indexados (modo resumen)';
      badge.className = 'font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-paper-muted dark:bg-obsidian-muted text-ink-soft dark:text-[#A8A296]';
      clearBtn?.classList.add('hidden');
      exportBtn?.classList.add('hidden');
    }

    listEl.innerHTML = Array.from(pdfIndexCache.values())
      .map((doc) => {
        const p = getPartyById(doc.partyId);
        if (!p) return '';
        return `
          <span class="inline-flex items-center gap-1.5 px-2 py-0.5 font-mono text-[10px] rule-all bg-paper dark:bg-obsidian text-ink dark:text-[#E5E0D5]">
            <span class="w-1.5 h-1.5" style="background-color: ${p.color};"></span>
            <span>${escapeHtml(p.siglas)} (${doc.pageCount}p)</span>
          </span>
        `;
      })
      .join('');
  }

  // -------------------------
  // VIEW 2: GLOBAL TOPIC TRACKER ("¿QUÉ DICE CADA PARTIDO?")
  // -------------------------
  function expandTrackerTerms(rawQuery) {
    const norm = normalizeText(rawQuery.trim());
    if (!norm) return [];
    const terms = new Set([norm]);
    const synonyms = DATA.topicSynonyms || {};
    Object.keys(synonyms).forEach((key) => {
      const normKey = normalizeText(key);
      const list = synonyms[key].map(normalizeText);
      if (norm === normKey || list.includes(norm) || norm.includes(normKey)) {
        list.forEach((t) => terms.add(t));
      }
    });
    return Array.from(terms).filter((t) => t.length >= 2);
  }

  function highlightMultipleTerms(text, terms) {
    if (!terms || terms.length === 0) return escapeHtml(text);
    const origChars = Array.from(text);
    let normStr = '';
    const normToOrig = [];
    origChars.forEach((ch, idx) => {
      const n = normalizeText(ch);
      for (let i = 0; i < n.length; i++) {
        normStr += n[i];
        normToOrig.push(idx);
      }
    });

    const ranges = [];
    terms.forEach((term) => {
      let pos = 0;
      while (pos <= normStr.length - term.length) {
        const found = normStr.indexOf(term, pos);
        if (found === -1) break;
        ranges.push([normToOrig[found], normToOrig[found + term.length - 1] + 1]);
        pos = found + term.length;
      }
    });

    if (ranges.length === 0) return escapeHtml(text);
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      if (ranges[i][0] <= prev[1]) {
        prev[1] = Math.max(prev[1], ranges[i][1]);
      } else {
        merged.push(ranges[i]);
      }
    }

    let html = '';
    let cursor = 0;
    merged.forEach(([start, end]) => {
      html += escapeHtml(origChars.slice(cursor, start).join(''));
      html += `<mark class="search-hit">${escapeHtml(origChars.slice(start, end).join(''))}</mark>`;
      cursor = end;
    });
    html += escapeHtml(origChars.slice(cursor).join(''));
    return html;
  }

  function renderTrackerScopeTabs() {
    const container = document.getElementById('tracker-scope-tabs');
    if (!container) return;

    const tabs = [
      { id: 'all', label: 'Todos (18)' },
      { id: 'estatal', label: 'Estatales (5)' },
      { id: 'autonomico', label: 'Autonómicos (7)' },
      { id: 'extraparlamentario', label: 'Sin escaño (6)' }
    ];

    container.innerHTML = tabs
      .map((tab) => {
        const active = state.trackerScope === tab.id;
        return `
          <button type="button" data-tracker-scope="${tab.id}"
            class="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
              active
                ? 'bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5]'
                : 'bg-paper-card dark:bg-obsidian-card text-ink-soft dark:text-[#A8A296] border-[var(--rule)] hover:border-ink'
            }">
            ${escapeHtml(tab.label)}
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('[data-tracker-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trackerScope = btn.dataset.trackerScope;
        renderTrackerView();
        refreshIcons();
      });
    });
  }

  function buildPdfPageUrl(baseUrl, pageNum) {
    if (!baseUrl) return '#';
    const clean = baseUrl.split('#')[0];
    if (clean.toLowerCase().endsWith('.pdf')) {
      return `${clean}#page=${pageNum}`;
    }
    return baseUrl;
  }

  // Reader modal state
  const readerState = { partyId: null, pageNum: 1, terms: [] };

  function openPageReader(partyId, pageNum, terms) {
    const modal = document.getElementById('page-reader-modal');
    const party = getPartyById(partyId);
    const doc = pdfIndexCache.get(partyId);
    if (!modal || !party || !doc) return;

    readerState.partyId = partyId;
    readerState.pageNum = Math.max(1, Math.min(doc.pageCount, Number(pageNum) || 1));
    readerState.terms = terms || expandTrackerTerms(state.trackerQuery);

    const colorBar = document.getElementById('reader-color-bar');
    const badge = document.getElementById('reader-party-badge');
    const pageMeta = document.getElementById('reader-page-meta');
    const titleEl = document.getElementById('reader-title');
    const bodyEl = document.getElementById('reader-body');
    const prevBtn = document.getElementById('reader-prev-page');
    const nextBtn = document.getElementById('reader-next-page');
    const pdfLink = document.getElementById('reader-open-pdf-link');
    const pdfLabel = document.getElementById('reader-open-pdf-label');

    if (colorBar) colorBar.style.backgroundColor = party.color;
    if (badge) {
      badge.textContent = party.siglas;
      badge.style.backgroundColor = party.color;
      badge.style.color = getContrastColor(party.color);
    }
    if (pageMeta) pageMeta.textContent = `PÁGINA ${readerState.pageNum} DE ${doc.pageCount}`;
    if (titleEl) titleEl.textContent = `${party.nombre} — "${party.lemaPrograma}"`;

    const pageObj = doc.pages.find((p) => p.page === readerState.pageNum);
    if (bodyEl) {
      if (pageObj && pageObj.text) {
        // Split long extracted text into readable paragraphs around sentence breaks
        const raw = pageObj.text;
        const chunks = raw.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ0-9•·\-])/).reduce((acc, sent) => {
          if (acc.length === 0 || acc[acc.length - 1].length > 360) acc.push(sent);
          else acc[acc.length - 1] += ' ' + sent;
          return acc;
        }, []);

        bodyEl.innerHTML = chunks
          .map((para) => `<p>${highlightMultipleTerms(para, readerState.terms)}</p>`)
          .join('');
      } else {
        bodyEl.innerHTML = `<p class="font-mono text-xs text-ink-faint italic">Esta página (${readerState.pageNum}) no contiene texto extraíble (posible portada o imagen).</p>`;
      }
    }

    if (prevBtn) prevBtn.disabled = readerState.pageNum <= 1;
    if (nextBtn) nextBtn.disabled = readerState.pageNum >= doc.pageCount;
    if (pdfLink) pdfLink.href = buildPdfPageUrl(party.pdfUrl, readerState.pageNum);
    if (pdfLabel) pdfLabel.textContent = `Abrir PDF · pág. ${readerState.pageNum}`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    refreshIcons();

    // Auto-scroll right to the first highlighted quote inside the page
    requestAnimationFrame(() => {
      const firstHit = bodyEl?.querySelector('mark.search-hit');
      if (firstHit) {
        firstHit.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (bodyEl) {
        bodyEl.scrollTop = 0;
      }
    });
  }

  function closePageReader() {
    const modal = document.getElementById('page-reader-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function renderTrackerView() {
    renderPdfIndexerStatus();
    renderTrackerScopeTabs();
    const input = document.getElementById('tracker-search');
    const clearBtn = document.getElementById('clear-tracker-search');
    const metaEl = document.getElementById('tracker-meta');
    const resultsEl = document.getElementById('tracker-results');
    if (!resultsEl) return;

    if (input && input.value !== state.trackerQuery) {
      input.value = state.trackerQuery;
    }
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', !state.trackerQuery.trim());
    }

    const terms = expandTrackerTerms(state.trackerQuery);
    if (terms.length === 0) {
      if (metaEl) metaEl.textContent = 'Escribe cualquier término para rastrear las 18 formaciones.';
      resultsEl.innerHTML = `
        <div class="bg-paper-card dark:bg-obsidian-card rule-all p-10 text-center space-y-2">
          <p class="font-serif text-xl text-ink dark:text-[#F2EEE5]">Introduce una palabra clave o selecciona un tema frecuente</p>
          <p class="text-sm text-ink-soft dark:text-[#A8A296]">Por ejemplo: <em>toros</em>, <em>feminismo</em>, <em>okupación</em>, <em>alquiler</em>, <em>nuclear</em> u <em>OTAN</em>.</p>
        </div>
      `;
      return;
    }

    const partiesInScope = DATA.parties.filter(
      (p) => state.trackerScope === 'all' || p.scope === state.trackerScope
    );

    const matchedParties = [];
    const unmatchedParties = [];

    partiesInScope.forEach((party) => {
      const pdfDoc = pdfIndexCache.get(party.id);
      const pdfSnippets = pdfDoc ? extractPdfSnippets(pdfDoc, terms) : [];
      const summaryHits = [];

      // 1. Check transversal documented stances (e.g. toros, feminismo)
      (DATA.transversalStances || []).forEach((block) => {
        const blockKeywords = block.keywords.map(normalizeText);
        const blockMatchesQuery = terms.some(
          (t) => blockKeywords.some((k) => k.includes(t) || t.includes(k))
        );
        const stanceText = block.stances[party.id];
        if (stanceText && (blockMatchesQuery || terms.some((t) => normalizeText(stanceText).includes(t)))) {
          summaryHits.push({ categoryName: block.topic, text: stanceText, isTransversal: true });
        }
      });

      // 2. Check all 10 program categories
      DATA.categories.forEach((cat) => {
        const proposals = party.proposals[cat.id] || [];
        proposals.forEach((prop) => {
          const normProp = normalizeText(prop);
          if (terms.some((t) => normProp.includes(t))) {
            summaryHits.push({ categoryName: cat.shortName, text: prop, isTransversal: false });
          }
        });
      });

      if (pdfSnippets.length > 0 || summaryHits.length > 0) {
        matchedParties.push({ party, pdfDoc, pdfSnippets, summaryHits });
      } else {
        unmatchedParties.push({ party, hasPdf: Boolean(pdfDoc) });
      }
    });

    // Prioritize parties with actual full-text PDF matches first
    matchedParties.sort((a, b) => b.pdfSnippets.length - a.pdfSnippets.length);

    if (metaEl) {
      const pdfMatchesCount = matchedParties.filter((m) => m.pdfSnippets.length > 0).length;
      const modeNote =
        pdfIndexCache.size > 0
          ? ` · ${pdfMatchesCount} con citas en PDF completo`
          : ' · modo resumen editorial';
      metaEl.textContent = `${matchedParties.length} de ${partiesInScope.length} partidos${modeNote}`;
    }

    if (matchedParties.length === 0) {
      resultsEl.innerHTML = `
        <div class="bg-paper-card dark:bg-obsidian-card rule-all p-10 text-center space-y-2">
          <p class="font-serif text-xl text-ink dark:text-[#F2EEE5]">
            Sin menciones directas para <em>"${escapeHtml(state.trackerQuery)}"</em>
          </p>
          <p class="text-sm text-ink-soft dark:text-[#A8A296]">
            ${
              pdfIndexCache.size === 0
                ? 'Todavía no has indexado la carpeta pdfs/. Pulsa "Indexar carpeta pdfs/" arriba para buscar sobre el texto íntegro de los programas oficiales.'
                : 'No aparece ese término en los PDFs indexados ni en las propuestas resumidas.'
            }
          </p>
        </div>
      `;
      return;
    }

    const cardsHtml = matchedParties
      .map(({ party, pdfDoc, pdfSnippets, summaryHits }) => {
        const badgeText = getContrastColor(party.color);
        const isSelected = state.selectedPartyIds.includes(party.id);
        const isExpandedPdf = expandedPdfParties.has(party.id);
        const visibleSnippets = isExpandedPdf ? pdfSnippets : pdfSnippets.slice(0, 3);

        const pdfBlockHtml =
          pdfSnippets.length > 0
            ? `<div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#1D6B4B]/15 text-[#1D6B4B] dark:text-emerald-400 font-semibold">
                    PDF oficial · ${pdfSnippets.length} ${pdfSnippets.length === 1 ? 'página' : 'páginas'}
                  </span>
                  <a href="${escapeHtml(party.pdfUrl)}" target="_blank" rel="noopener noreferrer"
                    class="font-mono text-[10px] uppercase tracking-wider text-ink-faint hover:text-vermilion underline underline-offset-2">
                    Abrir PDF
                  </a>
                </div>
                <ul class="space-y-2.5 text-xs sm:text-[13px] text-ink/90 dark:text-[#E5E0D5] leading-relaxed">
                  ${visibleSnippets
                    .map(
                      (s) => `
                      <li class="p-3 bg-paper dark:bg-obsidian rule-all space-y-2">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="font-mono text-[10px] uppercase tracking-wider text-vermilion dark:text-vermilion-dark font-semibold">
                            Pág. ${s.page} / ${pdfDoc.pageCount}
                          </span>
                          <div class="flex items-center gap-2">
                            <button type="button" data-read-page="${party.id}" data-page-num="${s.page}"
                              class="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-ink text-paper dark:bg-[#F2EEE5] dark:text-obsidian hover:bg-vermilion dark:hover:bg-vermilion-dark dark:hover:text-white transition-colors font-semibold">
                              <i data-lucide="book-open" class="w-3 h-3"></i>
                              <span>Leer cita</span>
                            </button>
                            <a href="${escapeHtml(buildPdfPageUrl(party.pdfUrl, s.page))}" target="_blank" rel="noopener noreferrer"
                              class="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-soft dark:text-[#A8A296] hover:text-vermilion underline underline-offset-2"
                              title="Abrir PDF oficial directamente en la página ${s.page}">
                              <span>PDF p.${s.page}</span>
                              <i data-lucide="external-link" class="w-2.5 h-2.5"></i>
                            </a>
                          </div>
                        </div>
                        <p>${highlightMultipleTerms(s.text, terms)}</p>
                      </li>
                    `
                    )
                    .join('')}
                </ul>
                ${
                  pdfSnippets.length > 3
                    ? `<button type="button" data-expand-pdf="${party.id}"
                        class="font-mono text-[11px] uppercase tracking-wider text-vermilion dark:text-vermilion-dark font-semibold hover:underline underline-offset-4">
                        ${isExpandedPdf ? 'Mostrar menos citas' : `Ver las ${pdfSnippets.length} páginas con menciones`}
                      </button>`
                    : ''
                }
              </div>`
            : '';

        const summaryBlockHtml =
          summaryHits.length > 0 && pdfSnippets.length === 0
            ? `<ul class="space-y-3 text-xs sm:text-[13.5px] text-ink/90 dark:text-[#E5E0D5] leading-relaxed">
                ${summaryHits
                  .map(
                    (h) => `
                    <li class="space-y-1">
                      <span class="inline-block font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 ${
                        h.isTransversal
                          ? 'bg-vermilion/12 text-vermilion dark:text-vermilion-dark font-semibold'
                          : 'bg-paper-muted dark:bg-obsidian-muted text-ink-soft dark:text-[#A8A296]'
                      }">
                        Resumen · ${escapeHtml(h.categoryName)}
                      </span>
                      <p>${highlightMultipleTerms(h.text, terms)}</p>
                    </li>
                  `
                  )
                  .join('')}
              </ul>`
            : '';

        return `
          <article class="bg-paper-card dark:bg-obsidian-card rule-all flex flex-col">
            <div class="h-1.5 w-full" style="background-color: ${party.color};"></div>
            <div class="p-4 sm:p-5 flex-1 flex flex-col space-y-3.5">
              <div class="flex items-start justify-between gap-2 pb-3 rule-b">
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 font-mono text-xs font-bold shrink-0" style="background-color: ${party.color}; color: ${badgeText};">
                      ${escapeHtml(party.siglas)}
                    </span>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint truncate">
                      ${escapeHtml(DATA.scopes[party.scope].shortLabel)}
                    </span>
                  </div>
                  <h3 class="font-serif font-semibold text-base text-ink dark:text-[#F2EEE5] mt-1 truncate">
                    ${escapeHtml(party.nombre)}
                  </h3>
                </div>
                <button type="button" data-tracker-compare="${party.id}"
                  class="px-2 py-1 font-mono text-[10px] uppercase tracking-wider border shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-vermilion text-white border-vermilion dark:bg-vermilion-dark dark:border-vermilion-dark'
                      : 'border-[var(--rule)] text-ink-soft hover:border-ink hover:text-ink dark:hover:text-[#F2EEE5]'
                  }">
                  ${isSelected ? 'En mesa' : '+ Mesa'}
                </button>
              </div>

              <div class="flex-1 space-y-3">
                ${pdfBlockHtml}
                ${summaryBlockHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const unmatchedHtml =
      unmatchedParties.length > 0
        ? `<div class="p-4 bg-paper-card/60 dark:bg-obsidian-card/60 rule-all flex flex-wrap items-center gap-2 text-xs text-ink-soft dark:text-[#A8A296]">
            <span class="font-mono text-[11px] uppercase tracking-wider text-ink-faint mr-1">Sin mención (${unmatchedParties.length}):</span>
            ${unmatchedParties
              .map(
                ({ party, hasPdf }) =>
                  `<span class="px-2 py-0.5 font-mono text-[11px] rule-all bg-paper dark:bg-obsidian" title="${hasPdf ? 'Buscado en PDF completo' : 'Solo resumen editorial'}">${escapeHtml(party.siglas)}${hasPdf ? ' · PDF' : ''}</span>`
              )
              .join('')}
          </div>`
        : '';

    resultsEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${cardsHtml}
      </div>
      ${unmatchedHtml}
    `;

    resultsEl.querySelectorAll('[data-tracker-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        togglePartySelection(btn.dataset.trackerCompare);
        renderTrackerView();
        refreshIcons();
      });
    });

    resultsEl.querySelectorAll('[data-expand-pdf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.expandPdf;
        if (expandedPdfParties.has(pid)) expandedPdfParties.delete(pid);
        else expandedPdfParties.add(pid);
        renderTrackerView();
        refreshIcons();
      });
    });

    resultsEl.querySelectorAll('[data-read-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPageReader(btn.dataset.readPage, Number(btn.dataset.pageNum), terms);
      });
    });
  }

  // -------------------------
  // VIEW 3: ALL PARTIES DIRECTORY
  // -------------------------
  function renderDirectoryScopeTabs() {
    const container = document.getElementById('directory-scope-tabs');
    if (!container) return;

    const counts = {
      all: DATA.parties.length,
      estatal: DATA.parties.filter((p) => p.scope === 'estatal').length,
      autonomico: DATA.parties.filter((p) => p.scope === 'autonomico').length,
      extraparlamentario: DATA.parties.filter((p) => p.scope === 'extraparlamentario').length
    };

    const tabs = [
      { id: 'all', label: `Todos (${counts.all})` },
      { id: 'estatal', label: `Estatales (${counts.estatal})` },
      { id: 'autonomico', label: `Autonómicos (${counts.autonomico})` },
      { id: 'extraparlamentario', label: `Sin representación (${counts.extraparlamentario})` }
    ];

    container.innerHTML = tabs
      .map((tab) => {
        const isActive = state.directoryScope === tab.id;
        return `
          <button type="button" data-dir-scope="${tab.id}"
            class="px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider border transition-all ${
              isActive
                ? 'bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5] ink-shadow-sm'
                : 'bg-paper-card dark:bg-obsidian-card text-ink-soft dark:text-[#A8A296] border-[var(--rule)] hover:border-ink dark:hover:border-[#F2EEE5]'
            }">
            ${escapeHtml(tab.label)}
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('[data-dir-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.directoryScope = btn.dataset.dirScope;
        renderDirectoryView();
        refreshIcons();
      });
    });
  }

  function renderDirectoryView() {
    renderDirectoryScopeTabs();
    const listContainer = document.getElementById('directory-list');
    if (!listContainer) return;

    const normQuery = normalizeText(state.directorySearch.trim());
    const filteredParties = DATA.parties.filter((party) => {
      if (state.directoryScope !== 'all' && party.scope !== state.directoryScope) return false;
      if (!normQuery) return true;

      const inMeta =
        normalizeText(party.nombre).includes(normQuery) ||
        normalizeText(party.siglas).includes(normQuery) ||
        normalizeText(party.candidato).includes(normQuery) ||
        normalizeText(party.ideologia).includes(normQuery) ||
        normalizeText(party.lemaPrograma).includes(normQuery);

      if (inMeta) return true;
      return DATA.categories.some((cat) =>
        (party.proposals[cat.id] || []).some((p) => normalizeText(p).includes(normQuery))
      );
    });

    if (filteredParties.length === 0) {
      listContainer.innerHTML = `
        <div class="py-12 text-center">
          <p class="font-serif text-lg text-ink-soft dark:text-[#A8A296]">
            No se encontraron formaciones para <em>"${escapeHtml(state.directorySearch)}"</em>.
          </p>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = filteredParties
      .map((party) => {
        const isExpanded = state.expandedParties.has(party.id) || Boolean(normQuery);
        const isSelected = state.selectedPartyIds.includes(party.id);
        const badgeText = getContrastColor(party.color);

        const categoriesGridHtml = DATA.categories
          .map((cat, idx) => {
            const props = party.proposals[cat.id] || [];
            return `
              <div class="bg-paper dark:bg-obsidian p-4 rule-all">
                <h4 class="font-mono text-[11px] uppercase tracking-wider text-ink-soft dark:text-[#A8A296] flex items-center gap-2 mb-2.5 pb-2 rule-b">
                  <span class="text-vermilion dark:text-vermilion-dark font-semibold">${pad2(idx + 1)}</span>
                  <span>${escapeHtml(cat.name)}</span>
                </h4>
                <ul class="space-y-2 text-xs sm:text-[13.5px] text-ink/90 dark:text-[#E5E0D5] leading-relaxed">
                  ${props
                    .map(
                      (item) => `
                    <li class="flex items-start gap-2">
                      <span class="w-1.5 h-1.5 mt-1.5 shrink-0" style="background-color: ${party.color};"></span>
                      <span>${highlightText(item, state.directorySearch)}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>
            `;
          })
          .join('');

        return `
          <article class="bg-paper-card/70 dark:bg-obsidian-card/70 transition-colors">
            <button type="button"
              data-accordion-toggle="${party.id}"
              aria-expanded="${isExpanded}"
              aria-controls="accordion-body-${party.id}"
              class="w-full text-left py-4 sm:py-5 px-3 sm:px-5 flex items-center justify-between gap-4 hover:bg-paper-card dark:hover:bg-obsidian-card transition-colors">
              <div class="flex items-start sm:items-center gap-4 min-w-0">
                <span class="inline-flex items-center justify-center px-2.5 py-1 font-mono text-xs font-bold tracking-tight shrink-0"
                  style="background-color: ${party.color}; color: ${badgeText};">
                  ${escapeHtml(party.siglas)}
                </span>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 class="font-serif font-semibold text-lg sm:text-xl text-ink dark:text-[#F2EEE5]">
                      ${highlightText(party.nombre, state.directorySearch)}
                    </h3>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint dark:text-[#8E887C]">
                      ${escapeHtml(DATA.scopes[party.scope].shortLabel)}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-ink-soft dark:text-[#A8A296] mt-0.5">
                    <span>${highlightText(party.candidato, state.directorySearch)}</span>
                    <span class="mx-1.5 opacity-40">·</span>
                    <em class="font-serif italic">"${escapeHtml(party.lemaPrograma)}"</em>
                  </p>
                </div>
              </div>
              <i data-lucide="${isExpanded ? 'minus' : 'plus'}" class="w-4 h-4 text-ink-soft shrink-0"></i>
            </button>

            <div id="accordion-body-${party.id}" class="${isExpanded ? '' : 'hidden'} px-3 sm:px-5 pb-6 pt-3 rule-t bg-paper-card dark:bg-obsidian-card space-y-5">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-paper dark:bg-obsidian rule-all">
                <p class="text-xs sm:text-sm text-ink-soft dark:text-[#C5BFB3] leading-relaxed">
                  <strong class="font-mono text-[11px] uppercase tracking-wider text-ink dark:text-[#F2EEE5] mr-1.5">Perfil neutral:</strong>
                  ${highlightText(party.ideologia, state.directorySearch)}
                </p>
                <div class="flex flex-wrap items-center gap-2 shrink-0">
                  <button type="button" data-dir-compare="${party.id}"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                      isSelected
                        ? 'bg-vermilion text-white border-vermilion dark:bg-vermilion-dark dark:border-vermilion-dark'
                        : 'bg-paper-card dark:bg-obsidian-card text-ink dark:text-[#F2EEE5] border-[var(--rule)] hover:border-ink'
                    }">
                    <i data-lucide="${isSelected ? 'check' : 'plus'}" class="w-3.5 h-3.5"></i>
                    <span>${isSelected ? 'En mesa' : 'Comparar'}</span>
                  </button>
                  <a href="${escapeHtml(party.pdfUrl)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider bg-ink text-paper dark:bg-[#F2EEE5] dark:text-obsidian hover:bg-vermilion dark:hover:bg-vermilion-dark dark:hover:text-white transition-colors">
                    <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                    <span>PDF oficial</span>
                  </a>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                ${categoriesGridHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    listContainer.querySelectorAll('[data-accordion-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.accordionToggle;
        if (state.expandedParties.has(id)) {
          state.expandedParties.delete(id);
        } else {
          state.expandedParties.add(id);
        }
        renderDirectoryView();
        refreshIcons();
      });
    });

    listContainer.querySelectorAll('[data-dir-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        togglePartySelection(btn.dataset.dirCompare);
        renderDirectoryView();
        refreshIcons();
      });
    });

    listContainer.querySelectorAll('[data-pdf-placeholder]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`Enlace de referencia al PDF oficial de ${link.dataset.pdfPlaceholder} (placeholder).`);
      });
    });
  }

  // -------------------------
  // VIEW 3: AFFINITY QUIZ (10 / 20 / 30 + x2 + SKIP + BREAKDOWN)
  // -------------------------
  function updateQuizControlsUI() {
    document.querySelectorAll('.quiz-depth-btn').forEach((btn) => {
      const isActive = Number(btn.dataset.quizDepth) === state.quizDepth;
      btn.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        btn.classList.add('bg-ink', 'text-paper', 'border-ink', 'dark:bg-[#F2EEE5]', 'dark:text-obsidian', 'dark:border-[#F2EEE5]', 'ink-shadow-sm');
        btn.classList.remove('bg-paper-card', 'dark:bg-obsidian-card', 'text-ink-soft', 'dark:text-[#A8A296]', 'border-[var(--rule)]');
      } else {
        btn.classList.remove('bg-ink', 'text-paper', 'border-ink', 'dark:bg-[#F2EEE5]', 'dark:text-obsidian', 'dark:border-[#F2EEE5]', 'ink-shadow-sm');
        btn.classList.add('bg-paper-card', 'dark:bg-obsidian-card', 'text-ink-soft', 'dark:text-[#A8A296]', 'border-[var(--rule)]');
      }
    });

    document.querySelectorAll('.quiz-layout-btn').forEach((btn) => {
      const isActive = btn.dataset.quizLayout === state.quizLayout;
      btn.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        btn.classList.add('bg-ink', 'text-paper', 'dark:bg-[#F2EEE5]', 'dark:text-obsidian');
        btn.classList.remove('text-ink-soft', 'dark:text-[#A8A296]');
      } else {
        btn.classList.remove('bg-ink', 'text-paper', 'dark:bg-[#F2EEE5]', 'dark:text-obsidian');
        btn.classList.add('text-ink-soft', 'dark:text-[#A8A296]');
      }
    });
  }

  function updateQuizProgress() {
    const questions = getActiveQuizQuestions();
    const total = questions.length;
    let answeredCount = 0;
    let scoredCount = 0;
    let priorityCount = 0;

    questions.forEach((q) => {
      const ans = state.quizAnswers[q.id];
      if (ans !== undefined) {
        answeredCount++;
        if (ans !== 'skip') scoredCount++;
      }
      if (state.quizPriorities.has(q.id)) priorityCount++;
    });

    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    const textEl = document.getElementById('quiz-progress-text');
    const pctEl = document.getElementById('quiz-progress-pct');
    const barEl = document.getElementById('quiz-progress-bar');
    const prioEl = document.getElementById('quiz-priority-count');
    const submitBtn = document.getElementById('quiz-submit-btn');

    if (textEl) {
      const skippedCount = answeredCount - scoredCount;
      textEl.textContent =
        skippedCount > 0
          ? `${answeredCount} de ${total} revisadas (${skippedCount} omitidas)`
          : `${answeredCount} de ${total} respondidas`;
    }
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (prioEl) {
      if (priorityCount > 0) {
        prioEl.textContent = `★ ${priorityCount} con doble peso (x2)`;
        prioEl.classList.remove('hidden');
      } else {
        prioEl.classList.add('hidden');
      }
    }
    if (submitBtn) submitBtn.disabled = scoredCount === 0;
  }

  function renderQuestionCard(q, idx, total, isStepMode) {
    const cat = getCategoryById(q.categoryId);
    const currentAnswer = state.quizAnswers[q.id];
    const isPriority = state.quizPriorities.has(q.id);

    const options = [
      { value: 1, key: 'A', label: 'De acuerdo', activeClass: 'bg-[#1D6B4B] text-white border-[#1D6B4B]' },
      { value: 0, key: 'B', label: 'Neutral', activeClass: 'bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5]' },
      { value: -1, key: 'C', label: 'En desacuerdo', activeClass: 'bg-vermilion text-white border-vermilion dark:bg-vermilion-dark dark:border-vermilion-dark' }
    ];

    const buttonsHtml = options
      .map((opt) => {
        const isSelected = currentAnswer === opt.value;
        return `
          <button type="button"
            data-quiz-q="${q.id}"
            data-quiz-val="${opt.value}"
            aria-pressed="${isSelected}"
            class="flex-1 flex items-center justify-between gap-2 px-4 py-3 border text-sm font-semibold transition-all ${
              isSelected
                ? opt.activeClass + ' ink-shadow-sm'
                : 'bg-paper dark:bg-obsidian text-ink dark:text-[#E5E0D5] border-[var(--rule)] hover:border-ink dark:hover:border-[#F2EEE5]'
            }">
            <span>${opt.label}</span>
            <span class="font-mono text-[11px] opacity-60">${opt.key}</span>
          </button>
        `;
      })
      .join('');

    const isSkipped = currentAnswer === 'skip';

    return `
      <div class="bg-paper-card dark:bg-obsidian-card rule-all ${isStepMode ? 'p-6 sm:p-8' : 'p-5 sm:p-6'} space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 rule-b">
          <div class="flex items-center gap-2.5">
            <span class="font-mono text-xs font-semibold text-vermilion dark:text-vermilion-dark">
              ${pad2(idx + 1)} / ${pad2(total)}
            </span>
            <span class="opacity-30">·</span>
            <span class="font-mono text-[11px] uppercase tracking-wider text-ink-soft dark:text-[#A8A296]">
              ${escapeHtml(cat ? cat.name : '')}
            </span>
          </div>

          <button type="button"
            data-quiz-priority="${q.id}"
            aria-pressed="${isPriority}"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[11px] uppercase tracking-wider transition-colors ${
              isPriority
                ? 'bg-vermilion text-white border-vermilion dark:bg-vermilion-dark dark:border-vermilion-dark'
                : 'bg-paper dark:bg-obsidian text-ink-soft dark:text-[#A8A296] border-[var(--rule)] hover:border-vermilion hover:text-vermilion'
            }">
            <i data-lucide="star" class="w-3 h-3 ${isPriority ? 'fill-current' : ''}"></i>
            <span>${isPriority ? 'Prioritaria (x2)' : 'Peso x2'}</span>
          </button>
        </div>

        <p class="font-serif ${isStepMode ? 'text-xl sm:text-2xl leading-snug' : 'text-lg sm:text-xl leading-snug'} text-ink dark:text-[#F2EEE5]">
          “${escapeHtml(q.statement)}”
        </p>

        <div class="flex flex-col sm:flex-row gap-2.5">
          ${buttonsHtml}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button type="button"
            data-quiz-q="${q.id}"
            data-quiz-val="skip"
            aria-pressed="${isSkipped}"
            class="inline-flex items-center gap-1.5 font-mono text-xs underline underline-offset-4 transition-colors ${
              isSkipped
                ? 'text-vermilion dark:text-vermilion-dark font-semibold'
                : 'text-ink-faint dark:text-[#8E887C] hover:text-ink dark:hover:text-[#F2EEE5]'
            }">
            <span>${isSkipped ? 'Omitida (no cuenta en el cálculo)' : 'Omitir / Sin opinión'}</span>
          </button>

          ${
            isStepMode
              ? `<div class="flex items-center gap-2">
                  <button type="button" id="quiz-prev-btn" ${idx === 0 ? 'disabled' : ''}
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rule-all font-mono text-xs uppercase tracking-wider disabled:opacity-35 hover:bg-paper-muted dark:hover:bg-obsidian-muted transition-colors">
                    <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
                    <span>Anterior</span>
                  </button>
                  <button type="button" id="quiz-next-btn" ${idx >= total - 1 ? 'disabled' : ''}
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rule-all font-mono text-xs uppercase tracking-wider disabled:opacity-35 hover:bg-paper-muted dark:hover:bg-obsidian-muted transition-colors">
                    <span>Siguiente</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                  </button>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderQuizView() {
    updateQuizControlsUI();
    const container = document.getElementById('quiz-questions-container');
    if (!container) return;

    const questions = getActiveQuizQuestions();
    if (state.quizCurrentIndex >= questions.length) {
      state.quizCurrentIndex = questions.length - 1;
    }

    if (state.quizLayout === 'step') {
      const q = questions[state.quizCurrentIndex];
      const dotsHtml = questions
        .map((item, i) => {
          const ans = state.quizAnswers[item.id];
          const isCurrent = i === state.quizCurrentIndex;
          const isPrio = state.quizPriorities.has(item.id);
          let bg = 'bg-paper-muted dark:bg-obsidian-muted text-ink-faint';
          if (ans === 'skip') bg = 'bg-paper-muted/60 dark:bg-obsidian-muted/60 text-ink-faint line-through';
          else if (ans !== undefined) bg = 'bg-ink text-paper dark:bg-[#F2EEE5] dark:text-obsidian';
          if (isCurrent) bg = 'bg-vermilion text-white dark:bg-vermilion-dark';
          return `
            <button type="button" data-quiz-jump="${i}" title="Ir a pregunta ${i + 1}"
              class="w-7 h-7 font-mono text-[11px] font-semibold flex items-center justify-center transition-colors relative ${bg}">
              ${i + 1}
              ${isPrio ? '<span class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400"></span>' : ''}
            </button>
          `;
        })
        .join('');

      container.innerHTML = `
        <div class="flex flex-wrap gap-1 mb-3">${dotsHtml}</div>
        ${renderQuestionCard(q, state.quizCurrentIndex, questions.length, true)}
      `;

      container.querySelectorAll('[data-quiz-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.quizCurrentIndex = Number(btn.dataset.quizJump);
          renderQuizView();
          refreshIcons();
        });
      });

      document.getElementById('quiz-prev-btn')?.addEventListener('click', () => {
        if (state.quizCurrentIndex > 0) {
          state.quizCurrentIndex--;
          renderQuizView();
          refreshIcons();
        }
      });

      document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
        if (state.quizCurrentIndex < questions.length - 1) {
          state.quizCurrentIndex++;
          renderQuizView();
          refreshIcons();
        }
      });
    } else {
      container.innerHTML = questions
        .map((q, idx) => renderQuestionCard(q, idx, questions.length, false))
        .join('');
    }

    container.querySelectorAll('[data-quiz-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.quizQ;
        const rawVal = btn.dataset.quizVal;
        state.quizAnswers[qId] = rawVal === 'skip' ? 'skip' : Number(rawVal);

        // In step mode, gently advance to next unanswered question
        if (state.quizLayout === 'step' && state.quizCurrentIndex < questions.length - 1) {
          state.quizCurrentIndex++;
        }

        renderQuizView();
        if (state.quizSubmitted) {
          renderQuizResults();
        }
        refreshIcons();
      });
    });

    container.querySelectorAll('[data-quiz-priority]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.quizPriority;
        if (state.quizPriorities.has(qId)) {
          state.quizPriorities.delete(qId);
        } else {
          state.quizPriorities.add(qId);
        }
        renderQuizView();
        if (state.quizSubmitted) {
          renderQuizResults();
        }
        refreshIcons();
      });
    });

    updateQuizProgress();
    if (state.quizSubmitted) {
      renderQuizResults();
    }
  }

  function calculateAffinityScores() {
    const activeQuestions = getActiveQuizQuestions().filter((q) => {
      const a = state.quizAnswers[q.id];
      return a !== undefined && a !== 'skip';
    });

    if (activeQuestions.length === 0) return { scores: [], scoredQuestions: [] };

    const scores = DATA.parties
      .map((party) => {
        let sum = 0;
        let maxPossible = 0;
        const breakdown = [];

        activeQuestions.forEach((question) => {
          const userVal = state.quizAnswers[question.id];
          const partyVal = question.positions[party.id] ?? 0;
          const weight = state.quizPriorities.has(question.id) ? 2 : 1;
          const rawScore = 2 - Math.abs(userVal - partyVal); // 2 exact, 1 partial, 0 opposite

          sum += rawScore * weight;
          maxPossible += 2 * weight;

          breakdown.push({
            question,
            userVal,
            partyVal,
            weight,
            status: rawScore === 2 ? 'match' : rawScore === 1 ? 'partial' : 'diff'
          });
        });

        const percentage = maxPossible > 0 ? Math.round((sum / maxPossible) * 100) : 0;
        return { party, percentage, breakdown };
      })
      .sort((a, b) => b.percentage - a.percentage);

    return { scores, scoredQuestions: activeQuestions };
  }

  function renderQuizResults() {
    const container = document.getElementById('quiz-results-container');
    if (!container) return;

    const { scores: allScores, scoredQuestions } = calculateAffinityScores();
    if (allScores.length === 0) {
      container.classList.add('hidden');
      return;
    }

    container.classList.remove('hidden');

    const filteredScores =
      state.quizResultScope === 'all'
        ? allScores
        : allScores.filter((item) => item.party.scope === state.quizResultScope);

    const top4Ids = filteredScores.slice(0, 4).map((s) => s.party.id);

    const scopeTabs = [
      { id: 'all', label: 'Todos (18)' },
      { id: 'estatal', label: 'Estatales (5)' },
      { id: 'autonomico', label: 'Autonómicos (7)' },
      { id: 'extraparlamentario', label: 'Sin escaño (6)' }
    ];

    const scopeTabsHtml = scopeTabs
      .map((t) => {
        const active = state.quizResultScope === t.id;
        return `
          <button type="button" data-quiz-scope="${t.id}"
            class="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
              active
                ? 'bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5]'
                : 'bg-paper dark:bg-obsidian text-ink-soft dark:text-[#A8A296] border-[var(--rule)] hover:border-ink'
            }">
            ${escapeHtml(t.label)}
          </button>
        `;
      })
      .join('');

    const rowsHtml = filteredScores
      .map(({ party, percentage, breakdown }) => {
        const badgeText = getContrastColor(party.color);
        const isOpen = state.quizExpandedResultParties.has(party.id);

        const matchesCount = breakdown.filter((b) => b.status === 'match').length;
        const partialsCount = breakdown.filter((b) => b.status === 'partial').length;
        const diffsCount = breakdown.filter((b) => b.status === 'diff').length;

        const breakdownHtml = isOpen
          ? `<div class="mt-4 pt-4 rule-t space-y-2.5">
              <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ink-soft dark:text-[#A8A296] pb-1">
                <span class="text-[#1D6B4B] dark:text-emerald-400 font-semibold">● ${matchesCount} coincidencias</span>
                <span>● ${partialsCount} matices</span>
                <span class="text-vermilion dark:text-vermilion-dark font-semibold">● ${diffsCount} discrepancias</span>
              </div>
              <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
                ${breakdown
                  .map((item) => {
                    const cat = getCategoryById(item.question.categoryId);
                    const statusBadge =
                      item.status === 'match'
                        ? '<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 bg-[#1D6B4B]/15 text-[#1D6B4B] dark:text-emerald-400 font-semibold">Coincide</span>'
                        : item.status === 'partial'
                        ? '<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 bg-paper-muted dark:bg-obsidian-muted text-ink-soft dark:text-[#A8A296]">Matiz</span>'
                        : '<span class="font-mono text-[10px] uppercase px-1.5 py-0.5 bg-vermilion/15 text-vermilion dark:text-vermilion-dark font-semibold">Discrepa</span>';
                    const sampleProp = (party.proposals[item.question.categoryId] || [])[0] || '';
                    return `
                      <div class="p-3 bg-paper dark:bg-obsidian rule-all text-xs space-y-1.5">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                            ${escapeHtml(cat ? cat.shortName : '')}${item.weight === 2 ? ' · ★ x2' : ''}
                          </span>
                          ${statusBadge}
                        </div>
                        <p class="text-ink dark:text-[#F2EEE5] font-medium leading-snug">
                          ${escapeHtml(item.question.statement)}
                        </p>
                        <div class="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-soft dark:text-[#A8A296]">
                          <span>Tú: <strong class="text-ink dark:text-[#F2EEE5]">${positionLabel(item.userVal)}</strong></span>
                          <span>${escapeHtml(party.siglas)}: <strong class="text-ink dark:text-[#F2EEE5]">${positionLabel(item.partyVal)}</strong></span>
                        </div>
                        ${
                          sampleProp
                            ? `<p class="text-[11px] text-ink-soft dark:text-[#A8A296] pt-1 border-t border-[var(--rule)] italic">
                                Programa ${escapeHtml(party.siglas)}: ${escapeHtml(sampleProp)}
                              </p>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>`
          : '';

        return `
          <div class="p-4 sm:p-5 bg-paper-card dark:bg-obsidian-card rule-all">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <span class="inline-flex items-center px-2 py-0.5 font-mono text-xs font-bold shrink-0"
                  style="background-color: ${party.color}; color: ${badgeText};">
                  ${escapeHtml(party.siglas)}
                </span>
                <div class="min-w-0">
                  <p class="font-serif font-semibold text-base text-ink dark:text-[#F2EEE5] truncate">${escapeHtml(party.nombre)}</p>
                  <p class="font-mono text-[11px] text-ink-faint dark:text-[#8E887C] truncate">
                    ${escapeHtml(DATA.scopes[party.scope].shortLabel)} · ${escapeHtml(party.candidato)}
                  </p>
                </div>
              </div>
              <span class="font-serif font-bold text-2xl leading-none text-ink dark:text-[#F2EEE5] shrink-0">
                ${percentage}<span class="text-sm font-mono opacity-60">%</span>
              </span>
            </div>

            <div class="w-full h-1.5 bg-paper-muted dark:bg-obsidian-muted mt-3.5 overflow-hidden">
              <div class="h-full transition-all duration-500" style="width: ${percentage}%; background-color: ${party.color};"></div>
            </div>

            <div class="mt-3 flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-ink-faint">
                ${matchesCount}/${breakdown.length} plenas
              </span>
              <button type="button" data-result-breakdown="${party.id}"
                aria-expanded="${isOpen}"
                class="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-vermilion dark:text-vermilion-dark hover:underline underline-offset-4 font-semibold">
                <span>${isOpen ? 'Ocultar desglose' : 'Ver desglose'}</span>
                <i data-lucide="${isOpen ? 'chevron-up' : 'chevron-down'}" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            ${breakdownHtml}
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="space-y-5 pt-4 rule-strong-b pb-2">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="space-y-1">
            <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion dark:text-vermilion-dark font-semibold">
              Cálculo transparente · Modo ${state.quizDepth} preguntas
            </p>
            <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-ink dark:text-[#F2EEE5]">
              Coincidencia programática orientativa
            </h3>
            <p class="text-xs sm:text-sm text-ink-soft dark:text-[#A8A296]">
              Calculado sobre ${scoredQuestions.length} afirmaciones respondidas. Pulsa <strong>Ver desglose</strong> en cualquier partido para revisar cada punto.
            </p>
          </div>
          ${
            top4Ids.length >= 2
              ? `<button type="button" id="compare-top-matches-btn"
                  class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-vermilion hover:bg-ink text-white dark:bg-vermilion-dark dark:hover:bg-[#F2EEE5] dark:hover:text-obsidian font-mono text-xs uppercase tracking-wider font-semibold transition-colors shrink-0 ink-shadow-sm">
                  <i data-lucide="columns-3" class="w-4 h-4"></i>
                  <span>Llevar top ${top4Ids.length} al comparador</span>
                </button>`
              : ''
          }
        </div>

        <div class="flex flex-wrap gap-2">${scopeTabsHtml}</div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${rowsHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-quiz-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizResultScope = btn.dataset.quizScope;
        renderQuizResults();
        refreshIcons();
      });
    });

    container.querySelectorAll('[data-result-breakdown]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.resultBreakdown;
        if (state.quizExpandedResultParties.has(pid)) {
          state.quizExpandedResultParties.delete(pid);
        } else {
          state.quizExpandedResultParties.add(pid);
        }
        renderQuizResults();
        refreshIcons();
      });
    });

    const compareTopBtn = document.getElementById('compare-top-matches-btn');
    if (compareTopBtn) {
      compareTopBtn.addEventListener('click', () => {
        state.selectedPartyIds = top4Ids;
        state.activeCategoryId = 'all';
        setView('compare');
        showToast('Formaciones cargadas en la mesa de comparación.');
      });
    }
  }

  // -------------------------
  // VIEW 5: POLLS & MONTE CARLO PROBABILISTIC INFERENCE
  // -------------------------
  function randn() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function runMonteCarloSimulation(iterations = 10000) {
    const pd = DATA.pollsData;
    if (!pd || !pd.modelParties) return null;

    const parties = pd.modelParties;
    const cisWeight = state.pollsIncludeCis ? 0.15 : 0.0; // Bayesian inverse-variance weight for CIS
    const sigma = state.pollsSigma;

    const seatSamples = {};
    const meanVotes = {};
    parties.forEach((p) => {
      seatSamples[p.id] = new Int16Array(iterations);
      meanVotes[p.id] = p.meanVotePriv * (1 - cisWeight) + p.meanVoteCis * cisWeight;
    });

    let rightAbsCount = 0;
    let progAbsCount = 0;
    let deadlockCount = 0;
    let ppFirstCount = 0;
    let psoeFirstCount = 0;

    for (let i = 0; i < iterations; i++) {
      // Correlated national polling error (right vs. progressive bloc)
      const blocSwing = randn() * sigma;
      // Within-right transfer (PP <-> Vox) & within-left transfer (PSOE <-> FA)
      const rightInternal = randn() * (sigma * 0.45);
      const leftInternal = randn() * (sigma * 0.40);

      const rawSeats = [];
      let rawTotal = 0;

      for (let j = 0; j < parties.length; j++) {
        const p = parties[j];
        const voteDeltaFromPriv = meanVotes[p.id] - p.meanVotePriv;
        let partyVoteSwing = voteDeltaFromPriv;

        if (p.id === 'pp') partyVoteSwing += blocSwing * 0.65 + rightInternal;
        else if (p.id === 'vox') partyVoteSwing += blocSwing * 0.35 - rightInternal;
        else if (p.id === 'psoe') partyVoteSwing += -blocSwing * 0.72 + leftInternal;
        else if (p.id === 'frente-amplio') partyVoteSwing += -blocSwing * 0.22 - leftInternal * 0.75;
        else if (p.bloc === 'progresista') partyVoteSwing += -blocSwing * 0.04 + randn() * 0.35;
        else if (p.bloc === 'derecha') partyVoteSwing += blocSwing * 0.04 + randn() * 0.35;
        else partyVoteSwing += randn() * 0.3;

        const expectedSeats = p.baseSeats + partyVoteSwing * p.elasticity + randn() * (p.seatSd * 0.55);
        const clamped = Math.max(0, expectedSeats);
        rawSeats.push(clamped);
        rawTotal += clamped;
      }

      // Normalize to exactly 350 seats using largest remainder
      const scale = rawTotal > 0 ? 350 / rawTotal : 1;
      const floored = rawSeats.map((s) => Math.floor(s * scale));
      let sumFloor = floored.reduce((a, b) => a + b, 0);
      const remainders = rawSeats
        .map((s, idx) => ({ idx, rem: s * scale - floored[idx] }))
        .sort((a, b) => b.rem - a.rem);

      let k = 0;
      while (sumFloor < 350 && k < remainders.length) {
        floored[remainders[k].idx]++;
        sumFloor++;
        k++;
      }

      let rightSeats = 0;
      let progSeats = 0;
      let ppS = 0;
      let psoeS = 0;

      for (let j = 0; j < parties.length; j++) {
        const p = parties[j];
        const s = floored[j];
        seatSamples[p.id][i] = s;
        if (p.id === 'pp') ppS = s;
        if (p.id === 'psoe') psoeS = s;
        if (p.id === 'pp' || p.id === 'vox') rightSeats += s;
        if (p.bloc === 'progresista') progSeats += s;
      }

      if (ppS > psoeS) ppFirstCount++;
      else if (psoeS > ppS) psoeFirstCount++;

      if (rightSeats >= 176) rightAbsCount++;
      else if (progSeats >= 176) progAbsCount++;
      else deadlockCount++;
    }

    const partyStats = parties.map((p) => {
      const arr = Array.from(seatSamples[p.id]).sort((a, b) => a - b);
      const p10 = arr[Math.floor(iterations * 0.1)];
      const median = arr[Math.floor(iterations * 0.5)];
      const p90 = arr[Math.floor(iterations * 0.9)];
      const mean = Math.round(arr.reduce((a, b) => a + b, 0) / iterations);
      return {
        ...p,
        meanVote: meanVotes[p.id],
        meanSeats: mean,
        medianSeats: median,
        p10,
        p90
      };
    });

    // Adjust medianSeats slightly for SVG hemicycle to sum to exact 350
    const hemicycleCounts = partyStats.map((p) => p.meanSeats);
    let hSum = hemicycleCounts.reduce((a, b) => a + b, 0);
    if (hSum !== 350 && partyStats.length > 0) {
      hemicycleCounts[0] += 350 - hSum;
    }

    return {
      iterations,
      probRightAbs: Math.round((rightAbsCount / iterations) * 100),
      probProgAbs: Math.round((progAbsCount / iterations) * 100),
      probDeadlock: Math.round((deadlockCount / iterations) * 100),
      probPpFirst: Math.round((ppFirstCount / iterations) * 100),
      probPsoeFirst: Math.round((psoeFirstCount / iterations) * 100),
      partyStats: partyStats.map((p, i) => ({ ...p, displaySeats: Math.max(0, hemicycleCounts[i]) }))
    };
  }

  function buildHemicycleSvg(partyStats) {
    // Order left -> right for parliamentary hemicycle
    const order = ['podemos', 'eh-bildu', 'erc', 'bng', 'compromis', 'frente-amplio', 'psoe', 'pnv', 'cca', 'otros', 'junts', 'pp', 'salf', 'vox'];
    const ordered = [];
    order.forEach((id) => {
      const found = partyStats.find((p) => p.id === id);
      if (found && found.displaySeats > 0) ordered.push(found);
    });

    const seatColors = [];
    ordered.forEach((p) => {
      for (let i = 0; i < p.displaySeats; i++) seatColors.push({ color: p.color, siglas: p.siglas });
    });

    // 9 concentric rows totaling 350 seats
    const rows = [24, 28, 32, 36, 40, 44, 48, 48, 50]; // sum = 350
    const cx = 260;
    const cy = 248;
    const coords = [];

    rows.forEach((count, rIdx) => {
      const radius = 84 + rIdx * 18.5;
      for (let i = 0; i < count; i++) {
        const angle = Math.PI - (count === 1 ? 0.5 : i / (count - 1)) * Math.PI;
        coords.push({
          angle,
          x: cx + radius * Math.cos(angle),
          y: cy - radius * Math.sin(angle)
        });
      }
    });

    // Sort by angle descending (left PI -> right 0) so wedges are clean
    coords.sort((a, b) => b.angle - a.angle);

    const dots = coords
      .map((pt, idx) => {
        const seat = seatColors[idx] || { color: '#8A8479', siglas: '' };
        return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4.3" fill="${seat.color}"><title>${escapeHtml(seat.siglas)}</title></circle>`;
      })
      .join('');

    return `
      <svg viewBox="0 0 520 270" class="w-full max-w-xl mx-auto" role="img" aria-label="Hemiciclo esperado de 350 escaños">
        ${dots}
        <line x1="260" y1="12" x2="260" y2="174" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="4 4" stroke-width="1.2" />
        <text x="260" y="218" text-anchor="middle" class="fill-current" style="font-family: 'Fraunces', serif; font-size: 26px; font-weight: 700;">350</text>
        <text x="260" y="238" text-anchor="middle" class="fill-current opacity-60" style="font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.1em;">MAYORÍA ABSOLUTA: 176</text>
      </svg>
    `;
  }

  function renderPollsView() {
    const pd = DATA.pollsData;
    if (!pd) return;

    // Update control UI
    const cisBtn = document.getElementById('polls-cis-toggle');
    if (cisBtn) {
      cisBtn.setAttribute('aria-pressed', String(state.pollsIncludeCis));
      cisBtn.textContent = state.pollsIncludeCis ? 'Incluido' : 'Excluido';
      if (state.pollsIncludeCis) {
        cisBtn.className = 'px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold border shrink-0 transition-colors bg-ink text-paper border-ink dark:bg-[#F2EEE5] dark:text-obsidian dark:border-[#F2EEE5]';
      } else {
        cisBtn.className = 'px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold border shrink-0 transition-colors bg-paper dark:bg-obsidian text-ink-soft dark:text-[#A8A296] border-[var(--rule)]';
      }
    }

    const sigmaLabel = document.getElementById('polls-sigma-label');
    if (sigmaLabel) {
      const desc = state.pollsSigma <= 1.6 ? 'Baja' : state.pollsSigma <= 2.6 ? 'Histórico España' : 'Alta volatilidad';
      sigmaLabel.textContent = `±${state.pollsSigma.toFixed(1).replace('.', ',')}% (${desc})`;
    }

    const sim = runMonteCarloSimulation(10000);
    const infEl = document.getElementById('polls-inference-container');
    if (infEl && sim) {
      const ppStat = sim.partyStats.find((p) => p.id === 'pp');
      const voxStat = sim.partyStats.find((p) => p.id === 'vox');
      const psoeStat = sim.partyStats.find((p) => p.id === 'psoe');
      const rightSum = (ppStat?.displaySeats || 0) + (voxStat?.displaySeats || 0);
      const progSum = sim.partyStats
        .filter((p) => p.bloc === 'progresista')
        .reduce((acc, p) => acc + p.displaySeats, 0);

      const partyBarsHtml = sim.partyStats
        .filter((p) => p.displaySeats > 0 || p.meanVote >= 1.0)
        .sort((a, b) => b.displaySeats - a.displaySeats)
        .map((p) => {
          const badgeText = getContrastColor(p.color);
          const pctWidth = Math.min(100, Math.round((p.displaySeats / 160) * 100));
          return `
            <div class="py-2.5 flex items-center justify-between gap-3 rule-b last:border-b-0">
              <div class="flex items-center gap-2.5 w-36 shrink-0">
                <span class="px-2 py-0.5 font-mono text-[11px] font-bold shrink-0" style="background-color: ${p.color}; color: ${badgeText};">
                  ${escapeHtml(p.siglas)}
                </span>
                <span class="font-mono text-[11px] text-ink-faint">${p.meanVote.toFixed(1).replace('.', ',')}%</span>
              </div>
              <div class="flex-1 hidden sm:block">
                <div class="w-full h-2 bg-paper-muted dark:bg-obsidian-muted overflow-hidden">
                  <div class="h-full" style="width: ${pctWidth}%; background-color: ${p.color};"></div>
                </div>
              </div>
              <div class="text-right shrink-0 w-32">
                <span class="font-serif font-bold text-base text-ink dark:text-[#F2EEE5]">${p.displaySeats}</span>
                <span class="font-mono text-[11px] text-ink-faint ml-1">(${p.p10}–${p.p90})</span>
              </div>
            </div>
          `;
        })
        .join('');

      infEl.innerHTML = `
        <!-- Scenario Probability Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-paper-card dark:bg-obsidian-card rule-all p-5 space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">Escenario A · Mayoría absoluta</span>
            <p class="font-serif font-bold text-4xl text-ink dark:text-[#F2EEE5]">${sim.probRightAbs}<span class="text-xl font-mono opacity-60">%</span></p>
            <p class="text-sm font-semibold text-ink dark:text-[#F2EEE5]">Bloque PP + Vox ≥ 176 escaños</p>
            <p class="text-xs text-ink-soft dark:text-[#A8A296]">Media esperada: <strong>${rightSum} escaños</strong>. Es el escenario con mayor densidad de probabilidad en las simulaciones.</p>
          </div>

          <div class="bg-paper-card dark:bg-obsidian-card rule-all p-5 space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">Escenario B · Bloque plurinacional</span>
            <p class="font-serif font-bold text-4xl text-ink dark:text-[#F2EEE5]">${sim.probProgAbs}<span class="text-xl font-mono opacity-60">%</span></p>
            <p class="text-sm font-semibold text-ink dark:text-[#F2EEE5]">PSOE + FA + socios ≥ 176 escaños</p>
            <p class="text-xs text-ink-soft dark:text-[#A8A296]">Media esperada (sin Junts): <strong>${progSum} escaños</strong>. Requiere movilización alta o error demoscópico a favor de la izquierda.</p>
          </div>

          <div class="bg-paper-card dark:bg-obsidian-card rule-all p-5 space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">Escenario C · Congreso fragmentado</span>
            <p class="font-serif font-bold text-4xl text-ink dark:text-[#F2EEE5]">${sim.probDeadlock}<span class="text-xl font-mono opacity-60">%</span></p>
            <p class="text-sm font-semibold text-ink dark:text-[#F2EEE5]">Sin mayoría directa (bisagra / bloqueo)</p>
            <p class="text-xs text-ink-soft dark:text-[#A8A296]">Ningún bloque alcanza 176 sin Junts/CCa o abstenciones. 1ª fuerza: <strong>PP ${sim.probPpFirst}%</strong> vs. <strong>PSOE ${sim.probPsoeFirst}%</strong>.</p>
          </div>
        </div>

        <!-- Hemicycle + Seat Distribution -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-6 bg-paper-card dark:bg-obsidian-card rule-all p-5 sm:p-6 space-y-4">
            <div class="flex items-baseline justify-between gap-2 pb-2 rule-b">
              <h3 class="font-serif text-xl font-semibold text-ink dark:text-[#F2EEE5]">Hemiciclo esperado (media Monte Carlo)</h3>
              <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">350 escaños</span>
            </div>
            ${buildHemicycleSvg(sim.partyStats)}
            <p class="text-xs text-ink-soft dark:text-[#A8A296] text-center">
              PP (${ppStat?.displaySeats}) · PSOE (${psoeStat?.displaySeats}) · Vox (${voxStat?.displaySeats}) · Mayoría absoluta marcada en el eje central (176).
            </p>
          </div>

          <div class="lg:col-span-6 bg-paper-card dark:bg-obsidian-card rule-all p-5 sm:p-6">
            <div class="flex items-baseline justify-between gap-2 pb-2 mb-1 rule-b">
              <h3 class="font-serif text-xl font-semibold text-ink dark:text-[#F2EEE5]">Reparto esperado y horquilla (80%)</h3>
              <span class="font-mono text-[10px] uppercase tracking-wider text-ink-faint">Media (P10–P90)</span>
            </div>
            <div>${partyBarsHtml}</div>
          </div>
        </div>
      `;
    }

    // Render Polls Table
    const tableEl = document.getElementById('polls-table-container');
    if (tableEl) {
      const rows = pd.pollsters
        .map((poll) => {
          const rowClass = poll.isAggregate
            ? 'bg-paper-muted/50 dark:bg-obsidian-muted/50 font-semibold'
            : poll.isCis
            ? 'bg-vermilion/[0.05] dark:bg-vermilion-dark/[0.08]'
            : '';
          return `
            <tr class="rule-b last:border-b-0 ${rowClass}">
              <td class="p-3.5 align-top">
                <div class="font-semibold text-ink dark:text-[#F2EEE5]">${escapeHtml(poll.name)}</div>
                <div class="font-mono text-[11px] text-ink-faint">${escapeHtml(poll.media)} · ${escapeHtml(poll.date)}</div>
              </td>
              <td class="p-3.5 text-right font-mono text-xs align-top">
                <div class="font-bold text-[#0055A5] dark:text-blue-400">${poll.votes.pp.toFixed(1).replace('.', ',')}%</div>
                <div class="text-[11px] text-ink-soft dark:text-[#A8A296]">${escapeHtml(poll.seats.pp)}</div>
              </td>
              <td class="p-3.5 text-right font-mono text-xs align-top">
                <div class="font-bold text-[#E30613] dark:text-red-400">${poll.votes.psoe.toFixed(1).replace('.', ',')}%</div>
                <div class="text-[11px] text-ink-soft dark:text-[#A8A296]">${escapeHtml(poll.seats.psoe)}</div>
              </td>
              <td class="p-3.5 text-right font-mono text-xs align-top">
                <div class="font-bold text-[#4a9316] dark:text-lime-400">${poll.votes.vox.toFixed(1).replace('.', ',')}%</div>
                <div class="text-[11px] text-ink-soft dark:text-[#A8A296]">${escapeHtml(poll.seats.vox)}</div>
              </td>
              <td class="p-3.5 text-right font-mono text-xs align-top">
                <div class="font-bold text-[#E51C55] dark:text-pink-400">${poll.votes['frente-amplio'].toFixed(1).replace('.', ',')}%</div>
                <div class="text-[11px] text-ink-soft dark:text-[#A8A296]">${escapeHtml(poll.seats['frente-amplio'])}</div>
              </td>
              <td class="p-3.5 text-xs text-ink-soft dark:text-[#A8A296] align-top max-w-xs">
                ${escapeHtml(poll.note)}
              </td>
            </tr>
          `;
        })
        .join('');

      tableEl.innerHTML = `
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="rule-strong-b font-mono text-[11px] uppercase tracking-wider text-ink-faint bg-paper dark:bg-obsidian">
              <th class="p-3.5">Encuestadora / Medio</th>
              <th class="p-3.5 text-right">PP</th>
              <th class="p-3.5 text-right">PSOE</th>
              <th class="p-3.5 text-right">Vox</th>
              <th class="p-3.5 text-right">Frente Amplio</th>
              <th class="p-3.5">Lectura clave</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }
  }

  // -------------------------
  // Event Bindings & Init
  // -------------------------
  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => setView(tab.dataset.view));
    });

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.preset];
        if (preset) {
          state.selectedPartyIds = [...preset];
          renderCompareView();
          refreshIcons();
        }
      });
    });

    const searchInput = document.getElementById('compare-search');
    const clearSearchBtn = document.getElementById('clear-compare-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.compareSearch = e.target.value;
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle('hidden', !state.compareSearch.trim());
        }
        renderCompareView();
        refreshIcons();
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        state.compareSearch = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearSearchBtn.classList.add('hidden');
        renderCompareView();
        refreshIcons();
      });
    }

    document.querySelectorAll('.kw-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const kw = pill.dataset.keyword;
        state.compareSearch = kw;
        if (searchInput) searchInput.value = kw;
        if (clearSearchBtn) clearSearchBtn.classList.remove('hidden');
        renderCompareView();
        refreshIcons();
      });
    });

    const dirSearch = document.getElementById('directory-search');
    if (dirSearch) {
      dirSearch.addEventListener('input', (e) => {
        state.directorySearch = e.target.value;
        renderDirectoryView();
        refreshIcons();
      });
    }

    // Global Topic Tracker events
    const trackerInput = document.getElementById('tracker-search');
    const clearTrackerBtn = document.getElementById('clear-tracker-search');
    if (trackerInput) {
      trackerInput.addEventListener('input', (e) => {
        state.trackerQuery = e.target.value;
        renderTrackerView();
        refreshIcons();
      });
    }
    if (clearTrackerBtn) {
      clearTrackerBtn.addEventListener('click', () => {
        state.trackerQuery = '';
        if (trackerInput) {
          trackerInput.value = '';
          trackerInput.focus();
        }
        renderTrackerView();
        refreshIcons();
      });
    }
    document.querySelectorAll('.tracker-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.trackerQuery = pill.dataset.trackerTopic;
        if (trackerInput) trackerInput.value = state.trackerQuery;
        renderTrackerView();
        refreshIcons();
      });
    });

    // PDF Indexer inputs
    document.getElementById('pdf-folder-input')?.addEventListener('change', (e) => {
      indexPdfFileList(e.target.files);
      e.target.value = '';
    });
    document.getElementById('pdf-files-input')?.addEventListener('change', (e) => {
      indexPdfFileList(e.target.files);
      e.target.value = '';
    });
    document.getElementById('pdf-export-index-btn')?.addEventListener('click', () => {
      exportFulltextIndexJs();
    });
    document.getElementById('pdf-clear-cache-btn')?.addEventListener('click', async () => {
      await clearCachedPdfs();
      renderTrackerView();
      refreshIcons();
      showToast('Índice local de PDFs vaciado.');
    });

    // Quiz depth selector (10 / 20 / 30)
    document.querySelectorAll('.quiz-depth-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDepth = Number(btn.dataset.quizDepth);
        if (nextDepth !== state.quizDepth) {
          state.quizDepth = nextDepth;
          const activeQs = getActiveQuizQuestions();
          if (state.quizCurrentIndex >= activeQs.length) {
            state.quizCurrentIndex = 0;
          }
          renderQuizView();
          refreshIcons();
          showToast(`Test ajustado a ${nextDepth} preguntas (tus respuestas previas se conservan).`);
        }
      });
    });

    // Quiz layout selector (step / list)
    document.querySelectorAll('.quiz-layout-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizLayout = btn.dataset.quizLayout;
        renderQuizView();
        refreshIcons();
      });
    });

    const quizSubmitBtn = document.getElementById('quiz-submit-btn');
    if (quizSubmitBtn) {
      quizSubmitBtn.addEventListener('click', () => {
        state.quizSubmitted = true;
        renderQuizResults();
        refreshIcons();
        document.getElementById('quiz-results-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const quizResetBtn = document.getElementById('quiz-reset-btn');
    if (quizResetBtn) {
      quizResetBtn.addEventListener('click', () => {
        state.quizAnswers = {};
        state.quizPriorities.clear();
        state.quizExpandedResultParties.clear();
        state.quizCurrentIndex = 0;
        state.quizSubmitted = false;
        state.quizResultScope = 'all';
        document.getElementById('quiz-results-container')?.classList.add('hidden');
        renderQuizView();
        refreshIcons();
        showToast('Test reiniciado.');
      });
    }

    // Polls & Monte Carlo controls
    document.getElementById('polls-cis-toggle')?.addEventListener('click', () => {
      state.pollsIncludeCis = !state.pollsIncludeCis;
      renderPollsView();
      refreshIcons();
    });

    document.getElementById('polls-sigma-slider')?.addEventListener('input', (e) => {
      state.pollsSigma = Number(e.target.value);
      renderPollsView();
      refreshIcons();
    });

    document.getElementById('polls-rerun-btn')?.addEventListener('click', () => {
      renderPollsView();
      refreshIcons();
      showToast('10.000 nuevas simulaciones Monte Carlo completadas.');
    });

    // Page Reader Modal controls
    document.getElementById('reader-close-btn')?.addEventListener('click', closePageReader);
    document.getElementById('page-reader-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'page-reader-modal') closePageReader();
    });
    document.getElementById('reader-prev-page')?.addEventListener('click', () => {
      if (readerState.partyId && readerState.pageNum > 1) {
        openPageReader(readerState.partyId, readerState.pageNum - 1, readerState.terms);
      }
    });
    document.getElementById('reader-next-page')?.addEventListener('click', () => {
      const doc = readerState.partyId ? pdfIndexCache.get(readerState.partyId) : null;
      if (doc && readerState.pageNum < doc.pageCount) {
        openPageReader(readerState.partyId, readerState.pageNum + 1, readerState.terms);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePageReader();
    });
  }

  async function init() {
    initTheme();
    await loadCachedPdfs();
    bindEvents();
    setView('compare');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
