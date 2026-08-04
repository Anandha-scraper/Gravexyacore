export interface ProjectItem {
  slug: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  heroImage: string;
  secondaryImage: string;
  metrics: string;
  techStack: string[];
  challenge: string;
  solution: string;
  keyDeliverables: string[];
  impactMetrics: { label: string; value: string }[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "sri-logeshwari-fabricators",
    client: "Sri Logeshwari Fabricators",
    title: "Industrial Fabrication E-Platform & Client Portal",
    category: "Web App & Dashboard",
    summary: "Engineered a high-performance web platform and digital catalog with client quote request pipelines, quote estimators, and structural product showcases.",
    heroImage: "/sri_web.png",
    secondaryImage: "/sri_2web.png",
    metrics: "3.2x Lead Conversion Increase | Sub-0.5s Page Loads",
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Vanilla CSS"],
    challenge: "Sri Logeshwari Fabricators struggled with manual phone inquiry tracking, slow digital catalog loading times, and delayed quote estimations for complex structural fabrication orders.",
    solution: "GravexyaCore architected a custom Next.js web application equipped with an interactive structural product showcase, automated instant quote estimator, and a client portal for tracking order statuses.",
    keyDeliverables: [
      "Responsive Next.js Product Catalog & Web Application",
      "Interactive Fabricated Product Quote Estimator",
      "Client Order Fulfillment Dashboard",
      "Automated Email & WhatsApp Order Notifications"
    ],
    impactMetrics: [
      { label: "Lead Conversion", value: "+320%" },
      { label: "Quote Request Time", value: "< 2 Mins" },
      { label: "Core Web Vitals", value: "99/100 Score" }
    ]
  },
  {
    slug: "sathsangama-cultural-organization",
    client: "Sathsangama Hindu Cultural Organization",
    title: "Global Cultural Portal & Live Donation System",
    category: "Community Platform & Payments",
    summary: "Built an intuitive, secure cultural organization portal featuring event registrations, online donation integration, and automated member management dashboards.",
    heroImage: "/sath_web.png",
    secondaryImage: "/sath_2web.png",
    metrics: "12,000+ Active Event Registrations | 100% Zero Payment Friction",
    techStack: ["React", "TypeScript", "Node.js", "Razorpay / Stripe", "MongoDB"],
    challenge: "Managing thousands of event registrations, donor receipts, and membership updates manually led to payment discrepancies and heavy administrative overhead.",
    solution: "We deployed a unified cultural organization portal incorporating Razorpay and Stripe payment gateway integrations, instant automated PDF tax receipts, and member management dashboards.",
    keyDeliverables: [
      "Global Cultural Web Portal & Event Registration Engine",
      "Secure Multi-Currency Online Donation Gateway",
      "Automated Tax Receipt PDF Generator",
      "Member Registration & Event Check-in Dashboard"
    ],
    impactMetrics: [
      { label: "Active Registrations", value: "12,000+" },
      { label: "Payment Success Rate", value: "99.9%" },
      { label: "Admin Time Saved", value: "25 Hrs/Wk" }
    ]
  },
  {
    slug: "last-try-academy",
    client: "Last Try Academy Mentorship",
    title: "EdTech Learning Platform & Mentorship Portal",
    category: "EdTech & Web App",
    summary: "Architected a scalable mentorship booking engine and student portal with interactive video modules, progress tracking, and scheduling integrations.",
    heroImage: "/last_web.png",
    secondaryImage: "/last_logo.png",
    metrics: "4.9/5 Student Rating | 45% Increase in Student Enrolments",
    techStack: ["Next.js", "Express.js", "Redis", "Tailwind/CSS Modules"],
    challenge: "Scheduling 1-on-1 mentorship sessions across multiple timezones and distributing proprietary study material securely required a unified digital learning platform.",
    solution: "GravexyaCore built a custom EdTech platform featuring automated calendar scheduling, secure video module streaming, student progress tracking, and instant mentor feedback loops.",
    keyDeliverables: [
      "Mentorship Booking & Automated Calendar Scheduling Engine",
      "Secure Video Course Streaming & Progress Tracker",
      "Student Assignment & Quiz Feedback Portal",
      "Real-time Chat & Session Notes Interface"
    ],
    impactMetrics: [
      { label: "Student Rating", value: "4.9 / 5" },
      { label: "Enrolment Growth", value: "+45%" },
      { label: "No-Show Rate Drop", value: "-80%" }
    ]
  },
  {
    slug: "slf-operations-dashboard",
    client: "Sri Logeshwari Fabricators",
    title: "Operations & Order Fulfillment Dashboard",
    category: "Enterprise Dashboard",
    summary: "Real-time fabrication order tracking dashboard allowing managers to monitor project milestones, material costs, and delivery statuses.",
    heroImage: "/slf-dash.png",
    secondaryImage: "/sath-dash.png",
    metrics: "40% Operational Time Saved | Automated PDF Invoicing",
    techStack: ["React", "Chart.js", "Node.js", "REST APIs"],
    challenge: "Factory floor supervisors lacked real-time visibility into fabrication progress, resulting in delayed delivery dates and un-tracked material waste.",
    solution: "We designed an executive operational dashboard displaying live fabrication stages, material consumption reports, automated PDF invoice generators, and milestone alerts.",
    keyDeliverables: [
      "Real-time Factory Floor Order Fulfillment Dashboard",
      "Material Consumption & Cost Tracking Analytics",
      "Automated Invoice & Packing Slip PDF Generator",
      "Role-Based Manager & Supervisor Permissions"
    ],
    impactMetrics: [
      { label: "Operational Time Saved", value: "40%" },
      { label: "On-Time Fulfillment", value: "98.5%" },
      { label: "Invoice Processing", value: "Instant" }
    ]
  }
];
