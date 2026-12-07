export const projectsData = [
  {
    slug: "sri-logeshwari-fabricators",
    client: "Sri Logeshwari Fabricators",
    title: "A digital front door for fabrication.",
    category: "Web App & Dashboard",
    summary:
      "Engineered a high-performance web platform and digital catalog with client quote request pipelines, quote estimators, and structural product showcases.",
    heroImage: "/sri_web.png",
    secondaryImage: "/sri_2web.png",
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Vanilla CSS"],
    challenge:
      "Bring product information, quote inquiries, and order visibility into a connected digital experience.",
    solution:
      "GravexyaCore architected a custom Next.js web application equipped with an interactive structural product showcase, automated instant quote estimator, and a client portal for tracking order statuses.",
    keyDeliverables: [
      "Responsive Next.js Product Catalog & Web Application",
      "Interactive Fabricated Product Quote Estimator",
      "Client Order Fulfillment Dashboard",
      "Automated Email & WhatsApp Order Notifications",
    ],
  },
  {
    slug: "sathsangama-cultural-organization",
    client: "Sathsangama Hindu Cultural Organization",
    title: "Bringing a community together.",
    category: "Community Platform & Payments",
    summary:
      "Built an intuitive, secure cultural organization portal featuring event registrations, online donation integration, and automated member management dashboards.",
    heroImage: "/sath_web.png",
    secondaryImage: "/sath_2web.png",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Razorpay / Stripe",
      "MongoDB",
    ],
    challenge:
      "Bring event registration, donations, and member administration into a shared portal.",
    solution:
      "We deployed a unified cultural organization portal incorporating Razorpay and Stripe payment gateway integrations, instant automated PDF tax receipts, and member management dashboards.",
    keyDeliverables: [
      "Global Cultural Web Portal & Event Registration Engine",
      "Secure Multi-Currency Online Donation Gateway",
      "Automated Tax Receipt PDF Generator",
      "Member Registration & Event Check-in Dashboard",
    ],
  },
  {
    slug: "last-try-academy",
    client: "Last Try Academy Mentorship",
    title: "Making room for learning.",
    category: "EdTech & Web App",
    summary:
      "Architected a scalable mentorship booking engine and student portal with interactive video modules, progress tracking, and scheduling integrations.",
    heroImage: "/last_web.png",
    secondaryImage: "",
    techStack: ["Next.js", "Express.js", "Redis", "Tailwind/CSS Modules"],
    challenge:
      "Organize mentorship booking, learning content, and student progress in one place.",
    solution:
      "GravexyaCore built a custom EdTech platform featuring automated calendar scheduling, secure video module streaming, student progress tracking, and instant mentor feedback loops.",
    keyDeliverables: [
      "Mentorship Booking & Automated Calendar Scheduling Engine",
      "Secure Video Course Streaming & Progress Tracker",
      "Student Assignment & Quiz Feedback Portal",
      "Real-time Chat & Session Notes Interface",
    ],
  },
  {
    slug: "slf-operations-dashboard",
    client: "Sri Logeshwari Fabricators",
    title: "A clearer view of operations.",
    category: "Enterprise Dashboard",
    summary:
      "Real-time fabrication order tracking dashboard allowing managers to monitor project milestones, material costs, and delivery statuses.",
    heroImage: "/slf-dash.png",
    secondaryImage: "",
    techStack: ["React", "Chart.js", "Node.js", "REST APIs"],
    challenge:
      "Give managers a shared view of order stages, material costs, and delivery progress.",
    solution:
      "We designed an executive operational dashboard displaying live fabrication stages, material consumption reports, automated PDF invoice generators, and milestone alerts.",
    keyDeliverables: [
      "Real-time Factory Floor Order Fulfillment Dashboard",
      "Material Consumption & Cost Tracking Analytics",
      "Automated Invoice & Packing Slip PDF Generator",
      "Role-Based Manager & Supervisor Permissions",
    ],
  },
];
export type ProjectItem = (typeof projectsData)[number];
