import { createFileRoute } from "@tanstack/react-router";

import { BookButton } from "@/components/site/BookButton";
import {
  HandoverGraphic,
  HygieneGraphic,
  PrecisionGraphic,
  TimingGraphic,
} from "@/components/site/FixGraphics";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { HeroDiagram } from "@/components/site/HeroDiagram";
import { RoleTabs } from "@/components/site/RoleTabs";
import { RailNode, Section } from "@/components/site/Section";
import { StageWire } from "@/components/site/StageWire";

const TITLE = "GTM Wire | One GTM system, from target accounts to sales handover";
const DESCRIPTION =
  "We find out why your sales pipeline is thin. We build and run the outbound system that fixes it. We stop at the handover. Your sales team closes the deal.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FIXES = [
  {
    title: "Target account precision",
    problem: "Outbound targets broad lookalike lists that rarely match your best buyers.",
    work: "Model your ideal customer profile and score the right US accounts.",
    result: "A focused account universe built around real fit.",
    Graphic: PrecisionGraphic,
  },
  {
    title: "CRM data hygiene",
    problem: "Records are stale, duplicated, or missing key roles.",
    work: "Deduplicate, enrich, and keep CRM fields clean automatically.",
    result: "Reliable account and contact data across every team.",
    Graphic: HygieneGraphic,
  },
  {
    title: "Signal-timed outreach",
    problem: "Sequences fire on arbitrary schedules with generic copy.",
    work: "Trigger outreach when live buying signals occur.",
    result: "Conversations anchored in real business timing.",
    Graphic: TimingGraphic,
  },
  {
    title: "Clean sales handover",
    problem: "Meetings land on calendars without signal context or background.",
    work: "Sync full signal history and buyer notes directly into your CRM.",
    result: "A clean handover so your sales team steps in ready to close.",
    Graphic: HandoverGraphic,
  },
] as const;

const STEPS = [
  {
    title: "Diagnostic",
    text: "We audit your target accounts, CRM data, signal coverage, and outbound mechanics to find exactly where pipeline breaks.",
  },
  {
    title: "Build",
    text: "We build the account scoring, CRM hygiene workflows, signal triggers, and handover automation inside your stack.",
  },
  {
    title: "Run or hand over",
    text: "Take full ownership of the documented system, or keep us running and tuning it alongside your team.",
  },
] as const;

const DIFFERENCES = [
  "We diagnose the root cause before prescribing or building anything.",
  "Every workflow lives in your own infrastructure, never inside an agency black box.",
  "Outreach is timed to verified buying signals rather than high-volume blasts.",
  "Clean CRM data is built into every step of the system.",
  "We stop at the handover so your sales team owns every closing conversation.",
] as const;

const H2 = "text-3xl leading-tight font-extrabold md:text-[40px]";

function Index() {
  return (
    <div id="top" className="min-h-screen bg-navy">
      <Header />

      <main>
        {/* Hero: the wire starts here. */}
        <Section
          tone="navy"
          railClassName="top-[4.25rem] bottom-0 lg:top-[7rem]"
          className="grid gap-12 pt-14 pb-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-24 lg:pb-28"
        >
          <div className="relative lg:col-span-6">
            <RailNode size={16} className="top-3 bg-signal lg:top-4" />
            <h1 className="text-4xl leading-[1.1] font-extrabold text-balance lg:text-[46px] xl:text-[56px] xl:leading-[1.07]">
              One GTM system: the right accounts, clean data, outreach at the right moment, and a
              clean handover to sales.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">
              We find out why your sales pipeline is thin. We build and run the outbound system that
              fixes it. We stop at the handover. Your sales team closes the deal.
            </p>
            <BookButton className="mt-8" />
          </div>
          <div className="lg:col-span-6">
            <HeroDiagram />
          </div>
        </Section>

        {/* Sounds familiar? */}
        <Section tone="mist" className="py-16 md:py-24" pulseDelay={2}>
          <div className="relative">
            <RailNode className="top-3 bg-mist md:top-4" />
            <h2 className={`${H2} max-w-3xl`}>Most pipeline breaks before sales ever sees it.</h2>
          </div>
          <h3 className="mt-8 text-xl font-bold text-signal-ink">Sounds familiar?</h3>
          <p className="mt-2 text-lg text-slate">
            Select your role to see where the system usually breaks.
          </p>
          <div className="mt-8">
            <RoleTabs />
          </div>
        </Section>

        {/* What we fix */}
        <Section id="what-we-build" tone="navy" className="py-16 md:py-24" pulseSeconds={12}>
          <h2 className={H2}>What we fix</h2>
          <div className="mt-10 border-b border-wire-line">
            {FIXES.map(({ title, problem, work, result, Graphic }) => (
              <article
                key={title}
                className="relative grid gap-8 border-t border-wire-line py-10 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <RailNode className="top-[46px] bg-navy" />
                <div className="lg:col-span-8">
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <dl className="mt-6 grid gap-6 sm:grid-cols-3">
                    {(
                      [
                        ["If", problem],
                        ["We", work],
                        ["You get", result],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label}>
                        <dt className="font-display text-sm font-bold text-signal">{label}</dt>
                        <dd
                          className={
                            label === "You get"
                              ? "mt-2 text-base leading-relaxed font-medium text-white"
                              : "mt-2 text-base leading-relaxed text-fog"
                          }
                        >
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="max-w-sm lg:col-span-4 lg:max-w-none">
                  <Graphic />
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* The four-stage wire */}
        <Section tone="mist" pulseSeconds={18}>
          <StageWire />
        </Section>

        {/* How we work */}
        <Section id="how-we-work" tone="navy" className="py-16 md:py-24" pulseDelay={3}>
          <h2 className={H2}>How we work</h2>
          <ol className="mt-12 grid gap-12">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative grid gap-3 lg:grid-cols-12 lg:gap-10">
                <RailNode
                  size={32}
                  className="top-0 bg-navy font-display text-sm font-extrabold text-signal"
                >
                  {i + 1}
                </RailNode>
                <h3 className="text-2xl leading-8 font-bold lg:col-span-4">{step.title}</h3>
                <p className="max-w-2xl text-lg leading-relaxed text-fog lg:col-span-8">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* How we're different */}
        <Section id="about" tone="mist" className="py-16 md:py-24" pulseDelay={1}>
          <h2 className={H2}>How we&rsquo;re different</h2>
          <ul className="mt-10 max-w-3xl border-b border-mist-line">
            {DIFFERENCES.map((line) => (
              <li
                key={line}
                className="relative border-t border-mist-line py-5 text-lg leading-relaxed font-medium text-navy md:text-xl"
              >
                <RailNode className="top-[27px] bg-signal md:top-[29px]" />
                {line}
              </li>
            ))}
          </ul>
        </Section>

        {/* Closing: the wire ends at the button. */}
        <Section
          id="diagnostic"
          tone="navy"
          railClassName="top-0 bottom-[calc(5rem+23px)] md:bottom-[calc(7rem+23px)]"
          className="pt-20 pb-20 md:pt-28 md:pb-28"
          pulseSeconds={5}
        >
          <p className="max-w-3xl font-display text-3xl leading-tight font-extrabold tracking-tight text-balance md:text-[44px] md:leading-[1.12]">
            Not sure where your pipeline breaks? That&rsquo;s what the diagnostic is for.
          </p>
          <div className="relative mt-10 flex">
            <span
              aria-hidden
              className="absolute top-[23px] right-full h-0.5 w-[calc(var(--rail-pad)-8px)] bg-signal"
            />
            <BookButton />
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
