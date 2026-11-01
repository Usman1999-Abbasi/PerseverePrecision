"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCheck,
  ChevronRight,
  CircleCheck,
  FileCheck2,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  CalendarDays,
  UsersRound,
  Workflow,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.6, 1], y: [12, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
export function HeroHeadline() {
  const reduced = useReducedMotion();
  return (
    <h1
      className="hero-headline"
      aria-label="Precision software. For the work that matters."
    >
      {["Precision", "software.", "For the work", "that matters."].map(
        (word, i) => (
          <motion.span
            aria-hidden="true"
            className={i === 3 ? "text-brand" : ""}
            key={word}
            initial={false}
            animate={reduced ? undefined : { opacity: [0.15, 1], y: [12, 0] }}
            transition={{ duration: 0.65, delay: i * 0.09 }}
          >
            {word}
            {i < 1 ? " " : null}
          </motion.span>
        ),
      )}
    </h1>
  );
}
const promises = [
  "Coordinate your workforce.",
  "Connect practice operations.",
  "Automate routine work.",
];
export function WordRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % promises.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [reduced, paused]);
  return (
    <div className="word-rotator">
      <span className="sr-only">
        Coordinate your workforce. Connect practice operations. Automate routine
        work.
      </span>
      <span aria-hidden="true" className="rotator-line" />
      <motion.span
        key={index}
        aria-hidden="true"
        initial={false}
        animate={reduced ? undefined : { opacity: [0, 1], y: [4, 0] }}
        transition={{ duration: 0.4 }}
      >
        {promises[index]}
      </motion.span>
      {!reduced && (
        <button
          aria-label={
            paused ? "Resume rotating phrase" : "Pause rotating phrase"
          }
          className="rotator-control"
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play size={11} /> : <Pause size={11} />}
        </button>
      )}
    </div>
  );
}
export function CountUp({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 0.85,
      onUpdate: (v) => {
        el.textContent = Math.round(v).toString();
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);
  return (
    <div className="count-stat">
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <p>
        <span className="sr-only">{value} </span>
        {label}
      </p>
    </div>
  );
}
export function WorkflowComparison() {
  const [connected, setConnected] = useState(true);
  return (
    <div className={`before-after ${connected ? "connected" : "disconnected"}`}>
      <div
        className="comparison-switch"
        role="group"
        aria-label="Workflow comparison"
      >
        <button aria-pressed={!connected} onClick={() => setConnected(false)}>
          Before: fragmented
        </button>
        <button aria-pressed={connected} onClick={() => setConnected(true)}>
          After: connected
        </button>
      </div>
      <div className="workflow-example" aria-live="polite">
        <div className="workflow-example-heading">
          <span
            className={`small-icon ${connected ? "bg-green-soft text-green" : "bg-coral-soft text-coral"}`}
          >
            {connected ? <Workflow size={19} /> : <FileCheck2 size={19} />}
          </span>
          <div>
            <h3>
              {connected
                ? "The context travels with the work."
                : "Every handoff starts another search."}
            </h3>
            <p>
              {connected
                ? "Illustrative CPMS journey: one referral, connected next steps."
                : "An example of a practice working across separate tools."}
            </p>
          </div>
        </div>
        <ol className="before-after-steps">
          {(connected
            ? [
                ["Referral", "Capture the person and referral context"],
                ["Intake", "Keep benefits and intake details together"],
                ["Visit", "Schedule with the information in place"],
                ["Billing", "Carry documentation into claim review"],
              ]
            : [
                ["Email inbox", "Find the original referral"],
                ["Spreadsheet", "Re-enter benefits and intake details"],
                ["Calendar", "Copy over appointment information"],
                ["Billing tool", "Gather the documents again"],
              ]
          ).map(([title, desc], i) => (
            <li key={title}>
              <span className="step-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <strong>{title}</strong>
              <p>{desc}</p>
              {i < 3 && <ArrowRight className="step-arrow" size={17} />}
            </li>
          ))}
        </ol>
      </div>
      <div className="comparison-footnote">
        <span className="live-dot" />
        {connected
          ? "A connected record helps the next person understand what happens next."
          : "Information can become separated from the task it belongs to."}
      </div>
    </div>
  );
}
const demos = [
  {
    id: "hrms",
    label: "Enterprise HRMS",
    icon: UsersRound,
    desc: "Follow an employee lifecycle.",
    steps: [
      "Add an employee",
      "Coordinate workplace operations",
      "Review performance",
    ],
    tag: "Conceptual workflow",
  },
  {
    id: "cpms",
    label: "CPMS",
    icon: CalendarDays,
    desc: "Take a referral to a scheduled visit.",
    steps: ["Select referral", "Complete intake", "Schedule visit"],
    tag: "Private preview",
  },
  {
    id: "ai",
    label: "AI Automation",
    icon: Sparkles,
    desc: "Route an inquiry with its context.",
    steps: ["Receive inquiry", "Understand the request", "Route to a person"],
    tag: "Proposed custom workflow",
  },
] as const;
export function ProductDemo() {
  const [product, setProduct] = useState(1);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const demo = demos[product];
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep((s) => {
        if (s >= 2) {
          setPlaying(false);
          return 3;
        }
        return s + 1;
      });
    }, 1900);
    return () => clearTimeout(timer);
  }, [playing, step]);
  function reset() {
    setStep(0);
    setPlaying(false);
  }
  function changeProduct(i: number) {
    setProduct(i);
    reset();
  }
  const done = step === 3;
  return (
    <div className="product-demo" id="interactive-preview">
      <div
        role="tablist"
        aria-label="Choose a product preview"
        className="demo-tabs"
      >
        {demos.map((d, i) => (
          <button
            role="tab"
            aria-selected={i === product}
            id={`tab-${d.id}`}
            aria-controls="demo-panel"
            tabIndex={i === product ? 0 : -1}
            key={d.id}
            onClick={() => changeProduct(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const next = (product + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                changeProduct(next);
                document.getElementById(`tab-${demos[next].id}`)?.focus();
              }
              if (e.key === "Home" || e.key === "End") {
                e.preventDefault();
                const next = e.key === "Home" ? 0 : 2;
                changeProduct(next);
                document.getElementById(`tab-${demos[next].id}`)?.focus();
              }
            }}
          >
            <d.icon size={17} />
            {d.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="demo-panel"
        aria-labelledby={`tab-${demo.id}`}
        tabIndex={0}
        className="demo-panel"
      >
        <div className="demo-sidebar">
          <span className="preview-chip">
            <i />
            Interactive preview — sample data
          </span>
          <h3>{demo.desc}</h3>
          <p>Try the steps yourself, or play a short guided tour.</p>
          <ol>
            {demo.steps.map((s, i) => (
              <li
                className={step === i ? "current" : step > i ? "complete" : ""}
                key={s}
              >
                <span>{step > i ? <Check size={13} /> : i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <span className="demo-availability">{demo.tag}</span>
        </div>
        <div className="demo-workspace">
          <div className="demo-workspace-toolbar">
            <span>
              <span className="tiny-logo">p</span>
              {demo.label} workspace
            </span>
            <span className="sample-pill">Sample data</span>
          </div>
          <div className="demo-stage">
            <div
              aria-live="polite"
              aria-atomic="true"
              className="demo-step-content"
            >
              {done ? (
                <div className="demo-success">
                  <span className="success-icon">
                    <CircleCheck size={35} />
                  </span>
                  <p className="eyebrow justify-center text-green">
                    ALL STEPS COMPLETE
                  </p>
                  <h4>
                    {product === 1
                      ? "Appointment preview complete"
                      : product === 0
                        ? "Employee workflow explored"
                        : "Inquiry routed in this preview"}
                  </h4>
                  <p>
                    {product === 1
                      ? "Alex Morgan · Initial visit · Tuesday at 10:00 AM"
                      : product === 0
                        ? "Alex Morgan · Employee record → Operations → Performance"
                        : "Appointment inquiry → Coordination team"}
                  </p>
                  <span className="demo-note">
                    This demonstration does not create real records or
                    appointments.
                  </span>
                  <button className="text-action" onClick={reset}>
                    <RotateCcw size={14} />
                    Reset preview
                  </button>
                </div>
              ) : (
                <>
                  <div className="stage-label">
                    STEP {step + 1} OF 3 <span>{demo.steps[step]}</span>
                  </div>
                  <h4>
                    {product === 1
                      ? [
                          "A new referral. A clear next step.",
                          "The details, in one place.",
                          "Ready to find a time.",
                        ][step]
                      : product === 0
                        ? [
                            "Start with the person.",
                            "Keep everyday work connected.",
                            "Make room for a useful review.",
                          ][step]
                        : [
                            "An inquiry comes in.",
                            "Add context before taking action.",
                            "A person takes it from here.",
                          ][step]}
                  </h4>
                  <div className="sample-record">
                    <div
                      className={`avatar ${product === 2 ? "bg-coral-soft text-coral" : "bg-blue-soft text-brand"}`}
                    >
                      {product === 2 ? <MessageIcon /> : "AM"}
                    </div>
                    <div>
                      <strong>
                        {product === 2 ? "Appointment inquiry" : "Alex Morgan"}
                      </strong>
                      <small>
                        {product === 1
                          ? [
                              "Referral #SAMPLE-014 · Initial assessment",
                              "Sample intake · General outpatient practice",
                              "Initial visit · Tuesday, 10:00 AM",
                            ][step]
                          : product === 0
                            ? [
                                "Sample employee · Operations",
                                "Employee lifecycle · Workplace operations",
                                "Performance review · Sample record",
                              ][step]
                            : [
                                "“Can someone help me arrange a visit?”",
                                "Intent: appointment coordination",
                                "Assigned to: coordination team",
                              ][step]}
                      </small>
                    </div>
                    <span className="record-status">
                      {step === 0
                        ? "New"
                        : step === 1
                          ? "In progress"
                          : "Ready"}
                    </span>
                  </div>
                  <div className="sample-checklist">
                    {(product === 1
                      ? [
                          [
                            "Referral details available",
                            "Fictional sample record selected",
                          ],
                          [
                            "Intake information recorded",
                            "Illustrative benefits review complete",
                          ],
                          [
                            "Visit type: initial assessment",
                            "Time: Tuesday at 10:00 AM",
                          ],
                        ][step]
                      : product === 0
                        ? [
                            ["Employee details", "Workplace assignment"],
                            [
                              "Employee information connected",
                              "Operations context available",
                            ],
                            [
                              "Performance context prepared",
                              "Ready for a conversation",
                            ],
                          ][step]
                        : [
                            [
                              "Routine inquiry identified",
                              "Human handoff available",
                            ],
                            ["Request summarized", "Context ready for routing"],
                            [
                              "Conversation context attached",
                              "Coordination team selected",
                            ],
                          ][step]
                    ).map((text) => (
                      <span key={text}>
                        <CheckCheck size={15} />
                        {text}
                      </span>
                    ))}
                  </div>
                  <div className="demo-action-wrap">
                    <button
                      className="button button-primary"
                      onClick={() => {
                        setPlaying(false);
                        setStep((s) => s + 1);
                      }}
                    >
                      {demo.steps[step]}
                      <ArrowRight size={16} />
                    </button>
                    {playing && !reduced && (
                      <motion.div
                        className="scripted-cursor"
                        aria-hidden="true"
                        initial={{ x: 70, y: 34 }}
                        animate={{ x: 0, y: 0 }}
                        transition={{ duration: 0.8 }}
                      >
                        <MousePointer2 fill="#202A39" size={22} />
                        <span>Guided tour</span>
                      </motion.div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="demo-controls">
            <span className="demo-progress">
              <i style={{ width: `${(step / 3) * 100}%` }} />
            </span>
            <button
              onClick={() => {
                if (done) setStep(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause tour" : "Play tour"}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? "Pause" : "Play"}</span>
            </button>
            <button
              onClick={() => {
                setStep(0);
                setPlaying(true);
              }}
              aria-label="Replay tour"
            >
              <RotateCcw size={14} />
              Replay
            </button>
            <button onClick={reset} aria-label="Reset preview">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
function MessageIcon() {
  return <Workflow size={20} />;
}
