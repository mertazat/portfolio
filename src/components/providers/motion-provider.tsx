"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** "Hareketi azalt" sistem tercihine saygı duyar. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
