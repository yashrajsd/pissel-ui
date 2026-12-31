import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Jelly } from "./Features";
import Pixel from "./PixelSprite";

const source =
  "Attention lets a model weigh the relevance of each word in a sentence.";
const narration = "Let's look at how attention works in a language model.";
const demos = {
  Extract: ["Reading text", "Text extracted", source],
  Explain: [
    "Generating explanation",
    "AI explanation",
    "Think of attention as a spotlight. In “the bat flew,” the word “flew” helps the model recognize an animal instead of a baseball bat.",
  ],
  Translate: [
    "Translating to Spanish",
    "Spanish",
    "La atención permite que un modelo pondere la relevancia de cada palabra de una oración.",
  ],
  Notebook: [
    "Generating notes",
    "Saved to Language models",
    "Attention • Words get different weights depending on context.\n\nReview — How could “river” change the meaning of “bank”?",
  ],
  Debug: [
    "Analyzing stack trace",
    "Fix prompt",
    "Guard the empty response before reading .name. Add a test for a missing user and verify the fallback label.",
  ],
  Guide: [
    "Finding the next step",
    "Guide · Step 01",
    "Open File and choose Export. Select PDF in the format menu, then review the destination before saving.",
  ],
  Memory: [
    "Searching saved captures",
    "Pinned · course notes",
    "The lecture on attention is in your pinned screenshots from Monday. It covers context and word meanings.",
  ],
  Listen: ["Preparing narration", "Free text-to-speech", narration],
};
type View = keyof typeof demos;

function VoiceSample() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);
  return (
    <div className="voiceSample">
      <audio
        ref={audio}
        src="/bella.wav"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        onClick={async () => {
          const player = audio.current!;
          if (!player.paused) player.pause();
          else
            try {
              await player.play();
            } catch {
              setError(true);
            }
        }}
      >
        {playing ? "Ⅱ Pause" : "▶ Play Bella"}
      </button>
      {error ? (
        <a href="/bella.wav">Open audio</a>
      ) : (
        <span aria-hidden className={playing ? "playing" : ""}>
          {[8, 14, 6, 18, 24, 12, 20, 10, 6, 16, 22, 12, 8, 14, 7].map(
            (height, i) => (
              <i key={i} style={{ height, animationDelay: -i * 0.15 + "s" }} />
            ),
          )}
        </span>
      )}
    </div>
  );
}

function Capture({ view }: { view: View }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? 2 : 0);
  const [copy, setCopy] = useState("Copy result");
  const [progress, title, result] = demos[view];
  useEffect(() => {
    if (reduced) {
      setPhase(2);
      return;
    }
    const popup = setTimeout(() => setPhase(1), 1350);
    const done = setTimeout(() => setPhase(2), 2350);
    return () => {
      clearTimeout(popup);
      clearTimeout(done);
    };
  }, [reduced]);
  return (
    <>
      <div className="captureArea">
        {view === "Guide"
          ? "How can I export this document as a PDF?"
          : view === "Debug"
            ? "TypeError: Cannot read properties of null (reading 'name')"
            : view === "Memory"
              ? "Find my lecture about how words get their meaning."
              : view === "Listen"
                ? narration
                : source}
        <div className="marquee" aria-hidden />
        <div className="pointerPath" aria-hidden>
          <svg width="30" height="36" viewBox="0 0 30 36">
            <path
              fill="white"
              stroke="#281643"
              strokeWidth="2"
              d="M2 2v27l7-7 6 12 6-3-6-12h11Z"
            />
          </svg>
        </div>
      </div>
      <div className="resultSpace" aria-live="polite">
        {phase > 0 && (
          <motion.div
            className="outputPanel"
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
          >
            <div className="resultTitle">
              <Jelly
                small
                pose={
                  view === "Debug"
                    ? "code"
                    : view === "Notebook" || view === "Memory"
                      ? "study"
                      : view === "Translate"
                        ? "world"
                        : "rose"
                }
              />
              <Pixel name={phase === 1 ? "star" : "check"} />
              {phase === 1 ? progress + "…" : title}
            </div>
            {phase === 1 ? (
              <div className="loadingLines" aria-hidden>
                <i />
                <i />
                <i />
              </div>
            ) : (
              <motion.div
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
              >
                <p lang={view === "Translate" ? "es" : "en"}>{result}</p>
                {view === "Listen" && <VoiceSample />}
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
      <div className="workflow">
        <span>
          {phase === 0
            ? "Selecting region"
            : phase === 1
              ? "Processing"
              : "Ready"}{" "}
          · {view}
        </span>
        <button
          disabled={phase !== 2}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(result);
              setCopy("Copied ✓");
            } catch {
              setCopy("Select text to copy");
            }
          }}
        >
          {copy}
        </button>
      </div>
    </>
  );
}

export default function ScreenshotShowcase() {
  const [light, set] = useState(false),
    [view, choose] = useState<View>("Extract"),
    [run, replay] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { once: true, amount: 0.25 });
  return (
    <section id="preview" className="blockWrap">
      <small>03 / INTERACTIVE PREVIEW</small>
      <div className="flex flex-wrap items-center justify-between gap-5 mb-9">
        <h2>Try a capture.</h2>
        <button className="switch" onClick={() => set(!light)}>
          {light ? "☾ Dark" : "☀ Light"} view
        </button>
      </div>
      <div className="stage" ref={stage}>
        <div
          className={"mock " + (light ? "light" : "")}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.transformOrigin =
              ((e.clientX - r.left) / r.width) * 100 +
              "% " +
              ((e.clientY - r.top) / r.height) * 100 +
              "%";
          }}
        >
          <div className="flex items-center gap-2 font-bold">
            <Pixel name="logo" /> Pissel <small className="ml-auto">DEMO</small>
            <button className="replay" onClick={() => replay((n) => n + 1)}>
              ↻ Replay
            </button>
          </div>
          <div className="tabs">
            {(Object.keys(demos) as View[]).map((v) => (
              <button
                key={v}
                aria-pressed={view === v}
                onClick={() => {
                  choose(v);
                  replay((n) => n + 1);
                }}
              >
                {v}
              </button>
            ))}
          </div>
          {visible || run ? (
            <Capture key={run} view={view} />
          ) : (
            <div className="resultSpace" />
          )}
        </div>
      </div>
    </section>
  );
}
