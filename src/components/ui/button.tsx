import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background,color,border,transform,box-shadow] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_8px_24px_-10px_var(--glow)] hover:bg-foreground/90",
  secondary: "border border-border-strong bg-background/60 text-foreground backdrop-blur hover:bg-surface",
  ghost: "text-muted hover:text-foreground",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
  download?: boolean | string;
};

export function ButtonLink({ href, variant = "primary", className, children, download, ...rest }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], className);
  if (isExternal(href) || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
