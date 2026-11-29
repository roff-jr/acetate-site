import Link from "next/link";
import { cx } from "@/lib/utils";

/** The masthead on every inner page: breadcrumb, title, standfirst. */
export function PageHeader({
  title,
  lead,
  breadcrumb,
  children,
  className,
}: {
  title: string;
  lead?: string;
  breadcrumb?: { label: string; href: string }[];
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cx("stock-ink grain relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(86% 56% at 78% -12%, rgba(92,26,31,0.34) 0%, transparent 66%)",
        }}
      />
      <div className="shell relative pt-12 pb-14 md:pt-16 md:pb-20">
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-bone-dim">
              <li>
                <Link href="/" className="transition-colors hover:text-bone">
                  Home
                </Link>
              </li>
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-bone-dim">
                    /
                  </span>
                  {i === breadcrumb.length - 1 ? (
                    <span aria-current="page" className="text-bone">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-bone"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="flex flex-col gap-6">
          <h1 className="voice-display voice-display-tight text-4xl md:text-5xl">
            {title}
          </h1>
          {lead ? (
            <p className="prose-lead max-w-[46ch] text-bone-dim">{lead}</p>
          ) : null}
          {children}
        </div>
      </div>
    </header>
  );
}
