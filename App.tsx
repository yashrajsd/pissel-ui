import { BetaHello, GitHubLink } from "./BetaHello";
import { lazy, Suspense, useState, useEffect } from "react";
import Features, { Characters } from "./Features";
import { motion, MotionConfig } from "framer-motion";
import Pixel, { Cursor } from "./PixelSprite";
import StepRail, { captions } from "./StepRail";
import { DownloadCTA, Releases } from "./DownloadCTA";
import ScreenshotShowcase from "./ScreenshotShowcase";

const HeroCanvas = lazy(() => import("./HeroCanvas"));
const sections = ["Overview", "Features", "Preview", "Download", "FAQ"];
const faq = [
  [
    "Is Pissel really free?",
    "Pissel is free under the MIT license. OpenAI, Gemini and OpenRouter may charge for requests. In Screen Explain settings, filter for free models, check the provider’s terms and test your connection. Local Ollama needs no cloud key.",
  ],
  [
    "Which screenshots does Pissel keep?",
    "Screen Memory is opt-in. It encrypts saved Results captures and the local search index under your Windows account. Pause saving or clear the archive at any time. Guide views stay out of Screen Memory. Notebook files are stored separately as local plain text.",
  ],
  [
    "Can AI see my whole screen?",
    "Guide sends the visible area of the original window, including overlaps, only when you choose to send. It includes your goal and recent suggestions. Hide secrets first. Screen Memory lets you review the relevant text before asking AI.",
  ],
  [
    "Can I change the shortcuts and appearance?",
    "Yes. Record new key combinations under Global shortcuts. Choose a dark or light theme, enable reduced motion and customize Jelly in Settings.",
  ],
  [
    "How do I update Pissel?",
    "Settings lets you check for GitHub releases and manage automatic update checks. When a newer build is available, follow the in-app update prompt.",
  ],
  [
    "Does Pissel work offline?",
    "Yes. Once installed, local OCR, Screen Memory search, GIF recording and English narration work offline. AI tasks can use a compatible local Ollama model or a cloud provider.",
  ],
  [
    "What goes to the AI provider?",
    "Choose OCR + AI to review and send extracted text, or AI to send the selected image. Notebook requests can also include summarized context.",
  ],
  [
    "Do I need a GPU?",
    "No. Narration uses the CPU by default. Compatible Windows devices can enable DirectML in Read aloud settings.",
  ],
  [
    "How do I start a capture?",
    "Run the Windows installer and open Pissel from the Start menu. Press Ctrl + Shift + X and drag over the area you want to capture.",
  ],
];
function Brand() {
  return (
    <a href="#overview" className="brand">
      <Pixel name="logo" />
      Pissel
    </a>
  );
}
export default function App() {
  const [mounted, mount] = useState(false);
  useEffect(() => mount(true), []);
  const [step, select] = useState(0),
    [active, set] = useState("Overview");
  useEffect(() => {
    function scroll() {
      set(
        sections
          .filter(
            (s) =>
              document.getElementById(s.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.38,
          )
          .pop() || "Overview",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <Brand />
        <nav>
          {sections.map((s) => (
            <a
              href={"#" + s.toLowerCase()}
              key={s}
              aria-current={active === s ? "location" : undefined}
            >
              {active === s && <motion.i layoutId="nav" />}
              {s}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <GitHubLink />
          <a className="pill black" href="#download">
            Download <Pixel name="arrow" />
          </a>
        </div>
        <BetaHello />
      </header>
      <main>
        <section id="overview">
          <Suspense fallback={null}>{mounted && <HeroCanvas />}</Suspense>
          <div className="art">
            <Cursor />
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i}>
                <Pixel name="star" />
              </span>
            ))}
          </div>
          <motion.h1
            aria-label="Pissel — Capture smarter with screenshot OCR for Windows"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Capture</span> <span>smarter.</span>
          </motion.h1>
          <div className="intro">
            <div aria-live="polite">
              <motion.p key={step} initial={false} animate={{ opacity: 1 }}>
                {captions[step]}
              </motion.p>
            </div>
            <DownloadCTA hero />
            <span className="free-note">Completely free and open source</span>
          </div>
          <StepRail step={step} select={select} />
        </section>
        <Features />
        <ScreenshotShowcase />
        <Characters />
        <Releases />
        <section id="faq" className="blockWrap">
          <small>05 / FAQ</small>
          <h2>Questions.</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>
      <footer>
        <Brand />
        <a href="/LICENSE.txt">MIT License</a>
        <a href="#overview" className="flex gap-2 items-center">
          Back to top <Pixel name="up" />
        </a>
      </footer>
    </MotionConfig>
  );
}
