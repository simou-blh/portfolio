"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const WELCOME_MESSAGE = "WELCOME ABOARD. LET'S DIVE INTO SPACE.";

export default function Loader() {
  const reduce = useReducedMotion();
  const [typedMessage, setTypedMessage] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) return;

    let index = 0;
    const typing = window.setInterval(() => {
      index += 1;
      setTypedMessage(WELCOME_MESSAGE.slice(0, index));

      if (index >= WELCOME_MESSAGE.length) {
        window.clearInterval(typing);
      }
    }, 42);

    // Show the welcome panel for 2.7 seconds before revealing the portfolio.
    const finish = window.setTimeout(() => setDone(true), 2700);

    return () => {
      window.clearInterval(typing);
      window.clearTimeout(finish);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Welcome aboard. Let's dive into space."
          className="loader blueprint fixed inset-0 z-[100] flex flex-col justify-between p-[clamp(20px,5vw,64px)] text-paper"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="font-medium text-mint">A.O. Boulouh — Portfolio</span>

          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-mint sm:text-sm">
              A new journey begins
            </p>
            <h1 className="min-h-[2.2em] text-[clamp(2.5rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.055em]">
              {typedMessage}
              <motion.span
                aria-hidden="true"
                className="ml-1 inline-block text-mint"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "steps(1)" }}
              >
                |
              </motion.span>
            </h1>
            <p className="mt-7 text-sm font-medium tracking-[0.18em] text-paper/65 sm:text-base">
              CODE · CREATIVITY · CYBERSECURITY
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.2em] text-paper/70 sm:text-sm">
            <span>Exploring the digital universe</span>
            <span className="text-mint">Entering portfolio…</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
