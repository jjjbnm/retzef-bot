import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  BrainCircuit,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Cloud,
  Command,
  Database,
  FileClock,
  Fingerprint,
  Gauge,
  Github,
  Globe2,
  HardDrive,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  MessageSquareWarning,
  MoreHorizontal,
  MousePointer2,
  Network,
  PanelLeft,
  Play,
  Plus,
  Radar,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Settings2,
  Shield,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  ToggleLeft,
  Trash2,
  TrendingUp,
  UserRound,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Section = "overview" | "ai" | "security" | "automod" | "logs" | "backups" | "settings";

type ActivityItem = {
  icon: "shield" | "bot" | "message" | "restore";
  title: string;
  detail: string;
  time: string;
  tone: "purple" | "amber" | "green" | "blue";
};

const navItems: Array<{ id: Section; label: string; icon: typeof LayoutDashboard; badge?: string }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "ai", label: "AI moderation", icon: BrainCircuit, badge: "New" },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "automod", label: "AutoMod", icon: MessageSquareWarning },
  { id: "logs", label: "Event logs", icon: FileClock },
  { id: "backups", label: "Backups", icon: HardDrive },
  { id: "settings", label: "Settings", icon: Settings2 },
];

const activity: ActivityItem[] = [
  { icon: "shield", title: "Raid wave contained", detail: "12 suspicious joins quarantined", time: "2 min ago", tone: "purple" },
  { icon: "message", title: "Phishing link removed", detail: "#general · discord-gifts.click", time: "18 min ago", tone: "amber" },
  { icon: "bot", title: "Bot access held", detail: "NukeBot is waiting for approval", time: "41 min ago", tone: "blue" },
  { icon: "restore", title: "Structure snapshot saved", detail: "146 channels · 68 roles", time: "1 hr ago", tone: "green" },
];

const initialRules = [
  { name: "Toxicity & harassment", description: "Detect targeted abuse, insults and hostile language", enabled: true, action: "Flag + warn", color: "violet" },
  { name: "Spam & flooding", description: "Catch repeated messages and coordinated bursts", enabled: true, action: "Timeout 10m", color: "cyan" },
  { name: "Phishing & scams", description: "Block malicious links and account-stealing patterns", enabled: true, action: "Delete + ban", color: "rose" },
  { name: "Sensitive content", description: "Review explicit or unsafe text before it spreads", enabled: false, action: "Flag for review", color: "amber" },
];

const IconMark = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => (
  <span className={cn("brand-mark", size === "sm" && "brand-mark-sm", size === "lg" && "brand-mark-lg")} aria-hidden="true">
    <span className="brand-mark-core" />
    <span className="brand-mark-orbit brand-mark-orbit-one" />
    <span className="brand-mark-orbit brand-mark-orbit-two" />
  </span>
);

function StatusPill({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "purple" | "amber" | "slate" }) {
  return <span className={cn("status-pill", `status-${tone}`)}><span className="status-dot" />{children}</span>;
}

function DemoToast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="demo-toast">
      <div className="demo-toast-icon"><Sparkles size={16} /></div>
      <div><strong>Demo mode</strong><span>{message}</span></div>
      <button onClick={onClose} aria-label="Close notification"><X size={15} /></button>
    </div>
  );
}

function LandingPage() {
  const [, navigate] = useLocation();
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 3500); };

  return (
    <div className="landing-shell">
      <div className="landing-noise" />
      <header className="landing-nav container">
        <Link href="/" className="brand-lockup"><IconMark /><span>retzef<span className="brand-dot">.</span>bot</span></Link>
        <nav className={cn("landing-links", mobileMenu && "landing-links-open")}>
          <a href="#features">Protection</a>
          <a href="#ai">AI moderation</a>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
          <button className="mobile-close" onClick={() => setMobileMenu(false)}><X size={20} /></button>
        </nav>
        <div className="landing-actions">
          <button className="nav-login" onClick={() => notify("Discord sign-in will be connected in the next build.")}>Log in</button>
          <Button className="btn-glow" onClick={() => notify("Invite flow is in demo mode — your server stays untouched.")}>Add to Discord <ArrowRight size={16} /></Button>
          <button className="mobile-menu" onClick={() => setMobileMenu(true)} aria-label="Open navigation"><Menu size={20} /></button>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-pulse" /> Discord security, rebuilt for calm <span className="eyebrow-arrow">↗</span></div>
            <h1>Your server.<br /><span>Unshaken.</span></h1>
            <p className="hero-lede">Retzef is the quiet layer between your community and chaos. AI-powered protection that spots the attack, contains the damage, and shows you exactly what happened.</p>
            <div className="hero-buttons">
              <Button className="btn-glow btn-hero" onClick={() => navigate("/dashboard/overview")}>Explore the dashboard <ArrowRight size={17} /></Button>
              <button className="text-link" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}><Play size={14} fill="currentColor" /> See how it works</button>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>MS</span><span>JR</span><span>AK</span><span>+</span></div><span><strong>8,468</strong> communities protected</span><span className="proof-sep" /> <span>Free to start</span></div>
          </div>
          <div className="hero-visual" aria-label="Retzef protection dashboard preview">
            <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
            <div className="hero-panel">
              <div className="hero-panel-top"><span className="window-dots"><i /><i /><i /></span><span className="hero-panel-label"><span className="live-indicator" /> Retzef command center</span><MoreHorizontal size={18} /></div>
              <div className="hero-panel-body">
                <div className="hero-panel-header"><div><span className="micro-label">Protection status</span><h3>All systems calm</h3></div><span className="shield-orb"><ShieldCheck size={22} /></span></div>
                <div className="hero-chart"><div className="chart-label"><span>Threat activity</span><span className="chart-period">Last 24 hours <ChevronDown size={13} /></span></div><div className="chart-bars">{[38, 45, 34, 55, 40, 62, 49, 76, 52, 66, 57, 88, 63, 72, 60, 94, 69, 81, 73, 100, 76, 86, 68, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index > 18 ? "chart-bar-hot" : ""} />)}</div><div className="chart-axis"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>Now</span></div></div>
                <div className="hero-event-list"><div className="hero-event"><span className="event-icon event-icon-purple"><Radar size={15} /></span><span><strong>Raid protection</strong><small>12 joins quarantined</small></span><em>2m</em></div><div className="hero-event"><span className="event-icon event-icon-amber"><AlertTriangle size={15} /></span><span><strong>Phishing blocked</strong><small>discord-gifts.click</small></span><em>18m</em></div><div className="hero-event"><span className="event-icon event-icon-green"><RefreshCw size={15} /></span><span><strong>Snapshot saved</strong><small>146 channels backed up</small></span><em>1h</em></div></div>
              </div>
            </div>
            <div className="floating-chip floating-chip-top"><span className="mini-shield"><ShieldCheck size={14} /></span><span><b>Protected</b><small>All modules active</small></span><Check size={15} className="chip-check" /></div>
            <div className="floating-chip floating-chip-bottom"><span className="sparkle-icon"><Sparkles size={14} /></span><span><b>AI confidence</b><small>98.4% accurate</small></span><span className="confidence-pill">+12%</span></div>
          </div>
        </section>

        <section className="metric-strip container"><div><strong>20<span>+</span></strong><small>protection modules</small></div><div><strong>10<span>m</span></strong><small>between snapshots</small></div><div><strong>4</strong><small>native languages</small></div><div><strong>0<span>$</span></strong><small>to protect your server</small></div><div className="metric-trust"><span className="metric-spark"><Zap size={15} /></span><small>Built for Discord.<br /><strong>Ready in a minute.</strong></small></div></section>

        <section className="section-block container" id="features"><div className="section-intro"><div className="eyebrow eyebrow-muted">Protection that thinks ahead</div><h2>Every attack<br /><span>has an answer.</span></h2><p>From the first suspicious join to the last restored permission, Retzef watches the signals that matter and responds before your community feels the impact.</p></div><div className="feature-grid"><FeatureCard icon={<Radar />} label="01 / Detect" title="See the wave before it hits." copy="Join bursts, audit-log anomalies and coordinated actions become visible in a single calm timeline." accent="purple" /><FeatureCard icon={<LockKeyhole />} label="02 / Contain" title="Keep the damage local." copy="Quarantine new bots, lock down risky channels and remove malicious links before the first click." accent="cyan" /><FeatureCard icon={<RefreshCw />} label="03 / Restore" title="Make recovery automatic." copy="Roles, channels, permissions and recent messages come back from a clean, recent snapshot." accent="green" /></div></section>

        <section className="section-block split-section container" id="ai"><div className="split-visual ai-visual"><div className="ai-glow" /><div className="ai-terminal"><div className="terminal-head"><span><i /><i /><i /></span><span>retzef / intelligence</span><span><Activity size={14} /></span></div><div className="terminal-lines"><p><b className="terminal-purple">scan</b> <span>incoming_message</span></p><p className="terminal-muted">Analyzing context, intent and link reputation...</p><p><b className="terminal-green">98.4%</b> <span>confidence · malicious pattern detected</span></p><div className="terminal-divider" /><p><b className="terminal-amber">action</b> <span>delete · warn · log incident</span></p><p className="terminal-muted">Reason: credential phishing pattern</p><div className="terminal-output"><Check size={14} /> Incident contained in 420ms</div></div></div><div className="ai-float"><BrainCircuit size={17} /><span><strong>Context-aware AI</strong><small>Always explainable</small></span></div></div><div className="split-copy"><div className="eyebrow eyebrow-muted">AI, with receipts</div><h2>Smart enough<br /><span>to explain itself.</span></h2><p>Moderation should feel like a teammate, not a black box. Retzef explains every action, learns the tone of your community, and lets your team decide what happens next.</p><ul className="check-list"><li><span><Check size={13} /></span> Detect intent, not just keywords</li><li><span><Check size={13} /></span> Tune thresholds per channel</li><li><span><Check size={13} /></span> Keep a human in the loop</li></ul><button className="text-link text-link-bright" onClick={() => navigate("/dashboard/ai")}>Explore AI moderation <ArrowRight size={15} /></button></div></section>

        <section className="section-block container" id="how-it-works"><div className="section-intro centered-intro"><div className="eyebrow eyebrow-muted">From zero to protected</div><h2>Calm in<br /><span>under a minute.</span></h2></div><div className="steps-row"><Step number="01" icon={<Plus />} title="Add Retzef" copy="Invite the bot and move its role to the top. No credit card, no maze." /><Step number="02" icon={<Command />} title="Run /autoconfig" copy="Pick a protection level. Modules, logs and verification set themselves up." /><Step number="03" icon={<MousePointer2 />} title="Fine-tune anytime" copy="Make the dashboard yours. Every change is logged and reversible." /></div></section>

        <section className="cta-section container"><div className="cta-orb" /><div className="eyebrow">Your community deserves a quiet night</div><h2>Don't let the next raid<br /><span>decide for you.</span></h2><p>Start with the protection your server needs today. Keep the control for tomorrow.</p><Button className="btn-glow btn-hero" onClick={() => notify("Invite flow is in demo mode — no Discord permissions were requested.")}>Protect my server <ArrowRight size={17} /></Button><small className="cta-note"><LockKeyhole size={12} /> No server changes in demo mode</small></section>
      </main>
      <footer className="landing-footer container"><Link href="/" className="brand-lockup"><IconMark size="sm" /><span>retzef<span className="brand-dot">.</span>bot</span></Link><span className="footer-copy">Security that keeps your community standing.</span><div className="footer-links"><a href="#features">Protection</a><a href="#ai">AI</a><button onClick={() => navigate("/dashboard/overview")}>Dashboard</button><a href="mailto:hello@retzef.bot">Contact</a></div></footer>
      {toast && <DemoToast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

function FeatureCard({ icon, label, title, copy, accent }: { icon: React.ReactNode; label: string; title: string; copy: string; accent: string }) {
  return <article className={cn("feature-card", `feature-${accent}`)}><div className="feature-card-top"><span className="feature-icon">{icon}</span><span className="feature-label">{label}</span></div><h3>{title}</h3><p>{copy}</p><span className="feature-line" /></article>;
}

function Step({ number, icon, title, copy }: { number: string; icon: React.ReactNode; title: string; copy: string }) {
  return <article className="step-card"><div className="step-top"><span className="step-number">{number}</span><span className="step-icon">{icon}</span></div><h3>{title}</h3><p>{copy}</p></article>;
}

function DashboardShell() {
  const [location, navigate] = useLocation();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [toast, setToast] = useState("");
  const currentSection = (location.split("/")[2] || "overview") as Section;
  const section = navItems.some((item) => item.id === currentSection) ? currentSection : "overview";
  const [serverOpen, setServerOpen] = useState(false);
  const [selectedServer, setSelectedServer] = useState("Northstar Community");
  const [productOpen, setProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<"Retzef Bot" | "Retzef Protector">("Retzef Bot");
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 3200); };
  const pageTitle = navItems.find((item) => item.id === section)?.label ?? "Overview";

  return <div className="dashboard-shell">
    <aside className={cn("dashboard-sidebar", mobileSidebar && "dashboard-sidebar-open")}>
      <div className="sidebar-top"><div className="product-switcher-wrap"><button className="product-switcher" onClick={() => setProductOpen(!productOpen)} aria-expanded={productOpen}><Menu size={17} /><IconMark size="sm" /><span><small>Retzef workspace</small><strong>{selectedProduct}</strong></span><ChevronDown size={14} className={cn(productOpen && "rotate-180")} /></button>{productOpen && <div className="product-menu"><div className="product-menu-label">Switch product</div><button className={cn(selectedProduct === "Retzef Bot" && "product-menu-active")} onClick={() => { setSelectedProduct("Retzef Bot"); setProductOpen(false); notify("Retzef Bot workspace selected"); }}><span className="product-menu-icon product-bot-icon"><Bot size={14} /></span><span><strong>Retzef Bot</strong><small>Community automation</small></span>{selectedProduct === "Retzef Bot" && <Check size={14} />}</button><button className={cn(selectedProduct === "Retzef Protector" && "product-menu-active")} onClick={() => { setSelectedProduct("Retzef Protector"); setProductOpen(false); notify("Retzef Protector workspace selected"); }}><span className="product-menu-icon product-protector-icon"><ShieldCheck size={14} /></span><span><strong>Retzef Protector</strong><small>Server security suite</small></span>{selectedProduct === "Retzef Protector" && <Check size={14} />}</button><div className="product-menu-divider" /><button className="product-menu-add" onClick={() => notify("More Retzef products are coming soon.")}><Plus size={14} /> Add product</button></div>}</div><button className="sidebar-close" onClick={() => setMobileSidebar(false)}><X size={18} /></button></div>
      <div className="sidebar-label">Workspace</div><nav className="sidebar-nav">{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={cn("sidebar-nav-item", section === item.id && "sidebar-nav-active")} onClick={() => { navigate(`/dashboard/${item.id}`); setMobileSidebar(false); }}><Icon size={17} /><span>{item.label}</span>{item.badge && <span className="nav-badge">{item.badge}</span>}{section === item.id && <span className="active-rail" />}</button>; })}</nav>
      <div className="sidebar-bottom"><div className="sidebar-health"><span className="health-icon"><Activity size={16} /></span><div><strong>All systems operational</strong><small>Last checked just now</small></div><span className="health-dot" /></div><button className="sidebar-help" onClick={() => notify("Help center is coming soon.")}><CircleHelp size={16} /> Help center</button><div className="user-card"><span className="user-avatar">JD</span><span><strong>Jordan Davis</strong><small>Workspace owner</small></span><MoreHorizontal size={17} /></div></div>
    </aside>
    {mobileSidebar && <button className="sidebar-overlay" onClick={() => setMobileSidebar(false)} aria-label="Close menu" />}
    <main className="dashboard-main"><header className="dashboard-header"><div className="dashboard-header-left"><button className="dashboard-menu" onClick={() => setMobileSidebar(true)}><Menu size={20} /></button><div><div className="breadcrumb"><span>{selectedProduct}</span><ChevronRight size={13} /><strong>{pageTitle}</strong></div><h1>{pageTitle}</h1></div></div><div className="dashboard-header-actions"><div className="top-server-wrap"><button className="top-server-switcher" onClick={() => setServerOpen(!serverOpen)} aria-expanded={serverOpen}><span className="discord-glyph"><Network size={15} /></span><span><small>Discord server</small><strong>{selectedServer}</strong></span><ChevronDown size={14} className={cn(serverOpen && "rotate-180")} /></button>{serverOpen && <div className="server-menu top-server-menu"><div className="server-menu-label">Your Discord servers</div><button onClick={() => { setSelectedServer("Northstar Community"); setServerOpen(false); notify("Northstar Community selected"); }}><span className="server-avatar server-avatar-small"><Network size={13} /></span><span><strong>Northstar Community</strong><small>1,284 members · Connected</small></span><Check size={14} /></button><button onClick={() => { setSelectedServer("Retzef Labs"); setServerOpen(false); notify("Retzef Labs selected"); }}><span className="server-avatar server-avatar-small server-avatar-alt"><TerminalSquare size={13} /></span><span><strong>Retzef Labs</strong><small>482 members · Connected</small></span></button><div className="server-menu-add"><Plus size={14} /> Add another server</div></div>}</div><div className="header-search"><Search size={16} /><input placeholder="Search dashboard" aria-label="Search dashboard" /><kbd>⌘ K</kbd></div><button className="header-icon-button" onClick={() => notify("No unread alerts in demo mode.")}><AlertTriangle size={17} /><span className="notification-dot" /></button><button className="header-avatar">JD</button></div></header><div className="dashboard-content">{section === "overview" && <OverviewPage notify={notify} navigate={navigate} />}{section === "ai" && <AIPage notify={notify} />}{section === "security" && <SecurityPage notify={notify} />}{section === "automod" && <AutoModPage notify={notify} />}{section === "logs" && <LogsPage notify={notify} />}{section === "backups" && <BackupsPage notify={notify} />}{section === "settings" && <SettingsPage notify={notify} />}</div></main>
    {toast && <DemoToast message={toast} onClose={() => setToast("")} />}
  </div>;
}

function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-header"><div><div className="page-eyebrow">{eyebrow ?? "NORTHSTAR COMMUNITY"}</div><h2>{title}</h2><p>{description}</p></div>{action && <div className="page-header-action">{action}</div>}</div>;
}

function OverviewPage({ notify, navigate }: { notify: (message: string) => void; navigate: (path: string) => void }) {
  return <div className="page-stack"><PageHeader title="Good morning, Jordan" description="Here’s what Retzef has been keeping quiet in Northstar Community." action={<Button className="dashboard-primary" onClick={() => notify("Invite flow is in demo mode.")}><Plus size={16} /> Add protection</Button>} /><div className="overview-banner"><div className="banner-icon"><ShieldCheck size={22} /></div><div><strong>Your server is protected.</strong><span>All critical modules are online and watching for unusual activity.</span></div><StatusPill>Operational</StatusPill><button onClick={() => notify("Diagnostics are clear in demo mode.")}><span>Run diagnostics</span><ArrowRight size={15} /></button></div><div className="stat-grid"><StatCard label="Threats blocked" value="3,551" change="+18.2%" detail="vs. previous 30 days" icon={<Shield />} tone="purple" /><StatCard label="Members protected" value="1,284" change="+6.4%" detail="across 3 channels" icon={<Users />} tone="cyan" /><StatCard label="Response time" value="420ms" change="-12.8%" detail="average this week" icon={<Zap />} tone="amber" /><StatCard label="Backup status" value="4 min" change="Healthy" detail="last structure snapshot" icon={<HardDrive />} tone="green" /></div><div className="overview-grid"><div className="panel activity-panel"><PanelHeading title="Recent activity" subtitle="Last 24 hours" action={<button className="panel-link" onClick={() => navigate("/dashboard/logs")}>View all <ArrowRight size={14} /></button>} />{activity.map((item) => <ActivityRow key={item.title} item={item} />)}</div><div className="panel module-panel"><PanelHeading title="Protection modules" subtitle="7 of 7 active" action={<button className="panel-link" onClick={() => navigate("/dashboard/security")}>Manage <ArrowRight size={14} /></button>} /><div className="module-list"><ModuleRow icon={<Radar />} label="Anti-raid" sub="Join burst protection" /><ModuleRow icon={<LockKeyhole />} label="Anti-nuke" sub="Structure restore ready" /><ModuleRow icon={<Bot />} label="Bot quarantine" sub="New bots held for review" /><ModuleRow icon={<MessageSquareWarning />} label="AI moderation" sub="Context-aware filtering" /></div></div></div><div className="overview-bottom-grid"><div className="panel mini-chart-panel"><PanelHeading title="Threat activity" subtitle="Past 7 days" action={<button className="chart-select" onClick={() => notify("Chart range selector opened.")}>7 days <ChevronDown size={13} /></button>} /><div className="big-chart"><div className="y-axis"><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div><div className="line-chart"><div className="grid-line line-one" /><div className="grid-line line-two" /><div className="grid-line line-three" /><div className="grid-line line-four" /><svg viewBox="0 0 600 170" preserveAspectRatio="none"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9478ff" stopOpacity=".3" /><stop offset="1" stopColor="#9478ff" stopOpacity="0" /></linearGradient></defs><path d="M0,125 C35,126 46,88 75,97 S112,122 140,84 S182,108 211,92 S252,57 277,75 S311,113 339,70 S381,90 405,52 S447,66 467,47 S495,28 512,52 S548,35 600,17 L600,170 L0,170Z" fill="url(#areaFill)" /><path d="M0,125 C35,126 46,88 75,97 S112,122 140,84 S182,108 211,92 S252,57 277,75 S311,113 339,70 S381,90 405,52 S447,66 467,47 S495,28 512,52 S548,35 600,17" fill="none" stroke="#9a83ff" strokeWidth="3" strokeLinecap="round" /></svg><div className="chart-tooltip"><span>Today, 11:42</span><strong>74 events</strong></div><div className="x-axis"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div></div><div className="panel quick-panel"><PanelHeading title="Quick actions" subtitle="Common controls" /><div className="quick-actions"><button onClick={() => navigate("/dashboard/backups")}><span className="quick-icon quick-purple"><RefreshCw size={16} /></span><span><strong>Run backup</strong><small>Create a snapshot now</small></span><ChevronRight size={15} /></button><button onClick={() => navigate("/dashboard/ai")}><span className="quick-icon quick-cyan"><BrainCircuit size={16} /></span><span><strong>Tune AI rules</strong><small>Adjust moderation settings</small></span><ChevronRight size={15} /></button><button onClick={() => navigate("/dashboard/logs")}><span className="quick-icon quick-amber"><FileClock size={16} /></span><span><strong>Review incidents</strong><small>See what was handled</small></span><ChevronRight size={15} /></button></div></div></div></div>;
}

function StatCard({ label, value, change, detail, icon, tone }: { label: string; value: string; change: string; detail: string; icon: React.ReactNode; tone: string }) { return <div className="stat-card"><div className={cn("stat-icon", `stat-${tone}`)}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail"><span className={change.startsWith("-") ? "change-good" : "change"}>{change}</span> <span>{detail}</span></div><div className={cn("stat-sparkline", `spark-${tone}`)}>{[36, 52, 41, 58, 47, 71, 61, 78, 68, 88].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div>; }
function PanelHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) { return <div className="panel-heading"><div><h3>{title}</h3><span>{subtitle}</span></div>{action}</div>; }
function ActivityRow({ item }: { item: ActivityItem }) { const icons = { shield: ShieldCheck, bot: Bot, message: MessageSquareWarning, restore: RefreshCw }; const Icon = icons[item.icon]; return <div className="activity-row"><span className={cn("activity-icon", `activity-${item.tone}`)}><Icon size={16} /></span><span className="activity-text"><strong>{item.title}</strong><small>{item.detail}</small></span><span className="activity-time">{item.time}</span></div>; }
function ModuleRow({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) { return <div className="module-row"><span className="module-icon">{icon}</span><span><strong>{label}</strong><small>{sub}</small></span><StatusPill>Active</StatusPill></div>; }

function AIPage({ notify }: { notify: (message: string) => void }) {
  const [rules, setRules] = useState(initialRules);
  const [model, setModel] = useState("Retzef Guard v2");
  const [threshold, setThreshold] = useState(78);
  return <div className="page-stack"><PageHeader eyebrow="AI MODERATION" title="A smarter line of defense" description="Give your team context-aware moderation with an explainable paper trail for every decision." action={<Button className="dashboard-primary" onClick={() => notify("AI configuration saved locally in demo mode.")}><Check size={16} /> Save changes</Button>} /><div className="ai-status-banner"><span className="ai-status-orb"><BrainCircuit size={20} /></span><div><strong>AI moderation is active</strong><span>Retzef Guard is scanning messages in 3 channels.</span></div><span className="ai-stat"><b>98.4%</b><small>avg. confidence</small></span><span className="ai-stat"><b>420ms</b><small>avg. response</small></span><span className="ai-live"><span /> Live</span></div><div className="settings-grid"><div className="panel config-panel"><PanelHeading title="Moderation engine" subtitle="How Retzef evaluates messages" /><div className="field-group"><label>AI model <span>Recommended</span></label><button className="select-field" onClick={() => setModel(model === "Retzef Guard v2" ? "Retzef Guard Lite" : "Retzef Guard v2")}><span className="select-leading"><span className="model-icon"><Sparkles size={14} /></span><span><strong>{model}</strong><small>{model === "Retzef Guard v2" ? "Best context awareness" : "Faster, lighter detection"}</small></span></span><ChevronDown size={15} /></button></div><div className="field-group"><div className="field-label-row"><label>Confidence threshold</label><strong className="threshold-value">{threshold}%</strong></div><input className="range-input" type="range" min="50" max="99" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} /><div className="range-labels"><span>More sensitive</span><span>More precise</span></div><p className="field-help">Actions trigger when the model is at least {threshold}% confident the content breaks a rule.</p></div><div className="field-group"><label>Learning mode</label><div className="segmented-control"><button className="segmented-active">Adaptive</button><button>Strict</button><button>Review first</button></div><p className="field-help">Adaptive mode learns from your team’s decisions without changing critical protections.</p></div></div><div className="panel insight-panel"><PanelHeading title="Today with AI" subtitle="Rolling 24 hours" /><div className="insight-number">1,246 <span>messages scanned</span></div><div className="insight-bars">{[42, 58, 37, 64, 53, 71, 48, 65, 51, 79, 60, 74, 57, 69, 84, 62, 77, 68, 91, 73].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><div className="insight-legend"><span><i className="legend-dot dot-purple" /> Clean <strong>96.8%</strong></span><span><i className="legend-dot dot-amber" /> Flagged <strong>2.7%</strong></span><span><i className="legend-dot dot-rose" /> Blocked <strong>0.5%</strong></span></div><div className="insight-note"><Sparkles size={14} /><span>AI is getting more precise over time.<strong> 12% fewer false positives this week.</strong></span></div></div></div><div className="panel rule-panel"><PanelHeading title="Detection rules" subtitle={`${rules.filter((rule) => rule.enabled).length} of ${rules.length} rules active`} action={<button className="add-rule" onClick={() => notify("Custom rules will be available soon.")}><Plus size={15} /> Add rule</button>} /><div className="rule-table-head"><span>Rule</span><span>Action</span><span>Status</span></div>{rules.map((rule, index) => <div className="rule-row" key={rule.name}><span className={cn("rule-symbol", `rule-${rule.color}`)}>{index === 0 ? <MessageSquareWarning size={16} /> : index === 1 ? <Zap size={16} /> : index === 2 ? <LockKeyhole size={16} /> : <AlertTriangle size={16} />}</span><span className="rule-copy"><strong>{rule.name}</strong><small>{rule.description}</small></span><span className="rule-action">{rule.action}<ChevronDown size={13} /></span><button className={cn("toggle", rule.enabled && "toggle-on")} onClick={() => setRules(rules.map((r) => r.name === rule.name ? { ...r, enabled: !r.enabled } : r))} aria-label={`Toggle ${rule.name}`}><span /></button></div>)}</div><div className="panel activity-log-panel"><PanelHeading title="AI activity log" subtitle="Latest decisions" action={<button className="panel-link" onClick={() => notify("Showing the full AI log in demo mode.")}>View full log <ArrowRight size={14} /></button>} /><div className="ai-log-list"><div><span className="log-time">11:42:06</span><span className="log-type type-blocked">Blocked</span><span><strong>Phishing pattern</strong><small>#general · link removed and user warned</small></span><span className="log-confidence">99.1%</span></div><div><span className="log-time">11:38:21</span><span className="log-type type-flagged">Flagged</span><span><strong>Toxicity detected</strong><small>#off-topic · sent to staff review</small></span><span className="log-confidence">84.7%</span></div><div><span className="log-time">11:31:04</span><span className="log-type type-allowed">Allowed</span><span><strong>Context cleared</strong><small>#general · playful language</small></span><span className="log-confidence">72.2%</span></div></div></div></div>;
}

function SecurityPage({ notify }: { notify: (message: string) => void }) {
  const [modules, setModules] = useState(["Anti-raid", "Anti-nuke", "Bot quarantine", "Member verification", "Staff guard", "Backups"]);
  return <div className="page-stack"><PageHeader eyebrow="SECURITY" title="Keep the doors quiet" description="Critical protections are separated from everyday moderation so your team can move fast without opening gaps." action={<Button variant="outline" className="dashboard-outline" onClick={() => notify("Security diagnostics are clear in demo mode.")}><Gauge size={16} /> Run diagnostics</Button>} /><div className="security-summary"><div className="security-score"><div className="score-ring"><span>96</span><small>/ 100</small></div><div><strong>Excellent coverage</strong><span>6 of 6 recommended protections are online.</span></div></div><div className="security-summary-stat"><span>Last incident</span><strong>2 min ago</strong><small>Raid wave contained</small></div><div className="security-summary-stat"><span>Latest backup</span><strong>4 min ago</strong><small>146 channels restored</small></div></div><div className="security-grid"><div className="panel protection-panel"><PanelHeading title="Core protections" subtitle="These modules stay active by default" />{modules.map((name, index) => <div className="protection-row" key={name}><span className={cn("protection-row-icon", index % 3 === 0 ? "row-purple" : index % 3 === 1 ? "row-cyan" : "row-green")}>{index === 0 ? <Radar size={17} /> : index === 1 ? <LockKeyhole size={17} /> : index === 2 ? <Bot size={17} /> : index === 3 ? <Fingerprint size={17} /> : index === 4 ? <ShieldCheck size={17} /> : <HardDrive size={17} />}</span><span><strong>{name}</strong><small>{index === 0 ? "Lock down on a join wave" : index === 1 ? "Neutralize destructive actions" : index === 2 ? "Hold new bots without permissions" : index === 3 ? "Verify new members privately" : index === 4 ? "Protect sensitive staff roles" : "Restore your server on demand"}</small></span><button className="toggle toggle-on" onClick={() => notify(`${name} is protected by default in demo mode.`)}><span /></button></div>)}</div><div className="panel security-timeline"><PanelHeading title="Protection timeline" subtitle="Recent security signals" /><div className="timeline"><TimelineItem color="purple" time="11:42" title="Raid protection engaged" copy="12 suspicious accounts quarantined" /><TimelineItem color="amber" time="11:24" title="High-risk invite revoked" copy="Invite created by a flagged account" /><TimelineItem color="cyan" time="10:58" title="Bot held for approval" copy="NukeBot entered quarantine" /><TimelineItem color="green" time="10:41" title="Backup completed" copy="Structure snapshot saved successfully" /></div><button className="panel-footer-link" onClick={() => notify("Opening all security events in demo mode.")}>View all security events <ArrowRight size={14} /></button></div></div><div className="panel access-panel"><PanelHeading title="Sensitive actions" subtitle="Who can change critical settings" action={<button className="panel-link" onClick={() => notify("Role permissions are demo-only.")}>Manage roles <ArrowRight size={14} /></button>} /><div className="access-grid"><div><span className="access-label">Owner</span><strong>Jordan Davis</strong><small>Full control · last active 4 min ago</small></div><div><span className="access-label">Security role</span><strong>Northstar Moderators</strong><small>Can manage non-critical modules</small></div><div><span className="access-label">Audit policy</span><strong>Every change logged</strong><small>Events sent to #logs-retzef</small></div></div></div></div>;
}
function TimelineItem({ color, time, title, copy }: { color: string; time: string; title: string; copy: string }) { return <div className="timeline-item"><span className={cn("timeline-dot", `timeline-${color}`)} /><span className="timeline-time">{time}</span><span><strong>{title}</strong><small>{copy}</small></span></div>; }

function AutoModPage({ notify }: { notify: (message: string) => void }) {
  const [automodEnabled, setAutomodEnabled] = useState(true);
  const [filter, setFilter] = useState("All channels");
  const rules = [
    { title: "Message flooding", copy: "More than 6 messages in 8 seconds", action: "Timeout 10m", count: "24 blocked", tone: "purple" },
    { title: "Mass mentions", copy: "More than 5 mentions in one message", action: "Delete + warn", count: "8 blocked", tone: "cyan" },
    { title: "Suspicious links", copy: "Known phishing and invite patterns", action: "Delete + ban", count: "31 blocked", tone: "rose" },
    { title: "Duplicate content", copy: "Same text repeated across channels", action: "Flag for review", count: "12 flagged", tone: "amber" },
  ];
  return <div className="page-stack"><PageHeader eyebrow="AUTOMOD" title="Make noise the exception" description="Clear rules, predictable actions and a log your moderators can trust." action={<div className="header-toggle-wrap"><span><strong>AutoMod</strong><small>{automodEnabled ? "Monitoring messages" : "Paused"}</small></span><button className={cn("toggle toggle-large", automodEnabled && "toggle-on")} onClick={() => setAutomodEnabled(!automodEnabled)}><span /></button></div>} /><div className="filter-bar"><div className="filter-tabs"><button className="filter-active">All rules <span>4</span></button><button>Active <span>3</span></button><button>Review queue <span>6</span></button></div><button className="select-filter" onClick={() => setFilter(filter === "All channels" ? "#general" : "All channels")}><Globe2 size={15} /> {filter} <ChevronDown size={13} /></button></div><div className="automod-grid"><div className="panel automod-rules"><PanelHeading title="Message rules" subtitle="Run in order, highest priority first" action={<button className="add-rule" onClick={() => notify("Rule builder is coming soon.")}><Plus size={15} /> New rule</button>} />{rules.map((rule, i) => <div className="automod-rule" key={rule.title}><span className={cn("rule-number", `rule-number-${rule.tone}`)}>0{i + 1}</span><span className="automod-rule-copy"><strong>{rule.title}</strong><small>{rule.copy}</small></span><span className="automod-rule-action"><small>Action</small><strong>{rule.action}</strong></span><span className="automod-rule-count">{rule.count}</span><button className="icon-ghost" onClick={() => notify("Rule options opened.")}><MoreHorizontal size={17} /></button></div>)}</div><div className="panel automod-preview"><PanelHeading title="Live preview" subtitle="See how a message is handled" /><div className="preview-channel"><span className="channel-hash">#</span><strong>general</strong><span>·</span><small>today at 11:43</small></div><div className="preview-message"><span className="preview-avatar">MK</span><div><strong>mike_k<span> · Member</span></strong><p>Hey check out this free nitro gift at <u>discord-gifts.click</u> !!</p><div className="message-action"><Shield size={13} /> Retzef would delete this message</div></div></div><div className="preview-reason"><span><AlertTriangle size={15} /></span><div><strong>Suspicious link detected</strong><small>Phishing pattern · confidence 99.1%</small></div><StatusPill tone="amber">Review</StatusPill></div><button className="preview-button" onClick={() => notify("Preview action simulated — no message was changed.")}><Play size={14} /> Simulate action</button></div></div><div className="panel channel-panel"><PanelHeading title="Channel coverage" subtitle="Choose where AutoMod listens" /><div className="channel-list"><ChannelRow name="#general" desc="Public conversation" status="Listening" /><ChannelRow name="#support" desc="Member help and tickets" status="Listening" /><ChannelRow name="#off-topic" desc="Relaxed community chat" status="Review only" /><ChannelRow name="#staff-room" desc="Private moderator space" status="Ignored" /></div></div></div>;
}
function ChannelRow({ name, desc, status }: { name: string; desc: string; status: string }) { return <div className="channel-row"><span className="channel-hash">#</span><span><strong>{name}</strong><small>{desc}</small></span><StatusPill tone={status === "Ignored" ? "slate" : status === "Review only" ? "amber" : "green"}>{status}</StatusPill><ChevronRight size={15} /></div>; }

function LogsPage({ notify }: { notify: (message: string) => void }) {
  const [query, setQuery] = useState("");
  const logs = useMemo(() => [
    ["11:42:06", "AI moderation", "Phishing link blocked", "#general", "Blocked", "99.1%", "purple"],
    ["11:38:21", "AI moderation", "Toxicity flagged for review", "#off-topic", "Flagged", "84.7%", "amber"],
    ["11:24:49", "Security", "Invite revoked", "Northstar Community", "Protected", "—", "green"],
    ["10:58:13", "Bot quarantine", "NukeBot held for approval", "Server join", "Waiting", "—", "cyan"],
    ["10:41:02", "Backups", "Structure snapshot completed", "146 channels", "Complete", "—", "green"],
    ["09:55:28", "AI moderation", "Message allowed by context", "#general", "Allowed", "72.2%", "slate"],
  ].filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  return <div className="page-stack"><PageHeader eyebrow="EVENT LOGS" title="Everything, accounted for" description="A clear, searchable record of the moments Retzef acted and the reasons behind them." action={<Button variant="outline" className="dashboard-outline" onClick={() => notify("Export prepared in demo mode.")}><HardDrive size={16} /> Export log</Button>} /><div className="panel logs-panel"><div className="log-toolbar"><div className="log-search"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search events, channels, actions..." /></div><div className="log-filters"><button onClick={() => notify("Date filter opened.")}>Last 24 hours <ChevronDown size={13} /></button><button onClick={() => notify("Event type filter opened.")}>All event types <ChevronDown size={13} /></button><button className="icon-ghost" onClick={() => setQuery("")}><RefreshCw size={15} /></button></div></div><div className="log-table"><div className="log-table-head"><span>Time</span><span>Event</span><span>Source</span><span>Result</span><span>Confidence</span><span /></div>{logs.map((row) => <div className="log-table-row" key={row.join("-")}><span className="log-table-time">{row[0]}</span><span className="log-event-name"><span className={cn("table-event-icon", `table-${row[6]}`)}>{row[1] === "AI moderation" ? <BrainCircuit size={14} /> : row[1] === "Security" ? <Shield size={14} /> : row[1] === "Backups" ? <HardDrive size={14} /> : <Bot size={14} />}</span><span><strong>{row[2]}</strong><small>{row[1]}</small></span></span><span className="log-source">{row[3]}</span><span><span className={cn("result-badge", `result-${row[6]}`)}>{row[4]}</span></span><span className="log-confidence">{row[5]}</span><button className="icon-ghost" onClick={() => notify("Event details opened in demo mode.")}><MoreHorizontal size={16} /></button></div>)}</div><div className="log-footer"><span>Showing {logs.length} of 1,246 events</span><div><button disabled>←</button><button className="page-active">1</button><button>2</button><button>3</button><button>→</button></div></div></div></div>;
}

function BackupsPage({ notify }: { notify: (message: string) => void }) {
  const [autoBackup, setAutoBackup] = useState(true);
  return <div className="page-stack"><PageHeader eyebrow="BACKUPS" title="A way back, always" description="Retzef keeps a recent, restorable picture of your server structure so recovery is a decision — not a scramble." action={<Button className="dashboard-primary" onClick={() => notify("Backup created in demo mode — no server data was changed.")}><RefreshCw size={16} /> Run backup now</Button>} /><div className="backup-hero"><div className="backup-hero-icon"><Database size={26} /></div><div><span>Latest snapshot</span><strong>4 minutes ago</strong><small>146 channels · 68 roles · 1,284 members</small></div><StatusPill>Healthy</StatusPill><div className="backup-progress"><div><span>Storage used</span><strong>1.8 GB <small>/ 10 GB</small></strong></div><div className="progress-track"><span style={{ width: "18%" }} /></div></div></div><div className="backup-grid"><div className="panel snapshots-panel"><PanelHeading title="Snapshot history" subtitle="Automatic backups every 10 minutes" action={<button className="panel-link" onClick={() => notify("Retention settings opened.")}>Retention settings <ArrowRight size={14} /></button>} /><div className="snapshot-list"><SnapshotRow time="Today, 11:39" status="Current" details="146 channels · 68 roles" size="42 MB" /><SnapshotRow time="Today, 11:29" status="Available" details="146 channels · 68 roles" size="42 MB" /><SnapshotRow time="Today, 11:19" status="Available" details="145 channels · 68 roles" size="42 MB" /><SnapshotRow time="Today, 11:09" status="Available" details="145 channels · 67 roles" size="41 MB" /><SnapshotRow time="Yesterday, 22:14" status="Available" details="143 channels · 67 roles" size="40 MB" /></div></div><div className="panel backup-settings"><PanelHeading title="Backup settings" subtitle="Keep the right safety net" /><div className="backup-setting-row"><span className="backup-setting-icon"><Clock3 size={16} /></span><span><strong>Automatic snapshots</strong><small>Capture server structure every 10 minutes</small></span><button className={cn("toggle toggle-on", !autoBackup && "toggle-off")} onClick={() => setAutoBackup(!autoBackup)}><span /></button></div><div className="backup-setting-row"><span className="backup-setting-icon"><MessageSquareWarning size={16} /></span><span><strong>Recent messages</strong><small>Include the last 100 messages per channel</small></span><button className="toggle toggle-on" onClick={() => notify("This setting is enabled in demo mode.")}><span /></button></div><div className="backup-setting-row"><span className="backup-setting-icon"><Cloud size={16} /></span><span><strong>Cloud retention</strong><small>Keep snapshots for 30 days</small></span><button className="setting-chevron" onClick={() => notify("Retention options opened.")}><ChevronRight size={16} /></button></div></div></div></div>;
}
function SnapshotRow({ time, status, details, size }: { time: string; status: string; details: string; size: string }) { return <div className="snapshot-row"><span className="snapshot-icon"><HardDrive size={16} /></span><span><strong>{time}</strong><small>{details}</small></span><span className={cn("snapshot-status", status === "Current" && "snapshot-current")}><span />{status}</span><span className="snapshot-size">{size}</span><button className="icon-ghost"><MoreHorizontal size={16} /></button></div>; }

function SettingsPage({ notify }: { notify: (message: string) => void }) {
  const [activeTab, setActiveTab] = useState("General");
  const tabs = ["General", "Notifications", "Roles & access", "Integrations"];
  return <div className="page-stack"><PageHeader eyebrow="SETTINGS" title="Make Retzef yours" description="Tune the workspace, notification rhythm and team access around how your moderators work." action={<Button className="dashboard-primary" onClick={() => notify("Settings saved locally in demo mode.")}><Check size={16} /> Save changes</Button>} /><div className="settings-tabs">{tabs.map((tab) => <button key={tab} className={activeTab === tab ? "settings-tab-active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div><div className="settings-content"><div className="panel settings-main"><div className="settings-section"><div><h3>{activeTab === "General" ? "Workspace details" : activeTab}</h3><p>{activeTab === "General" ? "Give your team a clear home base." : "Configure how this area behaves in demo mode."}</p></div>{activeTab === "General" && <><div className="settings-field"><label>Server name</label><input defaultValue="Northstar Community" /></div><div className="settings-field"><label>Log channel</label><button className="select-field"><span><strong>#logs-retzef</strong><small>Private moderator channel</small></span><ChevronDown size={15} /></button></div><div className="settings-field"><label>Default language</label><button className="select-field"><span><strong>English (US)</strong><small>Bot and dashboard language</small></span><ChevronDown size={15} /></button></div></>}</div><div className="settings-section"><div><h3>Appearance</h3><p>Use the system theme or stay dark.</p></div><div className="appearance-options"><button className="appearance-card appearance-selected"><span className="appearance-preview preview-dark" /><strong>Dark</strong><small>Selected</small></button><button className="appearance-card"><span className="appearance-preview preview-light" /><strong>Light</strong><small>Coming soon</small></button><button className="appearance-card"><span className="appearance-preview preview-system" /><strong>System</strong><small>Coming soon</small></button></div></div></div><div className="panel settings-side"><div className="settings-side-icon"><Server size={20} /></div><h3>Demo workspace</h3><p>This is a realistic product preview. Discord access, server changes and notifications are intentionally disconnected.</p><div className="side-divider" /><div className="side-list"><span><Check size={14} /> No permissions requested</span><span><Check size={14} /> No data stored</span><span><Check size={14} /> Actions are reversible</span></div><button className="side-link" onClick={() => notify("Read-only demo mode is active.")}>Learn about demo mode <ArrowRight size={14} /></button></div></div></div>;
}

export default function Home() {
  const [location] = useLocation();
  return location.startsWith("/dashboard") ? <DashboardShell /> : <LandingPage />;
}
