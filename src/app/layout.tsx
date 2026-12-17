import type { ReactNode } from "react";
import "./globals.css";

/** Asıl <html> yapısı dil bazlı app/[locale]/layout.tsx içindedir. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
