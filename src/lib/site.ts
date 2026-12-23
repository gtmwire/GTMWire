/** The one place to set the calendar link used by every "Book a GTM diagnostic" button. */
export const BOOKING_URL = "#diagnostic";

export const BOOKING_LABEL = "Book a GTM diagnostic";

export const NAV_LINKS = [
  { label: "The Diagnostic", href: "#diagnostic" },
  { label: "What We Build", href: "#what-we-build" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "About", href: "#about" },
] as const;

export const STAGES = [
  {
    title: "Who to target",
    text: "We define the exact US B2B accounts that fit your product and buying committee, replacing guesswork and broad lists with a clear target universe.",
  },
  {
    title: "Data and the right moment",
    text: "Clean CRM records are paired with live market signals—like funding rounds, new sales leaders, or product launches—so outreach waits for real intent.",
  },
  {
    title: "Start conversations",
    text: "Relevant, signal-backed outreach reaches the right decision makers at the right moment, starting genuine two-way conversations.",
  },
  {
    title: "Hand over to sales",
    text: "Qualified opportunities arrive in your CRM with full signal context and conversation history. We stop at the handover; your sales team closes the deal.",
  },
] as const;

export const HANDOVER_LABEL = "Your sales team takes it from here";
