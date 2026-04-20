export const getStandaloneHTML = (projectsData: any) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>teamDNA v2 | Founder OS</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    /* FOUNDER OS: CINEMATIC DARK MODE STYLES */
    :root {
      --bg: #050711;
      --surface: #0a0e1a;
      --surface-hover: #12182b;
      --primary: #5a7bff;
      --primary-glow: rgba(90, 123, 255, 0.15);
      --now: #4fd1a5;
      --next: #ffc857;
      --archive: #ff5a7b;
      --muted: #1e2438;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --border: #1e2438;
      --radius: 12px;
      --font: 'Inter', system-ui, -apple-system, sans-serif;
    }
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: var(--bg); color: var(--text); font-family: var(--font); line-height: 1.6; padding: 1.5rem; min-height: 100vh; }
    h1, h2, h3 { color: var(--text); font-weight: 600; letter-spacing: -0.02em; }
    h1 { font-size: 1.5rem; } h2 { font-size: 1.25rem; } h3 { font-size: 1rem; }
    
    .container { max-width: 1400px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; }
    
    .panel { 
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); 
      padding: 1.5rem; position: relative; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.3);
      transition: background 0.2s ease;
    }
    .panel:hover { background: var(--surface-hover); }
    .panel::before { 
      content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; 
      background: radial-gradient(circle at top left, var(--primary-glow) 0%, transparent 40%);
      opacity: 0.5; pointer-events: none;
    }
    
    .grid { display: grid; gap: 1.5rem; }
    .grid-2 { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
    .grid-3 { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    .flex { display: flex; align-items: center; }
    .justify-between { justify-content: space-between; }
    .flex-col { flex-direction: column; align-items: flex-start; }
    .text-sm { font-size: 0.875rem; color: var(--text-muted); }
    .text-xs { font-size: 0.75rem; color: var(--text-muted); }
    .mt-1 { margin-top: 0.5rem; } .mt-2 { margin-top: 1rem; } .mb-1 { margin-bottom: 0.5rem; } .mb-2 { margin-bottom: 1rem; }
    
    .chip { 
      display: inline-block; padding: 0.25rem 0.75rem; border-radius: 9999px; 
      font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;
      margin-right: 0.5rem; margin-bottom: 0.25rem;
    }
    .chip-now { background: var(--now); color: var(--bg); }
    .chip-next { background: var(--next); color: var(--bg); }
    .chip-later, .chip-future { background: var(--primary); color: var(--bg); }
    .chip-archive { background: var(--archive); color: var(--bg); }
    .chip-category { background: var(--muted); color: var(--text); }
    .chip-estimate, .chip-unsurfaced { background: #5d5d5d; color: var(--text); }

    .score-bar-container { height: 8px; background: var(--muted); border-radius: 4px; overflow: hidden; margin-top: 0.4rem; }
    .score-fill { height: 100%; transition: width 0.3s ease; }
    .score-fill-primary { background: var(--primary); }
    .score-fill-now { background: var(--now); }
    
    .control-group button {
      background: var(--muted); color: var(--text-muted); border: 1px solid var(--border);
      padding: 0.5rem 1rem; border-radius: var(--radius); font-size: 0.875rem; transition: all 0.2s ease; cursor: pointer;
    }
    .control-group button:hover { background: var(--surface-hover); color: var(--text); }
    .control-group button.active { background: var(--primary); color: var(--bg); border-color: var(--primary); box-shadow: 0 0 10px var(--primary-glow); }

    .modal { display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0, 0, 0, 0.9); backdrop-filter: blur(10px); }
    .modal-content { background: var(--surface); margin: 5% auto; padding: 2rem; border: 1px solid var(--primary); border-radius: var(--radius); width: 90%; max-width: 1000px; box-shadow: 0 8px 30px rgba(90, 123, 255, 0.4); position: relative; }
    .modal-close { color: var(--text-muted); float: right; font-size: 28px; font-weight: bold; transition: color 0.2s; }
    .modal-close:hover, .modal-close:focus { color: var(--primary); text-decoration: none; cursor: pointer; }

    .timeline { position: relative; padding: 1rem 0; }
    .timeline::before { content: ''; position: absolute; top: 0; bottom: 0; left: 1rem; width: 2px; background: var(--muted); }
    .timeline-stage { position: relative; padding-left: 3rem; margin-bottom: 2rem; }
    .timeline-node { position: absolute; left: 1rem; top: 0.5rem; width: 10px; height: 10px; border-radius: 50%; background: var(--primary); transform: translateX(-50%); }
    .timeline-node-now { background: var(--now); }
    .timeline-node-next { background: var(--next); }
    .timeline-header { font-weight: 600; margin-bottom: 0.5rem; border-bottom: 1px dashed var(--border); padding-bottom: 0.5rem;}
    .timeline-item { background: var(--surface-hover); padding: 0.75rem; border-radius: var(--radius); margin-top: 0.5rem; }

    .atlas-table { width: 100%; border-collapse: separate; border-spacing: 0 0.5rem; }
    .atlas-table th { text-align: left; padding: 0.75rem 1rem; color: var(--primary); text-transform: uppercase; font-size: 0.75rem; font-weight: 700; }
    .atlas-table td { background: var(--surface-hover); padding: 0.75rem 1rem; border: none; }
    .atlas-table tr:first-child td { border-top-left-radius: var(--radius); border-top-right-radius: var(--radius); }
    .atlas-table tr:last-child td { border-bottom-left-radius: var(--radius); border-bottom-right-radius: var(--radius); }

    .bboy-form input[type="text"], .bboy-form select, .bboy-form textarea { width: 100%; padding: 0.75rem; margin-top: 0.25rem; margin-bottom: 1rem; background: var(--muted); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text); font-family: var(--font); }
    .bboy-form textarea { resize: vertical; min-height: 100px; }
    .bboy-form button { background: var(--now); color: var(--bg); border: none; padding: 0.75rem 1.5rem; border-radius: var(--radius); font-size: 1rem; font-weight: 600; transition: opacity 0.2s; cursor: pointer; }
    .bboy-form button:hover { opacity: 0.8; }
    
    .hero-header { background: linear-gradient(135deg, var(--surface), var(--bg)); padding: 1.5rem; border-radius: var(--radius); border: 1px solid var(--primary); }
    .hero-header h1 { font-size: 2rem; margin-bottom: 0.5rem; }
    .revenue-map-container { min-height: 400px; padding: 1rem; border: 1px solid var(--border); border-radius: var(--radius); display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
    .map-quadrant { border: 1px dashed var(--muted); padding: 1rem; border-radius: var(--radius); overflow-y: auto; }
    .map-quadrant h3 { color: var(--primary); margin-bottom: 1rem; }
    
    @media (max-width: 768px) {
      body { padding: 1rem; }
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
      .revenue-map-container { grid-template-columns: 1fr; }
      .modal-content { margin: 10% 1rem; width: auto; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header id="hero-command-header" class="hero-header">
      <div class="flex justify-between">
        <h1>teamDNA v2 | Founder OS</h1>
        <div class="text-sm" id="live-system-time"></div>
      </div>
      <p class="text-sm mt-1">OPERATOR: VINNY GILBERTI / THE AUTONOMOUS AGENT LAB</p>
      <p class="text-xs mt-1">MISSION: SYNTHESIZE ALL KNOWN PROJECTS & PRIORITIES INTO AN INTERACTIVE COMMAND CENTER.</p>
      <div class="flex mt-2">
        <div class="chip chip-archive" style="background-color: var(--archive);">FINANCIAL URGENCY: CRITICAL</div>
      </div>
    </header>

    <section id="session-signals">
      <h2>2. Session Signals</h2>
      <div class="grid grid-3 mt-2">
        <div class="panel flex-col">
          <h3 class="text-sm" style="color: var(--now);">PRIMARY CASH WEDGES</h3>
          <p style="font-size: 1.5rem; font-weight: 700;" id="cash-wedges-count">0/0 Projects</p>
          <p class="text-xs">Active revenue-focused projects in NOW lane.</p>
          <div class="score-bar-container" style="width: 100%;"><div class="score-fill score-fill-now" style="width: 25%;"></div></div>
        </div>
        <div class="panel flex-col">
          <h3 class="text-sm" style="color: var(--primary);">INFRA PILLARS</h3>
          <p style="font-size: 1.5rem; font-weight: 700;">55%</p>
          <p class="text-xs">Compounding delivery speed. (Estimate)</p>
          <div class="score-bar-container" style="width: 100%;"><div class="score-fill score-fill-primary" style="width: 55%;"></div></div>
        </div>
        <div class="panel flex-col">
          <h3 class="text-sm" style="color: var(--next);">UNCERTAINTY STANCE</h3>
          <p style="font-size: 1.5rem; font-weight: 700;">HIGH AGENCY</p>
          <p class="text-xs">Decision-making under pressure. (Unsurfaced)</p>
          <div class="score-bar-container" style="width: 100%;"><div class="score-fill" style="background-color: var(--next); width: 85%;"></div></div>
        </div>
      </div>
    </section>

    <section id="gap-analysis">
      <h2>3. Gap Analysis</h2>
      <div class="grid grid-2 mt-2">
        <div class="panel flex-col">
          <h3 style="color: var(--now);">CASH CONVERSION GAPS</h3>
          <ul class="text-sm mt-1" style="list-style-type: disc; margin-left: 1.25rem;">
            <li>**Lead Rescue:** Copywriting for high-converting sequence is blocked. (NOW)</li>
            <li>**Digital Assistants:** Final standard SLA and pricing tiers are missing. (NEXT) <span class="chip chip-estimate">Estimate</span></li>
          </ul>
        </div>
        <div class="panel flex-col">
          <h3 style="color: var(--primary);">INFRASTRUCTURE GAPS</h3>
          <ul class="text-sm mt-1" style="list-style-type: disc; margin-left: 1.25rem;">
            <li>**LangGraph Framework:** Agent routing logic is too brittle; needs standardization.</li>
            <li>**Agent Observability:** No production telemetry standard selected; data will be siloed. <span class="chip chip-unsurfaced">Unsurfaced</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section id="priority-war-room">
      <h2>4. Priority War Room</h2>
      <div class="control-group flex gap: 0.5rem; margin-top: 1rem; margin-bottom: 1rem;">
        <button id="filter-all" class="active">ALL LANES</button>
        <button id="filter-now">FOCUS: FASTEST CASH (NOW)</button>
        <button id="filter-next">FOCUS: COMPOUNDING INFRA (NEXT)</button>
      </div>
      <div id="war-room-grid" class="grid grid-2"></div>
    </section>
    
    <section id="project-encyclopedia">
      <h2>5. Project Encyclopedia</h2>
      <div id="encyclopedia-list" class="flex flex-col mt-2" style="gap: 1rem;"></div>
    </section>
    
    <section id="revenue-architecture-map">
      <h2>6. Revenue Architecture Map</h2>
      <div id="revenue-map-container" class="revenue-map-container mt-2"></div>
    </section>

    <section id="project-atlas">
      <h2>7. Project Atlas</h2>
      <div class="panel mt-2" style="padding: 0;">
        <div style="overflow-x: auto;">
          <table id="project-atlas-table" class="atlas-table">
            <thead>
              <tr>
                <th style="width: 25%;">Project</th>
                <th>Lane</th>
                <th>Category</th>
                <th id="sort-revenue" style="cursor: pointer;">Revenue Proximity</th>
                <th id="sort-completion" style="cursor: pointer;">Completion Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="atlas-table-body"></tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="execution-timeline">
      <h2>8. Execution Timeline</h2>
      <div id="timeline-container" class="timeline panel mt-2"></div>
    </section>

    <section id="bboy-spawn-queue">
      <h2>9. BBOY Spawn Queue</h2>
      <div class="panel mt-2">
        <form id="bboy-form" class="bboy-form">
          <div class="grid grid-2">
            <div>
              <label for="task-title" style="font-weight: 600;">TASK TITLE (For Agent Execution)</label>
              <input type="text" id="task-title" placeholder="E.g., Draft 5 variants of Lead Rescue Cold Email #3" required>
            </div>
            <div>
              <label for="project-link" style="font-weight: 600;">PROJECT LINK</label>
              <select id="project-link" required>
                <option value="">Select Canonical Project</option>
              </select>
            </div>
          </div>
          <div class="grid grid-2">
            <div>
              <label for="execution-lane" style="font-weight: 600;">EXECUTION LANE</label>
              <select id="execution-lane" required>
                <option value="NOW" class="chip-now">NOW (Urgent Cash Flow)</option>
                <option value="NEXT" class="chip-next">NEXT (Compounding Infra)</option>
                <option value="LATER" class="chip-later">LATER (Backlog)</option>
              </select>
            </div>
            <div>
              <label for="submitter" style="font-weight: 600;">OPERATOR</label>
              <input type="text" id="submitter" value="Vinny Gilberti (System Default)" disabled>
            </div>
          </div>
          <label for="task-notes" style="font-weight: 600;">DETAILED NOTES / CONTEXT</label>
          <textarea id="task-notes" placeholder="Detailed prompt for the BBOY Agent. Include format, tone, and file requirements." required></textarea>
          <button type="submit">SPAWN BBOY AGENT TASK</button>
          <p id="spawn-message" class="text-sm mt-1" style="color: var(--now); display: none;">Task Spawned. Check Operator Briefing for queue status.</p>
        </form>
      </div>
    </section>

    <section id="operator-briefing-panel">
      <h2>10. Operator Briefing Panel</h2>
      <div class="panel mt-2 grid grid-2" style="padding: 1.5rem;">
        <div>
          <h3 style="color: var(--now);">PRE-FLIGHT CHECKLIST</h3>
          <ul id="pre-flight-checklist" class="text-sm mt-1" style="list-style: none; padding-left: 0;"></ul>
        </div>
        <div>
          <h3 style="color: var(--primary);">UNCERTAINTY PROTOCOL LEGEND</h3>
          <ul class="text-sm mt-1" style="list-style: none; padding-left: 0;">
            <li><span class="chip chip-estimate">ESTIMATE</span> — Inferred data; no hard metric/fact.</li>
            <li><span class="chip chip-unsurfaced">UNSURFACED</span> — Required data missing from source context.</li>
            <li><span class="chip chip-archive">BLOCKED</span> — Critical dependency missing or action stalled.</li>
          </ul>
        </div>
      </div>
    </section>

    <div id="project-modal" class="modal">
      <div class="modal-content">
        <span class="modal-close">&times;</span>
        <div id="modal-content-area"></div>
      </div>
    </div>
  </div>

  <script>
    const projects = ${JSON.stringify(projectsData)};

    function getLaneClass(lane) {
      switch(lane) {
        case 'NOW': return 'chip-now';
        case 'NEXT': return 'chip-next';
        case 'LATER': return 'chip-later';
        case 'ARCHIVE': return 'chip-archive';
        default: return 'chip-category';
      }
    }

    function renderUncertainty(flags) {
      if (!flags || flags.length === 0) return '';
      return flags.map(flag => {
        if (flag === 'estimate') return '<span class="chip chip-estimate" title="Estimated · not confirmed">⚠ ESTIMATE</span>';
        if (flag === 'unsurfaced') return '<span class="chip chip-unsurfaced" title="Required data missing from source">? UNSURFACED</span>';
        return '';
      }).join('');
    }

    function generateScoreDots(score, max = 5, colorClass = 'var(--primary)') {
      let dots = '';
      for(let i = 1; i <= max; i++) {
        const bg = i <= score ? colorClass : 'var(--muted)';
        dots += '<div style="width: 8px; height: 8px; border-radius: 50%; background-color: ' + bg + '; display: inline-block; margin-right: 2px;"></div>';
      }
      return dots;
    }

    const modal = document.getElementById("project-modal");
    const modalContentArea = document.getElementById("modal-content-area");
    const modalCloseBtn = document.querySelector(".modal-close");

    modalCloseBtn.onclick = function() { modal.style.display = "none"; }
    window.onclick = function(event) { if (event.target == modal) modal.style.display = "none"; }

    window.openProjectModal = function(projectId) {
      const p = projects.find(proj => proj.id === projectId);
      if (!p) return;

      modalContentArea.innerHTML = \`
        <div class="flex justify-between" style="align-items: flex-start; margin-bottom: 1rem;">
          <div>
            <span class="chip \${getLaneClass(p.lane)}">\${p.lane}</span>
            <span class="chip chip-category">\${p.category}</span>
            \${renderUncertainty(p.uncertaintyFlags)}
            <h2 style="font-size: 1.75rem; margin-top: 0.5rem;">\${p.name}</h2>
            <p class="text-sm" style="color: var(--primary);">\${p.thesis}</p>
          </div>
          <div style="text-align: right;">
            <div class="text-xs">REVENUE PROXIMITY</div>
            <div>\${generateScoreDots(p.revenueScore, 5, 'var(--now)')}</div>
            <div class="text-xs mt-1">COMPLETION</div>
            <div>\${generateScoreDots(p.completionScore, 5, 'var(--primary)')}</div>
          </div>
        </div>
        
        <div class="grid grid-2 mt-2">
          <div>
            <h3 class="text-sm" style="color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">STRATEGIC IMPORTANCE</h3>
            <p class="text-sm">\${p.strategicImportance}</p>
            
            <h3 class="text-sm mt-2" style="color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">MONETIZATION PATH</h3>
            <p class="text-sm">\${p.monetizationPath}</p>

            <h3 class="text-sm mt-2" style="color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">NEXT ACTION</h3>
            <p class="text-sm" style="color: var(--now); font-weight: 600;">→ \${p.nextAction}</p>
          </div>
          <div>
            <h3 class="text-sm" style="color: var(--archive); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">CURRENT BLOCKER</h3>
            <p class="text-sm">\${p.bottlenecks}</p>

            <h3 class="text-sm mt-2" style="color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">DEPENDENCIES</h3>
            <ul class="text-sm" style="list-style-type: disc; margin-left: 1.25rem;">
              \${p.dependencies.map(d => '<li>' + d + '</li>').join('') || '<li>None</li>'}
            </ul>

            <h3 class="text-sm mt-2" style="color: var(--text-muted); border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; margin-bottom: 0.5rem;">RISKS</h3>
            <ul class="text-sm" style="list-style-type: disc; margin-left: 1.25rem;">
              \${p.risks.map(r => '<li>' + r + '</li>').join('') || '<li>None identified</li>'}
            </ul>
          </div>
        </div>
      \`;
      modal.style.display = "block";
    }

    function renderWarRoom(filterLane = 'ALL') {
      const grid = document.getElementById('war-room-grid');
      grid.innerHTML = '';

      const filteredProjects = projects.filter(p => filterLane === 'ALL' || p.lane === filterLane);
      filteredProjects.sort((a, b) => {
        if (b.revenueScore !== a.revenueScore) return b.revenueScore - a.revenueScore;
        return b.completionScore - a.completionScore;
      });

      filteredProjects.forEach(p => {
        const card = document.createElement('div');
        card.className = 'panel';
        card.style.cursor = 'pointer';
        card.onclick = () => window.openProjectModal(p.id);
        
        card.innerHTML = \`
          <div class="flex justify-between mb-1">
            <div>
              <span class="chip \${getLaneClass(p.lane)}">\${p.lane}</span>
              <span class="chip chip-category">\${p.category}</span>
            </div>
            \${renderUncertainty(p.uncertaintyFlags)}
          </div>
          <h3 style="font-size: 1.1rem; margin-bottom: 0.25rem;">\${p.name}</h3>
          <p class="text-xs mb-2" style="color: var(--text-muted); height: 2.5em; overflow: hidden;">\${p.thesis}</p>
          <div class="text-xs mb-1" style="color: var(--archive);"><strong>BLOCKED BY:</strong> \${p.bottlenecks}</div>
          <div class="text-xs" style="color: var(--now);"><strong>NEXT:</strong> \${p.nextAction}</div>
        \`;
        grid.appendChild(card);
      });
    }

    function renderEncyclopedia() {
      const list = document.getElementById('encyclopedia-list');
      list.innerHTML = '';

      projects.forEach(p => {
        const item = document.createElement('div');
        item.className = 'panel flex justify-between';
        item.style.padding = '1rem 1.5rem';
        item.style.cursor = 'pointer';
        item.onclick = () => window.openProjectModal(p.id);

        item.innerHTML = \`
          <div style="flex: 1;">
            <div class="flex" style="gap: 0.5rem; margin-bottom: 0.25rem;">
              <span class="chip \${getLaneClass(p.lane)}" style="margin:0;">\${p.lane}</span>
              <h3 style="margin:0;">\${p.name}</h3>
              \${renderUncertainty(p.uncertaintyFlags)}
            </div>
            <p class="text-sm">\${p.thesis}</p>
          </div>
          <div style="text-align: right; min-width: 150px;">
            <div class="text-xs">STATUS: <span style="color: var(--primary);">\${p.status}</span></div>
            <div class="text-xs mt-1">REV: \${generateScoreDots(p.revenueScore, 5, 'var(--now)')}</div>
          </div>
        \`;
        list.appendChild(item);
      });
    }

    function renderRevenueMap() {
      const container = document.getElementById('revenue-map-container');
      container.innerHTML = '';

      const columns = [
        { id: 'col-offers', title: 'CORE OFFERS & CASH WEDGES', filter: p => ['offer', 'service', 'dashboard'].includes(p.category) && p.lane === 'NOW' },
        { id: 'col-infra', title: 'SUPPORTING INFRA & BRAND', filter: p => ['framework', 'observability', 'brand', 'dashboard'].includes(p.category) && p.lane !== 'NOW' }
      ];

      columns.forEach(col => {
        const colDiv = document.createElement('div');
        colDiv.className = 'map-quadrant';
        colDiv.innerHTML = '<h3>' + col.title + '</h3>';
        
        const colProjects = projects.filter(col.filter);
        colProjects.forEach(p => {
          const node = document.createElement('div');
          node.className = 'panel mt-1';
          node.style.padding = '1rem';
          node.style.cursor = 'pointer';
          node.onclick = () => window.openProjectModal(p.id);
          
          node.innerHTML = \`
            <div class="flex justify-between mb-1">
              <span style="font-weight: 600; font-size: 0.9rem;">\${p.name}</span>
              <span class="chip \${getLaneClass(p.lane)}" style="margin:0;">\${p.lane}</span>
            </div>
            <div class="text-xs" style="color: var(--text-muted);"><strong>PATH:</strong> \${p.monetizationPath}</div>
            <div class="text-xs mt-1" style="color: var(--primary);"><strong>DEPS:</strong> \${p.dependencies.length} node(s)</div>
          \`;
          colDiv.appendChild(node);
        });
        container.appendChild(colDiv);
      });
    }

    let atlasSortCol = 'revenue';
    let atlasSortDesc = true;

    function renderAtlas() {
      const tbody = document.getElementById('atlas-table-body');
      tbody.innerHTML = '';

      const sortedProjects = [...projects].sort((a, b) => {
        let valA = atlasSortCol === 'revenue' ? a.revenueScore : a.completionScore;
        let valB = atlasSortCol === 'revenue' ? b.revenueScore : b.completionScore;
        return atlasSortDesc ? valB - valA : valA - valB;
      });

      sortedProjects.forEach(p => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = () => window.openProjectModal(p.id);
        
        tr.innerHTML = \`
          <td style="font-weight: 500;">\${p.name} \${renderUncertainty(p.uncertaintyFlags)}</td>
          <td><span class="chip \${getLaneClass(p.lane)}" style="margin:0;">\${p.lane}</span></td>
          <td><span class="chip chip-category" style="margin:0;">\${p.category}</span></td>
          <td>\${generateScoreDots(p.revenueScore, 5, 'var(--now)')}</td>
          <td>\${generateScoreDots(p.completionScore, 5, 'var(--primary)')}</td>
          <td class="text-xs" style="color: var(--text-muted);">\${p.status}</td>
        \`;
        tbody.appendChild(tr);
      });
    }

    function renderTimeline() {
      const container = document.getElementById('timeline-container');
      container.innerHTML = '';

      const stages = [
        { title: "STAGE 1: Immediate Cash Conversion", lane: "NOW", filter: p => p.lane === "NOW" },
        { title: "STAGE 2: Infrastructure Stabilization", lane: "NEXT", filter: p => p.lane === "NEXT" && p.completionScore >= 3 },
        { title: "STAGE 3: Scale & Observability", lane: "NEXT", filter: p => p.lane === "NEXT" && p.completionScore < 3 }
      ];

      stages.forEach(stage => {
        const stageDiv = document.createElement('div');
        stageDiv.className = 'timeline-stage';
        const nodeClass = stage.lane === 'NOW' ? 'timeline-node-now' : 'timeline-node-next';
        
        let itemsHtml = projects.filter(stage.filter).map(p => \`
          <div class="timeline-item" style="cursor: pointer;" onclick="window.openProjectModal('\${p.id}')">
            <div class="flex justify-between">
              <span style="font-weight: 600; font-size: 0.875rem;">\${p.name}</span>
              <span class="text-xs" style="color: var(--now);">→ \${p.nextAction}</span>
            </div>
            <div class="text-xs mt-1" style="color: var(--text-muted);"><strong>DONE WHEN:</strong> \${p.bottlenecks.replace('is blocked', 'is resolved').replace('are missing', 'are defined')}</div>
          </div>
        \`).join('');

        if(!itemsHtml) itemsHtml = '<div class="text-xs" style="color: var(--text-muted);">No projects currently in this stage.</div>';

        stageDiv.innerHTML = \`
          <div class="timeline-node \${nodeClass}"></div>
          <div class="timeline-header" style="color: var(--\${stage.lane.toLowerCase()});">\${stage.title}</div>
          \${itemsHtml}
        \`;
        container.appendChild(stageDiv);
      });
    }

    function renderBBOY() {
      const select = document.getElementById('project-link');
      projects.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = p.name + ' (' + p.lane + ')';
        select.appendChild(option);
      });

      const form = document.getElementById('bboy-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const msg = document.getElementById('spawn-message');
        btn.textContent = "SPAWNING...";
        btn.style.opacity = "0.5";
        setTimeout(() => {
          btn.textContent = "SPAWN BBOY AGENT TASK";
          btn.style.opacity = "1";
          msg.style.display = "block";
          form.reset();
          setTimeout(() => { msg.style.display = "none"; }, 4000);
        }, 800);
      });
    }

    function renderBriefing() {
      const checklist = document.getElementById('pre-flight-checklist');
      const nowProjects = projects.filter(p => p.lane === 'NOW');
      
      document.getElementById('cash-wedges-count').textContent = nowProjects.length + '/' + projects.length + ' Projects';

      checklist.innerHTML = \`
        <li style="margin-bottom: 0.5rem;">[ ] Review <strong>\${nowProjects.length}</strong> active cash-wedge projects.</li>
        <li style="margin-bottom: 0.5rem;">[ ] Clear primary blocker: <span style="color: var(--archive);">\${nowProjects[0]?.bottlenecks || 'None'}</span></li>
        <li style="margin-bottom: 0.5rem;">[ ] Spawn BBOY tasks for routine execution.</li>
        <li style="margin-bottom: 0.5rem;">[ ] Verify infrastructure dependencies before scaling outreach.</li>
      \`;
    }

    function initDashboard() {
      const timeEl = document.getElementById('live-system-time');
      setInterval(() => {
        const now = new Date();
        timeEl.textContent = "SYS.TIME: " + now.toISOString().replace('T', ' ').substring(0, 19) + " UTC";
      }, 1000);

      renderWarRoom('ALL');
      renderEncyclopedia();
      renderRevenueMap();
      renderAtlas();
      renderTimeline();
      renderBBOY();
      renderBriefing();

      const btnAll = document.getElementById('filter-all');
      const btnNow = document.getElementById('filter-now');
      const btnNext = document.getElementById('filter-next');

      function updateFilters(activeBtn, lane) {
        [btnAll, btnNow, btnNext].forEach(b => b.classList.remove('active'));
        activeBtn.classList.add('active');
        renderWarRoom(lane);
      }

      btnAll.onclick = () => updateFilters(btnAll, 'ALL');
      btnNow.onclick = () => updateFilters(btnNow, 'NOW');
      btnNext.onclick = () => updateFilters(btnNext, 'NEXT');

      document.getElementById('sort-revenue').onclick = () => {
        if(atlasSortCol === 'revenue') atlasSortDesc = !atlasSortDesc;
        else { atlasSortCol = 'revenue'; atlasSortDesc = true; }
        renderAtlas();
      };
      document.getElementById('sort-completion').onclick = () => {
        if(atlasSortCol === 'completion') atlasSortDesc = !atlasSortDesc;
        else { atlasSortCol = 'completion'; atlasSortDesc = true; }
        renderAtlas();
      };
    }

    document.addEventListener('DOMContentLoaded', initDashboard);
  </script>
</body>
</html>`;
};
