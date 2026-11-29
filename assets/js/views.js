function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   WHY YOU SHOULD HIRE ME (Data-driven Neo4j Pipeline Graph & Breakdown Details)
   ========================================================================== */
export function renderWhyHireMeView(container, data = {}) {
  const headline = data.headline;
  const config = data.graphConfig || {};
  const pipelineStages = data.pipelineStages || [];
  const stageFlowRels = data.stageFlowRels || ['DRIVES', 'PERSISTS_TO', 'VERIFIED_IN', 'PACKAGES_FOR', 'DEPLOYS_TO'];
  const nodeDetails = data.nodeDetails || {};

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

  container.innerHTML = `
    <h2 class="section-title">Why You Should Hire Me</h2>
    <p class="section-subtitle">Interactive Neo4j Pipeline Graph: Hover or click any node to inspect real engineering execution below</p>
    ${headlineHtml}

    <div class="neo-graph-shell">
      <div class="neo-top-bar">
        <div class="neo-title-group">
          <h3 class="neo-diagram-title">${esc(config.title || 'End-to-End Backend Engineering Graph')}</h3>
          <span class="neo-pill neo-pill-badge">${esc(config.badgeNeo || 'Neo4j Full Graph (LR)')}</span>
          <span class="neo-pill neo-pill-level">${esc(config.badgeLevel || 'Level 1 → Level 2 → Level 3')}</span>
        </div>

        <div class="neo-controls">
          <button class="neo-btn" id="neo-fit-btn">Fit to Screen</button>
          <button class="neo-btn" id="neo-toggle-physics-btn">Physics: ON</button>
          <button class="neo-btn" id="neo-reset-btn">Reset Graph</button>
        </div>
      </div>

      <div class="neo-legend">
        <span class="neo-legend-item">
          <span class="neo-legend-dot" style="width:13px;height:13px;background:#38bdf8;"></span>
          Level 1: Pipeline Stage (Large)
        </span>
        <span class="neo-legend-item">
          <span class="neo-legend-dot" style="width:10px;height:10px;background:#a855f7;"></span>
          Level 2: Core Domain (Medium)
        </span>
        <span class="neo-legend-item">
          <span class="neo-legend-dot" style="width:8px;height:8px;background:#10b981;"></span>
          Level 3: Tools &amp; Tech (Small)
        </span>
        <span class="neo-legend-hint">
          💡 ${esc(config.hint || 'Hover or click any node to see ground-reality details below • Drag nodes • Zoom with scroll')}
        </span>
      </div>

      <div class="neo-canvas-wrap">
        <svg id="neo-graph"></svg>
      </div>

      <div class="neo-status-bar">
        <span>${esc(config.cypherQuery || ':MATCH (s:Stage)-[:FLOWS_TO]->(next:Stage) RETURN *')}</span>
        <span>Interactive Physics &amp; Live Details Inspection</span>
      </div>
    </div>

    <!-- Live Dynamic Detail Breakdown Card -->
    <div id="why-hire-detail-container"></div>
  `;

  // Initialize interactive Neo4j physics graph engine
  initNeo4jGraph(container, pipelineStages, stageFlowRels, nodeDetails);
}

function initNeo4jGraph(container, pipelineStages, stageFlowRels, nodeDetails) {
  const svg = container.querySelector('#neo-graph');
  const detailContainer = container.querySelector('#why-hire-detail-container');
  const togglePhysicsBtn = container.querySelector('#neo-toggle-physics-btn');
  const resetBtn = container.querySelector('#neo-reset-btn');
  const fitBtn = container.querySelector('#neo-fit-btn');

  if (!svg || !detailContainer) return;

  const levelStyles = {
    1: {
      fill: '#0c4a6e',
      stroke: '#38bdf8',
      halo: 'rgba(56, 189, 248, 0.28)',
      r: 56,
      fontSize: 12.5,
      fontWeight: '700',
      lineHeight: 15,
      strokeWidth: 3,
      tag: 'Level 1: Pipeline Stage',
      badgeBg: 'rgba(56, 189, 248, 0.15)',
      badgeColor: '#38bdf8'
    },
    2: {
      fill: '#4c1d95',
      stroke: '#a855f7',
      halo: 'rgba(168, 85, 247, 0.28)',
      r: 40,
      fontSize: 10.5,
      fontWeight: '600',
      lineHeight: 13,
      strokeWidth: 2.3,
      tag: 'Level 2: Core Domain',
      badgeBg: 'rgba(168, 85, 247, 0.15)',
      badgeColor: '#c084fc'
    },
    3: {
      fill: '#064e3b',
      stroke: '#10b981',
      halo: 'rgba(16, 185, 129, 0.28)',
      r: 28,
      fontSize: 8.8,
      fontWeight: '600',
      lineHeight: 10.5,
      strokeWidth: 1.8,
      tag: 'Level 3: Tools & Tech',
      badgeBg: 'rgba(16, 185, 129, 0.15)',
      badgeColor: '#34d399'
    }
  };

  let physicsEnabled = true;
  let nodes = [];
  let edges = [];
  let selectedNodeId = 'l3-dep-3'; // Default selection: Alerting App!
  let viewX = 40, viewY = 20, viewScale = 1;

  function renderDetail(id) {
    const item = nodeDetails[id];
    if (!item) return;

    const nodeObj = nodes.find(n => n.id === id);
    const level = nodeObj ? nodeObj.level : 3;
    const st = levelStyles[level];

    detailContainer.innerHTML = `
      <div class="neo-detail-card">
        <div class="neo-detail-header">
          <div class="neo-detail-title-wrap">
            <div class="neo-detail-icon-badge" style="background:${st.fill}; border-color:${st.stroke};">
              ${esc(item.icon || '⚡')}
            </div>
            <div>
              <h4 class="neo-detail-title">${esc(item.title)}</h4>
              <span class="neo-detail-sub">Ground Reality Engineering Breakdown</span>
            </div>
          </div>
          <span class="neo-detail-level-pill" style="background:${st.badgeBg}; color:${st.badgeColor}; border:1px solid ${st.stroke};">
            ${esc(st.tag)}
          </span>
        </div>

        <div class="neo-detail-grid">
          <div class="neo-detail-row">
            <span class="neo-detail-icon">🔨</span>
            <div class="neo-detail-content">
              <span class="neo-detail-label">What I Have Done</span>
              <p class="neo-detail-text">${esc(item.done)}</p>
            </div>
          </div>

          <div class="neo-detail-row">
            <span class="neo-detail-icon">💡</span>
            <div class="neo-detail-content">
              <span class="neo-detail-label">What Knowledge I Gained</span>
              <p class="neo-detail-text">${esc(item.knowledge)}</p>
            </div>
          </div>

          <div class="neo-detail-row neo-impact-row">
            <span class="neo-detail-icon">🚀</span>
            <div class="neo-detail-content">
              <span class="neo-detail-label">Real Business &amp; Technical Impact</span>
              <p class="neo-detail-text">${esc(item.impact)}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function fitToViewport() {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height || !nodes.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    nodes.forEach(n => {
      const r = levelStyles[n.level].r + 18;
      minX = Math.min(minX, n.x - r);
      maxX = Math.max(maxX, n.x + r);
      minY = Math.min(minY, n.y - r);
      maxY = Math.max(maxY, n.y + r);
    });
    const graphW = maxX - minX;
    const graphH = maxY - minY;
    const pad = 24;
    const scaleX = (rect.width - pad * 2) / graphW;
    const scaleY = (rect.height - pad * 2) / graphH;
    viewScale = Math.min(1.15, Math.max(0.35, Math.min(scaleX, scaleY)));
    viewX = (rect.width - graphW * viewScale) / 2 - minX * viewScale;
    viewY = (rect.height - graphH * viewScale) / 2 - minY * viewScale;
    updateViewportTransform();
  }

  function initGraphData() {
    nodes = [];
    edges = [];

    const colSpacingX = 285;
    const yLevel1 = 110;
    const yLevel2 = 275;
    const yLevel3 = 425;
    const l3SpreadX = [-82, 0, 82];
    const l3StaggerY = [14, -6, 14];

    pipelineStages.forEach((st, idx) => {
      const cx = 140 + idx * colSpacingX;

      // Level 1 Node
      nodes.push({
        id: st.id,
        lines: st.lines,
        level: 1,
        x: cx,
        y: yLevel1,
        anchorX: cx,
        anchorY: yLevel1,
        vx: 0,
        vy: 0,
        pinned: false
      });

      // Level 2 Node
      nodes.push({
        id: st.l2.id,
        lines: st.l2.lines,
        level: 2,
        x: cx,
        y: yLevel2,
        anchorX: cx,
        anchorY: yLevel2,
        vx: 0,
        vy: 0,
        pinned: false
      });

      // Edge L1 -> L2
      edges.push({
        id: `e-${st.id}-${st.l2.id}`,
        source: st.id,
        target: st.l2.id,
        rel: st.l2.rel,
        type: 'l1-l2',
        offsetX: 0,
        offsetY: 0
      });

      // Edge L1 -> Next L1
      if (idx < pipelineStages.length - 1) {
        const next = pipelineStages[idx + 1];
        edges.push({
          id: `e-${st.id}-${next.id}`,
          source: st.id,
          target: next.id,
          rel: stageFlowRels[idx] || 'FLOWS_TO',
          type: 'pipeline',
          offsetX: 0,
          offsetY: 0
        });
      }

      // Level 3 Nodes
      if (st.l2 && st.l2.l3) {
        st.l2.l3.forEach((child, cIdx) => {
          const lx = cx + l3SpreadX[cIdx];
          const ly = yLevel3 + l3StaggerY[cIdx];
          nodes.push({
            id: child.id,
            lines: child.lines,
            level: 3,
            x: lx,
            y: ly,
            anchorX: lx,
            anchorY: ly,
            vx: 0,
            vy: 0,
            pinned: false
          });

          // Edge L2 -> L3
          edges.push({
            id: `e-${st.l2.id}-${child.id}`,
            source: st.l2.id,
            target: child.id,
            rel: child.rel,
            type: 'l2-l3',
            offsetX: 0,
            offsetY: 0
          });
        });
      }
    });

    buildSvgDom();
    fitToViewport();
    renderDetail(selectedNodeId);
  }

  let viewportG, edgesLayerG, nodesLayerG;
  const nodeDomMap = new Map();
  const edgeDomMap = new Map();

  function buildSvgDom() {
    nodeDomMap.clear();
    edgeDomMap.clear();

    svg.innerHTML = `
      <defs>
        <marker id="arrow-pipe" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#38bdf8" />
        </marker>
        <marker id="arrow-l2" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#a855f7" />
        </marker>
        <marker id="arrow-l3" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
        </marker>
      </defs>
      <g id="viewport-g">
        <g id="edges-layer-g"></g>
        <g id="nodes-layer-g"></g>
      </g>
    `;

    viewportG = svg.querySelector('#viewport-g');
    edgesLayerG = svg.querySelector('#edges-layer-g');
    nodesLayerG = svg.querySelector('#nodes-layer-g');
    updateViewportTransform();

    edges.forEach(edge => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'neo-edge-group');

      const strokeMap = {
        'pipeline': 'rgba(56, 189, 248, 0.78)',
        'l1-l2': 'rgba(168, 85, 247, 0.68)',
        'l2-l3': 'rgba(16, 185, 129, 0.58)'
      };
      const markerMap = {
        'pipeline': 'url(#arrow-pipe)',
        'l1-l2': 'url(#arrow-l2)',
        'l2-l3': 'url(#arrow-l3)'
      };

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', strokeMap[edge.type] || '#38bdf8');
      path.setAttribute('stroke-width', edge.type === 'pipeline' ? '2.4' : (edge.type === 'l1-l2' ? '1.8' : '1.4'));
      path.setAttribute('marker-end', markerMap[edge.type] || 'url(#arrow-pipe)');

      const handleG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      handleG.setAttribute('class', 'neo-edge-handle');

      const labelW = Math.max(46, edge.rel.length * 5.8 + 10);
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('class', 'neo-edge-label-bg');
      rect.setAttribute('x', -labelW / 2);
      rect.setAttribute('y', -8.5);
      rect.setAttribute('width', labelW);
      rect.setAttribute('height', 17);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('class', 'neo-edge-label-text');
      text.textContent = edge.rel;

      handleG.appendChild(rect);
      handleG.appendChild(text);
      g.appendChild(path);
      g.appendChild(handleG);
      edgesLayerG.appendChild(g);

      edgeDomMap.set(edge.id, { path, handleG });

      let draggingEdge = false;
      let startX = 0, startY = 0, startOffX = 0, startOffY = 0;

      handleG.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        draggingEdge = true;
        startX = e.clientX;
        startY = e.clientY;
        startOffX = edge.offsetX;
        startOffY = edge.offsetY;
      });

      window.addEventListener('mousemove', (e) => {
        if (!draggingEdge) return;
        edge.offsetX = startOffX + (e.clientX - startX) / viewScale;
        edge.offsetY = startOffY + (e.clientY - startY) / viewScale;
      });

      window.addEventListener('mouseup', () => {
        draggingEdge = false;
      });
    });

    nodes.forEach(node => {
      const st = levelStyles[node.level];
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'neo-node-group');

      const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      halo.setAttribute('class', 'neo-node-halo');
      halo.setAttribute('r', st.r + 9);
      halo.setAttribute('fill', st.halo);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', st.r);
      circle.setAttribute('fill', st.fill);
      circle.setAttribute('stroke', st.stroke);
      circle.setAttribute('stroke-width', st.strokeWidth);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#ffffff');
      text.setAttribute('font-size', st.fontSize);
      text.setAttribute('font-weight', st.fontWeight);
      text.setAttribute('pointer-events', 'none');

      node.lines.forEach((line, i) => {
        const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan.setAttribute('x', '0');
        tspan.setAttribute('dy', i === 0 ? (node.lines.length === 1 ? '4' : '-3') : String(st.lineHeight));
        tspan.textContent = line;
        text.appendChild(tspan);
      });

      g.appendChild(halo);
      g.appendChild(circle);
      g.appendChild(text);

      nodesLayerG.appendChild(g);
      nodeDomMap.set(node.id, g);

      g.addEventListener('mouseenter', () => {
        selectedNodeId = node.id;
        renderPositions();
        renderDetail(node.id);
      });

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedNodeId = node.id;
        renderPositions();
        renderDetail(node.id);
      });

      let draggingNode = false;
      let sx = 0, sy = 0;

      g.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        draggingNode = true;
        selectedNodeId = node.id;
        renderPositions();
        renderDetail(node.id);
        sx = e.clientX;
        sy = e.clientY;
        node.pinned = true;
        node.vx = 0;
        node.vy = 0;
      });

      window.addEventListener('mousemove', (e) => {
        if (!draggingNode) return;
        const dx = (e.clientX - sx) / viewScale;
        const dy = (e.clientY - sy) / viewScale;
        sx = e.clientX;
        sy = e.clientY;
        node.x += dx;
        node.y += dy;
        node.anchorX = node.x;
        node.anchorY = node.y;
      });

      window.addEventListener('mouseup', () => {
        draggingNode = false;
      });
    });
  }

  function stepPhysics() {
    if (physicsEnabled) {
      const repulsion = 2200;
      const springK = 0.012;
      const anchorK = 0.045;
      const damping = 0.80;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const minDist = levelStyles[a.level].r + levelStyles[b.level].r + 22;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < minDist) {
            const force = repulsion / (dist * dist);
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            if (!a.pinned) { a.vx -= fx; a.vy -= fy; }
            if (!b.pinned) { b.vx += fx; b.vy += fy; }
          }
        }
      }

      edges.forEach(e => {
        const s = nodes.find(n => n.id === e.source);
        const t = nodes.find(n => n.id === e.target);
        if (!s || !t) return;
        const ideal = e.type === 'pipeline' ? 285 : (e.type === 'l1-l2' ? 165 : 155);
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.hypot(dx, dy) || 1;
        const diff = dist - ideal;
        const fx = (dx / dist) * diff * springK;
        const fy = (dy / dist) * diff * springK;
        if (!s.pinned) { s.vx += fx; s.vy += fy; }
        if (!t.pinned) { t.vx += fx; t.vy += fy; }
      });

      nodes.forEach(n => {
        if (n.pinned) return;
        n.vx += (n.anchorX - n.x) * anchorK;
        n.vy += (n.anchorY - n.y) * anchorK;
        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;
      });
    }

    renderPositions();
    requestAnimationFrame(stepPhysics);
  }

  function renderPositions() {
    const nodeMap = new Map(nodes.map(n => [n.id, n]));

    nodes.forEach(n => {
      const g = nodeDomMap.get(n.id);
      if (g) {
        g.setAttribute('transform', `translate(${n.x.toFixed(1)}, ${n.y.toFixed(1)})`);
        g.classList.toggle('selected', n.id === selectedNodeId);
      }
    });

    edges.forEach(e => {
      const s = nodeMap.get(e.source);
      const t = nodeMap.get(e.target);
      const dom = edgeDomMap.get(e.id);
      if (!s || !t || !dom) return;

      const r1 = levelStyles[s.level].r;
      const r2 = levelStyles[t.level].r + 4;

      const midX = (s.x + t.x) / 2 + e.offsetX;
      const midY = (s.y + t.y) / 2 + e.offsetY;

      const ctrlX = 2 * midX - 0.5 * (s.x + t.x);
      const ctrlY = 2 * midY - 0.5 * (s.y + t.y);

      const ang1 = Math.atan2(ctrlY - s.y, ctrlX - s.x);
      const ang2 = Math.atan2(t.y - ctrlY, t.x - ctrlX);

      const x1 = s.x + Math.cos(ang1) * r1;
      const y1 = s.y + Math.sin(ang1) * r1;
      const x2 = t.x - Math.cos(ang2) * r2;
      const y2 = t.y - Math.sin(ang2) * r2;

      dom.path.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      dom.handleG.setAttribute('transform', `translate(${midX.toFixed(1)}, ${midY.toFixed(1)})`);
    });
  }

  function updateViewportTransform() {
    if (viewportG) {
      viewportG.setAttribute('transform', `translate(${viewX}, ${viewY}) scale(${viewScale})`);
    }
  }

  let panning = false;
  let panStartX = 0, panStartY = 0;

  svg.addEventListener('mousedown', (e) => {
    if (e.target.closest('.neo-node-group') || e.target.closest('.neo-edge-handle')) return;
    panning = true;
    panStartX = e.clientX - viewX;
    panStartY = e.clientY - viewY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!panning) return;
    viewX = e.clientX - panStartX;
    viewY = e.clientY - panStartY;
    updateViewportTransform();
  });

  window.addEventListener('mouseup', () => {
    panning = false;
  });

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    viewScale = Math.min(2.0, Math.max(0.35, +(viewScale + delta).toFixed(2)));
    updateViewportTransform();
  }, { passive: false });

  if (togglePhysicsBtn) {
    togglePhysicsBtn.addEventListener('click', () => {
      physicsEnabled = !physicsEnabled;
      togglePhysicsBtn.textContent = `Physics: ${physicsEnabled ? 'ON' : 'OFF'}`;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      initGraphData();
    });
  }

  if (fitBtn) {
    fitBtn.addEventListener('click', fitToViewport);
  }

  window.addEventListener('resize', fitToViewport);

  initGraphData();
  requestAnimationFrame(stepPhysics);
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
