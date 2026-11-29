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
  const stages = data.stages || (data.whyHireMe && data.whyHireMe.stages) || [];
  const headline = data.headline;
  const nodeDetails = data.nodeDetails || {};

  // Auto-assign IDs if omitted and index Level 3 details
  stages.forEach((st, sIdx) => {
    st.id = st.id || `s-${sIdx}`;
    (st.domains || []).forEach((dm, dIdx) => {
      dm.id = dm.id || `s-${sIdx}-d-${dIdx}`;
      (dm.techs || []).forEach((tc, tIdx) => {
        tc.id = tc.id || `s-${sIdx}-d-${dIdx}-t-${tIdx}`;
        if (tc.done || tc.knowledge || tc.impact) {
          nodeDetails[tc.id] = {
            title: tc.title,
            icon: tc.icon,
            done: tc.done,
            knowledge: tc.knowledge,
            impact: tc.impact
          };
        }
        // Auto-assign Level 4 IDs
        const subtechs = tc.subtechs || tc.items || tc.level4 || [];
        subtechs.forEach((sub, subIdx) => {
          sub.id = sub.id || `${tc.id}-sub-${subIdx}`;
        });
      });
    });
  });

  let activeL1Id = stages[0]?.id || 's-0';
  let isL1Expanded = true;

  let activeL2Id = stages[0]?.domains[0]?.id || 's-0-d-0';
  let isL2Expanded = true;

  let activeL3Id = stages[0]?.domains[0]?.techs[0]?.id || 's-0-d-0-t-0';
  let isL3Expanded = true;

  const firstSubs = stages[0]?.domains[0]?.techs[0]?.subtechs || stages[0]?.domains[0]?.techs[0]?.items || [];
  let activeL4Id = firstSubs[0]?.id || '';
  let currentLockedId = activeL3Id;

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

  // Popover functions
  const popoverEl = document.getElementById('cascade-hover-popover');

  function showHoverPopup(targetEl, id) {
    const detailData = nodeDetails[id];
    if (!detailData || !popoverEl) return;

    popoverEl.innerHTML = `
      <div class="popover-header-row">
        <span class="popover-icon">${esc(detailData.icon || '⚡')}</span>
        <h4 class="popover-title">${esc(detailData.title || '')}</h4>
      </div>
      <div class="popover-points-list">
        <div class="popover-point-item">
          <span class="popover-point-badge">A</span>
          <div class="popover-point-content">
            <span class="popover-point-label">A) What I Have Done</span>
            <p class="popover-point-text">${esc(detailData.done || '')}</p>
          </div>
        </div>
        <div class="popover-point-item">
          <span class="popover-point-badge">B</span>
          <div class="popover-point-content">
            <span class="popover-point-label">B) What Knowledge I Gained</span>
            <p class="popover-point-text">${esc(detailData.knowledge || '')}</p>
          </div>
        </div>
        <div class="popover-point-item popover-impact-item">
          <span class="popover-point-badge badge-impact">C</span>
          <div class="popover-point-content">
            <span class="popover-point-label">C) Real Business &amp; Technical Impact</span>
            <p class="popover-point-text">${esc(detailData.impact || '')}</p>
          </div>
        </div>
      </div>
    `;

    const targetRect = targetEl.getBoundingClientRect();
    const popoverWidth = 420;
    const popoverHeight = 310;
    const margin = 16;

    let left = targetRect.right + margin;
    if (left + popoverWidth > window.innerWidth - margin) {
      left = targetRect.left - popoverWidth - margin;
    }
    if (left < margin) {
      left = Math.max(margin, (window.innerWidth - popoverWidth) / 2);
    }

    let top = targetRect.top - 20;
    if (top + popoverHeight > window.innerHeight - margin) {
      top = window.innerHeight - popoverHeight - margin;
    }
    if (top < margin) {
      top = margin;
    }

    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
    popoverEl.classList.add('is-visible');
  }

  function hideHoverPopup() {
    if (popoverEl) {
      popoverEl.classList.remove('is-visible');
    }
  }

  function renderDetailCard(id) {
    const detailData = nodeDetails[id] || nodeDetails[activeL3Id];
    const detailContainer = container.querySelector('#why-detail-container');
    if (!detailData || !detailContainer) return;

    detailContainer.innerHTML = `
      <div class="cascade-detail-card">
        <div class="detail-header-row">
          <span class="detail-icon-circle">${esc(detailData.icon || '⚡')}</span>
          <h3 class="detail-title">${esc(detailData.title || '')}</h3>
        </div>
        <div class="detail-points-grid">
          <div class="detail-point-item">
            <span class="detail-point-badge">A</span>
            <div class="detail-point-content">
              <span class="detail-point-label">A) What I Have Done</span>
              <p class="detail-point-text">${esc(detailData.done || '')}</p>
            </div>
          </div>
          <div class="detail-point-item">
            <span class="detail-point-badge">B</span>
            <div class="detail-point-content">
              <span class="detail-point-label">B) What Knowledge I Gained</span>
              <p class="detail-point-text">${esc(detailData.knowledge || '')}</p>
            </div>
          </div>
          <div class="detail-point-item impact-highlight-item">
            <span class="detail-point-badge badge-impact">C</span>
            <div class="detail-point-content">
              <span class="detail-point-label">C) Real Business &amp; Technical Impact</span>
              <p class="detail-point-text">${esc(detailData.impact || '')}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderView() {
    const currentStage = getActiveStage();
    const currentDomain = getActiveDomain(currentStage);
    const currentTech = getActiveTech(currentDomain);

    const headlineHtml = headline ? `
      <div class="why-hire-personal-card">
        <div class="personal-card-top">
          <span class="heart-badge">❤️ ${esc(headline.tag || 'Straight from the heart')}</span>
          <span class="awards-badge">🏆 ${esc(headline.awardsPill || '5x Awards from Tech Mahindra')}</span>
        </div>
        <h2 class="personal-title">${esc(headline.title || 'I am more than my resume.')}</h2>
        <p class="personal-text">${esc(headline.subtitle || '')}</p>
      </div>
    ` : '';

    // Column 1: Level 1 Pipeline Stages (Minimal: Icon + Title + Toggle)
    const col1Html = stages.map((st, i) => {
      const isActive = isL1Expanded && st.id === activeL1Id;
      const cls = isActive ? 'cascade-node l1-node is-active' : 'cascade-node l1-node';
      const toggleIcon = isActive ? '−' : '+';
      const arrowDown = i < stages.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
      return `
        <div class="${cls}" data-id="${st.id}" data-level="1" role="button" tabindex="0">
          <div class="node-main-row">
            <span class="node-icon">${esc(st.icon)}</span>
            <h4 class="node-title">${esc(st.title)}</h4>
            <span class="expand-toggle-icon" title="${isActive ? 'Collapse Level 2' : 'Expand Level 2'}">${toggleIcon}</span>
          </div>
        </div>
        ${arrowDown}
      `;
    }).join('');

    // Column 2: Level 2 Domains (Minimal: Icon + Title + Toggle)
    const domains = currentStage?.domains || [];
    let col2Html = '';
    if (!isL1Expanded) {
      col2Html = '<div class="empty-column-state">Click <strong>+</strong> on any Stage to expand</div>';
    } else {
      col2Html = domains.map((dm, i) => {
        const isActive = isL2Expanded && dm.id === activeL2Id;
        const cls = isActive ? 'cascade-node l2-node is-active' : 'cascade-node l2-node';
        const toggleIcon = isActive ? '−' : '+';
        const arrowDown = i < domains.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
        return `
          <div class="${cls}" data-id="${dm.id}" data-level="2" role="button" tabindex="0">
            <div class="node-main-row">
              <span class="node-icon">${esc(dm.icon)}</span>
              <h4 class="node-title">${esc(dm.title)}</h4>
              <span class="expand-toggle-icon" title="${isActive ? 'Collapse Level 3' : 'Expand Level 3'}">${toggleIcon}</span>
            </div>
          </div>
          ${arrowDown}
        `;
      }).join('');
    }

    // Column 3: Level 3 Technologies (Minimal: Icon + Title + Leaf Dot / Toggle)
    const techs = currentDomain?.techs || [];
    let col3Html = '';
    if (!isL1Expanded || !isL2Expanded) {
      col3Html = '<div class="empty-column-state">Click <strong>+</strong> on any Domain to expand</div>';
    } else {
      col3Html = techs.map((tc, i) => {
        const isActive = tc.id === activeL3Id;
        const subs = tc.subtechs || tc.items || tc.level4 || [];
        const hasSubs = subs.length > 0;
        const cls = isActive ? 'cascade-node l3-node is-active' : 'cascade-node l3-node';
        const arrowDown = i < techs.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
        const indicator = hasSubs
          ? `<span class="expand-toggle-icon" title="${isActive && isL3Expanded ? 'Collapse Level 4' : 'Expand Level 4'}">${isActive && isL3Expanded ? '−' : '+'}</span>`
          : `<span class="leaf-dot-icon"></span>`;
        return `
          <div class="${cls}" data-id="${tc.id}" data-level="3" role="button" tabindex="0">
            <div class="node-main-row">
              <span class="node-icon">${esc(tc.icon)}</span>
              <h4 class="node-title">${esc(tc.title)}</h4>
              ${indicator}
            </div>
          </div>
          ${arrowDown}
        `;
      }).join('');
    }

    // Column 4: Level 4 Sub-topics / Components (Minimal: Icon + Title)
    const subtechs = currentTech?.subtechs || currentTech?.items || currentTech?.level4 || [];
    let col4Html = '';
    if (!isL1Expanded || !isL2Expanded || !isL3Expanded) {
      col4Html = '<div class="empty-column-state">Click <strong>+</strong> on any Technology to expand</div>';
    } else if (subtechs.length === 0) {
      col4Html = '<div class="empty-column-state">No Level 4 sub-topics added yet</div>';
    } else {
      col4Html = subtechs.map((sub, i) => {
        const isActive = sub.id === activeL4Id;
        const cls = isActive ? 'cascade-node l4-node is-active' : 'cascade-node l4-node';
        const arrowDown = i < subtechs.length - 1 ? '<div class="cascade-v-arrow">↓</div>' : '';
        return `
          <div class="${cls}" data-id="${sub.id}" data-level="4" role="button" tabindex="0">
            <div class="node-main-row">
              <span class="node-icon">${esc(sub.icon || '⚡')}</span>
              <h4 class="node-title">${esc(sub.title || '')}</h4>
              <span class="leaf-dot-icon"></span>
            </div>
          </div>
          ${arrowDown}
        `;
      }).join('');
    }

    container.innerHTML = `
      ${headlineHtml}

      <div class="section-header-wrap">
        <h2 class="section-main-title">
          <span>📋</span>
          <span>Why You Should Hire Me</span>
        </h2>
        <p class="section-main-sub">Click Level 1 ➔ Level 2 ➔ Level 3 to expand, hover or click Level 3 to inspect practical execution &amp; production impact</p>
      </div>

      <div class="cascade-shell">
        <div class="cascade-scroll-wrap" id="why-scroll-wrap">
          <div class="cascade-columns-layout" id="why-cascade-layout">
          <svg class="cascade-svg-overlay" id="why-cascade-svg">
            <defs>
              <marker id="arrow-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8" />
              </marker>
              <marker id="arrow-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#a855f7" />
              </marker>
              <marker id="arrow-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
              </marker>
            </defs>
            <path id="why-svg-path-1" class="cascade-flow-path path-cyan" />
            <path id="why-svg-path-2" class="cascade-flow-path path-purple" />
            <path id="why-svg-path-3" class="cascade-flow-path path-emerald" />
          </svg>

          <!-- Column 1 -->
          <div class="cascade-column">
            <div class="column-header col-hdr-1">
              <span class="col-step-num">1</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 1: Pipeline Stage</span>
                <span class="col-hdr-sub">${stages.length} Stages (Top-Down)</span>
              </div>
            </div>
            <div class="cascade-nodes-list">${col1Html}</div>
          </div>

          <div class="cascade-col-gutter"></div>

          <!-- Column 2 -->
          <div class="cascade-column">
            <div class="column-header col-hdr-2">
              <span class="col-step-num">2</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 2: Core Domain</span>
                <span class="col-hdr-sub">${isL1Expanded ? domains.length : 0} Domain Submenu</span>
              </div>
            </div>
            <div class="cascade-nodes-list">${col2Html}</div>
          </div>

          <div class="cascade-col-gutter"></div>

          <!-- Column 3 -->
          <div class="cascade-column">
            <div class="column-header col-hdr-3">
              <span class="col-step-num">3</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 3: Tools &amp; Tech</span>
                <span class="col-hdr-sub">${(isL1Expanded && isL2Expanded) ? techs.length : 0} Technologies</span>
              </div>
            </div>
            <div class="cascade-nodes-list">${col3Html}</div>
          </div>

          <div class="cascade-col-gutter"></div>

          <!-- Column 4 -->
          <div class="cascade-column">
            <div class="column-header col-hdr-4">
              <span class="col-step-num">4</span>
              <div class="col-hdr-text">
                <span class="col-hdr-title">Level 4: Component / Use Case</span>
                <span class="col-hdr-sub">${(isL1Expanded && isL2Expanded && isL3Expanded) ? subtechs.length : 0} Components</span>
              </div>
            </div>
            <div class="cascade-nodes-list">${col4Html}</div>
          </div>
        </div>
      </div>
    </div>

      <div id="why-detail-container"></div>
    `;

    renderDetailCard(currentLockedId);

    // Attach listeners for Why Hire Me cards: A/B/C popup is ONLY for Level 3
    const nodeEls = container.querySelectorAll('.cascade-node');
    nodeEls.forEach(el => {
      const id = el.getAttribute('data-id');
      const level = parseInt(el.getAttribute('data-level'), 10);

      el.addEventListener('mouseenter', () => {
        if (level === 3) {
          showHoverPopup(el, id);
          renderDetailCard(id);
        } else {
          hideHoverPopup();
        }
      });

      el.addEventListener('mouseleave', () => {
        hideHoverPopup();
      });

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        hideHoverPopup();

        if (level === 1) {
          if (activeL1Id === id && isL1Expanded) {
            isL1Expanded = false;
          } else {
            activeL1Id = id;
            isL1Expanded = true;
            const newStage = stages.find(s => s.id === id);
            if (newStage && newStage.domains && newStage.domains.length > 0) {
              activeL2Id = newStage.domains[0].id;
              isL2Expanded = true;
              const newDm = newStage.domains[0];
              if (newDm.techs && newDm.techs.length > 0) {
                activeL3Id = newDm.techs[0].id;
                isL3Expanded = true;
                currentLockedId = newDm.techs[0].id;
                const subs = newDm.techs[0].subtechs || newDm.techs[0].items || newDm.techs[0].level4 || [];
                activeL4Id = subs[0]?.id || '';
              }
            }
          }
        } else if (level === 2) {
          if (activeL2Id === id && isL2Expanded) {
            isL2Expanded = false;
          } else {
            activeL2Id = id;
            isL2Expanded = true;
            const currentSt = getActiveStage();
            const newDm = (currentSt.domains || []).find(d => d.id === id);
            if (newDm && newDm.techs && newDm.techs.length > 0) {
              activeL3Id = newDm.techs[0].id;
              isL3Expanded = true;
              currentLockedId = newDm.techs[0].id;
              const subs = newDm.techs[0].subtechs || newDm.techs[0].items || newDm.techs[0].level4 || [];
              activeL4Id = subs[0]?.id || '';
            }
          }
        } else if (level === 3) {
          if (activeL3Id === id && isL3Expanded) {
            isL3Expanded = false;
          } else {
            activeL3Id = id;
            isL3Expanded = true;
            const currentDm = getActiveDomain(getActiveStage());
            const newTc = (currentDm.techs || []).find(t => t.id === id);
            const subs = newTc?.subtechs || newTc?.items || newTc?.level4 || [];
            activeL4Id = subs[0]?.id || '';
          }
          currentLockedId = id;
        } else if (level === 4) {
          activeL4Id = id;
        }

        renderView();

        // ONLY show popup for Level 3 on click
        if (level === 3) {
          requestAnimationFrame(() => {
            const clickedEl = container.querySelector(`.cascade-node[data-id="${id}"]`);
            if (clickedEl) {
              showHoverPopup(clickedEl, id);
            }
          });
        }
      });
    });

    requestAnimationFrame(() => {
      drawWhyConnectorPaths();
    });
  }

  function drawWhyConnectorPaths() {
    const layout = container.querySelector('#why-cascade-layout');
    const path1 = container.querySelector('#why-svg-path-1');
    const path2 = container.querySelector('#why-svg-path-2');
    const path3 = container.querySelector('#why-svg-path-3');

    if (!layout || !path1 || !path2) return;

    if (!isL1Expanded) {
      path1.setAttribute('d', '');
      path2.setAttribute('d', '');
      if (path3) path3.setAttribute('d', '');
      return;
    }

    const activeL1 = container.querySelector(`.l1-node[data-id="${activeL1Id}"]`);
    const activeL2 = container.querySelector(`.l2-node[data-id="${activeL2Id}"]`);
    const activeL3 = container.querySelector(`.l3-node[data-id="${activeL3Id}"]`);
    const activeL4 = container.querySelector(`.l4-node[data-id="${activeL4Id}"]`);

    const layoutRect = layout.getBoundingClientRect();

    if (activeL1 && activeL2) {
      const r1 = activeL1.getBoundingClientRect();
      const r2 = activeL2.getBoundingClientRect();

      const x1 = Math.round(r1.right - layoutRect.left);
      const y1 = Math.round((r1.top + r1.bottom) / 2 - layoutRect.top);
      const x2 = Math.round(r2.left - layoutRect.left);
      const y2 = Math.round((r2.top + r2.bottom) / 2 - layoutRect.top);

      const dx = x2 - x1;
      const cx1 = x1 + Math.round(dx * 0.45);
      const cx2 = x2 - Math.round(dx * 0.45);

      path1.setAttribute('d', `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2 - 4} ${y2}`);
    } else {
      path1.setAttribute('d', '');
    }

    if (isL2Expanded && activeL2 && activeL3) {
      const r2 = activeL2.getBoundingClientRect();
      const r3 = activeL3.getBoundingClientRect();

      const x3 = Math.round(r2.right - layoutRect.left);
      const y3 = Math.round((r2.top + r2.bottom) / 2 - layoutRect.top);
      const x4 = Math.round(r3.left - layoutRect.left);
      const y4 = Math.round((r3.top + r3.bottom) / 2 - layoutRect.top);

      const dx2 = x4 - x3;
      const cx3 = x3 + Math.round(dx2 * 0.45);
      const cx4 = x4 - Math.round(dx2 * 0.45);

      path2.setAttribute('d', `M ${x3} ${y3} C ${cx3} ${y3}, ${cx4} ${y4}, ${x4 - 4} ${y4}`);
    } else {
      path2.setAttribute('d', '');
    }

    if (isL3Expanded && activeL3 && activeL4 && path3) {
      const r3 = activeL3.getBoundingClientRect();
      const r4 = activeL4.getBoundingClientRect();

      const x5 = Math.round(r3.right - layoutRect.left);
      const y5 = Math.round((r3.top + r3.bottom) / 2 - layoutRect.top);
      const x6 = Math.round(r4.left - layoutRect.left);
      const y6 = Math.round((r4.top + r4.bottom) / 2 - layoutRect.top);

      const dx3 = x6 - x5;
      const cx5 = x5 + Math.round(dx3 * 0.45);
      const cx6 = x6 - Math.round(dx3 * 0.45);

      path3.setAttribute('d', `M ${x5} ${y5} C ${cx5} ${y5}, ${cx6} ${y6}, ${x6 - 4} ${y6}`);
    } else if (path3) {
      path3.setAttribute('d', '');
    }
  }

  window.addEventListener('resize', drawWhyConnectorPaths);
  const scrollWrap = container.querySelector('#why-scroll-wrap');
  if (scrollWrap) {
    scrollWrap.addEventListener('scroll', drawWhyConnectorPaths, { passive: true });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.cascade-node') && !e.target.closest('#cascade-hover-popover')) {
      hideHoverPopup();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideHoverPopup();
  });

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
   SKILLS SECTION (Level 3 Only, Minimal Cards, Auto-derived from is_skill)
   ========================================================================== */
export function renderSkillsView(container, data = {}) {
  // Auto-derive skills from stages where `is_skill === true` (grouping by skill_name/domain)
  const groupMap = new Map();
  (data.stages || []).forEach(stage => {
    (stage.domains || []).forEach(dm => {
      if (dm.is_skill === true && dm.techs && dm.techs.length > 0) {
        const domainName = dm.skill_name || dm.title;
        if (!groupMap.has(domainName)) {
          groupMap.set(domainName, {
            domain: domainName,
            icon: dm.icon || '⚡',
            techs: []
          });
        }
        const grp = groupMap.get(domainName);
        dm.techs.forEach(tc => {
          grp.techs.push({
            title: tc.title,
            icon: tc.icon || '⚡'
          });
        });
      }
    });
  });
  const groups = Array.from(groupMap.values());

  const groupsHtml = groups.map(group => {
    const domainTitle = group.domain || group.domainTitle || '';
    const domainIcon = group.icon || group.domainIcon || '⚡';
    const techsHtml = (group.techs || []).map(tc => {
      return `
        <div class="skill-l3-card" data-title="${esc(tc.title)}" title="${esc(tc.title)}">
          <span class="skill-l3-icon">${esc(tc.icon || '⚡')}</span>
          <span class="skill-l3-title">${esc(tc.title || '')}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="skills-domain-card" data-domain="${esc(domainTitle)}">
        <div class="skills-domain-header">
          <span class="skills-domain-icon">${esc(domainIcon)}</span>
          <h3 class="skills-domain-title">${esc(domainTitle)}</h3>
        </div>
        <div class="skills-techs-container">
          ${techsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="skills-controls-row">
      <div class="section-header-wrap" style="margin-bottom: 0;">
        <h2 class="section-main-title">
          <span>⚡</span>
          <span>Technical Skills &amp; Execution Tools</span>
        </h2>
        <p class="section-main-sub">Core backend technologies and execution engines</p>
      </div>

      <div class="skills-search-wrap">
        <span class="skills-search-icon">🔍</span>
        <input 
          type="search" 
          id="skills-search-input" 
          class="skills-search-input" 
          placeholder="Search skills (e.g. Kafka, Redis, Docker)..." 
          autocomplete="off" 
          aria-label="Search skills"
        />
        <button type="button" id="skills-search-clear" class="skills-search-clear" title="Clear search" aria-label="Clear search" style="display: none;">✕</button>
      </div>
    </div>

    <div class="skills-search-feedback" id="skills-search-feedback" style="display: none;"></div>

    <div class="skills-domain-grid" id="skills-domain-grid">
      ${groupsHtml}
    </div>

    <div class="skills-empty-message" id="skills-empty-message" style="display: none;">
      <span style="font-size: 20px;">🔍</span>
      <span>No skills found matching "<strong id="skills-empty-query"></strong>"</span>
    </div>
  `;

  // Attach interactive search filtering
  const searchInput = container.querySelector('#skills-search-input');
  const clearBtn = container.querySelector('#skills-search-clear');
  const feedbackEl = container.querySelector('#skills-search-feedback');
  const emptyEl = container.querySelector('#skills-empty-message');
  const emptyQueryEl = container.querySelector('#skills-empty-query');
  const domainCards = container.querySelectorAll('.skills-domain-card');

  if (!searchInput) return;

  function handleFilter() {
    const rawVal = searchInput.value || '';
    const q = rawVal.trim().toLowerCase();

    if (clearBtn) {
      clearBtn.style.display = q ? 'flex' : 'none';
    }

    if (!q) {
      domainCards.forEach(card => {
        card.style.display = '';
        card.querySelectorAll('.skill-l3-card').forEach(s => {
          s.style.display = '';
          s.classList.remove('is-highlight');
        });
      });
      if (feedbackEl) feedbackEl.style.display = 'none';
      if (emptyEl) emptyEl.style.display = 'none';
      return;
    }

    let totalMatches = 0;

    domainCards.forEach(card => {
      const domainName = (card.getAttribute('data-domain') || '').toLowerCase();
      const domainMatches = domainName.includes(q);
      const skillCards = card.querySelectorAll('.skill-l3-card');
      let domainMatchCount = 0;

      skillCards.forEach(s => {
        const skillName = (s.getAttribute('data-title') || '').toLowerCase();
        if (domainMatches || skillName.includes(q)) {
          s.style.display = '';
          s.classList.add('is-highlight');
          domainMatchCount++;
          totalMatches++;
        } else {
          s.style.display = 'none';
          s.classList.remove('is-highlight');
        }
      });

      if (domainMatchCount > 0) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });

    if (totalMatches === 0) {
      if (emptyEl) {
        emptyEl.style.display = 'flex';
        if (emptyQueryEl) emptyQueryEl.textContent = rawVal.trim();
      }
      if (feedbackEl) feedbackEl.style.display = 'none';
    } else {
      if (emptyEl) emptyEl.style.display = 'none';
      if (feedbackEl) {
        feedbackEl.style.display = 'block';
        feedbackEl.innerHTML = `Showing <strong style="color: #38bdf8;">${totalMatches}</strong> matching ${totalMatches === 1 ? 'skill' : 'skills'}`;
      }
    }
  }

  searchInput.addEventListener('input', handleFilter);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      handleFilter();
    });
  }
}
// Keep legacy export for backwards-compatibility if needed
export function createSkillsViewController(domainsData, dbMatrixData = null) {
  return {
    render: (container) => renderSkillsView(container, { stages: [] })
  };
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
