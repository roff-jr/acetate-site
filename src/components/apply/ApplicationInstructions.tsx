import { CopyButton } from "./CopyButton";
import { buildApplication } from "@/lib/email";
import type { ProgramId } from "@/content/programs";
import { getProgram } from "@/content/programs";
import { PAYMENT_NOTICE, SECURITY_WARNING } from "@/content/trust";
import { SUPPORT } from "@/config/site";
import { cx } from "@/lib/utils";

/**
 * The full, static application instructions. Rendered on every programme page
 * and in the contact page, so the whole process works with JavaScript off —
 * the dialog is an accelerator, not the only route.
 */
export function ApplicationInstructions({
  programId,
  className,
  headingLevel: H = "h2",
}: {
  programId: ProgramId;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const app = buildApplication(programId);
  const program = getProgram(programId);

  return (
    <div className={cx("flex flex-col gap-8", className)}>
      <div className="flex flex-col gap-4">
        <H className="voice-display text-2xl">How to apply</H>
        <p className="max-w-[56ch] text-base text-graphite-dim">
          Applications are handled by email so a person reviews every one. The
          subject line and message below are written for you — open it in your
          email app, or copy it into whichever client you use.
        </p>
      </div>

      {!app.ready ? (
        <p
          role="status"
          className="border-l-2 border-caution bg-paper-sink/60 px-4 py-3 text-sm text-graphite"
        >
          <strong className="font-semibold">Address being finalised.</strong>{" "}
          The official application inbox is published here before launch. The
          message below is ready to send as soon as it is.
        </p>
      ) : null}

      {/* The prepared email, laid out like the email itself. */}
      <div className="panel overflow-hidden">
        <Row label="To">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="voice-data break-all text-base text-graphite">
              {app.ready ? app.to : "Official address — to be published"}
            </span>
            {app.ready ? <CopyButton value={app.to} label="Copy address" /> : null}
          </div>
        </Row>
        <Row label="Subject">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-base text-graphite">{app.subject}</span>
            <CopyButton value={app.subject} label="Copy subject" />
          </div>
        </Row>
        <Row label="Message" last>
          <div className="flex flex-col gap-4">
            <pre className="overflow-x-auto whitespace-pre-wrap break-words font-sans text-base leading-relaxed text-graphite">
              {app.body}
            </pre>
            <div className="flex flex-wrap gap-3">
              <CopyButton value={app.body} label="Copy message" />
              <CopyButton value={app.fullMessage} label="Copy everything" />
            </div>
          </div>
        </Row>
      </div>

      {/* Replace the bracketed placeholders with these. */}
      <div className="flex flex-col gap-3">
        <h3 className="voice-data text-xs text-graphite-dim">
          Complete these {app.required.length} fields
        </h3>
        <ul className="flex flex-wrap gap-2">
          {app.required.map((field) => (
            <li key={field} className="tag">
              {field}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        {app.mailto ? (
          <a href={app.mailto} className="btn btn-primary">
            {program.cta}
          </a>
        ) : (
          <button type="button" className="btn btn-primary" disabled>
            {program.cta}
          </button>
        )}
        <a href="/contact" className="btn btn-outline">
          Need help?
        </a>
      </div>

      {/* What happens next. */}
      <div className="flex flex-col gap-4 border-t border-paper-line pt-7">
        <h3 className="voice-display text-xl">What happens next</h3>
        <ol className="flex flex-col gap-3">
          {program.afterApplying.map((item, i) => (
            <li key={item} className="flex gap-4 text-base text-graphite-dim">
              <span className="voice-data mt-[2px] shrink-0 text-xs text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="max-w-[60ch]">{item}</span>
            </li>
          ))}
        </ol>
        <p className="max-w-[60ch] text-sm text-graphite-dim">
          {PAYMENT_NOTICE} Expect a first reply within {SUPPORT.responseWindow}.
        </p>
      </div>

      <p className="max-w-[60ch] border-l-2 border-oxblood bg-paper-sink/50 px-4 py-3 text-sm text-graphite">
        <strong className="font-semibold">Keep yourself safe.</strong>{" "}
        {SECURITY_WARNING}
      </p>
    </div>
  );
}

function Row({
  label,
  children,
  last,
}: {
  label: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={cx(
        "grid gap-x-6 gap-y-2 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:px-7",
        !last && "border-b border-paper-line-soft",
      )}
    >
      <span className="voice-data pt-1 text-xs text-graphite-dim">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
