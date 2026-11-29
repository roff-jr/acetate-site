import Link from "next/link";
import { Credential } from "@/components/programs/Credential";
import { FAN_PROGRAMS, PROGRAMS } from "@/content/programs";

export function Hero() {
  return (
    <section className="stock-ink grain relative overflow-hidden">
      {/* A single stage wash from above. No floating shapes, no mesh gradient. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 58% at 68% -8%, rgba(92,26,31,0.42) 0%, rgba(92,26,31,0.1) 38%, transparent 70%)",
        }}
      />

      <div className="shell relative grid items-center gap-14 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-24 lg:pb-28">
        {/* Copy */}
        <div className="flex flex-col gap-8">
          <h1 className="voice-display voice-display-tight enter max-w-[15ch] text-5xl md:text-6xl">
            More than a fan. Become part of the journey.
          </h1>

          {/*
            Original brief copy, kept here in case it is preferred:
            "Discover exclusive access, unforgettable experiences, unreleased
            music, community opportunities and a closer connection to
            Acetate."
          */}
          <p
            className="prose-lead enter text-bone-dim"
            style={{ animationDelay: "120ms" }}
          >
            Hear selected music before it is finished. Claim discounted or
            complimentary access to eligible shows. Take part in the community
            work behind it — recognised by name, not by follower count.
          </p>

          <div
            className="enter flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "200ms" }}
          >
            <Link href="/membership" className="btn btn-primary">
              EXPLORE MEMBERSHIP
            </Link>
            <Link href="/fan-card" className="btn btn-outline">
              VIEW FAN CARD
            </Link>
          </div>

          <p
            className="enter max-w-[46ch] text-sm text-bone-dim"
            style={{ animationDelay: "260ms" }}
          >
            Applications are reviewed by the official team. Benefits apply to
            eligible shows, songs and programmes — each page states exactly
            what is included.
          </p>
        </div>

        {/* The credential */}
        <div className="relative mx-auto w-full max-w-[34rem] pt-10 lg:max-w-none lg:pt-14">
          {/* The entry tier sits behind, so the member card's own data stays readable. */}
          <div
            className="enter absolute right-0 top-0 w-[74%] rotate-[6deg] opacity-80"
            style={{ animationDelay: "340ms" }}
          >
            <Credential variant="fan-card" />
          </div>
          <div
            className="enter-card relative z-10"
            style={{ animationDelay: "160ms" }}
          >
            <Credential variant="membership" tilted />
          </div>
        </div>
      </div>

      {/* Three ways in — immediate routing to each programme. */}
      <div className="relative border-t border-ink-line">
        <div className="shell">
          <ul className="grid divide-y divide-ink-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {[...FAN_PROGRAMS, PROGRAMS.partnership].map((program) => (
              <li key={program.id} className="md:first:-ml-6 md:first:pl-6">
                <Link
                  href={`/${program.id}`}
                  className="group flex h-full flex-col gap-2 py-6 transition-colors md:px-6 md:first:pl-0"
                >
                  <span className="voice-display text-xl text-bone transition-colors group-hover:text-brass-light">
                    {program.name}
                  </span>
                  <span className="max-w-[34ch] text-sm leading-relaxed text-bone-dim">
                    {program.audience}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
