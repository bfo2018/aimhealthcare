"use client";

import { createContext, useContext, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

const LottieFilesContext = createContext<ReadonlySet<string> | null>(null);

/**
 * Whether a Lottie file is known to exist. `true` when the manifest isn't
 * available (we then just try to fetch it).
 */
export function useLottieAvailable(src: string) {
  const files = useContext(LottieFilesContext);
  return files === null || files.has(src);
}

export function Providers({
  lottieFiles,
  children,
}: {
  lottieFiles: string[];
  children: ReactNode;
}) {
  return (
    // `reducedMotion="user"` makes every framer-motion animation drop its
    // transform/layout movement when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <LottieFilesContext.Provider value={new Set(lottieFiles)}>
        {children}
      </LottieFilesContext.Provider>
    </MotionConfig>
  );
}
