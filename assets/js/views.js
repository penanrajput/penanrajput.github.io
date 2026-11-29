function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   WHY YOU SHOULD HIRE ME (Data-driven Tables from why_hire_me.json)
   ========================================================================== */
export function renderWhyHireMeView(container, data = {}) {
  const headline = data.headline;
  const sections = data.sections || [];

  const headlineHtml = headline ? `
    <div class="why-hire-personal-card">
      <div class="personal-card-top">
        <span class="heart-badge">❤️ ${esc(headline.tag || 'Straight from the heart')}</span>
        <span class="award-pill">🏆 5x Awards from Tech Mahindra</span>
      </div>
      <h3 class="personal-card-heading">${esc(headline.title)}</h3>
      <p class="personal-card-text">${esc(headline.subtitle)}</p>
    </div>
  ` : '';

  const sectionsHtml = sections.map((sec) => {
    const rowsHtml = (sec.items || []).map((item) => `
      <tr class="breakdown-tr">
        <td class="breakdown-td td-skill">
          <span class="skill-name-badge">${esc(item.skill)}</span>
        </td>
        <td class="breakdown-td">${esc(item.done)}</td>
        <td class="breakdown-td">${esc(item.knowledge)}</td>
        <td class="breakdown-td td-impact">${esc(item.impact)}</td>
      </tr>
    `).join('');

    return `
      <div class="breakdown-section-block">
        <div class="breakdown-section-header">
          <h3 class="breakdown-section-title">${esc(sec.title)}</h3>
          <p class="breakdown-section-sub">${esc(sec.subtitle)}</p>
        </div>
        <div class="breakdown-table-wrapper">
          <table class="breakdown-table">
            <thead>
              <tr>
                <th style="width: 18%;">${esc(sec.col1 || 'Skill / Area')}</th>
                <th style="width: 28%;">${esc(sec.col2 || 'What I Have Done')}</th>
                <th style="width: 29%;">${esc(sec.col3 || 'What Knowledge I Gained')}</th>
                <th style="width: 25%;">${esc(sec.col4 || 'Business / Technical Impact')}</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="section-title">Why You Should Hire Me</h2>
    <p class="section-subtitle">Real engineering execution, lessons learned on the ground, and concrete production impact</p>
    ${headlineHtml}
    <div class="breakdown-container">
      ${sectionsHtml}
    </div>
  `;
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
