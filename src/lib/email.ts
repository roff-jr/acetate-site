/**
 * ============================================================================
 * EMAIL APPLICATION HELPERS
 * ============================================================================
 * Builds the mailto link and the copyable plain-text message for each
 * programme. The address always comes from CONTACT_EMAIL in src/config/site.ts.
 *
 * FUTURE: to replace mailto with a real form + transactional email, keep
 * `buildApplication()` as the source of the message body and post it to an API
 * route instead of handing it to the mail client. See docs/INTEGRATIONS.md.
 * ============================================================================
 */

import {
  CONTACT_EMAIL,
  PARTNERSHIP_EMAIL,
  isEmailConfigured,
} from "@/config/site";
import { getProgram, type ProgramId } from "@/content/programs";

export type Application = {
  programId: ProgramId;
  programName: string;
  /** The inbox this programme is routed to. */
  to: string;
  subject: string;
  body: string;
  /** Fields the visitor must complete. */
  required: readonly string[];
  /** mailto: href, or null when no valid address is configured yet. */
  mailto: string | null;
  /** Subject + body as one block, for the copy button. */
  fullMessage: string;
  /** False until a real address replaces the placeholder. */
  ready: boolean;
};

/** mailto bodies are URL-encoded; some clients truncate beyond ~1,900 chars. */
const MAILTO_SAFE_LENGTH = 1900;

export function buildApplication(programId: ProgramId): Application {
  const program = getProgram(programId);
  const to = programId === "partnership" ? PARTNERSHIP_EMAIL : CONTACT_EMAIL;
  const { subject, body, required } = program.application;
  const ready = isEmailConfigured(to);

  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto =
    ready && query.length <= MAILTO_SAFE_LENGTH
      ? `mailto:${to}?${query}`
      : ready
        ? `mailto:${to}?subject=${encodeURIComponent(subject)}`
        : null;

  return {
    programId,
    programName: program.name,
    to,
    subject,
    body,
    required,
    mailto,
    fullMessage: `To: ${to}\nSubject: ${subject}\n\n${body}`,
    ready,
  };
}

/** A plain "get in touch" link for the Need help? / support buttons. */
export function buildSupportMailto(subject = "Support request"): string | null {
  if (!isEmailConfigured()) return null;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
