import { Jelly } from "./Features";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function GitHubLink() {
  return (
    <a
      className="github-link"
      href="https://github.com/yashrajsd/Pissel-SS"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pissel on GitHub (opens in a new tab)"
      title="View on GitHub"
    >
      <svg
        viewBox="0 0 16 16"
        width="24"
        height="24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.83c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8Z"
        />
      </svg>
    </a>
  );
}

export function BetaHello() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      setOpen(!sessionStorage.getItem("pissel-beta-dismissed"));
    } catch {
      setOpen(true);
    }
  }, []);
  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem("pissel-beta-dismissed", "1");
    } catch {
      /* Browsing without storage */
    }
  }
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") dismiss();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          className="beta-hello"
          aria-label="Meet Jelly"
          initial={reduced ? false : { opacity: 0, y: -8, scale: 0.94 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              delay: 0.65,
              type: "spring",
              stiffness: 310,
              damping: 22,
            },
          }}
          exit={{
            opacity: 0,
            y: reduced ? 0 : -6,
            transition: { duration: reduced ? 0 : 0.16 },
          }}
        >
          <div className="beta-speech">
            <strong>Hi, I’m Jelly!</strong>
            Meet your screen companion.
            <button aria-label="Dismiss Jelly introduction" onClick={dismiss}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <a href="#characters" aria-label="Explore Jelly characters">
            <Jelly small />
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
