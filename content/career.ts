export type Role = {
  title: string;
  company: string;
  place: string;
  period: string;
  summary: string;
  points: string[];
};

export const career: Role[] = [
  {
    title: "Senior Software Engineer",
    company: "Simply Jet",
    place: "Lausanne, Switzerland",
    period: "Jan 2026 to now",
    summary:
      "Own product strategy, roadmap and delivery for an AI-powered private aviation platform with more than 2,000 daily users.",
    points: [
      "Work with company leadership and cross-functional teams to find customer problems and prioritize what to build.",
      "Launched AI products for re-engagement and lead qualification, and defined the strategy for lead prioritization.",
      "Turned technical solutions into business documents for investor discussions, strategic planning and technology partnerships.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Simply Jet",
    place: "Lausanne, Switzerland",
    period: "Sep 2022 to Dec 2025",
    summary:
      "Rebuilt the company website and admin dashboard, then the data and infrastructure underneath them.",
    points: [
      "Moved the business onto a redesigned database with less than 15 minutes of downtime.",
      "Built a CMS and an email template system that support six languages.",
      "Built an aircraft seating layout editor with drag, rotate and scale, used on the website and in PDF boarding passes.",
      "Added digital contract signing to the client dashboard.",
      "Helped set up automated delivery with GitHub Actions, Docker and Kubernetes, and built role-based access with NestJS and CASL.",
      "Built a retrieval-based AI chatbot over internal data with LangChain and Pinecone.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Simply Jet",
    place: "Lausanne, Switzerland",
    period: "Mar 2022 to Aug 2022",
    summary: "Built internal tools for brokers, admin and marketing.",
    points: [
      "Connected Slack workflows to the WhatsApp Cloud API to capture leads.",
      "Made lists of tens of thousands of records quick to browse.",
    ],
  },
  {
    title: "MERN Stack Developer Mentor",
    company: "MyWays",
    place: "Delhi, India",
    period: "May 2023 to Jun 2024",
    summary: "Taught full-stack development to more than 200 students.",
    points: [
      "Ran workshops on JavaScript, TypeScript, React, Node.js and databases.",
      "Gave code reviews and one-to-one mentoring on hands-on projects.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Tally Solutions",
    place: "Bengaluru, India",
    period: "Oct 2022 to Jan 2023",
    summary: "Built a Windows app for tagging files so they’re easier to find.",
    points: ["Written in C# with .NET Windows Forms and SQLite."],
  },
  {
    title: "Full Stack Developer",
    company: "ConvertML",
    place: "Illinois, US",
    period: "Jan 2022 to Mar 2022",
    summary: "Built a freelancing platform, from sign-in to payment.",
    points: [
      "Added role-based access, Razorpay payments and automated email.",
      "Set up automated deployment to AWS with GitHub Actions and Docker.",
    ],
  },
  {
    title: "Full Stack Development Mentor",
    company: "The 10x Academy",
    place: "Hyderabad, India",
    period: "Dec 2021 to Apr 2022",
    summary: "Mentored more than 100 students becoming full-stack developers.",
    points: [
      "Covered React, Node.js, data structures, problem solving and communication.",
    ],
  },
];

export const education = {
  degree: "BTech, Information Technology",
  school: "Guru Gobind Singh Indraprastha University, New Delhi",
  period: "2020 to 2024",
  grade: "CGPA 9.5 out of 10",
  awards: [
    "First runner-up, Incubate IND hackathon, powered by GitHub",
    "Second runner-up, Tally CodeBrewers national hackathon",
    "Top 8 of 50 teams, Hack-o-uplift hackathon, powered by Devfolio",
  ],
};

export const toolkit: { area: string; items: string }[] = [
  {
    area: "Product",
    items:
      "Strategy, roadmaps, prioritization, product analytics, Google Analytics 4, Tag Manager, ActiveCampaign, Figma",
  },
  {
    area: "AI",
    items:
      "LangChain, OpenAI API, Pinecone, retrieval pipelines, WhatsApp and Slack automation",
  },
  {
    area: "Engineering",
    items:
      "TypeScript, React, Next.js, Node.js, NestJS, Python, PostgreSQL, MongoDB, Redis, Docker, GitHub Actions",
  },
];
