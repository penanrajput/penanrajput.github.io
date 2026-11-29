const SUBJECT_ORDER = [
  { key: 'All', label: 'All Subjects', emoji: '📚' },
  { key: 'Java & Backend Development', label: 'Java & Backend Development', emoji: '☕' },
  { key: 'Data Structures & Algorithms', label: 'Data Structures & Algorithms', emoji: '⚡' },
  { key: 'High Level System Design', label: 'High Level System Design', emoji: '🌐' },
  { key: 'Low Level Design & Patterns', label: 'Low Level Design & Patterns', emoji: '🏗️' },
  { key: 'System Design Case Studies', label: 'System Design Case Studies', emoji: '🏢' },
  { key: 'Resume & Other', label: 'Resume & Other', emoji: '📄' }
];

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getDaysElapsed(dateStr) {
  if (!dateStr) return null;
  const last = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(last.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = today - last;
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

function formatElapsedPill(days) {
  if (days === null) return 'Never';
  if (days === 0) return 'Today';
  if (days === 1) return '1 d ago';
  return `${days} d ago`;
}

function getMasteryClass(mastery) {
  switch (mastery) {
    case 'Solid': return 'mastery-solid';
    case 'Learning': return 'mastery-learning';
    case 'Needs Revision': return 'mastery-revision';
    default: return 'mastery-backlog';
  }
}

function getRiskBadge(concept, isRightCol = false) {
  if (isRightCol) {
    const streakText = concept.reviewCount >= 3 ? `🔥 Active Recall • ${concept.reviewCount}x` : '🔥 Active Recall';
    return `<span class="risk-badge risk-streak">${streakText}</span>`;
  }
  const days = getDaysElapsed(concept.lastReviewed);
  if (concept.reviewCount === 0 || days === null) {
    return `<span class="risk-badge risk-backlog">⏳ Unreviewed Backlog</span>`;
  }
  if (days > 14) {
    return `<span class="risk-badge risk-high">⚡ High Forgetting Risk</span>`;
  }
  if (days >= 7) {
    return `<span class="risk-badge risk-soon">⚠️ Review Due Soon</span>`;
  }
  return '';
}

function renderConceptCard(concept, isRightCol = false) {
  const days = getDaysElapsed(concept.lastReviewed);
  const elapsedLabel = formatElapsedPill(days);
  const lastRevLabel = concept.lastReviewed || 'Not yet reviewed';
  const riskBadge = getRiskBadge(concept, isRightCol);
  const masteryClass = getMasteryClass(concept.mastery);

  return `
    <article class="concept-card" data-id="${escapeHtml(concept.id)}">
      <div class="concept-card-top">
        <span class="subject-tag">${escapeHtml(concept.subjectEmoji)} ${escapeHtml(concept.subject)}</span>
        <div class="badge-group">
          ${riskBadge}
          <span class="mastery-badge ${masteryClass}">${escapeHtml(concept.mastery)}</span>
        </div>
      </div>

      <h3 class="concept-title">${escapeHtml(concept.title)}</h3>

      <div class="concept-metrics">
        <span>🔄 ${concept.reviewCount} ${concept.reviewCount === 1 ? 'review' : 'reviews'}</span>
        <span>📅 ${escapeHtml(lastRevLabel)}</span>
        <span class="elapsed-pill">⌛ ${elapsedLabel}</span>
      </div>

      ${concept.notes ? `<div class="concept-notes">${escapeHtml(concept.notes)}</div>` : ''}

      <div class="concept-actions">
        <a href="${escapeHtml(concept.docsUrl || '#')}" target="_blank" rel="noopener noreferrer" class="docs-link">
          Docs ↗
        </a>
        <button type="button" class="log-review-btn" data-review-id="${escapeHtml(concept.id)}">
          ✍️ Log Review
        </button>
      </div>
    </article>
  `;
}

export function createConceptsController({
  getConcepts,
  onSaveReview,
  onResetConcepts,
  showToast
}) {
  let activeSubject = 'All';
  let searchQuery = '';

  const modal = document.getElementById('review-modal');
  const modalForm = document.getElementById('review-form');
  const modalConceptId = document.getElementById('modal-concept-id');
  const modalSubjectPill = document.getElementById('modal-subject-pill');
  const modalTitle = document.getElementById('modal-title');
  const modalMasterySelect = document.getElementById('modal-mastery-select');
  const modalNotesInput = document.getElementById('modal-notes-input');
  const confidenceGrid = document.getElementById('confidence-options');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');

  let selectedConfidence = 4;

  function openModal(conceptId) {
    const concept = getConcepts().find((c) => c.id === conceptId);
    if (!concept) return;

    modalConceptId.value = concept.id;
    modalSubjectPill.textContent = `${concept.subjectEmoji} ${concept.subject}`;
    modalTitle.textContent = concept.title;
    modalMasterySelect.value = concept.mastery === 'Not Started' ? 'Learning' : concept.mastery;
    modalNotesInput.value = concept.notes || '';

    selectedConfidence = 4;
    confidenceGrid.querySelectorAll('.conf-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.value) === selectedConfidence);
    });

    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  confidenceGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.conf-btn');
    if (!btn) return;
    selectedConfidence = Number(btn.dataset.value);
    confidenceGrid.querySelectorAll('.conf-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    // Auto-suggest mastery based on confidence score
    if (selectedConfidence === 5) modalMasterySelect.value = 'Solid';
    else if (selectedConfidence >= 3) modalMasterySelect.value = 'Learning';
    else modalMasterySelect.value = 'Needs Revision';
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalCancelBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = modalConceptId.value;
    const mastery = modalMasterySelect.value;
    const notes = modalNotesInput.value.trim();
    onSaveReview(id, {
      confidence: selectedConfidence,
      mastery,
      notes
    });
    closeModal();
    showToast('✅ Review logged & saved to LocalStorage!');
  });

  function render(container) {
    const all = getConcepts();

    // Filter by subject
    const subjectFiltered = activeSubject === 'All'
      ? all
      : all.filter((c) => c.subject === activeSubject);

    // Filter by search query
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? subjectFiltered.filter((c) =>
          c.title.toLowerCase().includes(q) ||
          c.subject.toLowerCase().includes(q) ||
          (c.notes && c.notes.toLowerCase().includes(q))
        )
      : subjectFiltered;

    // KPI counts computed over current subjectFiltered (or all when All)
    const total = subjectFiltered.length || 1;
    const solidCount = subjectFiltered.filter((c) => c.mastery === 'Solid').length;
    const learningCount = subjectFiltered.filter((c) => c.mastery === 'Learning').length;
    const revisionCount = subjectFiltered.filter((c) => c.mastery === 'Needs Revision').length;
    const backlogCount = subjectFiltered.filter((c) => c.mastery === 'Not Started' || c.reviewCount === 0).length;

    const pct = (n) => Math.round((n / total) * 100);
    const solidPct = pct(solidCount);
    const learningPct = pct(learningCount);
    const revisionPct = pct(revisionCount);
    const backlogPct = Math.max(0, 100 - solidPct - learningPct - revisionPct);

    // Left column: Least Reviewed (reviewCount asc, then oldest/never reviewed first)
    const leastReviewed = [...filtered].sort((a, b) => {
      if (a.reviewCount !== b.reviewCount) return a.reviewCount - b.reviewCount;
      const da = a.lastReviewed ? new Date(a.lastReviewed).getTime() : 0;
      const db = b.lastReviewed ? new Date(b.lastReviewed).getTime() : 0;
      return da - db;
    });

    // Right column: Most Reviewed (strictly reviewCount > 0)
    const mostReviewed = [...filtered]
      .filter((c) => c.reviewCount > 0)
      .sort((a, b) => {
        if (b.reviewCount !== a.reviewCount) return b.reviewCount - a.reviewCount;
        const da = a.lastReviewed ? new Date(a.lastReviewed).getTime() : 0;
        const db = b.lastReviewed ? new Date(b.lastReviewed).getTime() : 0;
        return db - da;
      });

    const subjectCounts = new Map();
    subjectCounts.set('All', all.length);
    for (const c of all) {
      subjectCounts.set(c.subject, (subjectCounts.get(c.subject) || 0) + 1);
    }

    container.innerHTML = `
      <div class="view-toolbar">
        <div>
          <h2 class="view-heading">🧠 Spaced-Repetition Concept Tracker</h2>
          <p class="view-subheading">Active recall tracker across ${all.length} core engineering concepts • Persisted locally in your browser</p>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input type="search" id="concept-search-input" class="search-input" placeholder="Search concepts, notes, topics..." value="${escapeHtml(searchQuery)}" />
          </div>
          <button type="button" id="reset-tracker-btn" class="btn-secondary" title="Reset all concept reviews to default">↺ Reset</button>
        </div>
      </div>

      <!-- KPI Summary Banner -->
      <div class="tracker-kpi-banner">
        <div class="tracker-kpi">
          <div class="tracker-kpi-label">Tracked Concepts</div>
          <div class="tracker-kpi-val">${subjectFiltered.length}</div>
          <div class="tracker-kpi-pct">${activeSubject === 'All' ? 'All 6 Subjects' : escapeHtml(activeSubject)}</div>
        </div>
        <div class="tracker-kpi">
          <div class="tracker-kpi-label">🟢 Solid Mastery</div>
          <div class="tracker-kpi-val" style="color:#059669">${solidCount}</div>
          <div class="tracker-kpi-pct">${solidPct}% of scope</div>
        </div>
        <div class="tracker-kpi">
          <div class="tracker-kpi-label">🔵 In Learning</div>
          <div class="tracker-kpi-val" style="color:#2563eb">${learningCount}</div>
          <div class="tracker-kpi-pct">${learningPct}% of scope</div>
        </div>
        <div class="tracker-kpi">
          <div class="tracker-kpi-label">🟠 Needs Revision</div>
          <div class="tracker-kpi-val" style="color:#d97706">${revisionCount}</div>
          <div class="tracker-kpi-pct">${revisionPct}% of scope</div>
        </div>
        <div class="tracker-kpi">
          <div class="tracker-kpi-label">⏳ Unreviewed / Backlog</div>
          <div class="tracker-kpi-val" style="color:#475569">${backlogCount}</div>
          <div class="tracker-kpi-pct">${backlogPct}% remaining</div>
        </div>
      </div>

      <!-- Mastery Distribution Progress Bar -->
      <div class="mastery-bar-card">
        <div class="mastery-bar-header">
          <span>Mastery Distribution</span>
          <span>${solidPct}% Solid • ${learningPct}% Learning • ${revisionPct}% Revision • ${backlogPct}% Backlog</span>
        </div>
        <div class="mastery-progress-track" role="progressbar" aria-label="Mastery Distribution">
          <div class="progress-seg seg-solid" style="width: ${solidPct}%">${solidPct >= 7 ? solidPct + '%' : ''}</div>
          <div class="progress-seg seg-learning" style="width: ${learningPct}%">${learningPct >= 7 ? learningPct + '%' : ''}</div>
          <div class="progress-seg seg-revision" style="width: ${revisionPct}%">${revisionPct >= 7 ? revisionPct + '%' : ''}</div>
          <div class="progress-seg seg-backlog" style="width: ${backlogPct}%">${backlogPct >= 7 ? backlogPct + '%' : ''}</div>
        </div>
        <div class="mastery-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#10b981"></span> Solid (${solidCount})</span>
          <span class="legend-item"><span class="legend-dot" style="background:#3b82f6"></span> In Learning (${learningCount})</span>
          <span class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span> Needs Revision (${revisionCount})</span>
          <span class="legend-item"><span class="legend-dot" style="background:#cbd5e1"></span> Backlog (${backlogCount})</span>
        </div>
      </div>

      <!-- Interactive Subject Filter Pills -->
      <div class="subject-pills" role="group" aria-label="Filter concepts by subject">
        ${SUBJECT_ORDER.map((s) => {
          const count = subjectCounts.get(s.key) || 0;
          const isActive = activeSubject === s.key ? 'active' : '';
          return `
            <button type="button" class="subject-pill ${isActive}" data-subject="${escapeHtml(s.key)}">
              <span>${s.emoji}</span>
              <span>${escapeHtml(s.label)}</span>
              <span class="pill-count">${count}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Side-by-Side 2-Column Layout -->
      <div class="concepts-columns">
        <!-- Left Column: Least Reviewed -->
        <section class="concept-col" aria-label="Least Reviewed Concepts">
          <div class="col-header">
            <div>
              <h3 class="col-title">⏳ Least Reviewed Concepts</h3>
              <p class="col-subtitle">Prioritize revision • Sorted by lowest reviews &amp; forgetting risk</p>
            </div>
            <span class="col-count-badge">${leastReviewed.length}</span>
          </div>
          <div class="concept-list">
            ${
              leastReviewed.length > 0
                ? leastReviewed.map((c) => renderConceptCard(c, false)).join('')
                : `<div class="empty-state-card">No matching concepts found for "<strong>${escapeHtml(searchQuery)}</strong>".</div>`
            }
          </div>
        </section>

        <!-- Right Column: Most Reviewed (Strictly Reviews > 0) -->
        <section class="concept-col" aria-label="Most Reviewed Concepts">
          <div class="col-header">
            <div>
              <h3 class="col-title">🏆 Most Reviewed Concepts</h3>
              <p class="col-subtitle">Strictly Reviews &gt; 0 • Active recall streaks</p>
            </div>
            <span class="col-count-badge">${mostReviewed.length}</span>
          </div>
          <div class="concept-list">
            ${
              mostReviewed.length > 0
                ? mostReviewed.map((c) => renderConceptCard(c, true)).join('')
                : `<div class="empty-state-card">
                    <strong>🎯 No Reviewed Concepts Yet</strong><br />
                    Click <strong>✍️ Log Review</strong> on any concept on the left to start building your retention streaks!
                  </div>`
            }
          </div>
        </section>
      </div>
    `;

    // Attach event listeners
    const searchInput = container.querySelector('#concept-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render(container);
        const newInput = container.querySelector('#concept-search-input');
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelectorAll('.subject-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeSubject = pill.dataset.subject;
        render(container);
      });
    });

    container.querySelectorAll('.log-review-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.dataset.reviewId);
      });
    });

    const resetBtn = container.querySelector('#reset-tracker-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        onResetConcepts();
        showToast('↺ Concept tracker reset to default dataset.');
      });
    }
  }

  return { render };
}
