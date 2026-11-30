import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";
const modules = [
  ["Overview", LayoutDashboard],
  ["Referral & intake", ClipboardList],
  ["Scheduling", CalendarDays],
  ["Clinical notes", FileText],
  ["Billing", CircleDollarSign],
  ["Session tracking", Clock3],
  ["Payroll", UsersRound],
  ["Credentialing", ShieldCheck],
  ["Patient portal", MessageSquare],
] as const;
export function CpmsDashboard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`cpms-dashboard ${compact ? "is-compact" : ""}`}
      role="img"
      aria-label="Illustrative CPMS dashboard with eight modules, a sample appointment schedule, referral pipeline and claims status. All names and values are synthetic."
    >
      <aside className="dash-sidebar">
        <div className="dash-brand">
          <span className="dash-brand-icon">
            <Activity size={16} />
          </span>
          cpms
          <span className="dash-brand-dot" />
        </div>
        <div className="dash-practice">
          <span className="avatar bg-green-soft text-green">W</span>
          <div>
            Willow Practice<small>Illustrative workspace</small>
          </div>
          <ChevronDown size={12} />
        </div>
        <p className="dash-nav-label">WORKSPACE</p>
        <div className="dash-nav">
          {modules.map(([label, Icon], i) => (
            <div className={i === 0 ? "selected" : ""} key={label}>
              <Icon size={13} />
              {label}
              {i === 1 && <span className="dash-badge">4</span>}
            </div>
          ))}
        </div>
        <div className="dash-sidebar-bottom">
          <Settings2 size={13} />
          Practice settings
        </div>
      </aside>
      <div className="dash-content">
        <div className="dash-topbar">
          <span>
            Workspace <span className="text-muted">/ Overview</span>
          </span>
          <div>
            <Search size={13} />
            <Bell size={13} />
            <span className="avatar bg-blue-soft text-body">JL</span>
          </div>
        </div>
        <div className="dash-main">
          <div className="flex items-center justify-between">
            <div>
              <p className="dash-greeting">A little clarity for your day.</p>
              <h3>
                Practice overview<span className="dash-sun">✳</span>
              </h3>
            </div>
            <span className="dash-date">
              <CalendarDays size={11} /> Monday, Oct 19
            </span>
          </div>
          <div className="dash-stats">
            {[
              ["Appointments", "12", "On today’s schedule"],
              ["Active referrals", "4", "Ready for a next step"],
              ["Claims ready", "8", "Awaiting review"],
            ].map(([label, value, note], i) => (
              <div key={label}>
                <span>
                  {label}
                  {i === 0 ? (
                    <CalendarDays size={12} />
                  ) : i === 1 ? (
                    <UsersRound size={12} />
                  ) : (
                    <FileCheck2 size={12} />
                  )}
                </span>
                <strong>
                  {value}
                  <i
                    className={i === 1 ? "green" : i === 2 ? "amber" : "blue"}
                  />
                </strong>
                <small>{note}</small>
              </div>
            ))}
          </div>
          <div className="dash-panels">
            <div className="dash-panel schedule-panel">
              <div className="dash-panel-heading">
                <h4>Today’s schedule</h4>
                <span>
                  View calendar <ArrowUpRight size={10} />
                </span>
              </div>
              <div className="schedule-days">
                {["M", "T", "W", "T", "F"].map((d, i) => (
                  <div className={i === 0 ? "today" : ""} key={i}>
                    {d}
                    <strong>{19 + i}</strong>
                  </div>
                ))}
              </div>
              {[
                [
                  "09:00",
                  "AM",
                  "Alex Morgan",
                  "Follow-up · Dr. Jamie Lee",
                  "blue",
                ],
                [
                  "10:30",
                  "AM",
                  "Sam Taylor",
                  "Assessment · Dr. Casey Reed",
                  "green",
                ],
                [
                  "11:15",
                  "AM",
                  "Jordan Blake",
                  "Initial visit · Dr. Jamie Lee",
                  "amber",
                ],
              ].map(([time, ampm, name, detail, color]) => (
                <div className="dash-appointment" key={name}>
                  <time>
                    {time}
                    <small>{ampm}</small>
                  </time>
                  <div className={`appointment-detail ${color}`}>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </div>
                  <span className="confirmed">
                    <Check size={9} />
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
            <div className="dash-right">
              <div className="dash-panel">
                <div className="dash-panel-heading">
                  <h4>Referral pipeline</h4>
                  <ClipboardList size={12} />
                </div>
                {[
                  ["New referrals", 2, "blue"],
                  ["Benefits verification", 1, "amber"],
                  ["Ready to schedule", 1, "green"],
                ].map(([label, n, color]) => (
                  <div className="pipeline-row" key={label}>
                    <i className={String(color)} />
                    <span>{label}</span>
                    <b>{n}</b>
                  </div>
                ))}
                <div className="pipeline-track">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="dash-panel claim-panel">
                <div className="dash-panel-heading">
                  <h4>Claims status</h4>
                  <CircleDollarSign size={12} />
                </div>
                <div className="flex items-center gap-4">
                  <div className="claim-ring">
                    <Check size={17} />
                  </div>
                  <div>
                    <strong>Ready for review</strong>
                    <small>8 illustrative claims</small>
                    <span className="claim-review">
                      Review queue <ArrowUpRight size={9} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="dash-disclaimer">
            Conceptual interface · All names and values are illustrative
          </p>
        </div>
      </div>
    </div>
  );
}
export function HcmPlatformOverview() {
  return (
    <figure className="hcm-overview-card">
      <Image
        src="/images/persevere-hcm-platform-overview.png"
        alt="Persevere HCM composite product overview: the HR Command Center dashboard, a mobile My Space view, and the platform's nine areas  Core HR, Time & Attendance, Payroll & Rewards, Performance & Growth, Projects & Work, Finance, Communication, Governance & Settings, and My Space."
        width={1672}
        height={941}
        sizes="(max-width: 1150px) 100vw, 620px"
        className="hcm-overview-image"
      />
      <figcaption>Persevere HCM product overview · Illustrative composite</figcaption>
    </figure>
  );
}
export function WorkforcePreview() {
  return (
    <div
      className="workforce-preview"
      role="img"
      aria-label="Conceptual Persevere HCM employee lifecycle preview with synthetic team data"
    >
      <div className="preview-topline">
        <span>
          <span className="tiny-logo">p</span>Persevere HCM
        </span>
        <span className="mini-status">WORKSPACE</span>
      </div>
      <div className="workforce-head">
        <div>
          <p>THE PEOPLE BEHIND THE WORK</p>
          <h3>A more connected team.</h3>
        </div>
        <UsersRound size={23} />
      </div>
      <div className="workforce-tabs">
        <span className="active">Team overview</span>
        <span>Employee lifecycle</span>
        <span>Performance</span>
      </div>
      {[
        ["JL", "Jamie Lee", "Product & engineering", "Onboarding", "blue"],
        ["CR", "Casey Reed", "Operations", "Active", "green"],
        ["AT", "Alex Taylor", "Design", "Review", "amber"],
      ].map(([initial, name, team, status, color]) => (
        <div className="employee-row" key={name}>
          <span className={`avatar bg-${color}-soft text-body`}>
            {initial}
          </span>
          <div>
            <strong>{name}</strong>
            <small>{team}</small>
          </div>
          <span className={`employee-status ${color}`}>{status}</span>
        </div>
      ))}
      <div className="lifecycle">
        <span>
          <CheckCheck size={13} />
          Workplace operations
        </span>
        <span>
          <Activity size={13} />
          Performance
        </span>
      </div>
      <p className="visual-caption">Conceptual interface · Sample team</p>
    </div>
  );
}
export function AutomationPreview() {
  return (
    <div
      className="automation-preview"
      role="img"
      aria-label="Conceptual AI workflow: incoming inquiry, identify intent, route to a person"
    >
      <div className="preview-topline">
        <span>
          <Workflow size={15} />
          Workflow studio
        </span>
        <span className="mini-status">CONCEPT</span>
      </div>
      <div className="automation-node">
        <span className="node-icon bg-coral-soft text-coral">
          <MessageSquare size={18} />
        </span>
        <div>
          <strong>New inbound inquiry</strong>
          <small>“I’d like to book an appointment.”</small>
        </div>
      </div>
      <div className="node-connector">
        <ArrowDown size={13} />
      </div>
      <div className="automation-node">
        <span className="node-icon bg-blue-soft text-brand">
          <Sparkles size={18} />
        </span>
        <div>
          <strong>Understand the request</strong>
          <small>Identify intent & gather context</small>
        </div>
        <span className="node-tag">AI step</span>
      </div>
      <div className="node-connector">
        <ArrowDown size={13} />
      </div>
      <div className="automation-node green-node">
        <span className="node-icon bg-green-soft text-green">
          <UsersRound size={18} />
        </span>
        <div>
          <strong>Get it to the right person</strong>
          <small>Route with the conversation attached</small>
        </div>
        <Check size={15} />
      </div>
      <p className="visual-caption">Illustrative workflow · Custom solutions</p>
    </div>
  );
}
export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hero-visual-grid" />
      <div className="visual-coordinate">01 / CONNECTED BY DESIGN</div>
      <div className="hero-workforce">
        <div className="floating-label">
          <span className="small-icon bg-green-soft text-green">
            <Activity size={15} />
          </span>
          <span>PRACTICE OPS</span>
          <span className="live-dot" />
        </div>
        <div className="flex items-center justify-between gap-6">
          <div className="avatar-stack">
            <span className="bg-green-soft">W</span>
          </div>
          <span className="team-connected">
            <Check size={12} /> Referral to claim, connected
          </span>
        </div>
      </div>
      <div className="hero-dashboard">
        <WorkforcePreview />
      </div>
      <div className="hero-automation">
        <div className="floating-label">
          <span className="small-icon bg-coral-soft text-coral">
            <Sparkles size={15} />
          </span>
          <span>AUTOMATION</span>
        </div>
        <div className="automation-mini">
          <span>
            <MessageSquare size={15} />
            Inquiry
          </span>
          <span className="mini-line" />
          <span className="ai-mini">
            <Sparkles size={14} />
          </span>
          <span className="mini-line" />
          <span>
            <UsersRound size={15} />
            Right person
          </span>
        </div>
        <div className="auto-note">
          <span className="live-dot" />
          Human handoff, built into the workflow.
        </div>
      </div>
      <div className="hero-visual-caption">
        <span className="crosshair">+</span>
        <p>
          Three areas of focus.
          <br />
          <strong>One considered approach.</strong>
        </p>
        <span className="crosshair">+</span>
      </div>
    </div>
  );
}
