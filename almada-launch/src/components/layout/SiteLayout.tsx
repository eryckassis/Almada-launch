import type { SiteLayoutProps } from "@/components/layout/site-layout.types";

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-svh bg-canvas font-sans text-ink">
      <main className="min-w-0">{children}</main>
    </div>
  );
}
