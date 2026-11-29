"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { CopyButton } from "./CopyButton";
import { buildApplication } from "@/lib/email";
import { getProgram, type ProgramId } from "@/content/programs";

/**
 * ---------------------------------------------------------------------------
 * APPLICATION DIALOG — one instance for the whole app
 * ---------------------------------------------------------------------------
 * Every "apply" button on a page opens the same dialog rather than shipping
 * its own copy, which keeps the homepage DOM to a single <dialog> instead of
 * one per call-to-action.
 *
 * Built on the native <dialog> element, so focus trapping, the Escape key,
 * backdrop inerting and focus restoration are handled by the browser rather
 * than re-implemented. The same information exists statically on every
 * programme page, so JavaScript is never required to apply.
 * ---------------------------------------------------------------------------
 */

type ApplyContextValue = { open: (programId: ProgramId) => void };

const ApplyContext = createContext<ApplyContextValue | null>(null);

export function useApply(): ApplyContextValue {
  const ctx = useContext(ApplyContext);
  if (!ctx) {
    throw new Error("useApply must be used inside <ApplyProvider>.");
  }
  return ctx;
}

export function ApplyProvider({ children }: { children: React.ReactNode }) {
  const [programId, setProgramId] = useState<ProgramId | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();

  const open = useCallback((id: ProgramId) => setProgramId(id), []);
  const value = useMemo(() => ({ open }), [open]);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Show the dialog once React has rendered the content for this programme.
  useEffect(() => {
    const el = dialogRef.current;
    if (!el || !programId) return;

    if (typeof el.showModal === "function") {
      if (!el.open) el.showModal();
    } else {
      el.setAttribute("open", "");
    }
    document.documentElement.style.overflow = "hidden";
    // Announce by the dialog's heading rather than its first control.
    const frame = requestAnimationFrame(() => headingRef.current?.focus());

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
    };
  }, [programId]);

  const app = programId ? buildApplication(programId) : null;
  const program = programId ? getProgram(programId) : null;

  return (
    <ApplyContext.Provider value={value}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="apply-dialog"
        onClose={() => setProgramId(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {app && program ? (
          <div className="stock-paper flex max-h-[88vh] flex-col overflow-hidden rounded-[var(--radius-card)]">
            <div className="flex items-start justify-between gap-6 border-b border-paper-line px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="voice-data text-2xs text-graphite-dim">
                  Step 2 of 3 — send your request
                </p>
                <h2
                  id={titleId}
                  ref={headingRef}
                  tabIndex={-1}
                  className="voice-display mt-1 text-2xl outline-none"
                >
                  {program.name} application
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="-mr-2 -mt-1 shrink-0 rounded-sm p-2 text-graphite-dim transition-colors hover:text-graphite"
                aria-label={`Close the ${program.name} application`}
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M4 4l12 12M16 4L4 16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-6 overflow-y-auto px-6 py-6 sm:px-8">
              {!app.ready ? (
                <p
                  role="status"
                  className="border-l-2 border-caution bg-paper-sink/60 px-4 py-3 text-sm"
                >
                  <strong className="font-semibold">
                    Address being finalised.
                  </strong>{" "}
                  The official inbox is published here before launch. Copy the
                  message now and send it the moment the address goes live.
                </p>
              ) : null}

              <p className="max-w-[58ch] text-base text-graphite-dim">
                Send this to the official address. Replace the blank fields
                with your details — nothing else needs changing.
              </p>

              <dl className="panel divide-y divide-paper-line-soft">
                <Field label="To">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="voice-data break-all">
                      {app.ready ? app.to : "Official address — to be published"}
                    </span>
                    {app.ready ? <CopyButton value={app.to} label="Copy" /> : null}
                  </div>
                </Field>
                <Field label="Subject">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span>{app.subject}</span>
                    <CopyButton value={app.subject} label="Copy" />
                  </div>
                </Field>
                <Field label="Message">
                  <pre className="whitespace-pre-wrap break-words font-sans text-base leading-relaxed">
                    {app.body}
                  </pre>
                </Field>
              </dl>

              <p className="max-w-[58ch] border-l-2 border-oxblood bg-paper-sink/50 px-4 py-3 text-sm">
                <strong className="font-semibold">Never send</strong>{" "}
                passwords, bank PINs, card numbers, CVV codes or identity
                documents by email. No one from this programme will ask you for
                them.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-paper-line px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              {app.mailto ? (
                <a href={app.mailto} className="btn btn-primary sm:flex-1">
                  Open in email app
                </a>
              ) : (
                <button type="button" className="btn btn-primary sm:flex-1" disabled>
                  Open in email app
                </button>
              )}
              <CopyButton
                value={app.fullMessage}
                label="Copy message"
                copiedLabel="Message copied"
                className="sm:flex-1"
              />
              <a href="/contact" className="btn btn-outline btn-sm sm:w-auto">
                Need help?
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </ApplyContext.Provider>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[6rem_1fr]">
      <dt className="voice-data pt-1 text-xs text-graphite-dim">{label}</dt>
      <dd className="m-0 min-w-0">{children}</dd>
    </div>
  );
}
