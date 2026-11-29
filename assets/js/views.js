function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   WHY YOU SHOULD HIRE ME (Cascading Top-Down Pipeline Explorer)
   ========================================================================== */
export function renderWhyHireMeView(container, data = {}) {
  const headline = data.headline;
  const explorer = data.cascadeExplorer || {};
  const stages = explorer.stages || [];
  const nodeDetails = explorer.nodeDetails || {};

  const headlineHtml = headline ? `
    <div class="why-hire-personal-card">
      <div class="personal-card-top">
        <span class="heart-badge">❤️ ${esc(headline.tag || 'Straight from the heart')}</span>
        <span class="award-pill">🏆 ${esc(headline.awardsPill || '5x Awards from Tech Mahindra')}</span>
      </div>
      <h3 class="personal-card-heading">${esc(headline.title)}</h3>
      <p class="personal-card-text">${esc(headline.subtitle)}</p>
    </div>
  ` : '';

  // Initial active selections
  let activeL1Id = 'l1-design'; // Default: Stage 2 Backend Design
  let activeL2Id = 'l2-des-microservices';
  let activeL3Id = 'l3-des-spring';
  let activeNodeId = 'l3-des-spring';

  // Ensure initial activeL1 exists
  if (!stages.find(s => s.id === activeL1Id) && stages.length > 0) {
    activeL1Id = stages[0].id;
  }

  function getActiveStage() {
    return stages.find(s => s.id === activeL1Id) || stages[0];
  }

  function getActiveDomain(stage) {
    const domains = stage?.domains || [];
    return domains.find(d => d.id === activeL2Id) || domains[0];
  }

  function getActiveTech(domain) {
    const techs = domain?.techs || [];
    return techs.find(t => t.id === activeL3Id) || techs[0];
  }

  function renderView() {
    const currentStage = getActiveStage();
    const currentDomain = getActiveDomain(currentStage);
    const currentTech = getActiveTech(currentDomain);

    // 1. Column 1: Level 1 Pipeline Stages (Top Down)
    const col1Html = stages.map((st, i) => {
      const isActive = st.id === activeL1Id;
      const cls = isActive ? 'cascade-node l1-node is-active' : 'cascade-node l1-node';
      const arrowDown = i < stages.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
      return `
        <div class="${cls}" data-id="${st.id}" data-level="1" role="button" tabindex="0">
          <div class="node-main-row">
            <span class="node-icon">${esc(st.icon)}</span>
            <div class="node-text-wrap">
              <span class="node-badge">${esc(st.badge)}</span>
              <h4 class="node-title">${esc(st.title)}</h4>
            </div>
          </div>
        </div>
        ${arrowDown}
      `;
    }).join('');

    // 2. Column 2: Level 2 Domains for Selected Stage (Top Down)
    const domains = currentStage?.domains || [];
    const col2Html = domains.map((dm, i) => {
      const isActive = dm.id === activeL2Id;
      const cls = isActive ? 'cascade-node l2-node is-active' : 'cascade-node l2-node';
      const arrowDown = i < domains.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
      return `
        <div class="${cls}" data-id="${dm.id}" data-level="2" role="button" tabindex="0">
          <div class="node-main-row">
            <span class="node-icon">${esc(dm.icon)}</span>
            <div class="node-text-wrap">
              <span class="node-badge">${esc(dm.badge)}</span>
              <h4 class="node-title">${esc(dm.title)}</h4>
            </div>
          </div>
        </div>
        ${arrowDown}
      `;
    }).join('');

    // 3. Column 3: Level 3 Technologies for Selected Domain (Top Down)
    const techs = currentDomain?.techs || [];
    const col3Html = techs.map((tc, i) => {
      const isActive = tc.id === activeL3Id;
      const cls = isActive ? 'cascade-node l3-node is-active' : 'cascade-node l3-node';
      const arrowDown = i < techs.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
      return `
        <div class="${cls}" data-id="${tc.id}" data-level="3" role="button" tabindex="0">
          <div class="node-main-row">
            <span class="node-icon">${esc(tc.icon)}</span>
            <div class="node-text-wrap">
              <span class="node-badge">${esc(tc.badge)}</span>
              <h4 class="node-title">${esc(tc.title)}</h4>
            </div>
          </div>
        </div>
        ${arrowDown}
      `;
    }).join('');

    // 4. Detail Breakdown Card
    const detailData = nodeDetails[activeNodeId] || nodeDetails[currentTech?.id] || nodeDetails[currentStage?.id] || {};
    const detailHtml = `
      <div class="cascade-detail-card">
        <div class="detail-header-row">
          <div class="detail-title-wrap">
            <span class="detail-icon-circle">${esc(detailData.icon || '⚡')}</span>
            <div>
              <h3 class="detail-title">${esc(detailData.title || 'Engineering Breakdown')}</h3>
              <span class="detail-level-tag">${esc(detailData.level || 'Technical Execution')}</span>
            </div>
          </div>
          <span class="detail-ownership-badge">Tech Mahindra • Production Ownership</span>
        </div>

        <div class="detail-points-grid">
          <div class="detail-point-item">
            <span class="detail-point-icon">🔨</span>
            <div class="detail-point-content">
              <span class="detail-point-label">What I Have Done</span>
              <p class="detail-point-text">${esc(detailData.done || '')}</p>
            </div>
          </div>

          <div class="detail-point-item">
            <span class="detail-point-icon">💡</span>
            <div class="detail-point-content">
              <span class="detail-point-label">What Knowledge I Gained</span>
              <p class="detail-point-text">${esc(detailData.knowledge || '')}</p>
            </div>
          </div>

          <div class="detail-point-item impact-highlight-item">
            <span class="detail-point-icon">🚀</span>
            <div class="detail-point-content">
              <span class="detail-point-label">Real Business &amp; Technical Impact</span>
              <p class="detail-point-text">${esc(detailData.impact || '')}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = `
      <h2 class="section-title">Why You Should Hire Me</h2>
      <p class="section-subtitle">Cascading Engineering Pipeline: Click Level 1 to open Level 2, then click Level 2 to open Level 3</p>
      ${headlineHtml}

      <div class="cascade-shell">
        <div class="cascade-top-header">
          <div class="cascade-title-group">
            <span class="cascade-header-badge">Architecture Explorer</span>
            <h3 class="cascade-header-title">${esc(explorer.title || 'Cascading Engineering Pipeline')}</h3>
          </div>
          <span class="cascade-header-hint">💡 Click any card in Level 1 ➔ Level 2 ➔ Level 3</span>
        </div>

        <!-- 3 Columns Layout (A ↓ B ↓ C ───> D ───> E) -->
        <div class="cascade-columns-layout">

          <!-- Column 1: Level 1 (Top Down) -->
          <div class="cascade-column">
            <div class="column-header col-hdr-1">
              <span class="col-step-num">1</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 1: Pipeline Stage</span>
                <span class="col-hdr-sub">${stages.length} End-to-End Stages (Top-Down)</span>
              </div>
            </div>
            <div class="cascade-nodes-list" id="col1-nodes-list">
              ${col1Html}
            </div>
          </div>

          <!-- Connector Arrow 1 -> 2 (Starts from clicked Level 1 card) -->
          <div class="cascade-col-connector" id="connector-1-2">
            <div class="connector-line-arrow conn-l1">
              <span class="conn-stem"></span>
              <span class="conn-head">▶</span>
            </div>
          </div>

          <!-- Column 2: Level 2 (Top Down) -->
          <div class="cascade-column">
            <div class="column-header col-hdr-2">
              <span class="col-step-num">2</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 2: Core Domain</span>
                <span class="col-hdr-sub">${domains.length} Domain Submenu (Top-Down)</span>
              </div>
            </div>
            <div class="cascade-nodes-list" id="col2-nodes-list">
              ${col2Html}
            </div>
          </div>

          <!-- Connector Arrow 2 -> 3 (Starts from clicked Level 2 card) -->
          <div class="cascade-col-connector" id="connector-2-3">
            <div class="connector-line-arrow conn-l2">
              <span class="conn-stem"></span>
              <span class="conn-head">▶</span>
            </div>
          </div>

          <!-- Column 3: Level 3 (Top Down) -->
          <div class="cascade-column">
            <div class="column-header col-hdr-3">
              <span class="col-step-num">3</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 3: Tools &amp; Tech</span>
                <span class="col-hdr-sub">${techs.length} Technologies (Top-Down)</span>
              </div>
            </div>
            <div class="cascade-nodes-list" id="col3-nodes-list">
              ${col3Html}
            </div>
          </div>

        </div>
      </div>

      <!-- Live Dynamic Detail Breakdown Card -->
      <div id="cascade-detail-container">
        ${detailHtml}
      </div>
    `;

    // Attach click listeners to all nodes
    const nodeElements = container.querySelectorAll('.cascade-node');
    nodeElements.forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        const level = parseInt(el.getAttribute('data-level'), 10);
        activeNodeId = id;

        if (level === 1) {
          activeL1Id = id;
          const newStage = stages.find(s => s.id === id);
          if (newStage && newStage.domains && newStage.domains.length > 0) {
            activeL2Id = newStage.domains[0].id;
            const newDomain = newStage.domains[0];
            if (newDomain.techs && newDomain.techs.length > 0) {
              activeL3Id = newDomain.techs[0].id;
              activeNodeId = newDomain.techs[0].id;
            } else {
              activeNodeId = newDomain.id;
            }
          }
        } else if (level === 2) {
          activeL2Id = id;
          const currentSt = getActiveStage();
          const newDomain = (currentSt.domains || []).find(d => d.id === id);
          if (newDomain && newDomain.techs && newDomain.techs.length > 0) {
            activeL3Id = newDomain.techs[0].id;
            activeNodeId = newDomain.techs[0].id;
          } else {
            activeNodeId = id;
          }
        } else if (level === 3) {
          activeL3Id = id;
          activeNodeId = id;
        }

        renderView();
      });

      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    });

    // Realign columns and arrows with active card
    alignCascadingColumns();
    requestAnimationFrame(alignCascadingColumns);
  }

  function alignCascadingColumns() {
    const col1List = container.querySelector('#col1-nodes-list');
    const col2List = container.querySelector('#col2-nodes-list');
    const col3List = container.querySelector('#col3-nodes-list');
    const conn1 = container.querySelector('#connector-1-2');
    const conn2 = container.querySelector('#connector-2-3');

    if (window.innerWidth <= 960) {
      if (col2List) col2List.style.marginTop = '0px';
      if (col3List) col3List.style.marginTop = '0px';
      if (conn1) conn1.style.marginTop = '0px';
      if (conn2) conn2.style.marginTop = '0px';
      return;
    }

    const activeL1 = container.querySelector(`.l1-node[data-id="${activeL1Id}"]`);
    if (!activeL1 || !col1List) return;

    // Accurate relative offset using getBoundingClientRect (immune to offsetParent)
    const col1Rect = col1List.getBoundingClientRect();
    const activeL1Rect = activeL1.getBoundingClientRect();
    const offsetL1 = Math.max(0, Math.round(activeL1Rect.top - col1Rect.top));
    const cardH1 = activeL1.offsetHeight || 44;
    const arrowCenter1 = Math.max(0, offsetL1 + Math.round(cardH1 / 2) - 8);

    if (col2List) {
      col2List.style.marginTop = `${offsetL1}px`;
    }
    if (conn1) {
      conn1.style.marginTop = `${arrowCenter1}px`;
    }

    const activeL2 = container.querySelector(`.l2-node[data-id="${activeL2Id}"]`);
    if (activeL2 && col2List) {
      const col2Rect = col2List.getBoundingClientRect();
      const activeL2Rect = activeL2.getBoundingClientRect();
      const offsetL2 = Math.max(0, Math.round(activeL2Rect.top - col2Rect.top));
      const cardH2 = activeL2.offsetHeight || 44;
      const totalOffsetL3 = offsetL1 + offsetL2;
      const arrowCenter2 = Math.max(0, totalOffsetL3 + Math.round(cardH2 / 2) - 8);

      if (col3List) {
        col3List.style.marginTop = `${totalOffsetL3}px`;
      }
      if (conn2) {
        conn2.style.marginTop = `${arrowCenter2}px`;
      }
    }
  }

  window.addEventListener('resize', alignCascadingColumns);

  // Initial render
  renderView();
}

/* ==========================================================================
   WORK EXPERIENCE (Seera Timeline Style)
   ========================================================================== */
export function renderExperienceView(container, experienceData) {
  if (!experienceData || !experienceData.companies) return;

  const companiesHtml = experienceData.companies.map((comp) => {
    const ladderHtml = comp.careerLadder.map((step, i) => {
      const isCurrent = i === comp.careerLadder.length - 1;
      const highlightCls = isCurrent ? 'style="color:#ffffff; font-weight:700;"' : '';
      return `<span ${highlightCls}>${esc(step)}</span>${i < comp.careerLadder.length - 1 ? ' <span style="opacity:0.4;">→</span> ' : ''
        }`;
    }).join('');

    const clientsHtml = comp.clients.map((client) => {
      const impactChips = (client.impactMetrics || []).map((m) => `
        <span class="impact-chip">
          <span>⚡</span>
          <span><strong>${esc(m.value)}</strong> ${esc(m.label)}</span>
        </span>
      `).join('');

      const techTags = (client.techStack || []).map((t) => `
        <span class="tech-tag">${esc(t)}</span>
      `).join('');

      const bullets = (client.contributions || []).map((c) => `
        <li>${c}</li>
      `).join('');

      return `
        <div class="client-project-card">
          <div class="client-top-row">
            <div>
              <h4 class="client-name-title">${esc(client.clientName)}</h4>
              <div class="client-meta">📍 ${esc(client.region)} • <em>${esc(client.projectTitle)}</em></div>
            </div>
            <span class="career-ladder-pill">${esc(client.duration)}</span>
          </div>

          <div class="impact-strip">
            ${impactChips}
          </div>

          <div class="tech-tags-strip">
            ${techTags}
          </div>

          <ul class="exp-bullets">
            ${bullets}
          </ul>
        </div>
      `;
    }).join('');

    return `
      <div class="exp-entry">
        <div class="exp-period">
          <div>${esc(comp.duration)}</div>
          <div class="exp-period-sub">📍 ${esc(comp.location)}</div>
        </div>
        <div class="exp-body">
          <h3 class="exp-role-title">${esc(comp.role)}</h3>
          <div class="exp-company-line">
            <span>${esc(comp.company)}</span>
            <span style="opacity:0.3;">•</span>
            <span class="career-ladder-pill">${ladderHtml}</span>
          </div>

          <div class="clients-list">
            ${clientsHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="section-title">Work Experience</h2>
    <p class="section-subtitle">4.8+ years engineering high-throughput backend systems in telecom telemetry (Joined Mar 2022)</p>
    <div class="experience-list">
      ${companiesHtml}
    </div>
  `;
}

/* ==========================================================================
   SKILLS & TECHNICAL DOMAINS (Seera Cards with Search + Database Matrix)
   ========================================================================== */
export function createSkillsViewController(domainsData, dbMatrixData = null) {
  let skillQuery = '';

  function render(container) {
    const q = skillQuery.trim().toLowerCase();
    const filtered = domainsData.map((d) => {
      if (!q) return d;
      const matchDomain = d.domain.toLowerCase().includes(q) || d.description.toLowerCase().includes(q);
      const matchingSkills = d.skills.filter((s) => s.toLowerCase().includes(q));
      if (matchDomain) return d;
      if (matchingSkills.length > 0) return { ...d, skills: matchingSkills };
      return null;
    }).filter(Boolean);

    const cardsHtml = filtered.map((d) => {
      const chips = d.skills.map((s) => {
        const isMatch = q && s.toLowerCase().includes(q);
        const cls = isMatch ? 'skill-pill highlight' : 'skill-pill';
        return `<span class="${cls}">${esc(s)}</span>`;
      }).join('');

      return `
        <div class="skill-domain-card">
          <div class="domain-header">
            <div class="domain-icon">${esc(d.emoji || '💻')}</div>
            <div>
              <h3 class="domain-title">${esc(d.domain)}</h3>
              <p class="domain-desc">${esc(d.description)}</p>
            </div>
          </div>
          <div class="skill-chips-wrap">
            ${chips}
          </div>
        </div>
      `;
    }).join('');

    // Database Architectural Decision Matrix
    let dbMatrixHtml = '';
    if (dbMatrixData && dbMatrixData.rows) {
      const rowsHtml = dbMatrixData.rows.map((row, idx) => {
        const isMatch = q && (row.requirement.toLowerCase().includes(q) || row.database.toLowerCase().includes(q));
        const rowCls = isMatch ? 'db-matrix-row search-highlight' : 'db-matrix-row';
        return `
          <tr class="${rowCls}" data-idx="${idx}" tabindex="0">
            <td class="db-col-req">
              <span class="db-req-title">${esc(row.requirement)}</span>
            </td>
            <td class="db-col-db">
              <span class="db-name-badge">${esc(row.database)}</span>
              ${row.tag ? `<span class="db-tag-pill">${esc(row.tag)}</span>` : ''}
            </td>
          </tr>
        `;
      }).join('');

      dbMatrixHtml = `
        <div class="db-matrix-container">
          <div class="db-matrix-header">
            <div class="db-matrix-title-block">
              <div class="db-matrix-eyebrow">
                <span class="db-pill-label">Architecture Decision Matrix</span>
                <span class="db-pill-sub">⚡ Hover any row to highlight Requirement &amp; Database</span>
              </div>
              <h3 class="db-matrix-heading">${esc(dbMatrixData.sectionTitle || 'Database Selection Matrix')}</h3>
              <p class="db-matrix-desc">${esc(dbMatrixData.sectionSubtitle || 'Architectural mapping: matching business & performance requirements with the optimal database engine.')}</p>
            </div>
          </div>

          <div class="db-matrix-table-wrap">
            <table class="db-matrix-table" aria-label="Database Architectural Selection Matrix">
              <thead>
                <tr>
                  <th scope="col" class="db-th-req">${esc(dbMatrixData.columns?.col1 || 'Requirement')}</th>
                  <th scope="col" class="db-th-db">${esc(dbMatrixData.columns?.col2 || 'Database')}</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="skills-controls-row">
        <div>
          <h2 class="section-title">Skills &amp; Expertise</h2>
          <p class="section-subtitle" style="margin-bottom:0;">Organized across ${domainsData.length} core backend engineering domains</p>
        </div>
        <div class="skills-search-wrap">
          <svg class="skills-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="search" id="skills-search-input" class="skills-search-input" placeholder="Filter skills (e.g. Kafka, Redis, Docker)..." value="${esc(skillQuery)}" />
        </div>
      </div>

      <div class="skills-grid">
        ${cardsHtml.length > 0 ? cardsHtml : `<div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">No skills found matching "<strong>${esc(skillQuery)}</strong>".</div>`}
      </div>

      ${dbMatrixHtml}
    `;

    const input = container.querySelector('#skills-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        skillQuery = e.target.value;
        const pos = e.target.selectionStart;
        render(container);
        const nextInput = container.querySelector('#skills-search-input');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    // Touch / mobile click pinning
    const rows = container.querySelectorAll('.db-matrix-row');
    rows.forEach((r) => {
      r.addEventListener('click', () => {
        const wasActive = r.classList.contains('is-pinned');
        rows.forEach(other => other.classList.remove('is-pinned'));
        if (!wasActive) r.classList.add('is-pinned');
      });
    });
  }

  return { render };
}

/* ==========================================================================
   HONORS & WORK AWARDS (Tech Mahindra)
   ========================================================================== */
export function renderAwardsView(container, awardsData) {
  if (!awardsData) return;

  const cardsHtml = awardsData.map((a) => `
    <div class="award-card">
      <div class="award-icon-box">${esc(a.icon || '🌟')}</div>
      <div class="award-body">
        <div class="award-title-row">
          <h3 class="award-name">${esc(a.title)}</h3>
          <span class="award-date">${esc(a.date)}</span>
        </div>
        <div class="award-org">${esc(a.organization)}</div>
        <p class="award-text">${esc(a.summary)}</p>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <h2 class="section-title">Honors &amp; Work Awards</h2>
    <p class="section-subtitle">Recognized ${awardsData.length} times at Tech Mahindra for backend delivery &amp; telemetry engineering excellence</p>
    <div class="awards-grid">
      ${cardsHtml}
    </div>
  `;
}

/* ==========================================================================
   EDUCATION
   ========================================================================== */
export function renderEducationView(container, educationData) {
  if (!educationData || educationData.length === 0) return;

  const edu = educationData[0];
  container.innerHTML = `
    <h2 class="section-title">Education</h2>
    <p class="section-subtitle">Academic foundations in Computer Science &amp; Engineering</p>
    <div class="education-card">
      <div>
        <h3 class="edu-degree">${esc(edu.degree)}</h3>
        <div class="edu-college">${esc(edu.institution)}</div>
      </div>
      <div class="edu-meta-right">
        <div class="edu-dates">${esc(edu.duration)} • ${esc(edu.location)}</div>
        <span class="edu-score-pill">${esc(edu.scoreLabel)}: ${esc(edu.scoreValue)}</span>
      </div>
    </div>
  `;
}
