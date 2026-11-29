"use client";

import { useApply } from "./ApplyProvider";
import { getProgram, type ProgramId } from "@/content/programs";
import { cx } from "@/lib/utils";

/** Opens the shared application dialog for one programme. */
export function ApplyButton({
  programId,
  label,
  variant = "btn-primary",
  className,
  /** Extra context for screen readers when the visible label is generic. */
  srSuffix,
}: {
  programId: ProgramId;
  label?: string;
  variant?: "btn-primary" | "btn-bone" | "btn-outline" | "btn-ink";
  className?: string;
  srSuffix?: string;
}) {
  const { open } = useApply();
  const program = getProgram(programId);

  return (
    <button
      type="button"
      onClick={() => open(programId)}
      className={cx("btn", variant, className)}
    >
      {label ?? program.cta}
      {srSuffix ? <span className="sr-only"> {srSuffix}</span> : null}
    </button>
  );
}
