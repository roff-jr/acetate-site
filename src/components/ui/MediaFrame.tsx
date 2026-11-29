import Image from "next/image";
import { cx } from "@/lib/utils";

/**
 * ---------------------------------------------------------------------------
 * IMAGE SLOT
 * ---------------------------------------------------------------------------
 * Drop a real photograph in by setting `src` (see docs — put files in
 * /public/images/...). Until then this renders a deliberate, art-directed
 * frame rather than a broken image or a grey box, so the layout reads as
 * finished while the photography is being commissioned.
 *
 * Images are lazy by default; pass `priority` for anything above the fold.
 * ---------------------------------------------------------------------------
 */
export function MediaFrame({
  src,
  alt,
  ratio = "4/5",
  label,
  caption,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
}: {
  src?: string;
  alt: string;
  ratio?: "4/5" | "3/2" | "16/9" | "1/1";
  /** Shown on the placeholder so the client knows what image belongs here. */
  label?: string;
  /** Visible caption printed under the frame. */
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const ratioClass = {
    "4/5": "aspect-[4/5]",
    "3/2": "aspect-[3/2]",
    "16/9": "aspect-[16/9]",
    "1/1": "aspect-square",
  }[ratio];

  return (
    <figure className={cx("flex flex-col gap-3", className)}>
      <div
        className={cx(
          "relative overflow-hidden rounded-[var(--radius-card)] border border-ink-line bg-ink-deep",
          ratioClass,
        )}
        style={{ containerType: "inline-size" }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <Placeholder alt={alt} label={label} />
        )}
      </div>
      {caption ? (
        <figcaption className="voice-data text-2xs text-bone-dim">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A stage-light wash with a brass hairline. CSS only — nothing to download. */
function Placeholder({ alt, label }: { alt: string; label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid place-items-center"
      style={{
        background:
          "radial-gradient(118% 86% at 50% 0%, #3a312b 0%, #241e1a 44%, #14110f 100%)",
      }}
    >
      <div className="absolute inset-x-6 top-6 bottom-6 border border-brass/20" />
      <div className="relative px-6 text-center">
        <span className="voice-data block text-2xs text-brass/70">
          {label ?? "Image"}
        </span>
        {/* Only wide enough frames have room for the description. */}
        <span className="media-frame-note mt-2 block max-w-[24ch] text-sm leading-snug text-bone-dim">
          {alt}
        </span>
      </div>
    </div>
  );
}
