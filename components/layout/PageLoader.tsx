"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
      setProgress(Math.min(100, Math.round(p)));
    }, 110);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
        >
          <div className="absolute inset-0 bg-gold-radial opacity-60" />
          <div className="absolute inset-0 grain" />

          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[10px] uppercase tracking-[0.5em] text-ink-muted"
            >
              Addiction Fitness Factory
            </motion.div>

            <div className="flex items-baseline gap-3 font-extrabold leading-none">
              <span className="gold-text text-5xl md:text-7xl">A</span>
              <span className="text-5xl text-ink/90 md:text-7xl">F</span>
              <span className="gold-text text-5xl md:text-7xl">F</span>
            </div>

            <div className="mt-2 w-[260px] md:w-[360px]">
              <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-amber-luxe to-accent-orange"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.35 }}
                />
              </div>
              <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.35em] text-ink-muted">
                <span>Loading</span>
                <span>{progress.toString().padStart(3, "0")}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
