import { BRAND } from "@/config/site";
import { cx } from "@/lib/utils";

/**
 * ---------------------------------------------------------------------------
 * THE CREDENTIAL
 * ---------------------------------------------------------------------------
 * The object this whole programme sells is a pass with your name on it, so the
 * card is the hero image of the site — drawn in CSS at ISO/IEC 7810 ID-1
 * proportions (85.60 × 53.98 mm → 1.586:1) with engraved guilloche lines and a
 * brass foil edge.
 *
 * It sizes itself from its container (cqw units), so the same component is the
 * 640px hero artwork and the 220px thumbnail on the rate card with no size variants.
 *
 * Nothing here is an image request, so it costs no bytes and never 404s. If
 * real card artwork is produced later, swap this for <MediaFrame src="..." />.
 * ---------------------------------------------------------------------------
 */

type Variant = "fan-card" | "membership";

export function Credential({
  variant,
  holder = "[CARDHOLDER NAME]",
  number,
  issued = "[MM/YY]",
  className,
  tilted = false,
}: {
  variant: Variant;
  holder?: string;
  number?: string;
  issued?: string;
  className?: string;
  /** Hero only. */
  tilted?: boolean;
}) {
  const isMember = variant === "membership";
  const serial = number ?? (isMember ? "MB 0042 0917" : "FC 4411 8820");

  return (
    <div
      className={cx("w-full", className)}
      style={{ containerType: "inline-size" }}
    >
      <div
        className={cx(
          "relative w-full overflow-hidden rounded-[1.6cqw] border",
          tilted && "-rotate-[2.2deg]",
        )}
        style={{
          aspectRatio: "1.586",
          borderColor: isMember
            ? "rgba(176,138,74,0.45)"
            : "rgba(237,233,224,0.16)",
          background: isMember
            ? "linear-gradient(152deg, #4a1419 0%, #2d0d11 46%, #1a0708 100%)"
            : "linear-gradient(152deg, #27221e 0%, #17130f 48%, #0b0908 100%)",
          boxShadow: isMember
            ? "0 1px 0 0 rgba(212,176,117,0.22) inset, 0 30px 60px -28px rgba(0,0,0,0.85)"
            : "0 1px 0 0 rgba(237,233,224,0.09) inset, 0 30px 60px -28px rgba(0,0,0,0.8)",
        }}
      >
        {/* Engraved guilloche — the security-print texture of a real pass. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(113deg, transparent 0 3px, ${
              isMember ? "rgba(212,176,117,0.055)" : "rgba(237,233,224,0.032)"
            } 3px 4px), repeating-linear-gradient(67deg, transparent 0 5px, ${
              isMember ? "rgba(212,176,117,0.035)" : "rgba(237,233,224,0.02)"
            } 5px 6px)`,
          }}
        />
        {/* Light raking across the laminate. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(118deg, rgba(255,255,255,0.1) 0%, transparent 34%, transparent 62%, rgba(255,255,255,0.05) 100%)",
          }}
        />
        {/* Brass foil edge along the top. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[0.35cqw]"
          style={{
            background: isMember
              ? "linear-gradient(90deg, #8a6a32, #e0c48c 38%, #b08a4a 72%, #6d521f)"
              : "linear-gradient(90deg, rgba(176,138,74,0.25), rgba(212,176,117,0.6) 44%, rgba(176,138,74,0.2))",
          }}
        />

        <div className="relative flex h-full flex-col justify-between p-[5.5cqw]">
          {/* Row 1 — issuer and tier */}
          <div className="flex items-start justify-between gap-[3cqw]">
            <div>
              <span
                className="wordmark block text-bone"
                style={{ fontSize: "5.4cqw", letterSpacing: "0.085em" }}
              >
                {BRAND.shortName}
              </span>
              <span
                className="voice-data mt-[1.4cqw] block text-bone-dim"
                style={{ fontSize: "2.3cqw", letterSpacing: "0.17em" }}
              >
                OFFICIAL COMMUNITY
              </span>
            </div>
            <span
              className="voice-data shrink-0 rounded-[0.5cqw] border px-[2.2cqw] py-[1cqw]"
              style={{
                fontSize: "2.3cqw",
                letterSpacing: "0.17em",
                borderColor: isMember
                  ? "rgba(212,176,117,0.6)"
                  : "rgba(237,233,224,0.26)",
                color: isMember ? "#e0c48c" : "#cfc8bd",
              }}
            >
              {isMember ? "MEMBER" : "FAN CARD"}
            </span>
          </div>

          {/* Row 2 — serial */}
          <div
            className="voice-data text-bone"
            style={{ fontSize: "5.4cqw", letterSpacing: "0.14em" }}
          >
            {serial}
          </div>

          {/* Row 3 — holder, issue date, verification mark */}
          <div className="flex items-end justify-between gap-[3cqw]">
            <div className="min-w-0">
              <span
                className="voice-data block text-bone-dim"
                style={{ fontSize: "2.1cqw", letterSpacing: "0.17em" }}
              >
                CARDHOLDER
              </span>
              <span
                className="voice-data mt-[0.8cqw] block truncate text-bone"
                style={{ fontSize: "3.1cqw", letterSpacing: "0.09em" }}
              >
                {holder}
              </span>
            </div>
            <div className="shrink-0 text-right">
              <span
                className="voice-data block text-bone-dim"
                style={{ fontSize: "2.1cqw", letterSpacing: "0.17em" }}
              >
                ISSUED
              </span>
              <span
                className="voice-data mt-[0.8cqw] block text-bone"
                style={{ fontSize: "3.1cqw", letterSpacing: "0.09em" }}
              >
                {issued}
              </span>
            </div>
            {/* Verification mark — the anchor for QR verification later. */}
            <VerifyMark isMember={isMember} />
          </div>
        </div>
      </div>
    </div>
  );
}

function VerifyMark({ isMember }: { isMember: boolean }) {
  const stroke = isMember ? "rgba(212,176,117,0.55)" : "rgba(237,233,224,0.3)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="shrink-0"
      style={{ width: "9.5cqw", height: "9.5cqw" }}
    >
      <rect x="0.5" y="0.5" width="23" height="23" rx="1.5" fill="none" stroke={stroke} />
      {[4, 8, 12, 16, 20].map((x) =>
        [4, 8, 12, 16, 20].map((y) =>
          (x + y) % 8 === 0 ? (
            <rect key={`${x}-${y}`} x={x - 1.4} y={y - 1.4} width="2.8" height="2.8" fill={stroke} />
          ) : null,
        ),
      )}
    </svg>
  );
}
