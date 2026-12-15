const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

export const siteConfig = {
  name: "Austin Prasad",
  title: "Why I'd be a great Accounts Director, Majors at Cognition",
  description:
    "Austin Prasad: a top-ranked enterprise seller and former VP of Revenue who has commercialized AI-native developer infrastructure, making the case for Accounts Director, Majors at Cognition.",
  accentColor: "#0f766e",
  photo: asset("/austin.jpg"),
  hero: {
    eyebrow: "Accounts Director, Majors · Cognition",
    tagline:
      "I open and grow Pacific Northwest territories by turning highly technical AI products into measurable gains in how Fortune 500 companies build and deliver software.",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/austin-prasad/",
  },
  stats: [
    { value: "59x", label: "Enterprise revenue growth at Ona, from low six figures to eight figures" },
    { value: "278%", label: "Average quota attainment as strongDM's founding enterprise AE" },
    { value: "#1", label: "AE companywide at strongDM and Mid-Market AE in the US at Zenefits" },
    { value: "OpenAI", label: "Fortune 500 portfolio I built helped drive Ona's acquisition" },
  ],
  closedLogos: {
    heading: "Logos I've closed",
    items: [
      { name: "Capital One", logo: asset("/logos/capitalone.png") },
      { name: "Blackstone", logo: asset("/logos/blackstone.png") },
      { name: "BNY", logo: asset("/logos/bny.png") },
      { name: "Ally Bank", logo: asset("/logos/ally.png") },
      { name: "Chime", logo: asset("/logos/chime.png") },
      { name: "WaFd Bank", logo: asset("/logos/wafdbank.png") },
      { name: "Hargreaves Lansdown", logo: asset("/logos/hl.png") },
      { name: "Rothesay", logo: asset("/logos/rothesay.png") },
      { name: "Clearcover", logo: asset("/logos/clearcover.png") },
      { name: "SentinelOne", logo: asset("/logos/sentinelone.png") },
      { name: "JFrog", logo: asset("/logos/jfrog.png") },
      { name: "Vanta", logo: asset("/logos/vanta.png") },
      { name: "Roblox", logo: asset("/logos/roblox.png") },
      { name: "Squarespace", logo: asset("/logos/squarespace.png") },
      { name: "Pearson", logo: asset("/logos/pearson.png") },
      { name: "MasterControl", logo: asset("/logos/mastercontrol.png") },
      { name: "EquipmentShare", logo: asset("/logos/equipmentshare.png") },
      { name: "Barstool Sports", logo: asset("/logos/barstoolsports.png") },
    ],
  },
  aboutMe:
    "I'm an individual contributor who creates demand, earns credibility in highly technical AI-native environments and carries complex enterprise opportunities from first conversation through close. I know how to build territory across Washington, Oregon and Idaho, opening doors with engineering, DevOps, security and SRE leaders and connecting new technology to the outcomes executives care about. At Ona (formerly Gitpod), I helped grow enterprise revenue 59x and built a Fortune 500 portfolio that contributed to the company's acquisition by OpenAI. At Cognition, I'd bring that same hands-on outbound discipline to help major companies improve how they build, ship and maintain software with AI.",
  skills: [
    "Fortune 500 / Majors selling",
    "AI-native developer platforms",
    "Cloud development environments",
    "Infrastructure access & security",
    "Technical proofs of value",
    "Mutual action plans",
    "Executive business cases",
    "Multi-threading eng, security & procurement",
    "Founder-stage GTM",
    "Building sales & CS teams",
  ],
  whySection: {
    heading: "Why Cognition",
    intro:
      "The Majors role means landing and expanding the largest, most complex enterprises, where an AI engineer has to clear security, prove ROI and scale across thousands of developers. Here's how my background maps to that.",
  },
  projects: [
    {
      name: "I've already sold the category Devin is redefining",
      description:
        "At Ona I commercialized AI-native software development infrastructure and secure cloud development environments, the same isolated, per-task machines that make cloud agents safe for the enterprise. I can talk credibly about agent sandboxing, scoped credentials and egress controls because I've sold them.",
      skills: ["Cloud agents", "Secure environments", "Developer platforms"],
    },
    {
      name: "I win the Fortune 500, not just pilots",
      description:
        "I built a strategic portfolio of Fortune 500 accounts at Ona and closed the largest partnership in strongDM's history with a Fortune 100 fintech. Majors deals are won by multi-threading engineering, security, procurement and the C-suite, and that's how I sell.",
      skills: ["Fortune 100 / 500", "Multi-threading", "Enterprise negotiation"],
    },
    {
      name: "I sell to the buyers Devin needs to win",
      description:
        "My buyers have always been VPs of Engineering, platform and DevEx leaders, CISOs and SRE teams. I know how to run technical discovery, align on governance and IP protection, and turn a skeptical security review into a sponsor.",
      skills: ["Technical discovery", "InfoSec", "Executive alignment"],
    },
    {
      name: "I sell outcomes and measure them",
      description:
        "Cognition optimizes for impact, not usage. I run proofs of value with mutual action plans and pre-agreed success criteria (accepted tasks, cycle time, engineer hours returned) so the executive readout is the signature event and production legal is ready on the same day.",
      skills: ["Proofs of value", "Mutual action plans", "ROI business cases"],
    },
    {
      name: "I perform at founder speed",
      description:
        "I was the first AE at strongDM, built Ona's worldwide sales and customer success alongside the CEO and founders, and helped lead the company through a sale valued at hundreds of millions of dollars. I'm comfortable with ambiguity, intensity and an ambitious bar.",
      skills: ["0→1 GTM", "Founder partnership", "Ownership"],
    },
  ],
  playbook: {
    heading: "How I'd run a Major",
    intro:
      "A sample motion based on an account plan I built for Micron from its public 10-K and hiring signals: prove value, set up governance, then scale.",
    steps: [
      {
        phase: "Discovery",
        timing: "Weeks 0–2",
        detail:
          "Map engineering orgs to delegable work (developer platforms, storage firmware, validation, infrastructure). Find the sponsor, the security owner and the initiative most limited by engineering capacity.",
      },
      {
        phase: "Align",
        timing: "Weeks 1–2",
        detail:
          "Agree on approved repos, a baseline and success criteria. Map the customer's disclosed AI risks (IP, cybersecurity, incorrect outputs) to Devin's isolation, access controls and human review.",
      },
      {
        phase: "Validate",
        timing: "Weeks 3–6",
        detail:
          "Run real backlog tasks with DeepWiki, Devin Cloud, Devin Review and Automations. Hold weekly check-ins and a mid-point review with an FDE partner. Run MSA and production legal in parallel.",
      },
      {
        phase: "Measure",
        timing: "Weeks 7–8",
        detail:
          "Present an executive readout on accepted work, cycle time, review effort and cost per task, plus a business case built on engineer hours returned.",
      },
      {
        phase: "Expand",
        timing: "Next quarter",
        detail:
          "Extend proven workflows to adjacent orgs, standardize governance and turn the first team's wins into an enterprise-wide rollout.",
      },
    ],
  },
  experience: [
    {
      company: "Ona (formerly Gitpod) · Acquired by OpenAI",
      title: "VP of Revenue",
      dateRange: "Oct 2024 – Aug 2026",
      bullets: [
        "105% average quota attainment; 59x enterprise revenue growth from low six figures to eight figures. Built worldwide sales and customer success alongside the CEO and founders.",
        "Built a strategic portfolio of Fortune 500 accounts that helped drive Ona's acquisition by OpenAI; helped lead the sale of the company in a transaction valued at hundreds of millions of dollars.",
        "Commercialized AI-native software development infrastructure and cloud development environments for enterprise engineering and security stakeholders through technical proofs of value and mutual action plans.",
      ],
    },
    {
      company: "strongDM",
      title: "Regional Vice President, Sales, West",
      dateRange: "Jan 2022 – Mar 2023",
      bullets: [
        "Highest-performing sales team by quota attainment. Led six remote AEs against a multimillion-dollar annual quota; averaged 75% team attainment.",
      ],
    },
    {
      company: "strongDM",
      title: "Founding Enterprise Account Executive",
      dateRange: "Jan 2021 – Jan 2022",
      bullets: [
        "#1 Account Executive companywide; 278% average quota attainment. First AE; built the sales process alongside founders and leadership.",
        "Closed the largest partnership in company history with a Fortune 100 fintech company; sold infrastructure access and security to engineering, DevOps, security and SRE teams.",
      ],
    },
    {
      company: "Zenefits",
      title: "Account Executive, Mid-Market",
      dateRange: "Oct 2019 – Jan 2021",
      bullets: ["#1 Mid-Market AE in the US, FY2020; 131% average quota attainment."],
    },
    {
      company: "Indeed",
      title: "Account Executive",
      dateRange: "Jul 2018 – Oct 2019",
      bullets: [
        "One of the company's top-performing reps; 142% annual quota attainment. Exceeded every assigned quota, helped hundreds of businesses hire and supported sales-floor training.",
      ],
    },
    {
      company: "Hargis Engineers · Greater Renton Chamber of Commerce",
      title: "Marketing Procurement Specialist · Sales & Marketing",
      dateRange: "May 2014 – Jul 2018",
      bullets: [],
    },
  ],
  education: [
    {
      school: "University of Washington",
      degree: "Bachelor's degree",
      dateRange: "2016",
      achievements: ["3.73 GPA", "Dean's List"],
    },
    {
      school: "SaaSy Sales Leadership",
      degree: "SaaSy Sales Leadership",
      dateRange: "Apr 2022",
      achievements: [],
    },
    {
      school: "JB Sales",
      degree: "Filling the Funnel Training",
      dateRange: "Mar 2022",
      achievements: [],
    },
    {
      school: "JB Sales",
      degree: "Driving to Close",
      dateRange: "Jan 2021",
      achievements: [],
    },
    {
      school: "Sales Gravy",
      degree: "Sales Bootcamp: Outbound",
      dateRange: "Jan 2019",
      achievements: [],
    },
    {
      school: "Sandler Seattle",
      degree: "Sandler Sales Training Bootcamp",
      dateRange: "Aug 2013",
      achievements: [],
    },
    {
      school: "Dale Carnegie Training",
      degree: "Dale Carnegie Sales Training",
      dateRange: "",
      achievements: [],
    },
  ],
};
