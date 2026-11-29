function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderExperienceView(container, experienceData) {
  const companiesHtml = experienceData.companies
    .map((comp) => {
      const ladderHtml = comp.careerLadder
        .map((step, i) => {
          const isCurrent = i === comp.careerLadder.length - 1;
          return `<span class="ladder-step ${isCurrent ? 'current' : ''}">${esc(step)}</span>${
            i < comp.careerLadder.length - 1 ? '<span class="separator">→</span>' : ''
          }`;
        })
        .join('');

      const clientsHtml = comp.clients
        .map((client) => `
          <article class="client-card">
            <div class="client-top">
              <div>
                <h4 class="client-name">${esc(client.clientName)}</h4>
                <div class="client-region">${esc(client.region)} • ${esc(client.duration)}</div>
              </div>
              <span class="tech-chip" style="font-weight:700; color:#0f766e; background:#f0fdfa; border-color:#99f6e4;">
                ${esc(client.projectTitle)}
              </span>
            </div>

            <div class="impact-row">
              ${client.impactMetrics
                .map(
                  (m) => `
                <span class="impact-pill">
                  <span>⚡ ${esc(m.label)}:</span> <strong>${esc(m.value)}</strong>
                </span>
              `
                )
                .join('')}
            </div>

            <div class="chip-list">
              ${client.techStack.map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('')}
            </div>

            <ul class="contrib-list">
              ${client.contributions.map((c) => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </article>
        `)
        .join('');

      return `
        <section class="employer-card">
          <div class="employer-header">
            <div>
              <h3 class="employer-title">${esc(comp.company)} — ${esc(comp.role)}</h3>
              <div class="career-ladder">${ladderHtml}</div>
            </div>
            <div class="employer-meta">
              <div>${esc(comp.duration)}</div>
              <div class="loc">📍 ${esc(comp.location)}</div>
            </div>
          </div>

          <div class="clients-grid">
            ${clientsHtml}
          </div>
        </section>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="view-toolbar">
      <div>
        <h2 class="view-heading">💼 Work Experience &amp; Multi-Client Projects</h2>
        <p class="view-subheading">4.6+ years building high-throughput Java Spring Boot &amp; Telecom Telemetry systems</p>
      </div>
    </div>
    ${companiesHtml}
  `;
}

export function createSkillsViewController(domainsData) {
  let skillQuery = '';

  function render(container) {
    const q = skillQuery.trim().toLowerCase();
    const filteredDomains = domainsData
      .map((d) => {
        if (!q) return d;
        const domainMatch = d.domain.toLowerCase().includes(q) || d.description.toLowerCase().includes(q);
        const matchingSkills = d.skills.filter((s) => s.toLowerCase().includes(q));
        if (domainMatch) return d;
        if (matchingSkills.length > 0) return { ...d, skills: matchingSkills };
        return null;
      })
      .filter(Boolean);

    container.innerHTML = `
      <div class="view-toolbar">
        <div>
          <h2 class="view-heading">🛠️ Skills &amp; Technical Domains</h2>
          <p class="view-subheading">Organized across ${domainsData.length} core engineering &amp; architectural domains</p>
        </div>
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input type="search" id="skill-search-input" class="search-input" placeholder="Filter skills (e.g. Kafka, Redis, Docker)..." value="${esc(skillQuery)}" />
        </div>
      </div>

      <div class="skills-grid">
        ${
          filteredDomains.length > 0
            ? filteredDomains
                .map(
                  (d) => `
              <section class="skill-domain-card">
                <div class="domain-header">
                  <div class="domain-emoji">${esc(d.emoji)}</div>
                  <div>
                    <h3 class="domain-title">${esc(d.domain)}</h3>
                    <p class="domain-desc">${esc(d.description)}</p>
                  </div>
                </div>
                <div class="chip-list">
                  ${d.skills.map((s) => `<span class="skill-badge">${esc(s)}</span>`).join('')}
                </div>
              </section>
            `
                )
                .join('')
            : `<div class="empty-state-card" style="grid-column: 1 / -1;">No skills matched "<strong>${esc(skillQuery)}</strong>".</div>`
        }
      </div>
    `;

    const input = container.querySelector('#skill-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        skillQuery = e.target.value;
        const pos = e.target.selectionStart;
        render(container);
        const nextInput = container.querySelector('#skill-search-input');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
  }

  return { render };
}

export function renderAwardsView(container, awardsData) {
  container.innerHTML = `
    <div class="view-toolbar">
      <div>
        <h2 class="view-heading">🌟 Honors &amp; Work Awards</h2>
        <p class="view-subheading">Recognized ${awardsData.length} times at Tech Mahindra for excellence in telecom backend engineering</p>
      </div>
    </div>
    <div class="awards-grid">
      ${awardsData
        .map(
          (a) => `
        <article class="award-card-lg">
          <div class="award-icon-lg">${esc(a.icon)}</div>
          <div style="flex:1">
            <div class="award-meta-row">
              <span class="award-date-pill">${esc(a.date)}</span>
              <span class="award-cat-pill">${esc(a.category)}</span>
            </div>
            <h3 style="margin:0 0 4px 0; font-size:17px; color:#0f172a;">${esc(a.title)}</h3>
            <div style="font-size:13px; font-weight:600; color:#0f766e; margin-bottom:8px;">${esc(a.organization)}</div>
            <p class="award-summary">${esc(a.summary)}</p>
          </div>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

export function createCheatCodesViewController(cheatCodes) {
  let activeCat = 'All';
  const categories = ['All', ...new Set(cheatCodes.map((c) => c.category))];

  function render(container) {
    const filtered = activeCat === 'All'
      ? cheatCodes
      : cheatCodes.filter((c) => c.category === activeCat);

    container.innerHTML = `
      <div class="poster-shell">
        <div class="poster-header">
          <span class="poster-badge">🎮 PLAYER LEVEL: SENIOR ENGINEER • 30 UNLOCKED HACKS</span>
          <h2 class="poster-title">LIFE CHEAT CODES — 30 HACKS EDITION</h2>
          <p class="poster-subtitle">Engineering discipline, active recall, career leverage &amp; daily operating principles</p>
        </div>

        <div class="subject-pills" style="justify-content:center; margin-bottom:20px;">
          ${categories
            .map(
              (cat) => `
            <button type="button" class="subject-pill ${activeCat === cat ? 'active' : ''}" data-cat="${esc(cat)}"
              style="${activeCat === cat ? 'background:#0d9488; color:#fff; border-color:#14b8a6;' : 'background:#1e293b; color:#cbd5e1; border-color:#334155;'}">
              ${esc(cat)}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="cheatcodes-grid">
          ${filtered
            .map(
              (item) => `
            <article class="cheat-card">
              <div class="cheat-top">
                <span class="cheat-num">${esc(item.code)} • ${esc(item.emoji)}</span>
                <span class="cheat-xp">${esc(item.xp)}</span>
              </div>
              <h3 class="cheat-title">${esc(item.title)}</h3>
              <p class="cheat-desc">${esc(item.hack)}</p>
              <div class="cheat-cat">${esc(item.category)}</div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.subject-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        render(container);
      });
    });
  }

  return { render };
}

export function renderResumeView(container, portfolio, experience, domains, awards) {
  const comp = experience.companies[0];
  const edu = portfolio.education[0];

  const skillRows = [
    ['Programming Languages', 'Java, SQL, Python (Basic)'],
    ['Backend Frameworks', 'Spring Boot, Spring MVC, Hibernate, JPA, RESTful Web Services'],
    ['Architecture & Design', 'Microservices, REST APIs, Multithreading, Saga Design Pattern, SOLID Principles'],
    ['Database Technologies', 'ClickHouse, PostgreSQL, Neo4j, Druid, SQL Server, MySQL, Oracle, Redis'],
    ['Build & Dependency Management', 'Maven, Gradle'],
    ['Cloud & DevOps', 'Docker, Kubernetes (K8s), Jenkins, GitLab, CI/CD, Ansible'],
    ['Messaging & Streaming', 'Apache Kafka'],
    ['Monitoring & Logging', 'Prometheus, Grafana, Elasticsearch'],
    ['Testing & Debugging', 'JUnit, Mockito, Postman, UAT Testing, Defect Resolution'],
    ['Workflow & AI Tools', 'JIRA, Confluence, Kiro IDE, Amazon Q']
  ];

  container.innerHTML = `
    <div class="resume-toolbar">
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="impact-pill">📄 Official Resume</span>
        <span style="font-size:12px; color:#64748b;">Updated: ${esc(portfolio.lastUpdated)}</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button type="button" id="print-resume-btn" class="btn-secondary">🖨️ Print / Save PDF</button>
        <a href="${esc(portfolio.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">⬇ Download PDF</a>
      </div>
    </div>

    <article class="resume-paper" id="resume-sheet">
      <header class="resume-header">
        <h1 class="resume-name">${esc(portfolio.fullName)}</h1>
        <div class="resume-subtitle">${esc(portfolio.shortTitle)}</div>
        <div class="resume-contact-line">
          <a href="mailto:${esc(portfolio.email)}">${esc(portfolio.email)}</a>
          <span>•</span>
          <a href="tel:${esc(portfolio.mobileNo)}">${esc(portfolio.mobileNo)}</a>
          <span>•</span>
          <span>${esc(portfolio.companyLocation)}</span>
          <span>•</span>
          <a href="${esc(portfolio.links.linkedin)}" target="_blank" rel="noopener noreferrer">linkedin.com/in/penanrajput</a>
          <span>•</span>
          <a href="${esc(portfolio.links.github)}" target="_blank" rel="noopener noreferrer">github.com/penanrajput</a>
        </div>
      </header>

      <section class="resume-section">
        <h2 class="resume-sec-title">PROFILE</h2>
        <p style="font-size:13.5px; line-height:1.6; color:#1e293b; margin:0;">${esc(portfolio.profileSummary)}</p>
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">PROFESSIONAL EXPERIENCE</h2>
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <strong style="font-size:15px; color:#0f172a;">${esc(comp.company)}</strong>
            <div style="font-size:13px; font-style:italic; color:#334155;">${comp.careerLadder.map(esc).join(' → ')}</div>
          </div>
          <div style="font-size:13px; color:#334155; font-weight:600;">
            ${esc(comp.duration)} | ${esc(comp.location)}
          </div>
        </div>
        ${comp.clients
          .map(
            (client) => `
          <div style="margin-top:12px;">
            <h4 style="margin:0 0 6px 0; font-size:14px; color:#0f172a;">Project – ${esc(client.clientName)}</h4>
            <ul class="contrib-list" style="margin-bottom:10px;">
              ${client.contributions.map((c) => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">EDUCATION</h2>
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <div>
            <strong style="font-size:14px; color:#0f172a;">${esc(edu.degree)}</strong>
            <div style="font-size:13px; color:#475569;">${esc(edu.institution)}</div>
          </div>
          <div style="text-align:right; font-size:13px; color:#475569;">
            <div>${esc(edu.duration)} | ${esc(edu.location)}</div>
            <span style="display:inline-block; margin-top:4px; background:#fef3c7; color:#92400e; padding:2px 8px; border-radius:4px; font-weight:700; font-size:12px;">
              ${esc(edu.scoreLabel)}: ${esc(edu.scoreValue)}
            </span>
          </div>
        </div>
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">TECHNICAL SKILLS</h2>
        <div class="resume-skills-table">
          ${skillRows
            .map(
              ([cat, val]) => `
            <div class="resume-skill-row">
              <span class="resume-skill-cat">${esc(cat)}</span>
              <span>${esc(val)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">AWARDS &amp; RECOGNITION</h2>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
          ${awards
            .map(
              (a) => `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:3px solid #f59e0b; border-radius:6px; padding:8px 12px; display:flex; align-items:center; gap:10px;">
              <span style="font-size:18px;">${esc(a.icon)}</span>
              <div>
                <div style="font-size:13px; font-weight:700; color:#0f172a;">${esc(a.title)}</div>
                <div style="font-size:11.5px; color:#64748b;">${esc(a.organization)} • ${esc(a.date)}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    </article>
  `;

  const printBtn = container.querySelector('#print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
