"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Copies text to the clipboard with a visible, announced confirmation.
 * Falls back to a selection-based copy where the async Clipboard API is
 * unavailable (older browsers, non-secure contexts).
 */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className,
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    const fallback = () => {
      const el = document.createElement("textarea");
      el.value = value;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.top = "-1000px";
      document.body.appendChild(el);
      el.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(el);
      return ok;
    };

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      } else {
        ok = fallback();
      }
    } catch {
      ok = fallback();
    }

    setState(ok ? "done" : "error");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2600);
  }, [value]);

  return (
    <button
      type="button"
      onClick={copy}
      className={cx("btn btn-outline btn-sm", className)}
      data-state={state}
    >
      <span aria-hidden="true">
        {state === "done" ? copiedLabel : state === "error" ? "Press Ctrl+C" : label}
      </span>
      <span className="sr-only" role="status">
        {state === "done"
          ? `${label}: copied to clipboard`
          : state === "error"
            ? "Copy failed. Select the text and press Control or Command plus C."
            : label}
      </span>
    </button>
  );
}
