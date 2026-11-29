import { APPLICATION_STEPS } from "@/content/programs";

/**
 * Choose → Contact → Confirm. This content genuinely is a sequence, which is
 * the only reason it carries numbers.
 */
export function ApplicationFlow() {
  return (
    <section className="stock-ink grain border-t border-ink-line">
      <div className="shell band">
        <div className="flex flex-col gap-5">
          <h2 className="voice-display max-w-[18ch] text-3xl md:text-4xl">
            Three steps, and a person at the other end.
          </h2>
          <p className="max-w-[62ch] text-lg leading-relaxed text-bone-dim">
            There is no checkout to fight with and no account to create. You
            choose a programme, send a message that is already written for you,
            and the official team replies with what happens next.
          </p>
        </div>

        <ol className="mt-14 grid gap-px bg-ink-line md:mt-16 md:grid-cols-3">
          {APPLICATION_STEPS.map((step, i) => (
            <li
              key={step.step}
              className="relative flex flex-col gap-4 bg-ink p-7 md:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="voice-data text-xs text-brass">{step.step}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-ink-line" />
                {i < APPLICATION_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="voice-data text-xs text-bone-dim"
                  >
                    then
                  </span>
                ) : null}
              </div>
              <h3 className="voice-display text-xl">{step.title}</h3>
              <p className="text-base leading-relaxed text-bone-dim">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
