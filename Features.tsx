import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const pets = {
  rose: ["Rose", "Jelly looks curious with one glossy eye."],
  code: ["Iris", "Jelly concentrates behind a laptop."],
  study: ["Mint", "Jelly reads a book with a little sprout on its head."],
  world: ["Sky", "Jelly holds a globe while translating."],
  art: ["Peach", "Jelly smiles with a painter’s palette."],
};
type Pose = keyof typeof pets;

export function Jelly({
  pose = "rose",
  small = false,
}: {
  pose?: Pose;
  small?: boolean;
}) {
  return (
    <span className={"jelly" + (small ? " tiny" : "")} aria-hidden="true">
      <img src={"/jelly/" + pose + ".png"} width="480" height="480" alt="" />
      <img
        src={"/jelly/" + pose + "-blink.png"}
        width="480"
        height="480"
        alt=""
      />
    </span>
  );
}

const features = [
  [
    "Copy text from anywhere",
    "Ctrl + Shift + X",
    "Drag across a PDF, slide or terminal on any monitor. Windows OCR or PaddleOCR reads it locally. Inspect the layout, edit the text and copy Markdown or JSON.",
    "rose",
    "Text recognition",
    "Total due     $42.00",
    "Copied as Markdown",
  ],
  [
    "Find a past screenshot",
    "Screen Memory",
    "Turn on Screen Memory to search saved captures by text, date or related English phrases. Pin a result, review matching excerpts and ask your AI provider a question about them.",
    "study",
    "Local search",
    "Where did I see the refund policy?",
    "2 matches · 1 pinned",
  ],
  [
    "Get help inside an app",
    "Ctrl + Shift + Space",
    "Tell Pissel Guide your goal. It highlights a suggested control in the active window. You click it and decide when to share the next view.",
    "rose",
    "Pissel Guide",
    "How do I save a PDF?",
    "Open File → Export",
  ],
  [
    "Send a fix to your editor",
    "Ctrl + Alt + Shift + D",
    "Capture an error for a likely cause, a fix and verification steps. Review the prompt and send it to a visible Cursor, Codex, Copilot or Antigravity session.",
    "code",
    "Debug",
    "TypeError · Cannot read properties of null",
    "Fix prompt ready",
  ],
  [
    "Build a study notebook",
    "Ctrl + Shift + A",
    "Add OCR text directly or let AI use your learning goal and earlier notes. Choose Summarizer, Learning or Developer. Edit with slash commands, autosave and export Markdown or PDF.",
    "study",
    "Learning mode",
    "How does attention work?",
    "Key points + review questions",
  ],
  [
    "Understand a selection",
    "Ctrl + Shift + Q",
    "Ask for a plain-language explanation of a chart, paragraph or code snippet. Send the image or edit locally extracted text first. Copy the answer or listen to it.",
    "rose",
    "Screen Explain",
    "What does this chart show?",
    "Sales doubled in May.",
  ],
  [
    "Translate in place",
    "Ctrl + Alt + T",
    "Choose a target language and translate the selected lines over the original layout. Press Tab to compare, or copy the translation from the panel.",
    "world",
    "Translate",
    "¿Dónde está la biblioteca?",
    "Where is the library?",
  ],
  [
    "Listen while you work",
    "Read aloud",
    "Play captured text, translations, explanations and notebooks. Bundled Kokoro English voices run locally, in small chunks, with optional GPU acceleration.",
    "world",
    "Local narration",
    "Read the next chapter",
    "Playing · Bella",
  ],
  [
    "Record a short GIF",
    "GIF Maker",
    "Select a region, choose a duration and record the pointer along with your screen. Preview the silent loop and save it at up to 720 or 1080 pixels on the longest side.",
    "art",
    "GIF Maker",
    "Recording a bug report",
    "Preview ready · 5s",
  ],
  [
    "Connect your coding tools",
    "Local MCP",
    "Connect an editor to the built-in localhost MCP server from Integrations. Review setup changes and approve AI-initiated screenshot requests in Pissel.",
    "code",
    "Integrations",
    "Capture selected region?",
    "Waiting for your approval",
  ],
] as const;

export default function Features() {
  const [active, set] = useState(1);
  const [title, key, body, pose, app, sample, result] = features[active];
  const reduced = useReducedMotion();
  return (
    <section id="features" className="blockWrap">
      <small>02 / ABOUT PISSEL</small>
      <h2>After the screenshot.</h2>
      <p>
        Pissel is a free, open-source Windows app for reading, saving and
        working with what’s on your screen. It lives in the system tray. Start
        with a shortcut, then keep working in the app you already have open.
      </p>
      <div className="explorer">
        <select
          className="featurePicker"
          aria-label="Explore all features"
          value={active}
          onChange={(e) => set(Number(e.target.value))}
        >
          {features.map(([name], i) => (
            <option key={name} value={i}>
              {String(i + 1).padStart(2, "0")} / {name}
            </option>
          ))}
        </select>
        <div className="featureList" aria-label="Explore features" role="group">
          {features.map(([name, hotkey, copy], i) => (
            <div key={name}>
              <button
                onClick={() => set(i)}
                aria-pressed={i === active}
                aria-controls="scene"
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {name}
                <b aria-hidden>↗</b>
              </button>
              <p className="sr-only featureDescription">
                {copy} {hotkey}
              </p>
            </div>
          ))}
        </div>
        <div id="scene" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={app}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
            >
              <div className={"illustration " + pose}>
                <Jelly pose={pose} />
                <div className="example">
                  <small>{app}</small>
                  <div>{sample}</div>
                  <span>{result}</span>
                </div>
              </div>
              <div className="sceneCopy">
                <small>{key}</small>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="moreLinks">
        <a href="#characters">Meet Jelly ↓</a>
        <a href="#requirements">System requirements ↓</a>
        <a href="#faq">Privacy & setup ↓</a>
      </div>
    </section>
  );
}

export function Characters() {
  const [pose, pick] = useState<Pose>("rose");
  return (
    <section id="characters" className="blockWrap">
      <div>
        <small>YOUR SCREEN COMPANION</small>
        <h2>Meet Jelly.</h2>
        <p>
          Jelly floats beside your capture and changes expression with the task.
          Code brings out a laptop. A study session gets a book. Pick a look to
          see it in action.
        </p>
        <div className="cast" role="group" aria-label="Try Jelly characters">
          {(Object.keys(pets) as Pose[]).map((id) => (
            <button
              key={id}
              aria-label={pets[id][0]}
              title={pets[id][0]}
              aria-pressed={id === pose}
              onClick={() => pick(id)}
            >
              <img
                src={"/jelly/" + id + ".png"}
                alt=""
                width="62"
                height="62"
              />
            </button>
          ))}
        </div>
        <p className="fine">
          In Settings → Character customization, choose a color, eyes and head
          shape, preview reactions or hide Jelly.
        </p>
      </div>
      <figure className={pose}>
        <Jelly key={pose} pose={pose} />
        <figcaption aria-live="polite">{pets[pose][1]}</figcaption>
      </figure>
    </section>
  );
}

export function Requirements() {
  return (
    <div id="requirements">
      <h3>Will it run on my PC?</h3>
      <dl>
        {[
          [
            "Windows & CPU",
            "Windows 10 or 11 on a 64-bit x64 PC. Start on CPU with the Windows OCR language pack for the text you read.",
          ],
          [
            "Memory",
            "For everyday use, plan for 8 GB of system RAM. PaddleOCR Mobile on CPU can use roughly 1.5–2.5 GB. Local AI models need additional memory.",
          ],
          [
            "Storage",
            "Allow about 350 MB for the app and bundled voices, plus room for setup, updates and saved screenshots. With PaddleOCR, budget at least 2 GB free before setup.",
          ],
          [
            "Optional OCR models",
            "PaddleOCR Mobile is about 21 MB and Server about 175 MB. Runtime dependencies add roughly 600–900 MB. Download them from the OCR settings.",
          ],
          [
            "Optional GPU",
            "A compatible DirectX 12 GPU with current drivers can accelerate supported OCR and speech through DirectML. The app checks compatibility. CPU processing is available without a dedicated GPU.",
          ],
          [
            "AI & internet",
            "Local OCR, search and English speech can work offline after setup. Cloud AI needs internet and a provider key. Local Ollama requires an installed compatible model.",
          ],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="fine">
        Memory and storage figures are planning estimates. Actual usage depends
        on the model, capture size and saved history.
      </p>
    </div>
  );
}
