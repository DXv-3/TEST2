import React, { useState, useEffect } from 'react';
import { X, Activity, Crosshair, Map as MapIcon, Database, Terminal, Clock, LayoutDashboard, Download } from 'lucide-react';
import { getStandaloneHTML } from './exportHtml';

// --- DATA SCHEMA ---
type Lane = 'NOW' | 'NEXT' | 'LATER' | 'ARCHIVE';
type ViewMode = 'COMMAND' | 'WAR_ROOM' | 'STRATEGY' | 'DIRECTORY';

interface Project {
  id: string;
  name: string;
  thesis: string;
  category: string;
  stage: string;
  completionScore: number;
  revenueScore: number;
  strategicImportance: string;
  dependencies: string[];
  risks: string[];
  bottlenecks: string;
  nextAction: string;
  monetizationPath: string;
  status: string;
  lane: Lane;
  uncertaintyFlags: string[];
}

const projects: Project[] = [
  {
    id: "p1",
    name: "RevenueOS v1.0",
    thesis: "The primary cash-conversion engine and operational dashboard.",
    category: "dashboard",
    stage: "In Development",
    completionScore: 2,
    revenueScore: 5,
    strategicImportance: "Immediate cash conversion and core product offering.",
    dependencies: ["Client data integration (estimate)", "UI framework selection"],
    risks: ["Scope creep delaying launch (estimate)"],
    bottlenecks: "Finalizing the billing/monetization flow.",
    nextAction: "Ship v1.0 MVP to first 3 beta clients.",
    monetizationPath: "Direct SaaS subscription / High-ticket access.",
    status: "Active",
    lane: "NOW",
    uncertaintyFlags: ["estimate", "unsurfaced"]
  },
  {
    id: "p2",
    name: "Lead Rescue",
    thesis: "High-converting outbound sequence and lead recovery system.",
    category: "offer",
    stage: "Drafting",
    completionScore: 2,
    revenueScore: 5,
    strategicImportance: "Fastest path to cash via service/productized offer.",
    dependencies: ["Copywriting completion", "CRM integration"],
    risks: ["Deliverability issues (estimate)"],
    bottlenecks: "Copywriting for high-converting sequence is blocked.",
    nextAction: "Finalize Cold Email #3 and launch campaign.",
    monetizationPath: "Service fee + performance upside.",
    status: "Blocked",
    lane: "NOW",
    uncertaintyFlags: ["estimate"]
  },
  {
    id: "p3",
    name: "Digital Assistants Service Layer",
    thesis: "Done-for-you AI assistant deployment for B2B clients.",
    category: "service",
    stage: "Structuring",
    completionScore: 3,
    revenueScore: 5,
    strategicImportance: "High-margin service revenue to fund infra.",
    dependencies: ["Standard SLA definition", "Pricing tiers"],
    risks: ["Client onboarding friction (estimate)"],
    bottlenecks: "Final standard SLA and pricing tiers are missing.",
    nextAction: "Publish pricing tiers and close first retainer.",
    monetizationPath: "Monthly retainer + setup fee.",
    status: "Active",
    lane: "NOW",
    uncertaintyFlags: ["estimate"]
  },
  {
    id: "p4",
    name: "teamDNA Dashboard",
    thesis: "Internal founder operating system and command center.",
    category: "dashboard",
    stage: "V2 Deployment",
    completionScore: 4,
    revenueScore: 4,
    strategicImportance: "Compounds delivery speed and focus.",
    dependencies: ["Data normalization", "UI implementation"],
    risks: ["Over-engineering internal tools"],
    bottlenecks: "Finalizing the single-file HTML build.",
    nextAction: "Deploy v2 and integrate BBOY spawn queue.",
    monetizationPath: "Indirect (Operational leverage & focus).",
    status: "Active",
    lane: "NEXT",
    uncertaintyFlags: []
  },
  {
    id: "p5",
    name: "The Autonomous Agent Lab",
    thesis: "The overarching brand container and research hub.",
    category: "brand",
    stage: "Positioning",
    completionScore: 3,
    revenueScore: 3,
    strategicImportance: "Brand leverage and authority building.",
    dependencies: ["Website launch (estimate)", "Content strategy"],
    risks: ["Brand dilution if offers aren't aligned"],
    bottlenecks: "Focusing on cash wedges first.",
    nextAction: "Finalize manifesto and core positioning.",
    monetizationPath: "Brand equity / Lead generation.",
    status: "Paused",
    lane: "NEXT",
    uncertaintyFlags: ["estimate"]
  },
  {
    id: "p6",
    name: "Unified Free-Tier Ops Dashboard",
    thesis: "Lead magnet and entry-level operational tool.",
    category: "dashboard",
    stage: "Concept",
    completionScore: 2,
    revenueScore: 3,
    strategicImportance: "Top of funnel acquisition for RevenueOS.",
    dependencies: ["RevenueOS v1.0 stability"],
    risks: ["Cannibalizing paid tiers (estimate)"],
    bottlenecks: "Awaiting core features from RevenueOS.",
    nextAction: "Define feature restrictions for free tier.",
    monetizationPath: "Upsell to RevenueOS v1.0.",
    status: "Planning",
    lane: "NEXT",
    uncertaintyFlags: ["estimate", "unsurfaced"]
  },
  {
    id: "p7",
    name: "LangGraph Agent Framework",
    thesis: "Standardized routing and logic for agentic workflows.",
    category: "framework",
    stage: "Prototyping",
    completionScore: 2,
    revenueScore: 3,
    strategicImportance: "Core infrastructure for scalable agent deployment.",
    dependencies: ["LangChain updates", "Python/TS environment setup"],
    risks: ["Framework lock-in", "Brittle routing logic"],
    bottlenecks: "Agent routing logic is too brittle; needs standardization.",
    nextAction: "Refactor routing logic to state machine.",
    monetizationPath: "Powers Digital Assistants Service Layer.",
    status: "Refactoring",
    lane: "NEXT",
    uncertaintyFlags: ["unsurfaced"]
  },
  {
    id: "p8",
    name: "Agent Observability Stack",
    thesis: "Telemetry and monitoring for deployed agents.",
    category: "observability",
    stage: "Research",
    completionScore: 1,
    revenueScore: 3,
    strategicImportance: "Ensures reliability of client-facing agents.",
    dependencies: ["LangGraph Framework completion"],
    risks: ["Data silos", "High compute costs (estimate)"],
    bottlenecks: "No production telemetry standard selected.",
    nextAction: "Evaluate LangSmith vs custom ELK stack.",
    monetizationPath: "Enterprise SLA guarantee.",
    status: "Research",
    lane: "NEXT",
    uncertaintyFlags: ["estimate", "unsurfaced"]
  }
];

// --- UTILITIES ---
const getLaneColor = (lane: Lane) => {
  switch (lane) {
    case 'NOW': return 'bg-now text-bg';
    case 'NEXT': return 'bg-next text-bg';
    case 'LATER': return 'bg-primary text-bg';
    case 'ARCHIVE': return 'bg-archive text-bg';
    default: return 'bg-muted text-text';
  }
};

const ScoreDots = ({ score, max = 5, colorClass }: { score: number, max?: number, colorClass: string }) => (
  <div className="flex gap-1 mt-1">
    {Array.from({ length: max }).map((_, i) => (
      <div key={i} className={`w-2 h-2 rounded-full ${i < score ? colorClass : 'bg-muted'}`} />
    ))}
  </div>
);

const UncertaintyTags = ({ flags }: { flags: string[] }) => (
  <>
    {flags.map(flag => (
      <span key={flag} className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-[#5d5d5d] text-text ml-2">
        {flag === 'estimate' ? '⚠ EST' : '? UNSURFACED'}
      </span>
    ))}
  </>
);

// --- MAIN COMPONENT ---
export default function App() {
  const [time, setTime] = useState("");
  const [activeView, setActiveView] = useState<ViewMode>('COMMAND');
  const [warRoomFilter, setWarRoomFilter] = useState<'ALL' | Lane>('ALL');
  const [atlasSort, setAtlasSort] = useState<{ col: 'revenue' | 'completion', desc: boolean }>({ col: 'revenue', desc: true });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [spawnStatus, setSpawnStatus] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toISOString().replace('T', ' ').substring(0, 19) + " UTC");
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSpawn = (e: React.FormEvent) => {
    e.preventDefault();
    setSpawnStatus("SPAWNING...");
    setTimeout(() => {
      setSpawnStatus("Task Spawned.");
      setTimeout(() => setSpawnStatus(""), 4000);
    }, 800);
  };

  const handleExportHTML = () => {
    const htmlContent = getStandaloneHTML(projects);
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teamdna-v2.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sortedAtlas = [...projects].sort((a, b) => {
    const valA = atlasSort.col === 'revenue' ? a.revenueScore : a.completionScore;
    const valB = atlasSort.col === 'revenue' ? b.revenueScore : b.completionScore;
    return atlasSort.desc ? valB - valA : valA - valB;
  });

  const nowProjects = projects.filter(p => p.lane === 'NOW');

  // --- VIEW RENDERERS ---

  const renderCommandCenter = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Session Signals */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Activity size={18} className="text-primary"/> System Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface border border-border rounded-xl p-6 relative overflow-hidden group hover:border-now transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Activity size={64} className="text-now"/></div>
            <h3 className="text-xs font-bold text-now mb-2 uppercase tracking-wider">Primary Cash Wedges</h3>
            <p className="text-4xl font-bold text-white mb-1">{nowProjects.length}<span className="text-lg text-text-muted">/{projects.length}</span></p>
            <p className="text-xs text-text-muted mb-4">Active revenue-focused projects in NOW lane.</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-now w-1/4"></div></div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-6 relative overflow-hidden group hover:border-primary transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Database size={64} className="text-primary"/></div>
            <h3 className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">Infra Pillars</h3>
            <p className="text-4xl font-bold text-white mb-1">55%</p>
            <p className="text-xs text-text-muted mb-4">Compounding delivery speed. (Estimate)</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary w-[55%]"></div></div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-6 relative overflow-hidden group hover:border-next transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><LayoutDashboard size={64} className="text-next"/></div>
            <h3 className="text-xs font-bold text-next mb-2 uppercase tracking-wider">Uncertainty Stance</h3>
            <p className="text-3xl font-bold text-white mb-1 mt-2">HIGH AGENCY</p>
            <p className="text-xs text-text-muted mb-4 mt-2">Decision-making under pressure.</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-next w-[85%]"></div></div>
          </div>
        </div>
      </section>

      {/* Gap Analysis & Briefing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Execution Gaps</h2>
          <div className="bg-surface border border-border rounded-xl p-6 space-y-6">
            <div>
              <h3 className="text-xs font-bold text-now mb-3 uppercase tracking-wider border-b border-border pb-2">Cash Conversion Blockers</h3>
              <ul className="space-y-3">
                <li className="text-sm text-text-muted flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-now mt-1.5 shrink-0"/><span><strong className="text-white">Lead Rescue:</strong> Copywriting for high-converting sequence is blocked.</span></li>
                <li className="text-sm text-text-muted flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-now mt-1.5 shrink-0"/><span><strong className="text-white">Digital Assistants:</strong> Final standard SLA and pricing tiers are missing. <span className="text-[10px] bg-[#5d5d5d] text-white px-1.5 py-0.5 rounded ml-1">EST</span></span></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold text-primary mb-3 uppercase tracking-wider border-b border-border pb-2">Infrastructure Blockers</h3>
              <ul className="space-y-3">
                <li className="text-sm text-text-muted flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/><span><strong className="text-white">LangGraph Framework:</strong> Agent routing logic is too brittle; needs standardization.</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Operator Briefing</h2>
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-xs font-bold text-white mb-4 uppercase tracking-wider">Pre-Flight Checklist</h3>
            <ul className="space-y-4 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <div className="w-4 h-4 rounded border border-now flex items-center justify-center shrink-0 mt-0.5"></div>
                <span>Review <strong className="text-white">{nowProjects.length}</strong> active cash-wedge projects.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-4 h-4 rounded border border-now flex items-center justify-center shrink-0 mt-0.5"></div>
                <span>Clear primary blocker: <span className="text-archive font-medium">{nowProjects[0]?.bottlenecks || 'None'}</span></span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-4 h-4 rounded border border-border flex items-center justify-center shrink-0 mt-0.5"></div>
                <span>Spawn BBOY tasks for routine execution.</span>
              </li>
            </ul>
            
            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="text-xs font-bold text-text-muted mb-3 uppercase tracking-wider">Uncertainty Legend</h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs"><span className="px-1.5 py-0.5 rounded bg-[#5d5d5d] text-white font-bold">EST</span> <span className="text-text-muted">Inferred data</span></div>
                <div className="flex items-center gap-2 text-xs"><span className="px-1.5 py-0.5 rounded bg-[#5d5d5d] text-white font-bold">UNSURFACED</span> <span className="text-text-muted">Missing data</span></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  const renderWarRoom = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Priority War Room */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2"><Crosshair size={18} className="text-now"/> Priority War Room</h2>
          <div className="flex bg-surface border border-border rounded-lg p-1">
            <button onClick={() => setWarRoomFilter('ALL')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${warRoomFilter === 'ALL' ? 'bg-primary text-white' : 'text-text-muted hover:text-white'}`}>ALL</button>
            <button onClick={() => setWarRoomFilter('NOW')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${warRoomFilter === 'NOW' ? 'bg-now text-bg' : 'text-text-muted hover:text-white'}`}>NOW</button>
            <button onClick={() => setWarRoomFilter('NEXT')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${warRoomFilter === 'NEXT' ? 'bg-next text-bg' : 'text-text-muted hover:text-white'}`}>NEXT</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects
            .filter(p => warRoomFilter === 'ALL' || p.lane === warRoomFilter)
            .sort((a, b) => b.revenueScore - a.revenueScore || b.completionScore - a.completionScore)
            .map(p => (
              <div key={p.id} onClick={() => setSelectedProject(p)} className="bg-surface border border-border rounded-xl p-5 cursor-pointer hover:border-primary transition-colors group flex flex-col h-full">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-2">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getLaneColor(p.lane)}`}>{p.lane}</span>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider bg-muted text-text">{p.category}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                <p className="text-xs text-text-muted mb-4 flex-1">{p.thesis}</p>
                <div className="bg-bg rounded-lg p-3 border border-border mt-auto">
                  <div className="text-[11px] text-archive mb-1.5 line-clamp-1"><strong className="opacity-70">BLOCKED BY:</strong> {p.bottlenecks}</div>
                  <div className="text-[11px] text-now line-clamp-1"><strong className="opacity-70">NEXT:</strong> {p.nextAction}</div>
                </div>
              </div>
            ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Execution Timeline */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Execution Timeline</h2>
          <div className="bg-surface border border-border rounded-xl p-6 relative">
            <div className="absolute top-6 bottom-6 left-[39px] w-px bg-border"></div>
            {[
              { title: "STAGE 1: Immediate Cash", lane: "NOW", filter: (p: Project) => p.lane === "NOW" },
              { title: "STAGE 2: Infra Stabilization", lane: "NEXT", filter: (p: Project) => p.lane === "NEXT" && p.completionScore >= 3 },
              { title: "STAGE 3: Scale & Observability", lane: "NEXT", filter: (p: Project) => p.lane === "NEXT" && p.completionScore < 3 }
            ].map((stage, idx) => (
              <div key={idx} className="relative pl-16 mb-8 last:mb-0">
                <div className={`absolute left-[35px] top-1 w-2.5 h-2.5 rounded-full ${stage.lane === 'NOW' ? 'bg-now' : 'bg-next'}`}></div>
                <h3 className={`text-xs font-bold uppercase mb-4 tracking-wider ${stage.lane === 'NOW' ? 'text-now' : 'text-next'}`}>{stage.title}</h3>
                <div className="flex flex-col gap-2">
                  {projects.filter(stage.filter).length > 0 ? projects.filter(stage.filter).map(p => (
                    <div key={p.id} onClick={() => setSelectedProject(p)} className="bg-bg rounded-lg p-3 cursor-pointer border border-border hover:border-primary transition-colors">
                      <div className="font-medium text-sm text-white mb-1">{p.name}</div>
                      <div className="text-xs text-text-muted">→ {p.nextAction}</div>
                    </div>
                  )) : (
                    <div className="text-xs text-text-muted italic">No active projects in stage.</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BBOY Spawn Queue */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Terminal size={18} className="text-primary"/> BBOY Spawn Queue</h2>
          <div className="bg-surface border border-border rounded-xl p-6">
            <p className="text-xs text-text-muted mb-6">Delegate highly-scoped execution tasks to autonomous agents.</p>
            <form onSubmit={handleSpawn} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-bold text-text-muted mb-1.5 uppercase tracking-wider">Task Directive</label>
                <input type="text" required placeholder="E.g., Draft 5 variants of Lead Rescue Cold Email #3" className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-text-muted mb-1.5 uppercase tracking-wider">Target Project</label>
                  <select required className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option value="">Select Project...</option>
                    {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-text-muted mb-1.5 uppercase tracking-wider">Priority</label>
                  <select required className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option value="NOW">NOW (Urgent)</option>
                    <option value="NEXT">NEXT (Standard)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-text-muted mb-1.5 uppercase tracking-wider">Context Parameters</label>
                <textarea required placeholder="Provide format, tone, and constraints..." rows={3} className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
              </div>
              <button type="submit" className="mt-2 bg-primary hover:bg-opacity-90 text-white font-bold py-2.5 px-4 rounded-lg transition-all text-sm flex justify-center items-center gap-2">
                <Terminal size={16} />
                {spawnStatus === "SPAWNING..." ? "INITIALIZING AGENT..." : "SPAWN AGENT TASK"}
              </button>
              {spawnStatus && spawnStatus !== "SPAWNING..." && <div className="text-xs text-now text-center mt-2">{spawnStatus}</div>}
            </form>
          </div>
        </section>
      </div>
    </div>
  );

  const renderStrategy = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Revenue Architecture Map */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><MapIcon size={18} className="text-primary"/> Revenue Architecture</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-xs font-bold text-now mb-4 uppercase tracking-wider">Core Offers & Cash Wedges</h3>
            <div className="flex flex-col gap-3">
              {projects.filter(p => ['offer', 'service', 'dashboard'].includes(p.category) && p.lane === 'NOW').map(p => (
                <div key={p.id} onClick={() => setSelectedProject(p)} className="bg-bg rounded-lg p-4 cursor-pointer border border-border hover:border-now transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-sm text-white">{p.name}</span>
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getLaneColor(p.lane)}`}>{p.lane}</span>
                  </div>
                  <div className="text-xs text-text-muted mb-2"><strong className="opacity-70">PATH:</strong> {p.monetizationPath}</div>
                  <div className="flex items-center gap-2 text-xs text-now">
                    <Activity size={12}/> {p.dependencies.length} Dependencies
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-xs font-bold text-primary mb-4 uppercase tracking-wider">Supporting Infra & Brand</h3>
            <div className="flex flex-col gap-3">
              {projects.filter(p => ['framework', 'observability', 'brand', 'dashboard'].includes(p.category) && p.lane !== 'NOW').map(p => (
                <div key={p.id} onClick={() => setSelectedProject(p)} className="bg-bg rounded-lg p-4 cursor-pointer border border-border hover:border-primary transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-sm text-white">{p.name}</span>
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getLaneColor(p.lane)}`}>{p.lane}</span>
                  </div>
                  <div className="text-xs text-text-muted mb-2"><strong className="opacity-70">PATH:</strong> {p.monetizationPath}</div>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <Activity size={12}/> {p.dependencies.length} Dependencies
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Atlas */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4">Project Atlas (Data View)</h2>
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-bg">
                <tr className="border-b border-border">
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">Project</th>
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">Lane</th>
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => setAtlasSort({ col: 'revenue', desc: atlasSort.col === 'revenue' ? !atlasSort.desc : true })}>
                    Rev Proximity {atlasSort.col === 'revenue' ? (atlasSort.desc ? '↓' : '↑') : ''}
                  </th>
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => setAtlasSort({ col: 'completion', desc: atlasSort.col === 'completion' ? !atlasSort.desc : true })}>
                    Completion {atlasSort.col === 'completion' ? (atlasSort.desc ? '↓' : '↑') : ''}
                  </th>
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sortedAtlas.map(p => (
                  <tr key={p.id} onClick={() => setSelectedProject(p)} className="hover:bg-surface-hover cursor-pointer transition-colors">
                    <td className="p-4 text-sm font-medium text-white">
                      {p.name}
                    </td>
                    <td className="p-4"><span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getLaneColor(p.lane)}`}>{p.lane}</span></td>
                    <td className="p-4"><ScoreDots score={p.revenueScore} colorClass="bg-now" /></td>
                    <td className="p-4"><ScoreDots score={p.completionScore} colorClass="bg-primary" /></td>
                    <td className="p-4 text-xs text-text-muted">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );

  const renderDirectory = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2"><Database size={18} className="text-primary"/> Project Encyclopedia</h2>
      <div className="grid grid-cols-1 gap-3">
        {projects.map(p => (
          <div key={p.id} onClick={() => setSelectedProject(p)} className="bg-surface border border-border rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer hover:border-primary transition-colors">
            <div className="flex-1 mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-2">
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getLaneColor(p.lane)}`}>{p.lane}</span>
                <h3 className="text-base font-semibold text-white">{p.name}</h3>
                <UncertaintyTags flags={p.uncertaintyFlags} />
              </div>
              <p className="text-sm text-text-muted max-w-3xl">{p.thesis}</p>
            </div>
            <div className="text-left md:text-right min-w-[150px] bg-bg p-3 rounded-lg border border-border">
              <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">STATUS</div>
              <div className="text-sm text-white font-medium">{p.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- SIDEBAR NAV ITEM ---
  const NavItem = ({ id, icon, label }: { id: ViewMode, icon: React.ReactNode, label: string }) => (
    <button 
      onClick={() => setActiveView(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeView === id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-muted hover:bg-surface-hover hover:text-white border border-transparent'}`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="flex h-screen bg-bg text-text font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-surface border-r border-border flex flex-col shrink-0 hidden md:flex">
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold tracking-tight text-white mb-1">teamDNA v2</h1>
          <p className="text-[10px] font-bold text-primary tracking-widest uppercase">Founder OS</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-3 px-4 mt-2">Modules</div>
          <NavItem id="COMMAND" icon={<LayoutDashboard size={18} />} label="Command Center" />
          <NavItem id="WAR_ROOM" icon={<Crosshair size={18} />} label="War Room" />
          <NavItem id="STRATEGY" icon={<MapIcon size={18} />} label="Strategy & Rev" />
          <NavItem id="DIRECTORY" icon={<Database size={18} />} label="Encyclopedia" />
          
          <div className="mt-8 pt-6 border-t border-border">
            <button 
              onClick={handleExportHTML}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-text-muted hover:bg-surface-hover hover:text-white transition-all border border-transparent"
            >
              <Download size={18} />
              Export Standalone OS
            </button>
          </div>
        </nav>

        <div className="p-6 border-t border-border bg-bg/50">
          <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
            <Clock size={14} className="text-primary"/>
            <span className="font-mono">{time.split(' ')[0]}</span>
          </div>
          <div className="text-[10px] font-mono text-text-muted break-all">{time.split(' ')[1]} {time.split(' ')[2]}</div>
        </div>
      </aside>

      {/* MOBILE HEADER (Visible only on small screens) */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-surface border-b border-border p-4 z-40 flex justify-between items-center">
        <h1 className="text-lg font-bold text-white">teamDNA v2</h1>
        <select 
          value={activeView} 
          onChange={(e) => setActiveView(e.target.value as ViewMode)}
          className="bg-bg border border-border rounded px-2 py-1 text-xs text-white"
        >
          <option value="COMMAND">Command Center</option>
          <option value="WAR_ROOM">War Room</option>
          <option value="STRATEGY">Strategy & Rev</option>
          <option value="DIRECTORY">Encyclopedia</option>
        </select>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-6 pt-20 md:pt-10 md:p-10 relative">
        <div className="max-w-6xl mx-auto">
          
          {/* View Header */}
          <header className="mb-8 pb-6 border-b border-border">
            <h1 className="text-2xl font-bold text-white mb-2">
              {activeView === 'COMMAND' && 'Command Center'}
              {activeView === 'WAR_ROOM' && 'Execution War Room'}
              {activeView === 'STRATEGY' && 'Strategy & Revenue'}
              {activeView === 'DIRECTORY' && 'Project Encyclopedia'}
            </h1>
            <p className="text-sm text-text-muted">
              {activeView === 'COMMAND' && 'High-level system status, critical blockers, and operator briefing.'}
              {activeView === 'WAR_ROOM' && 'Prioritized execution lanes, timelines, and agent task delegation.'}
              {activeView === 'STRATEGY' && 'Monetization pathways, infrastructure dependencies, and portfolio data.'}
              {activeView === 'DIRECTORY' && 'Complete master record of all active and planned initiatives.'}
            </p>
          </header>

          {/* Render Active View */}
          {activeView === 'COMMAND' && renderCommandCenter()}
          {activeView === 'WAR_ROOM' && renderWarRoom()}
          {activeView === 'STRATEGY' && renderStrategy()}
          {activeView === 'DIRECTORY' && renderDirectory()}

        </div>
      </main>

      {/* MODAL (Global) */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setSelectedProject(null)}>
          <div className="bg-surface border border-primary rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(90,123,255,0.15)]" onClick={e => e.stopPropagation()}>
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getLaneColor(selectedProject.lane)}`}>{selectedProject.lane}</span>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider bg-muted text-text">{selectedProject.category}</span>
                    <UncertaintyTags flags={selectedProject.uncertaintyFlags} />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedProject.name}</h2>
                  <p className="text-primary text-sm">{selectedProject.thesis}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className="text-text-muted hover:text-white transition-colors bg-bg p-2 rounded-lg border border-border">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-bg p-4 rounded-lg border border-border">
                    <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Strategic Importance</h3>
                    <p className="text-sm text-white">{selectedProject.strategicImportance}</p>
                  </div>
                  <div className="bg-bg p-4 rounded-lg border border-border">
                    <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Monetization Path</h3>
                    <p className="text-sm text-white">{selectedProject.monetizationPath}</p>
                  </div>
                  <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                    <h3 className="text-[10px] font-bold text-primary uppercase tracking-wider mb-2">Next Action</h3>
                    <p className="text-sm font-bold text-white">→ {selectedProject.nextAction}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-archive/10 border border-archive/20 p-4 rounded-lg">
                    <h3 className="text-[10px] font-bold text-archive uppercase tracking-wider mb-2">Current Blocker</h3>
                    <p className="text-sm text-white">{selectedProject.bottlenecks}</p>
                  </div>
                  <div className="bg-bg p-4 rounded-lg border border-border">
                    <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-3">Dependencies</h3>
                    <ul className="space-y-2">
                      {selectedProject.dependencies.length > 0 ? selectedProject.dependencies.map((d, i) => (
                        <li key={i} className="text-sm text-white flex items-start gap-2"><Activity size={14} className="text-primary shrink-0 mt-0.5"/> {d}</li>
                      )) : <li className="text-sm text-text-muted">None</li>}
                    </ul>
                  </div>
                  <div className="bg-bg p-4 rounded-lg border border-border">
                    <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-3">Risks</h3>
                    <ul className="space-y-2">
                      {selectedProject.risks.length > 0 ? selectedProject.risks.map((r, i) => (
                        <li key={i} className="text-sm text-white flex items-start gap-2"><X size={14} className="text-archive shrink-0 mt-0.5"/> {r}</li>
                      )) : <li className="text-sm text-text-muted">None identified</li>}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
