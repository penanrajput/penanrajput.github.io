import {
  renderWhyHireMeView,
  renderExperienceView,
  createSkillsViewController,
  renderAwardsView,
  renderEducationView
} from './views.js';

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function fetchJson(path) {
  const url = `${path}?_t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

function renderHero(portfolio) {
  const navAvatar = document.getElementById('nav-avatar');
  const heroAvatar = document.getElementById('hero-avatar');
  const heroName = document.getElementById('hero-name');
  const heroTitle = document.getElementById('hero-title');
  const heroBio = document.getElementById('hero-bio');
  const getInTouchBtn = document.getElementById('btn-get-in-touch');
  const navTouchBtn = document.getElementById('nav-touch-btn');
  const downloadResumeBtn = document.getElementById('btn-download-resume');
  const navResumeBtn = document.getElementById('nav-resume-btn');
  const socialStrip = document.getElementById('hero-social-strip');

  if (navAvatar && portfolio.avatarUrl) navAvatar.src = portfolio.avatarUrl;
  if (heroAvatar && portfolio.avatarUrl) heroAvatar.src = portfolio.avatarUrl;
  if (heroName) heroName.textContent = portfolio.fullName;
  if (heroTitle) heroTitle.textContent = `${portfolio.designation} • ${portfolio.companyName}`;
  if (heroBio) heroBio.textContent = portfolio.profileSummary;

  if (getInTouchBtn) getInTouchBtn.href = `mailto:${portfolio.email}`;
  if (navTouchBtn) navTouchBtn.href = `mailto:${portfolio.email}`;
  if (downloadResumeBtn) downloadResumeBtn.href = portfolio.resumeUrl;
  if (navResumeBtn) navResumeBtn.href = portfolio.resumeUrl;

  if (socialStrip) {
    socialStrip.innerHTML = `
      <a href="mailto:${esc(portfolio.email)}" class="social-pill" title="Send Email">
        <span>✉️</span>
        <span>${esc(portfolio.email)}</span>
      </a>
      <a href="tel:${esc(portfolio.mobileNo)}" class="social-pill" title="Direct Phone Call">
        <span>📞</span>
        <span>${esc(portfolio.mobileNo)}</span>
      </a>
      <span class="social-pill" title="Location">
        <span>📍</span>
        <span>${esc(portfolio.companyLocation)}</span>
      </span>
      <a href="${esc(portfolio.links.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-pill" title="LinkedIn Profile">
        <span>🔗</span>
        <span>LinkedIn</span>
      </a>
      <a href="${esc(portfolio.links.github)}" target="_blank" rel="noopener noreferrer" class="social-pill" title="GitHub Profile">
        <span>💻</span>
        <span>GitHub</span>
      </a>
      <a href="${esc(portfolio.links.leetcode)}" target="_blank" rel="noopener noreferrer" class="social-pill accent-pill" title="LeetCode Profile">
        <span>⚡</span>
        <span>LeetCode (469 Solved)</span>
      </a>
      <a href="${esc(portfolio.links.geeksforgeeks)}" target="_blank" rel="noopener noreferrer" class="social-pill" title="GeeksforGeeks Profile">
        <span>🟢</span>
        <span>GeeksforGeeks</span>
      </a>
    `;
  }
}

function renderKpis(portfolio) {
  const kpiGrid = document.getElementById('metrics-grid');
  if (kpiGrid && portfolio.kpis) {
    kpiGrid.innerHTML = portfolio.kpis
      .map((kpi) => `
        <div class="metric-card">
          <div class="metric-val">${esc(kpi.value)}</div>
          <div class="metric-lbl">${esc(kpi.label)}</div>
        </div>
      `)
      .join('');
  }
}

async function init() {
  const whyHireMeSection = document.getElementById('why-hire-me-section');
  const expSection = document.getElementById('experience-section');
  const skillsSection = document.getElementById('skills-section');
  const awardsSection = document.getElementById('awards-section');
  const eduSection = document.getElementById('education-section');

  try {
    const [portfolio, experience, domains, awards] = await Promise.all([
      fetchJson('assets/data/portfolio.json'),
      fetchJson('assets/data/experience.json'),
      fetchJson('assets/data/domains_skills.json'),
      fetchJson('assets/data/awards.json')
    ]);

    // 1. Render Hero Profile & Contact Information
    renderHero(portfolio);

    // 2. Render Key Highlight Metrics
    renderKpis(portfolio);

    // 3. Render Top-to-Down Sections:
    // First: Why You Should Hire Me
    if (whyHireMeSection) {
      renderWhyHireMeView(whyHireMeSection);
    }

    // Second: Work Experience & Multi-Client Projects
    if (expSection) {
      renderExperienceView(expSection, experience);
    }

    // Third: Skills & Technical Domains
    if (skillsSection) {
      const skillsCtrl = createSkillsViewController(domains);
      skillsCtrl.render(skillsSection);
    }

    // Third: Honors & Work Awards (All Tech Mahindra)
    if (awardsSection) {
      renderAwardsView(awardsSection, awards);
    }

    // Fourth: Academic Education
    if (eduSection && portfolio.education) {
      renderEducationView(eduSection, portfolio.education);
    }
  } catch (err) {
    console.error('Initialization error:', err);
  }
}

document.addEventListener('DOMContentLoaded', init);
