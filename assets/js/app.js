import {
  renderExperienceView,
  createSkillsViewController,
  renderAwardsView
} from './views.js';

const KPI_ICONS = {
  blue: '💼',
  teal: '⚡',
  amber: '💻',
  purple: '🏆'
};

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function fetchJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

function renderHero(portfolio) {
  const statusEl = document.getElementById('status-text');
  const nameEl = document.getElementById('hero-name');
  const designationEl = document.getElementById('hero-designation');
  const companyEl = document.getElementById('hero-company');
  const taglineEl = document.getElementById('hero-tagline');
  const avatar = document.getElementById('hero-avatar');

  if (statusEl) statusEl.textContent = portfolio.statusText || 'Open to Senior Backend / Java / Microservices Roles';
  if (nameEl) nameEl.textContent = portfolio.fullName;
  if (designationEl) designationEl.textContent = portfolio.designation;
  if (companyEl) companyEl.textContent = portfolio.companyName;
  if (taglineEl) taglineEl.textContent = portfolio.domainTagline;
  if (avatar && portfolio.avatarUrl) avatar.src = portfolio.avatarUrl;

  const stickyResumeBtn = document.getElementById('sticky-resume-btn');
  if (stickyResumeBtn && portfolio.resumeUrl) {
    stickyResumeBtn.href = portfolio.resumeUrl;
  }

  const contactStrip = document.getElementById('contact-strip');
  if (contactStrip) {
    contactStrip.innerHTML = `
      <a href="mailto:${esc(portfolio.email)}" class="contact-chip" title="Send Email">
        <span>✉️</span>
        <span>${esc(portfolio.email)}</span>
      </a>
      <a href="tel:${esc(portfolio.mobileNo)}" class="contact-chip" title="Call">
        <span>📞</span>
        <span>${esc(portfolio.mobileNo)}</span>
      </a>
      <span class="contact-chip" title="Location">
        <span>📍</span>
        <span>${esc(portfolio.companyLocation)}</span>
      </span>
      <a href="${esc(portfolio.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-chip link-accent">
        <span>🔗</span>
        <span>LinkedIn</span>
      </a>
      <a href="${esc(portfolio.links.github)}" target="_blank" rel="noopener noreferrer" class="contact-chip link-accent">
        <span>💻</span>
        <span>GitHub</span>
      </a>
      <a href="${esc(portfolio.links.leetcode)}" target="_blank" rel="noopener noreferrer" class="contact-chip leetcode-chip">
        <span>⚡</span>
        <span>LeetCode (469 Solved)</span>
      </a>
      <a href="${esc(portfolio.links.geeksforgeeks)}" target="_blank" rel="noopener noreferrer" class="contact-chip gfg-chip">
        <span>🟢</span>
        <span>GeeksforGeeks</span>
      </a>
      <a href="${esc(portfolio.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="resume-cta-btn">
        <span>⬇</span>
        <span>Download Resume</span>
      </a>
    `;
  }
}

function renderKpis(portfolio) {
  const kpiGrid = document.getElementById('kpi-grid');
  if (kpiGrid && portfolio.kpis) {
    kpiGrid.innerHTML = portfolio.kpis
      .map((kpi) => {
        const icon = KPI_ICONS[kpi.color] || '✨';
        return `
          <div class="kpi-card">
            <div class="kpi-icon-box kpi-${esc(kpi.color)}">${icon}</div>
            <div>
              <div class="kpi-value">${esc(kpi.value)}</div>
              <div class="kpi-label">${esc(kpi.label)}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }
}

function setupStickyHeader() {
  const stickyHeader = document.getElementById('sticky-header');
  const heroBanner = document.querySelector('.hero-banner');
  if (!stickyHeader || !heroBanner) return;

  const handleScroll = () => {
    const heroBottom = heroBanner.getBoundingClientRect().bottom;
    // When the bottom of the hero banner reaches or passes the top of the viewport
    if (heroBottom <= 0) {
      stickyHeader.classList.add('is-sticky');
    } else {
      stickyHeader.classList.remove('is-sticky');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

async function init() {
  const expSection = document.getElementById('experience-section');
  const skillsSection = document.getElementById('skills-section');
  const awardsSection = document.getElementById('awards-section');

  try {
    const [portfolio, experience, domains, awards] = await Promise.all([
      fetchJson('assets/data/portfolio.json'),
      fetchJson('assets/data/experience.json'),
      fetchJson('assets/data/domains_skills.json'),
      fetchJson('assets/data/awards.json')
    ]);

    renderHero(portfolio);
    renderKpis(portfolio);
    setupStickyHeader();

    if (expSection) {
      renderExperienceView(expSection, experience);
    }

    if (skillsSection) {
      const skillsCtrl = createSkillsViewController(domains);
      skillsCtrl.render(skillsSection);
    }

    if (awardsSection) {
      renderAwardsView(awardsSection, awards);
    }
  } catch (err) {
    console.error('Initialization error:', err);
  }
}

document.addEventListener('DOMContentLoaded', init);
