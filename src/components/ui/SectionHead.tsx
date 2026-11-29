import { cx } from "@/lib/utils";

/**
 * A section opener. The "index" is only passed where the content is genuinely
 * a sequence — it is not a decorative label.
 */
export function SectionHead({
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  className,
  children,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Tag className="voice-display text-3xl md:text-4xl max-w-[22ch]">
        {title}
      </Tag>
      {lead ? (
        <p
          className={cx(
            "prose-lead text-bone-dim",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}
