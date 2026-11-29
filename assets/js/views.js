function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   WHY YOU SHOULD HIRE ME (Recruiter Highlights)
   ========================================================================== */
export function renderWhyHireMeView(container) {
  const reasons = [
    {
      badge: "Production Impact",
      icon: "📡",
      title: "Telecom Scale & Reliability",
      desc: "4.8+ years designing and running mission-critical telemetry ingestion pipelines and microservices for Tier-1 UK telecom leaders (BT Group and 3UK Telecom).",
      points: [
        "Maintained <strong>99.99% service availability SLAs</strong> on mission-critical network performance monitoring systems.",
        "Full SDLC ownership from distributed architecture design to zero-defect production delivery."
      ]
    },
    {
      badge: "Performance & Tuning",
      icon: "⚡",
      title: "High-Throughput & Analytical Speed",
      desc: "Hands-on expertise optimizing distributed architectures, latency reduction, and high-volume analytical query throughput.",
      points: [
        "Delivered a <strong>30% API response time reduction</strong> through distributed Redis caching strategies.",
        "Engineered scalable telemetry storage with <strong>ClickHouse (ReplicatedMergeTree, ReplacatedReplacingMergeTree)</strong> for sub-second analytical queries."
      ]
    },
    {
      badge: "Technical Depth",
      icon: "🧠",
      title: "Strong DSA & Clean Architecture",
      desc: "Deep theoretical and practical grounding in Data Structures, Algorithms, Low-Level Design patterns, and distributed systems.",
      points: [
        "Solved <strong>469+ LeetCode problems</strong> with deep proficiency in concurrency, optimization, and algorithmic complexity.",
        "Strict adherence to SOLID principles, clean code practices, and maintainable modular microservice design."
      ]
    },
    {
      badge: "DevOps & Cloud",
      icon: "🐳",
      title: "End-to-End Container Governance",
      desc: "Proactive ownership of production containerization, automated pipelines, and continuous deployment workflows.",
      points: [
        "Containerized & orchestrated microservices with <strong>Docker & Kubernetes</strong> for high availability and horizontal auto-scaling.",
        "Automated CI/CD with <strong>Jenkins, Ansible, Nexus</strong>, and container image governance in Harbour."
      ]
    },
    {
      badge: "Proven Excellence",
      icon: "🏆",
      title: "5x Recognized by Leadership",
      desc: "Consistent track record of technical ownership, rapid incident response, and value creation recognized by leadership at Tech Mahindra.",
      points: [
        "Honored with <strong>5 work awards</strong> (1x Pat on the Back + 4x Ovation Awards).",
        "Commended for high-impact telemetry enhancements, production stability, and exceptional delivery."
      ]
    },
    {
      badge: "Team Velocity",
      icon: "🤝",
      title: "Agile Ownership & Stakeholder Trust",
      desc: "Direct cross-border collaboration with international clients and UK stakeholders in fast-moving Agile environments.",
      points: [
        "Effective technical communication with cross-functional product, QA, and business stakeholders.",
        "Fast ramp-up on complex enterprise domain logic with immediate production contribution."
      ]
    }
  ];

  const cardsHtml = reasons.map((r) => `
    <div class="why-hire-card">
      <span class="why-hire-badge">${esc(r.badge)}</span>
      <h3 class="why-hire-card-title">${r.icon} ${esc(r.title)}</h3>
      <p class="why-hire-card-desc">${r.desc}</p>
      <ul class="why-hire-points">
        ${r.points.map((p) => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  container.innerHTML = `
    <h2 class="section-title">Why You Should Hire Me</h2>
    <p class="section-subtitle">Key value propositions, technical strengths, and proven business impact I bring to your engineering team</p>
    <div class="why-hire-grid">
      ${cardsHtml}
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
      return `<span ${highlightCls}>${esc(step)}</span>${
        i < comp.careerLadder.length - 1 ? ' <span style="opacity:0.4;">→</span> ' : ''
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
   SKILLS & TECHNICAL DOMAINS (Seera Cards with Search)
   ========================================================================== */
export function createSkillsViewController(domainsData) {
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
