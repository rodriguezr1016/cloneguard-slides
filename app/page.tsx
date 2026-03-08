"use client";

import { useEffect, useMemo, useState } from "react";

type Slide = {
  title: string;
  subtitle: string;
  body: string[];
  accent: string;
};

const slides: Slide[] = [
  {
    title: "CloneGuard",
    subtitle: "Pre-clone GitHub Risk Scanner",
    body: [
      "Scans repositories through the GitHub API before cloning.",
      "Flags suspicious patterns, risky file names, and malware indicators.",
      "Supports quick/deep modes and grouped risk scoring.",
    ],
    accent: "#ff7a18",
  },
  {
    title: "Problem",
    subtitle: "Unknown Code, Unknown Risk",
    body: [
      "Cloning unknown repositories can expose teams to malicious scripts.",
      "Manual review is slow and inconsistent.",
      "We need fast, repeatable triage before code lands locally.",
    ],
    accent: "#f43f5e",
  },
  {
    title: "How It Works",
    subtitle: "API-first, then optional clone",
    body: [
      "Validate GitHub URL and fetch repository tree via GitHub API.",
      "Inspect files in-memory and calculate weighted risk score.",
      "Generate markdown report, optional AI chat, optional clone.",
    ],
    accent: "#0ea5e9",
  },
  {
    title: "Detection Coverage",
    subtitle: "Rules + Metadata Heuristics",
    body: [
      "Command-chain red flags: curl|bash, encoded PowerShell, eval/base64 flows.",
      "Malware-oriented indicators: persistence, injection APIs, dumping patterns.",
      "Suspicious extensions and path keywords are flagged even without source matches.",
    ],
    accent: "#10b981",
  },
  {
    title: "Risk Model",
    subtitle: "Simple, explainable scoring",
    body: [
      "Severity points: LOW=3, MEDIUM=8, HIGH=18.",
      "Context weighting: DOC < CI < RUNTIME.",
      "Grouped findings prevent duplicate noise and score inflation.",
    ],
    accent: "#f59e0b",
  },
  {
    title: "User Experience",
    subtitle: "Fast terminal-first workflow",
    body: [
      "Progress percentages during fetch and scan phases.",
      "Optional Gemini Q&A for findings context.",
      "Optional ElevenLabs voice output with normal/2x/skip controls.",
    ],
    accent: "#06b6d4",
  },
  {
    title: "Roadmap",
    subtitle: "What’s next",
    body: [
      "Data Visualization using Snowflake",
      "Back-End sending md files to MongoDB for future use",
      "Training an AI model to handle pattern recognition",
      "UI for Chat Interface",
    ],
    accent: "#eab308",
  },
  {
    title: "Demo Flow",
    subtitle: "",
    body: [
      "Run scan on a target repo and show risk summary + grouped findings.",
      "Open generated markdown report from output/.",
      "Answer live questions in AI chat, then decide whether to clone.",
    ],
    accent: "#22c55e",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  const current = slides[index];
  const percent = useMemo(() => Math.round(((index + 1) / slides.length) * 100), [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        setIndex((i) => Math.min(i + 1, slides.length - 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        setIndex((i) => Math.max(i - 1, 0));
      }
      if (event.key.toLowerCase() === "home") {
        setIndex(0);
      }
      if (event.key.toLowerCase() === "end") {
        setIndex(slides.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="deck">
      <div className="ambient" />

      <header className="deck-top">
        <div className="chip">CloneGuard Project Deck</div>
        <div className="step">Slide {index + 1} / {slides.length}</div>
      </header>

      <section className="slide" style={{ ["--accent" as string]: current.accent }}>
        <p className="subtitle">{current.subtitle}</p>
        <h1>{current.title}</h1>
        <ul>
          {current.body.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <footer className="deck-bottom">
        <button onClick={() => setIndex((i) => Math.max(i - 1, 0))} disabled={index === 0}>
          Prev
        </button>
        <div className="progress-wrap">
          <div className="progress-label">{percent}%</div>
          <div className="progress">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
        <button onClick={() => setIndex((i) => Math.min(i + 1, slides.length - 1))} disabled={index === slides.length - 1}>
          Next
        </button>
      </footer>
    </main>
  );
}
