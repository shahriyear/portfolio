export const profile = {
  name: "Fahim Shahriyear Hossain",
  shortName: "Fahim Shahriyear",
  role: "Senior Backend Engineer",
  focus: ["Payments & Fintech", "PCI DSS", "AI-Native Development"],
  location: "Dhaka, Bangladesh",
  availability: "Open to full-time remote roles · EU / US overlap",
  summary:
    "AI-native backend engineer with 8+ years of experience, most of it in payments. I lead the backend for PortPos, Portonics' payment gateway. I design the systems, AI agents write most of the code, and I review every change before it goes to production. I also own the PCI DSS and Bangladesh Bank audits.",
  email: "shahriyear@gmail.com",
  phone: "+8801749798295",
  phoneDisplay: "+880 1749-798295",
  links: {
    linkedin: "https://linkedin.com/in/shahriyear",
    github: "https://github.com/shahriyear",
    whatsapp: "https://wa.me/8801749798295",
    resume: "https://drive.google.com/file/d/1tbTMdxOq-ms2dJKiJddyApTMIzLjhxkB/view?usp=sharing",
  },
};

export const stats = [
  { value: "8+", label: "Years in backend engineering" },
  { value: "~300M", label: "BDT processed monthly" },
  { value: "500+", label: "Merchants on PortPos" },
  { value: "10M+", label: "End users served" },
];

export const workflow = [
  {
    step: "01",
    title: "Spec first",
    description:
      "Requirements, edge cases and acceptance criteria are written down before any code exists.",
  },
  {
    step: "02",
    title: "Give the agent context",
    description:
      "CLAUDE.md, ADRs and working rules so the agent knows the codebase, the constraints and the conventions.",
  },
  {
    step: "03",
    title: "Agent builds",
    description:
      "Claude Code and Codex implement against the spec. Tests check the result.",
  },
  {
    step: "04",
    title: "I review everything",
    description:
      "Every change is reviewed by me before it reaches production. The design and the decision stay with me.",
  },
];

export const aiPractices = [
  {
    title: "Spec-driven development",
    icon: "FileCode2",
    description:
      "I write the spec with requirements, edge cases and acceptance criteria. The agent builds against it and the tests decide whether it's done.",
  },
  {
    title: "PHP 8.5 / Symfony 8.1 migration",
    icon: "GitMerge",
    description:
      "Planned our framework migration with Claude Code: CLAUDE.md, migration plan, ADRs, testing strategy and working rules for the agents.",
  },
  {
    title: "AI across the workflow",
    icon: "ScanSearch",
    description:
      "PR reviews, incident debugging and log analysis, and arguing through designs before I commit to one.",
  },
  {
    title: "Team enablement",
    icon: "Users",
    description:
      "Introduced AI coding to my team and trained them: what to hand to an agent, what to keep for themselves, and how to get good output quickly.",
  },
];

export const aiTools = [
  "Claude Code",
  "Codex",
  "ChatGPT",
  "GitHub Copilot",
  "N8N",
  "LangChain",
];

export const marquee = [
  "CyberSource",
  "Mastercard MPGS",
  "3DS",
  "bKash",
  "Nagad",
  "PHP 8.5",
  "Symfony 8.1",
  "Laravel",
  "Node.js",
  "Go",
  "MySQL",
  "Redis",
  "RabbitMQ",
  "Elasticsearch",
  "AWS",
  "Docker",
  "PCI DSS",
  "Claude Code",
  "Codex",
];

export const impact = [
  {
    value: "10% → 0.5%",
    title: "Transaction mismatches",
    description:
      "Redesigned verification, reconciliation, retries and revalidation.",
  },
  {
    value: "60%",
    title: "Lower platform latency",
    description:
      "Index tuning, rewritten slow queries and fewer expensive joins.",
  },
  {
    value: "99.99%",
    title: "Platform uptime",
    description:
      "Centralized logging, monitoring and alerting on ELK and Kibana.",
  },
  {
    value: "7",
    title: "Engineers led",
    description:
      "Code review, releases, architecture calls and sprint planning.",
  },
];

export const experience = [
  {
    company: "Portonics Limited",
    location: "Dhaka, Bangladesh",
    role: "Senior Software Engineer & Team Lead",
    period: "Mar 2020 – Present",
    groups: [
      {
        title: "Architecture",
        items: [
          "Led the split of our legacy monolith into separately deployed apps: payment page, merchant panel, admin panel and a unified invoice API.",
          "New code follows Clean and Hexagonal Architecture, so business logic doesn't depend on the framework.",
        ],
      },
      {
        title: "Payments",
        items: [
          "Integrated Visa, Mastercard, Amex and Diners Club through CyberSource and Mastercard MPGS, with 3DS and stored-card flows.",
          "Integrated local wallets: bKash, Nagad, Rocket and Upay.",
          "Rebuilt gateway callback and IPN verification before confirming a payment.",
        ],
      },
      {
        title: "Reliability & performance",
        items: [
          "Wrote the transaction state machine and idempotency layer, so retries and race conditions no longer create duplicate payments.",
          "Cut transaction mismatches from 10% to 0.5% and platform latency by 60%, keeping uptime at 99.99%.",
          "Centralized logging and monitoring on ELK and Kibana.",
        ],
      },
      {
        title: "Infrastructure",
        items: [
          "Built CI/CD with Jenkins, AWS CodeDeploy and Docker.",
          "Worked with DevOps on infrastructure that runs across several cloud providers and a colocation site.",
        ],
      },
      {
        title: "Compliance",
        items: [
          "Lead PCI DSS audits with international QSAs and handle the Bangladesh Bank audit: documentation, evidence, vulnerability assessments and pen test fixes.",
        ],
      },
      {
        title: "Leadership",
        items: [
          "Lead a team of 7: code review, releases, architecture calls and sprint planning with project managers.",
          "Also built recurring subscriptions, a central notification service, SendBill, and a backward-compatible invoice API migration.",
        ],
      },
    ],
  },
  {
    company: "Venus IT Limited",
    location: "Dhaka, Bangladesh",
    role: "Software Engineer",
    period: "Apr 2019 – Feb 2020",
    summary:
      "Built parts of an ERP and finance system for NGOs: KYC, EMI tracking, payment reminders and reports. Also automated some of their manual workflows.",
  },
  {
    company: "Link-Up Technology Limited",
    location: "Dhaka, Bangladesh",
    role: "Software Engineer",
    period: "Sep 2018 – Apr 2019",
    summary:
      "Worked on POS and accounting software for retail shops, mostly on reporting and billing.",
  },
];

export const stack = [
  {
    title: "Backend",
    items: ["PHP 8.5", "Symfony 8.1", "Laravel", "Node.js", "Express.js", "Go", "REST APIs"],
  },
  {
    title: "Architecture",
    items: ["Clean Architecture", "Hexagonal Architecture"],
  },
  {
    title: "Payments",
    items: ["CyberSource", "Mastercard MPGS", "3DS", "Card-on-file (CIT/MIT)", "bKash", "Nagad", "Rocket", "Upay"],
  },
  {
    title: "Data & Messaging",
    items: ["MySQL", "Redis", "Elasticsearch", "RabbitMQ"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, Route 53, S3, CodeDeploy)", "Docker", "Jenkins", "Linux", "Bash"],
  },
  {
    title: "Monitoring & Security",
    items: ["ELK Stack", "Kibana", "Alerting", "PCI DSS", "Tokenization", "Encryption", "Audit logging"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Redux"],
  },
  {
    title: "Also used",
    items: ["Python", "MongoDB"],
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "Daffodil International University, Dhaka",
    year: "2019",
  },
  {
    degree: "Diploma in Computer Technology",
    school: "Naogaon Polytechnic Institute, Naogaon",
    year: "2015",
  },
];
