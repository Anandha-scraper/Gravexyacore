export interface ServiceItem {
  slug: string;
  category: "dev" | "ai" | "cloud" | "strategy" | "enterprise";
  title: string;
  subtitle: string;
  shortDesc: string;
  fullDesc: string;
  heroImage: string;
  features: string[];
  deliverables: string[];
  architectureDetails: {
    heading: string;
    description: string;
    points: string[];
  };
  techStack: string[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "custom-web-development",
    category: "dev",
    title: "Custom Web Application Development",
    subtitle: "High-performance, ultra-fast web platforms built with Next.js 16, React, and Node.js",
    shortDesc: "Scalable, secure, and sub-second web applications engineered for high conversion, zero downtime, and long-term business impact.",
    fullDesc: "We build custom web applications designed to support complex business workflows, scale effortlessly under high traffic, and deliver exceptional user experiences. From enterprise SaaS platforms to customer portals, our web solutions are engineered for maximum business ROI.",
    heroImage: "/service-1.png",
    features: [
      "Server-Side Rendering (SSR) & Static Generation (SSG)",
      "Microservices & Serverless API Architecture",
      "High-Security Authentication & Role-Based Access Control (RBAC)",
      "Sub-second Load Times & Core Web Vitals Optimization",
      "Custom RESTful & GraphQL API Integration",
      "Progressive Web App (PWA) Offline Capabilities"
    ],
    deliverables: [
      "Production Next.js 16 Web Application Codebase",
      "Automated CI/CD Pipeline Configuration",
      "API Documentation & Swagger Schemas",
      "Core Web Vitals & PageSpeed Performance Report"
    ],
    architectureDetails: {
      heading: "Scalable Micro-Frontend Architecture",
      description: "Our web platforms are architected around decoupled frontends and high-availability API gateways to isolate failures and allow independent scaling of high-traffic features.",
      points: [
        "Decoupled Next.js App Router for zero layout shifts",
        "Edge caching via CDN for instant global distribution",
        "PostgreSQL & Redis caching layers for sub-10ms data queries"
      ]
    },
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Tailwind/CSS Modules"],
    faqs: [
      {
        question: "Why build a custom web app instead of using WordPress or Shopify?",
        answer: "Custom web applications provide complete ownership of your code, sub-second load times, infinite custom workflow capabilities, and zero security vulnerabilities associated with third-party plugin bloat."
      },
      {
        question: "How long does it take to develop a custom web application?",
        answer: "Standard web application MVPs typically take 4 to 8 weeks, while complex enterprise platforms span 10 to 16 weeks depending on third-party integrations and database complexity."
      }
    ]
  },
  {
    slug: "mobile-app-engineering",
    category: "dev",
    title: "Mobile Application Engineering",
    subtitle: "Cross-platform iOS and Android apps with native performance and instant API sync",
    shortDesc: "Single codebase cross-platform React Native and native mobile applications with offline-first synchronization and push notifications.",
    fullDesc: "Elevate your brand presence across iOS App Store and Google Play Store. We build performant React Native and native applications featuring smooth animations, offline-first data synchronization, and push notification engines.",
    heroImage: "/service-2.png",
    features: [
      "Single Codebase Cross-Platform Deployment (iOS & Android)",
      "Native Device Feature Integration (Biometrics, GPS, Camera, Bluetooth)",
      "Offline Storage & Real-Time Syncing Engines",
      "Automated App Store CI/CD & OTA Updates",
      "Intuitive Touch Gestures & Micro-animations",
      "Payment Gateway Integration (Apple Pay, Google Pay, Razorpay)"
    ],
    deliverables: [
      "iOS App Store & Google Play Store Submission Package",
      "React Native Cross-Platform Source Code",
      "Push Notification & Analytics Dashboard Setup",
      "App Security & Encryption Audit Certificate"
    ],
    architectureDetails: {
      heading: "Offline-First Mobile Architecture",
      description: "We utilize local SQLite/WatermelonDB storage engines that allow your mobile app to operate seamlessly without cellular connectivity, automatically syncing delta changes upon reconnection.",
      points: [
        "Local encrypted SQLite database storage",
        "Background data sync workers",
        "Native UI bridge optimization for 60fps rendering"
      ]
    },
    techStack: ["React Native", "Swift", "Kotlin", "Firebase", "GraphQL", "WatermelonDB"],
    faqs: [
      {
        question: "Will the mobile app work on both iOS and Android?",
        answer: "Yes! Using React Native, we deliver near-native performance across both Apple App Store and Google Play Store from a single maintainable codebase."
      }
    ]
  },
  {
    slug: "ai-agent-development",
    category: "ai",
    title: "AI Agent & Machine Learning Development",
    subtitle: "Autonomous AI agents, custom RAG models, and intelligent process automation engines",
    shortDesc: "Empower your organization with contextual AI agents, custom LLM fine-tuning, predictive analytics, and automated decision workflows.",
    fullDesc: "Artificial Intelligence is transforming business operations. We build autonomous AI agents capable of understanding context, automating complex customer support workflows, processing un-structured documents, and providing predictive intelligence.",
    heroImage: "/service-3.png",
    features: [
      "Custom LLM Fine-Tuning & Retrieval-Augmented Generation (RAG)",
      "Autonomous Conversational AI Agents & Chatbots",
      "Predictive Analytics & Automated Data Pipelines",
      "Document Parsing & Computer Vision Engines",
      "Vector Database Architecture (Pinecone / Qdrant)",
      "AI Workflow Automation & Multi-Agent Orchestration"
    ],
    deliverables: [
      "Production-Ready AI Agent Engine & API Endpoints",
      "Vector Indexing & Document Ingestion Pipeline",
      "Admin Control Panel & Prompt Guardrails Setup",
      "Model Accuracy & Latency Benchmark Report"
    ],
    architectureDetails: {
      heading: "RAG & Vector Retrieval Engine",
      description: "We connect Large Language Models to your private company data via vector embeddings, ensuring 100% data privacy and accurate responses without hallucinations.",
      points: [
        "Pinecone vector database for sub-100ms semantic lookup",
        "LangChain orchestration for multi-step agent reasoning",
        "Strict prompt guardrails to prevent data leaks"
      ]
    },
    techStack: ["Python", "PyTorch", "OpenAI APIs", "LangChain", "Pinecone", "Qdrant", "TensorFlow"],
    faqs: [
      {
        question: "Is our proprietary business data safe when training or using AI agents?",
        answer: "Absolutely. We build private RAG pipelines where your data remains encrypted in your private cloud infrastructure and is never sent to public LLM training datasets."
      }
    ]
  },
  {
    slug: "cloud-infrastructure-devops",
    category: "cloud",
    title: "Cloud Infrastructure & DevOps Engineering",
    subtitle: "Zero-downtime cloud deployments, automated CI/CD pipelines, and 24/7 server monitoring",
    shortDesc: "Fault-tolerant AWS, GCP, and Azure cloud infrastructure setup with Kubernetes orchestration, Terraform automation, and cybersecurity monitoring.",
    fullDesc: "Ensure maximum uptime and fault-tolerant infrastructure with our cloud engineering services. We manage AWS, GCP, and Azure environments, setup automated deployments, and protect your data with strict cybersecurity protocols.",
    heroImage: "/service-4.png",
    features: [
      "Automated Container Orchestration (Docker & Kubernetes)",
      "Infrastructure as Code (Terraform & AWS CloudFormation)",
      "Zero-Downtime Deployment CI/CD Pipelines",
      "24/7 Server Health, CPU, & Latency Monitoring",
      "Automated Disaster Recovery & Database Backups",
      "Web Application Firewall (WAF) & DDoS Protection"
    ],
    deliverables: [
      "Automated Terraform Infrastructure Scripts",
      "Kubernetes Deployment Manifests & Helm Charts",
      "Grafana & Prometheus Monitoring Dashboards",
      "Cloud Security Compliance & SLA Agreement"
    ],
    architectureDetails: {
      heading: "High-Availability Multi-Region Setup",
      description: "We build auto-scaling cluster groups across multiple availability zones to ensure your app automatically handles unexpected traffic spikes without dropping requests.",
      points: [
        "Kubernetes horizontal pod auto-scaling",
        "Cloudflare WAF & DDoS mitigation",
        "Automated hourly database point-in-time recovery"
      ]
    },
    techStack: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Nginx"],
    faqs: [
      {
        question: "Can you migrate our legacy servers to the cloud with zero downtime?",
        answer: "Yes, we execute blue-green and canary deployment strategies to migrate your databases and services seamlessly without interrupting live users."
      }
    ]
  },
  {
    slug: "technical-discovery-phase",
    category: "strategy",
    title: "Technical Discovery & Solution Architecture",
    subtitle: "In-depth technical scoping, architecture blueprints, DB schemas, and roadmap planning",
    shortDesc: "De-risk your investments with in-depth technical scoping, system architecture blueprints, DB schemas, and milestone roadmaps.",
    fullDesc: "Before writing code, our lead architects work with your leadership team to define requirements, map database schemas, evaluate technical trade-offs, and construct an actionable development roadmap.",
    heroImage: "/service-1.png",
    features: [
      "Requirement Engineering & Business Goal Mapping",
      "System Architecture & Database Schema Blueprint",
      "Tech Stack & Framework Trade-off Evaluation",
      "Interactive Wireframes & Scope Definition Document",
      "Milestone Timeline & Sprint Budget Estimation",
      "Third-Party API Integration Feasibility Audit"
    ],
    deliverables: [
      "Complete Solution Scoping Document",
      "Entity Relationship Diagram (ERD) & Schema Layout",
      "Figma Low-Fidelity Interactive Wireframes",
      "Development Timeline & Resource Schedule"
    ],
    architectureDetails: {
      heading: "Comprehensive Risk Mitigation Blueprint",
      description: "Our discovery phase identifies edge-case bottlenecks, security liabilities, and API limitations before development begins, saving up to 40% in rework costs.",
      points: [
        "Entity Relationship Diagrams (ERD)",
        "API Contract specification (OpenAPI)",
        "Resource allocation and cost forecasting"
      ]
    },
    techStack: ["Figma", "Mermaid.js", "Postman", "Swagger", "Jira"],
    faqs: [
      {
        question: "Why is a discovery phase necessary before starting software development?",
        answer: "Discovery phase eliminates ambiguity, locks down firm timeline estimates, prevents costly scope creep, and ensures technical alignment between your business and developers."
      }
    ]
  },
  {
    slug: "ui-ux-product-design",
    category: "strategy",
    title: "UI/UX Product Design & Prototyping",
    subtitle: "Data-driven UI/UX design that captures attention and elevates conversion rates",
    shortDesc: "User research, clickable prototypes, design systems, and modern visual design crafted to boost user engagement.",
    fullDesc: "Our designers combine user behavior insights with modern visual aesthetics, smooth micro-interactions, and clear visual hierarchies to craft products that users love.",
    heroImage: "/service-2.png",
    features: [
      "User Journey Mapping & Persona Research",
      "Clickable High-Fidelity Prototypes",
      "Design System & UI Component Library",
      "Accessibility (WCAG 2.1) Compliance",
      "Responsive Layouts (Desktop, Tablet, Mobile)",
      "Micro-animations & Interactive UX Micro-copy"
    ],
    deliverables: [
      "Figma Master Design File & Component Library",
      "Clickable Interactive Prototype Link",
      "Design System Tokens & CSS Variable Sheet",
      "Usability Testing & UX Feedback Summary"
    ],
    architectureDetails: {
      heading: "Design System & Token Architecture",
      description: "We build scalable design systems in Figma with standardized color tokens, spacing scales, and typography hierarchies that directly match frontend code components.",
      points: [
        "Figma Auto-Layout 5.0 components",
        "Light & dark mode design tokens",
        "Interactive component state variants"
      ]
    },
    techStack: ["Figma", "Adobe CC", "Framer", "Lottie"],
    faqs: [
      {
        question: "Do your designs work cleanly across all mobile screens and browsers?",
        answer: "Yes! Every layout is designed with mobile-first breakpoints and tested across desktop, tablet, and mobile displays."
      }
    ]
  },
  {
    slug: "enterprise-erp-systems",
    category: "enterprise",
    title: "Custom ERP & Enterprise Automation",
    subtitle: "Tailored enterprise resource planning systems, automated inventory, and reporting engines",
    shortDesc: "Replace fragmented tools with a custom unified ERP platform managing operations, inventory, finance, and client workflows.",
    fullDesc: "Off-the-shelf software often forces you to change your operations. Our custom ERP solutions are built specifically around your workflows, offering centralized data analytics, role-based dashboards, and automated invoicing.",
    heroImage: "/service-3.png",
    features: [
      "Unified Operational & Inventory Management",
      "Role-Based Executive & Manager Dashboards",
      "Automated Financial Invoicing & Reporting",
      "Supply Chain & Procurement Tracking Engines",
      "Custom Workflow Trigger Rules & Email Notifications",
      "Multi-Branch & Location Data Aggregation"
    ],
    deliverables: [
      "Custom ERP Core Web Platform & Mobile Portals",
      "Database Data Migration & Legacy System Sync",
      "Staff Training Guides & User Role Manuals",
      "Enterprise SLA & Technical Support"
    ],
    architectureDetails: {
      heading: "Modular Enterprise Core Architecture",
      description: "Our custom ERP platforms utilize modular domain-driven architecture, allowing you to add new business modules (e.g. HR, Payroll, Logistics) without rewriting existing code.",
      points: [
        "Domain-driven backend services",
        "Real-time WebSocket data updates",
        "Audit log tracking for every database mutation"
      ]
    },
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Docker", "Tailwind"],
    faqs: [
      {
        question: "Can custom ERP software integrate with our existing accounting software like Tally or QuickBooks?",
        answer: "Yes, we build secure custom API connectors to sync invoice data and financial ledgers bi-directionally with your existing software."
      }
    ]
  },
  {
    slug: "cybersecurity-qa-audits",
    category: "cloud",
    title: "Cybersecurity & Quality Assurance Audits",
    subtitle: "Automated test suites, vulnerability scans, penetration testing, and performance tuning",
    shortDesc: "Thorough security testing, penetration scans, automated regression suites, and Web Vitals optimization.",
    fullDesc: "Protect your reputation and customer data with comprehensive cybersecurity audits and quality assurance testing. We identify vulnerabilities before malicious hackers do.",
    heroImage: "/service-4.png",
    features: [
      "Automated End-to-End Regression Test Suites",
      "Vulnerability & Penetration Testing (OWASP Top 10)",
      "Core Web Vitals & Load Stress Testing",
      "Data Encryption & Compliance Audit (GDPR / ISO)",
      "Cross-Browser Layout & Mobile Usability Testing",
      "API Security & Token Auth Penetration Audit"
    ],
    deliverables: [
      "Comprehensive Security Vulnerability Audit Report",
      "Playwright / Cypress Automated Test Codebase",
      "Load Stress Test Results & Capacity Plan",
      "Security Patching & Remediation Code Fixes"
    ],
    architectureDetails: {
      heading: "Automated Testing & Security Pipeline",
      description: "We embed automated security scanners and regression test suites directly into your CI/CD pipeline, blocking any vulnerable code from reaching production.",
      points: [
        "SonarQube static code analysis",
        "OWASP ZAP automated vulnerability scans",
        "K6 load testing for 10,000+ concurrent requests"
      ]
    },
    techStack: ["Playwright", "Cypress", "OWASP ZAP", "SonarQube", "K6", "Postman"],
    faqs: [
      {
        question: "How often should our enterprise software undergo a security audit?",
        answer: "We recommend comprehensive security audits at least twice a year and automated vulnerability scans on every major production release."
      }
    ]
  }
];
