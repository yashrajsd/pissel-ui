import { BetaHello, GitHubLink } from "./BetaHello";
import { lazy, Suspense, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig } from "framer-motion";
import Pixel, { Cursor } from "./PixelSprite";
import StepRail, { captions } from "./StepRail";
import { DownloadCTA, Releases } from "./DownloadCTA";
import ScreenshotShowcase from "./ScreenshotShowcase";
import "@fontsource-variable/inter";
import "./style.css";
const HeroCanvas = lazy(() => import("./HeroCanvas"));
const sections = ["Overview", "Features", "Preview", "Download", "FAQ"];
const features = [
  [
    "Text from anywhere.",
    "Draw a box around a slide, PDF or code snippet. Local OCR turns the pixels into text you can edit and copy.",
  ],
  [
    "Debug in context.",
    "Capture a stack trace and ask AI for the likely cause, a fix and a prompt for your coding session.",
  ],
  [
    "Read across languages.",
    "Translate a selection in place. Switch between the original and the translation with Tab.",
  ],
  [
    "Notes that connect.",
    "Collect screenshots in a notebook with a learning goal. Review the ideas aloud or take them with you as a PDF.",
  ],
  [
    "Free text-to-speech.",
    "Listen to captured text, translations, explanations and entire notebooks. English narration runs on your computer, with no API key or subscription.",
  ],
];
const faq = [
  [
    "Does Pissel work offline?",
    "Local OCR and bundled English narration can work offline. AI features require a provider connection and your own API key.",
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
function rise(delay: number) {
  return {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };
}
function Brand() {
  return (
    <a href="#overview" className="brand">
      <Pixel name="logo" />
      Pissel
    </a>
  );
}
function App() {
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
          <Suspense fallback={null}>
            <HeroCanvas />
          </Suspense>
          <div className="art">
            <Cursor />
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i}>
                <Pixel name="star" />
              </span>
            ))}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Capture</span> <span>smarter.</span>
          </motion.h1>
          <div className="intro">
            <div aria-live="polite">
              <motion.p
                key={step}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {captions[step]}
              </motion.p>
            </div>
            <DownloadCTA hero />
            <span className="free-note">Completely free and open source</span>
          </div>
          <StepRail step={step} select={select} />
        </section>
        <section id="features" className="blockWrap">
          <small>02 / FEATURES</small>
          <h2>After the screenshot.</h2>
          {features.map(([title, body], i) => (
            <motion.article
              key={title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.24 }}
            >
              <motion.strong
                variants={{
                  hidden: { opacity: 0, scale: 0.7, rotate: i % 2 ? 10 : -10 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    transition: { type: "spring", stiffness: 170, damping: 17 },
                  },
                }}
                whileHover={{ scale: 1.09, rotate: i % 2 ? -5 : 5 }}
              >
                <Pixel
                  name={
                    (["logo", "star", "windows", "check", "voice"] as const)[i]
                  }
                />
              </motion.strong>
              <div>
                <motion.h3 variants={rise(0.06)}>{title}</motion.h3>
                <motion.p variants={rise(0.15)}>{body}</motion.p>
              </div>
            </motion.article>
          ))}
        </section>
        <ScreenshotShowcase />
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
        <a href="/LICENSE.txt">MIT License · Build 01</a>
        <a href="#overview" className="flex gap-2 items-center">
          Back to top <Pixel name="up" />
        </a>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
