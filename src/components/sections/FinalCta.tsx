import Link from "next/link";
import { ApplyButton } from "@/components/apply/ApplyButton";
import { BRAND } from "@/config/site";

export function FinalCta() {
  return (
    <section className="stock-oxblood grain relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 20% 0%, rgba(176,138,74,0.2) 0%, transparent 62%)",
        }}
      />
      <div className="shell band relative">
        <div className="flex flex-col gap-8">
          <h2 className="voice-display voice-display-tight max-w-[18ch] text-4xl md:text-5xl">
            The next announcement goes out to the community first.
          </h2>
          <p className="prose-lead text-bone/80">
            Choose how close you want to be to {BRAND.name}. Applications take
            a few minutes and the message is already written for you.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ApplyButton programId="membership" variant="btn-bone" />
            <ApplyButton programId="fan-card" variant="btn-outline" />
            <Link href="/partnership" className="btn btn-outline">
              DISCUSS A PARTNERSHIP
            </Link>
          </div>
          <p className="max-w-[60ch] text-sm leading-relaxed text-bone/75">
            Benefits apply to eligible events, shows, songs and programmes and
            are subject to availability. Terms and conditions apply.
          </p>
        </div>
      </div>
    </section>
  );
}
