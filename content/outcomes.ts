export type Outcome = {
  id: string;
  seat: string;
  /** Short figure printed on the seat. */
  figure: string;
  title: string;
  problem: string;
  action: string;
  results: string[];
};

/** Eight outcomes, one per seat. The cabin plan is drawn for exactly eight. */
export const outcomes: Outcome[] = [
  {
    id: "platform",
    seat: "Booking",
    figure: "0.5s",
    title: "A booking platform that keeps its customers",
    problem: "The customer booking platform took five seconds to load.",
    action: "Led the modernization of the platform to make it fast.",
    results: [
      "Page loads fell from 5s to under 0.5s",
      "Customer retention rose from 5% to 25%",
      "Supported 23% yearly revenue growth",
    ],
  },
  {
    id: "concierge",
    seat: "Concierge",
    figure: "+20%",
    title: "An AI concierge that qualifies leads",
    problem: "Unqualified leads were reaching the sales team.",
    action:
      "Launched an AI concierge on WhatsApp, email and the web that qualifies leads automatically.",
    results: ["Margin per flight rose 20%", "Unqualified leads fell 15%"],
  },
  {
    id: "reengagement",
    seat: "Win-back",
    figure: "12%",
    title: "Winning back lost opportunities",
    problem: "Opportunities that went cold were being lost.",
    action:
      "Launched an AI re-engagement system that follows up with personalized pricing.",
    results: [
      "Recovered 12% of previously lost opportunities",
      "Lowered the cost of acquiring a customer",
    ],
  },
  {
    id: "prioritization",
    seat: "Lead rank",
    figure: "+8%",
    title: "Pointing sales at the right prospects",
    problem: "Sales needed to focus on high-value prospects.",
    action:
      "Defined the product strategy for an AI-powered lead prioritization tool.",
    results: ["Revenue rose 8%"],
  },
  {
    id: "lifecycle",
    seat: "Lifecycle",
    figure: "+15%",
    title: "Lifecycle marketing ready for peak season",
    problem: "Campaigns had to turn more customers into flight requests.",
    action:
      "Scaled lifecycle marketing automation across more than 70,000 customer profiles.",
    results: ["Valid flight requests rose 15% during peak season"],
  },
  {
    id: "dashboards",
    seat: "Reporting",
    figure: "−60%",
    title: "Live numbers instead of Excel reports",
    problem: "Executive reports were put together by hand in Excel.",
    action: "Replaced them with real-time KPI dashboards.",
    results: ["Effort spent on executive reporting fell 60%"],
  },
  {
    id: "search",
    seat: "Search",
    figure: "+30%",
    title: "Being found by search engines and AI assistants",
    problem: "The company wanted more customers to find it organically.",
    action:
      "Added structured data across the site and optimized it for AI search.",
    results: ["Organic impressions rose 30%", "Organic clicks rose 20%"],
  },
  {
    id: "crm",
    seat: "Roadmap",
    figure: "CRM",
    title: "One CRM in place of scattered spreadsheets",
    problem: "Sales, operations and finance ran on fragmented spreadsheets.",
    action: "Defined the product roadmap for an internal CRM to replace them.",
    results: [
      "One place for the whole customer lifecycle",
      "Credit tracking in multiple currencies",
    ],
  },
];
