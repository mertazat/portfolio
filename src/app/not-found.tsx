import Link from "next/link";
import { GeistSans } from "geist/font/sans";

export default function NotFound() {
  return (
    <html lang="tr" className={GeistSans.variable}>
      <body className="grid min-h-dvh place-items-center bg-background font-sans text-foreground">
        <main className="text-center">
          <p className="font-mono text-sm text-subtle">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sayfa bulunamadı · Page not found</h1>
          <Link href="/" className="mt-6 inline-block text-accent underline-offset-4 hover:underline">
            Ana sayfa · Home
          </Link>
        </main>
      </body>
    </html>
  );
}
