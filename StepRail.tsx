import { motion } from "framer-motion";
export const stages = ["Capture", "Extract", "Explain", "Translate", "Save"];
export const captions = [
  "Free screenshot OCR for Windows. Extract text, ask AI and search saved captures.",
  "Pull editable text from a screenshot with local OCR. Review it before sending.",
  "Get a plain-language explanation or a debugging prompt for your coding assistant.",
  "Read a translation of the selected area without leaving your current window.",
  "Add what you learned to a topic-aware notebook and export it as a PDF.",
];
export default function StepRail({
  step,
  select,
}: {
  step: number;
  select: (n: number) => void;
}) {
  return (
    <div className="rail" role="group" aria-label="Capture workflow">
      {stages.map((stage, i) => (
        <button
          key={stage}
          aria-pressed={step === i}
          onClick={() => select(i)}
          onKeyDown={(e) => {
            const k = (
              {
                ArrowRight: (i + 1) % 5,
                ArrowLeft: (i + 4) % 5,
                Home: 0,
                End: 4,
              } as Record<string, number>
            )[e.key];
            if (k !== undefined) {
              e.preventDefault();
              select(k);
              (
                e.currentTarget.parentElement!.children[k] as HTMLElement
              ).focus();
            }
          }}
        >
          {stage}
          <span className="node">
            {i === step && (
              <motion.span
                layoutId="dot"
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              />
            )}
          </span>
          <span className="num">0{i + 1}</span>
        </button>
      ))}
    </div>
  );
}
