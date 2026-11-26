export const contentful = {
  title: "Contentful Content Manager Certification",
  category: "CMS",
  description:
    "Covers content models, entries and references, roles and permissions, workflows, Launch, live preview, tags, taxonomy and localization.",
  version: "1.0",
  generated: "2026-11-25",
  exam_info: {
    format: "Multiple choice and select-all-that-apply",
    time_minutes: 75,
    pass_mark_percent: 70,
  },
  schema: {
    type: "multiple_choice = exactly one correct option · select_all = select all that apply (every key in correct must be chosen, and nothing else)",
    correct: "array of option keys",
  },
  question_count: 512,
  modules: [
    {
      name: "1. Introduction to Contentful",
      question_count: 46,
    },
    {
      name: "2. Building blocks",
      question_count: 111,
    },
    {
      name: "3. Laying the foundation for smarter content operations",
      question_count: 122,
    },
    {
      name: "4. Optimizing content operations for scale",
      question_count: 137,
    },
    {
      name: "5. Advanced content management strategies",
      question_count: 66,
    },
    {
      name: "Mixed scenarios",
      question_count: 30,
    },
  ],
  questions: [
    {
      id: "M1-001",
      name: "m1-001",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question: "Which three editorial activities are content managers critical in?",
      choices: [
        {
          value: "A",
          text: "Design, branding and printing",
        },
        {
          value: "B",
          text: "Billing, subscriptions and invoicing",
        },
        {
          value: "C",
          text: "Coding, hosting and deployment",
        },
        {
          value: "D",
          text: "Content authoring, collaboration and governance",
        },
      ],
      correct: ["D"],
      explanation:
        "The course names authoring, collaboration and governance as the content manager's core editorial activities.",
    },
    {
      id: "M1-002",
      name: "m1-002",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "select_all",
      question: "Select all that apply: which are typical priorities of a content manager?",
      choices: [
        {
          value: "A",
          text: "Simplifying content creation",
        },
        {
          value: "B",
          text: "Managing the company's billing and subscription",
        },
        {
          value: "C",
          text: "Publishing content quickly",
        },
        {
          value: "D",
          text: "Keeping content fresh, accurate and aligned with brand voice",
        },
        {
          value: "E",
          text: "Writing the website's front-end code",
        },
        {
          value: "F",
          text: "Standardizing editorial workflows",
        },
      ],
      correct: ["A", "C", "D", "F"],
      explanation:
        "Content managers focus on simplifying creation, standardizing workflows, publishing fast and keeping content accurate and on-brand.",
    },
    {
      id: "M1-003",
      name: "m1-003",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question: "Who do content managers work alongside to shape the content model?",
      choices: [
        {
          value: "A",
          text: "Only external translators",
        },
        {
          value: "B",
          text: "Only the finance team",
        },
        {
          value: "C",
          text: "Software developers and content architects",
        },
        {
          value: "D",
          text: "Only end customers",
        },
      ],
      correct: ["C"],
      explanation:
        "Working alongside developers and content architects, content managers help shape the content model.",
    },
    {
      id: "M1-004",
      name: "m1-004",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex Rivera works with a content architect and developers to create reusable content and design templates. Which Contentful feature supports this job?",
      choices: [
        {
          value: "A",
          text: "Launch",
        },
        {
          value: "B",
          text: "Tags and Taxonomy",
        },
        {
          value: "C",
          text: "Saved views",
        },
        {
          value: "D",
          text: "Content model",
        },
      ],
      correct: ["D"],
      explanation: "Creating reusable content and design templates maps to the content model.",
    },
    {
      id: "M1-005",
      name: "m1-005",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex develops content classification and metadata management strategies to improve discovery. Which Contentful feature supports this job?",
      choices: [
        {
          value: "A",
          text: "Live preview",
        },
        {
          value: "B",
          text: "Versions",
        },
        {
          value: "C",
          text: "Content model",
        },
        {
          value: "D",
          text: "Tags and Taxonomy",
        },
      ],
      correct: ["D"],
      explanation: "Classification and metadata for faster, more accurate discovery maps to Tags and Taxonomy.",
    },
    {
      id: "M1-006",
      name: "m1-006",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex manages campaign support and improves team transparency. Which Contentful features support this job?",
      choices: [
        {
          value: "A",
          text: "Workflows, Live preview and Launch",
        },
        {
          value: "B",
          text: "Content model only",
        },
        {
          value: "C",
          text: "Tags and Taxonomy",
        },
        {
          value: "D",
          text: "Media library only",
        },
      ],
      correct: ["A"],
      explanation: "Campaign support and transparency map to Workflows, Live preview and Launch.",
    },
    {
      id: "M1-007",
      name: "m1-007",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex prioritizes governance, organization and quality assurance and reduces redundant content. Which Contentful area supports this?",
      choices: [
        {
          value: "A",
          text: "Governance and user management (roles & permissions)",
        },
        {
          value: "B",
          text: "Content authoring tools",
        },
        {
          value: "C",
          text: "Launch",
        },
        {
          value: "D",
          text: "Creating entries",
        },
      ],
      correct: ["A"],
      explanation: "Governance and QA map to governance and user management.",
    },
    {
      id: "M1-008",
      name: "m1-008",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex implements SEO strategies and reviews analytics. Which Contentful feature does the course map this to?",
      choices: [
        {
          value: "A",
          text: "Creating entries",
        },
        {
          value: "B",
          text: "Content model",
        },
        {
          value: "C",
          text: "Tags and Taxonomy",
        },
        {
          value: "D",
          text: "Workflows",
        },
      ],
      correct: ["A"],
      explanation: "SEO work maps to creating entries (SEO fields live in entries).",
    },
    {
      id: "M1-009",
      name: "m1-009",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Who is a content manager?",
      type: "multiple_choice",
      question:
        "Alex collaborates with copywriters and a Translation Management Service to publish content for the U.S., Mexico and Germany. Which Contentful feature supports this?",
      choices: [
        {
          value: "A",
          text: "Saved views",
        },
        {
          value: "B",
          text: "Governance and user management",
        },
        {
          value: "C",
          text: "Launch",
        },
        {
          value: "D",
          text: "Content authoring tools",
        },
      ],
      correct: ["D"],
      explanation: "Collaborating with copywriters and a TMS maps to content authoring tools.",
    },
    {
      id: "M1-010",
      name: "m1-010",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "select_all",
      question: "Select all that apply: which roles does a content manager typically work with?",
      choices: [
        {
          value: "A",
          text: "Payroll accountants",
        },
        {
          value: "B",
          text: "Designers",
        },
        {
          value: "C",
          text: "Authors",
        },
        {
          value: "D",
          text: "Editors",
        },
        {
          value: "E",
          text: "Software developers",
        },
        {
          value: "F",
          text: "Content architects",
        },
      ],
      correct: ["B", "C", "D", "E", "F"],
      explanation: "The course lists content architects, authors, editors, designers and software developers.",
    },
    {
      id: "M1-011",
      name: "m1-011",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "multiple_choice",
      question:
        "In a small company, one person acts as author, editor and content manager. What does Contentful say about this?",
      choices: [
        {
          value: "A",
          text: "It's normal; a strong content model and publishing process now help you scale later",
        },
        {
          value: "B",
          text: "Contentful can only be used by teams of 5 or more",
        },
        {
          value: "C",
          text: "You must upgrade to Premium first",
        },
        {
          value: "D",
          text: "It's not allowed; each role needs a separate user",
        },
      ],
      correct: ["A"],
      explanation: "Every company is different; one person may handle multiple responsibilities, and that is normal.",
    },
    {
      id: "M1-012",
      name: "m1-012",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "multiple_choice",
      question: "Which role designs the structure of content (which content types and fields exist)?",
      choices: [
        {
          value: "A",
          text: "Freelancer",
        },
        {
          value: "B",
          text: "Translator",
        },
        {
          value: "C",
          text: "Designer",
        },
        {
          value: "D",
          text: "Content architect",
        },
      ],
      correct: ["D"],
      explanation: "Content architects design the content model structure.",
    },
    {
      id: "M1-013",
      name: "m1-013",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "multiple_choice",
      question: "What type of platform is Contentful?",
      choices: [
        {
          value: "A",
          text: "A digital experience platform (DXP)",
        },
        {
          value: "B",
          text: "An enterprise resource planning (ERP) system",
        },
        {
          value: "C",
          text: "A traditional CMS",
        },
        {
          value: "D",
          text: "A customer relationship management (CRM) system",
        },
      ],
      correct: ["A"],
      explanation: "Contentful is not a traditional CMS; it is a DXP.",
    },
    {
      id: "M1-014",
      name: "m1-014",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "multiple_choice",
      question: "What is a traditional CMS typically designed for?",
      choices: [
        {
          value: "A",
          text: "Storing customer data",
        },
        {
          value: "B",
          text: "Managing product prices and stock",
        },
        {
          value: "C",
          text: "Delivering structured content to many channels",
        },
        {
          value: "D",
          text: "Managing content for a single channel, like a website or app",
        },
      ],
      correct: ["D"],
      explanation: "A traditional CMS manages content typically for a single channel.",
    },
    {
      id: "M1-015",
      name: "m1-015",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "multiple_choice",
      question: "What does a headless CMS do differently from a traditional CMS?",
      choices: [
        {
          value: "A",
          text: "It stores content inside the website's HTML",
        },
        {
          value: "B",
          text: "It only works offline",
        },
        {
          value: "C",
          text: "It removes the need for content types",
        },
        {
          value: "D",
          text: "It decouples content from presentation, so content can be delivered to multiple channels",
        },
      ],
      correct: ["D"],
      explanation: "Headless CMSes separate how content is created/managed from how it is delivered and displayed.",
    },
    {
      id: "M1-016",
      name: "m1-016",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "select_all",
      question: "Select all that apply: in a DXP, digital experiences are…",
      choices: [
        {
          value: "A",
          text: "Structured",
        },
        {
          value: "B",
          text: "Stored as unstructured page blobs",
        },
        {
          value: "C",
          text: "Easily machine-readable",
        },
        {
          value: "D",
          text: "Extensible (integrate with various tools)",
        },
        {
          value: "E",
          text: "Limited to one website",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "DXPs take headless further: structured, machine-readable and extensible.",
    },
    {
      id: "M1-017",
      name: "m1-017",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "multiple_choice",
      question: "Put these in order from least to most capable for multi-channel digital experiences.",
      choices: [
        {
          value: "A",
          text: "DXP → Headless CMS → Traditional CMS",
        },
        {
          value: "B",
          text: "Traditional CMS → DXP → Headless CMS",
        },
        {
          value: "C",
          text: "Headless CMS → Traditional CMS → DXP",
        },
        {
          value: "D",
          text: "Traditional CMS → Headless CMS → DXP",
        },
      ],
      correct: ["D"],
      explanation:
        "Each step goes further: CMS (one channel) → headless (multi-channel) → DXP (structured, extensible, scale faster).",
    },
    {
      id: "M1-018",
      name: "m1-018",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "What is a digital experience platform?",
      type: "multiple_choice",
      question:
        "A company wants the same product description on its website, mobile app and in-store screens. Which option is the poorest fit?",
      choices: [
        {
          value: "A",
          text: "Contentful with multiple channels",
        },
        {
          value: "B",
          text: "A DXP like Contentful",
        },
        {
          value: "C",
          text: "A traditional CMS",
        },
        {
          value: "D",
          text: "A headless CMS",
        },
      ],
      correct: ["C"],
      explanation: "A traditional CMS is designed for a single channel.",
    },
    {
      id: "M1-019",
      name: "m1-019",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question: "In Contentful's architecture, what is the back-end?",
      choices: [
        {
          value: "A",
          text: "The mobile app's design",
        },
        {
          value: "B",
          text: "The platform that organizes and stores content (Contentful)",
        },
        {
          value: "C",
          text: "The website visitors see",
        },
        {
          value: "D",
          text: "The visitor's web browser",
        },
      ],
      correct: ["B"],
      explanation:
        "Back-end = the platform that organizes and stores content; front-end = displaying content to users.",
    },
    {
      id: "M1-020",
      name: "m1-020",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question: "What is the main benefit of separating the front-end from the back-end?",
      choices: [
        {
          value: "A",
          text: "Developers no longer need to build websites",
        },
        {
          value: "B",
          text: "Content can only be shown on one website",
        },
        {
          value: "C",
          text: "The same content can be managed once and distributed to multiple channels and platforms",
        },
        {
          value: "D",
          text: "Content no longer needs a content model",
        },
      ],
      correct: ["C"],
      explanation: "Separation lets you easily manage and distribute content to many channels.",
    },
    {
      id: "M1-021",
      name: "m1-021",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "select_all",
      question: "Select all that apply: which channels does the course list as destinations for Contentful content?",
      choices: [
        {
          value: "A",
          text: "Websites",
        },
        {
          value: "B",
          text: "Mobile apps",
        },
        {
          value: "C",
          text: "Digital signage",
        },
        {
          value: "D",
          text: "Audio guides",
        },
      ],
      correct: ["A", "B", "C", "D"],
      explanation: "The course lists websites, mobile apps, digital signage and audio guides.",
    },
    {
      id: "M1-022",
      name: "m1-022",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question: "Besides separating front-end and back-end, what framework does Contentful provide?",
      choices: [
        {
          value: "A",
          text: "A framework for organizing and defining relationships between types of content",
        },
        {
          value: "B",
          text: "A framework for writing CSS",
        },
        {
          value: "C",
          text: "A framework for hosting videos",
        },
        {
          value: "D",
          text: "A framework for billing customers",
        },
      ],
      correct: ["A"],
      explanation:
        "Contentful provides a framework for organizing content types and their relationships (the content model).",
    },
    {
      id: "M1-023",
      name: "m1-023",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question: "Why should a content manager understand front-end/back-end concepts?",
      choices: [
        {
          value: "A",
          text: "Understanding the technical backbone helps you create, edit and manage content more efficiently",
        },
        {
          value: "B",
          text: "Because content managers must write front-end code",
        },
        {
          value: "C",
          text: "Because the back-end is managed by content managers only",
        },
        {
          value: "D",
          text: "Because the exam requires coding",
        },
      ],
      correct: ["A"],
      explanation: "The course says understanding the high-level backbone helps you work more efficiently.",
    },
    {
      id: "M1-024",
      name: "m1-024",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question: "In the legacy CMS vs Contentful diagram, what does PIM stand for?",
      choices: [
        {
          value: "A",
          text: "Page index metadata",
        },
        {
          value: "B",
          text: "Product information management",
        },
        {
          value: "C",
          text: "Personal information manager",
        },
        {
          value: "D",
          text: "Publishing integration module",
        },
      ],
      correct: ["B"],
      explanation: "PIM = product information management (prices, sizes, specs).",
    },
    {
      id: "M1-025",
      name: "m1-025",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Separate the front-end from the back-end",
      type: "multiple_choice",
      question:
        "In the legacy CMS vs Contentful diagram, which acronym refers to customer data systems such as Salesforce?",
      choices: [
        {
          value: "A",
          text: "PIM",
        },
        {
          value: "B",
          text: "CRM",
        },
        {
          value: "C",
          text: "DAM",
        },
        {
          value: "D",
          text: "ERP",
        },
      ],
      correct: ["B"],
      explanation: "CRM = customer relationship management.",
    },
    {
      id: "M1-026",
      name: "m1-026",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "select_all",
      question: "Select all that apply: which are benefits of using Contentful for content managers?",
      choices: [
        {
          value: "A",
          text: "Developers must approve every content change",
        },
        {
          value: "B",
          text: "Content moderation",
        },
        {
          value: "C",
          text: "Independence",
        },
        {
          value: "D",
          text: "Version control",
        },
        {
          value: "E",
          text: "Flexible localization",
        },
        {
          value: "F",
          text: "Customizable",
        },
        {
          value: "G",
          text: "Reusable content",
        },
      ],
      correct: ["B", "C", "D", "E", "F", "G"],
      explanation:
        "The six benefits: Reusable, Customizable, Independence, Version control, Flexible localization, Content moderation.",
    },
    {
      id: "M1-027",
      name: "m1-027",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question:
        "You update a tagline once and it changes on the website, app and emails without copy-pasting. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Customizable",
        },
        {
          value: "B",
          text: "Independence",
        },
        {
          value: "C",
          text: "Reusable content",
        },
        {
          value: "D",
          text: "Content moderation",
        },
      ],
      correct: ["C"],
      explanation: "Reusable content: create, store and update in one place and it changes everywhere.",
    },
    {
      id: "M1-028",
      name: "m1-028",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question: "A marketer adds or changes content without having to bug the development team. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Independence",
        },
        {
          value: "B",
          text: "Version control",
        },
        {
          value: "C",
          text: "Reusable content",
        },
        {
          value: "D",
          text: "Customizable",
        },
      ],
      correct: ["A"],
      explanation: "Independence = add or change content without bugging developers.",
    },
    {
      id: "M1-029",
      name: "m1-029",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question: "You set up custom widgets that integrate with tools you already use. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Independence",
        },
        {
          value: "B",
          text: "Customizable",
        },
        {
          value: "C",
          text: "Content moderation",
        },
        {
          value: "D",
          text: "Flexible localization",
        },
      ],
      correct: ["B"],
      explanation: "Customizable = tailor your experience with custom widgets integrating existing tools.",
    },
    {
      id: "M1-030",
      name: "m1-030",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question: "You see earlier published versions of content and roll back instantly. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Version control",
        },
        {
          value: "B",
          text: "Independence",
        },
        {
          value: "C",
          text: "Content moderation",
        },
        {
          value: "D",
          text: "Reusable content",
        },
      ],
      correct: ["A"],
      explanation: "Version control = see earlier published versions and roll back instantly.",
    },
    {
      id: "M1-031",
      name: "m1-031",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question: "You manage country-specific or audience-specific text and images. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Reusable content",
        },
        {
          value: "B",
          text: "Version control",
        },
        {
          value: "C",
          text: "Customizable",
        },
        {
          value: "D",
          text: "Flexible localization",
        },
      ],
      correct: ["D"],
      explanation: "Flexible localization = country/audience-specific text and images.",
    },
    {
      id: "M1-032",
      name: "m1-032",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Benefits of using Contentful",
      type: "multiple_choice",
      question: "You customize workflow and approval processes with roles & permissions. Which benefit is this?",
      choices: [
        {
          value: "A",
          text: "Flexible localization",
        },
        {
          value: "B",
          text: "Independence",
        },
        {
          value: "C",
          text: "Content moderation",
        },
        {
          value: "D",
          text: "Reusable content",
        },
      ],
      correct: ["C"],
      explanation: "Content moderation = customize workflow and approvals with roles & permissions.",
    },
    {
      id: "M1-033",
      name: "m1-033",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Where you'll be working",
      type: "multiple_choice",
      question: "What are the two main applications a content manager works in?",
      choices: [
        {
          value: "A",
          text: "The Contentful Platform and Excel",
        },
        {
          value: "B",
          text: "Launch and Slack",
        },
        {
          value: "C",
          text: "The Contentful Platform (web app) and Launch",
        },
        {
          value: "D",
          text: "Studio and Jira",
        },
      ],
      correct: ["C"],
      explanation: "Content managers mostly work in the Contentful Platform and Launch.",
    },
    {
      id: "M1-034",
      name: "m1-034",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Where you'll be working",
      type: "multiple_choice",
      question: "Where will a content manager probably spend most of their time?",
      choices: [
        {
          value: "A",
          text: "The organization billing page",
        },
        {
          value: "B",
          text: "The Contentful Platform",
        },
        {
          value: "C",
          text: "Launch",
        },
        {
          value: "D",
          text: "The developer CLI",
        },
      ],
      correct: ["B"],
      explanation: "The Platform is where you'll probably work most of the time.",
    },
    {
      id: "M1-035",
      name: "m1-035",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Where you'll be working",
      type: "multiple_choice",
      question: "What is Launch used for?",
      choices: [
        {
          value: "A",
          text: "Managing, scheduling and tracking the bulk publishing of groups of content or individual pieces",
        },
        {
          value: "B",
          text: "Managing billing and invoices",
        },
        {
          value: "C",
          text: "Writing front-end code",
        },
        {
          value: "D",
          text: "Designing content types",
        },
      ],
      correct: ["A"],
      explanation: "Launch = manage, schedule and track bulk publishing of groups or individual pieces.",
    },
    {
      id: "M1-036",
      name: "m1-036",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Where you'll be working",
      type: "multiple_choice",
      question: "Which plans include access to Launch?",
      choices: [
        {
          value: "A",
          text: "Premium only",
        },
        {
          value: "B",
          text: "Lite and Premium",
        },
        {
          value: "C",
          text: "Free and Lite",
        },
        {
          value: "D",
          text: "Free only",
        },
      ],
      correct: ["B"],
      explanation: "Access to Launch is included in Lite and Premium plans.",
    },
    {
      id: "M1-037",
      name: "m1-037",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Where you'll be working",
      type: "multiple_choice",
      question: "Which statement about what Launch can publish is correct?",
      choices: [
        {
          value: "A",
          text: "Launch can only handle single entries",
        },
        {
          value: "B",
          text: "Launch can only handle groups of content",
        },
        {
          value: "C",
          text: "Launch can only handle assets",
        },
        {
          value: "D",
          text: "Launch can handle groups of content or individual pieces",
        },
      ],
      correct: ["D"],
      explanation: "Launch handles groups of content or individual pieces.",
    },
    {
      id: "M1-038",
      name: "m1-038",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "multiple_choice",
      question: "What is the top-level entity in Contentful's structural hierarchy?",
      choices: [
        {
          value: "A",
          text: "The space",
        },
        {
          value: "B",
          text: "The content type",
        },
        {
          value: "C",
          text: "The environment",
        },
        {
          value: "D",
          text: "The organization",
        },
      ],
      correct: ["D"],
      explanation: "Organizations are the top-level entity.",
    },
    {
      id: "M1-039",
      name: "m1-039",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "select_all",
      question: "Select all that apply: what does an organization consist of?",
      choices: [
        {
          value: "A",
          text: "Entries directly",
        },
        {
          value: "B",
          text: "Content types directly",
        },
        {
          value: "C",
          text: "A subscription plan",
        },
        {
          value: "D",
          text: "Spaces",
        },
        {
          value: "E",
          text: "Users",
        },
      ],
      correct: ["C", "D", "E"],
      explanation: "Organizations consist of spaces, users and a subscription plan.",
    },
    {
      id: "M1-040",
      name: "m1-040",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "multiple_choice",
      question: "What is a space short for, and what is it?",
      choices: [
        {
          value: "A",
          text: "Workspace: where all content for one project is created within an organization",
        },
        {
          value: "B",
          text: "Web space: the hosting for your website",
        },
        {
          value: "C",
          text: "Space role: a permission set",
        },
        {
          value: "D",
          text: "Storage space: your file quota",
        },
      ],
      correct: ["A"],
      explanation: "Space is short for workspace, a place for all content related to one project.",
    },
    {
      id: "M1-041",
      name: "m1-041",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "select_all",
      question: "Select all that apply: what does each space have of its own?",
      choices: [
        {
          value: "A",
          text: "Assets",
        },
        {
          value: "B",
          text: "Entries",
        },
        {
          value: "C",
          text: "A subscription plan",
        },
        {
          value: "D",
          text: "A content model",
        },
        {
          value: "E",
          text: "Content types",
        },
      ],
      correct: ["A", "B", "D", "E"],
      explanation:
        "Each space has its own content model, content types, entries and assets; the plan belongs to the organization.",
    },
    {
      id: "M1-042",
      name: "m1-042",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "multiple_choice",
      question: "Which statement about content and spaces is correct?",
      choices: [
        {
          value: "A",
          text: "Spaces can't contain assets",
        },
        {
          value: "B",
          text: "Content can be shared across spaces",
        },
        {
          value: "C",
          text: "Each organization can only have one space",
        },
        {
          value: "D",
          text: "Content can never leave its space",
        },
      ],
      correct: ["B"],
      explanation: "The course states content can be shared across spaces too.",
    },
    {
      id: "M1-043",
      name: "m1-043",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Core Contentful concepts",
      type: "multiple_choice",
      question: "What can content authors and editors do in the Contentful Platform after logging in?",
      choices: [
        {
          value: "A",
          text: "Only view published pages",
        },
        {
          value: "B",
          text: "Add, edit, manage and publish content as entries and assets",
        },
        {
          value: "C",
          text: "Only manage billing",
        },
        {
          value: "D",
          text: "Only write code",
        },
      ],
      correct: ["B"],
      explanation: "The Platform is where authors/editors add, edit, manage and publish entries and assets.",
    },
    {
      id: "M1-044",
      name: "m1-044",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "multiple_choice",
      question: "Which role reviews, corrects and approves content before it's published?",
      choices: [
        {
          value: "A",
          text: "Content architect",
        },
        {
          value: "B",
          text: "Designer",
        },
        {
          value: "C",
          text: "Editor",
        },
        {
          value: "D",
          text: "Software developer",
        },
      ],
      correct: ["C"],
      explanation: "Editors review and approve content before publishing.",
    },
    {
      id: "M1-045",
      name: "m1-045",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "multiple_choice",
      question: "Which role builds the website or app and connects it to Contentful via APIs?",
      choices: [
        {
          value: "A",
          text: "Editor",
        },
        {
          value: "B",
          text: "Translator",
        },
        {
          value: "C",
          text: "Software developer",
        },
        {
          value: "D",
          text: "Author",
        },
      ],
      correct: ["C"],
      explanation: "Developers build the front-end and connect it to Contentful.",
    },
    {
      id: "M1-046",
      name: "m1-046",
      module: "1. Introduction to Contentful",
      section: "Introduction to Contentful",
      lesson: "Using Contentful with your team",
      type: "multiple_choice",
      question:
        "Why does the course recommend building a strong content model and publishing process early, even in a small team?",
      choices: [
        {
          value: "A",
          text: "It lowers the subscription price",
        },
        {
          value: "B",
          text: "It helps you scale successfully in the future",
        },
        {
          value: "C",
          text: "It's required to log in",
        },
        {
          value: "D",
          text: "It removes the need for editors",
        },
      ],
      correct: ["B"],
      explanation: "A strong model and process now help you scale later.",
    },
    {
      id: "M2-001",
      name: "m2-001",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question:
        "In a legacy CMS, a manager asks for a simple branding change that appears on hundreds of pages. What's the typical problem?",
      choices: [
        {
          value: "A",
          text: "Branding can't be changed at all",
        },
        {
          value: "B",
          text: "Hundreds of pages must be updated manually by copying and pasting",
        },
        {
          value: "C",
          text: "Only developers can view the pages",
        },
        {
          value: "D",
          text: "The CMS automatically updates every page",
        },
      ],
      correct: ["B"],
      explanation: "Legacy CMSes rely on editing pages and copy-pasting, so a small change means many manual updates.",
    },
    {
      id: "M2-002",
      name: "m2-002",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question: "When Contentful talks about structured content, what is it talking about?",
      choices: [
        {
          value: "A",
          text: "Spreadsheet imports",
        },
        {
          value: "B",
          text: "Image compression",
        },
        {
          value: "C",
          text: "Page templates in HTML",
        },
        {
          value: "D",
          text: "Content modeling",
        },
      ],
      correct: ["D"],
      explanation: "Structured content = content modeling.",
    },
    {
      id: "M2-003",
      name: "m2-003",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question: "What does a content model define?",
      choices: [
        {
          value: "A",
          text: "The hosting servers of your website",
        },
        {
          value: "B",
          text: "The users and billing of your organization",
        },
        {
          value: "C",
          text: "The colours and fonts of your website",
        },
        {
          value: "D",
          text: "The structure and organization of your content in a space",
        },
      ],
      correct: ["D"],
      explanation: "A content model defines the structure and organization of content in a space.",
    },
    {
      id: "M2-004",
      name: "m2-004",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "select_all",
      question: "Select all that apply: setting up a content model ensures…",
      choices: [
        {
          value: "A",
          text: "Faster web hosting",
        },
        {
          value: "B",
          text: "Reusability",
        },
        {
          value: "C",
          text: "Effective content management",
        },
        {
          value: "D",
          text: "Lower subscription prices",
        },
        {
          value: "E",
          text: "Consistency",
        },
      ],
      correct: ["B", "C", "E"],
      explanation: "A content model ensures consistency, reusability and effective content management.",
    },
    {
      id: "M2-005",
      name: "m2-005",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question: "What is a content model made up of?",
      choices: [
        {
          value: "A",
          text: "The total of all content types within a space",
        },
        {
          value: "B",
          text: "All entries across the organization",
        },
        {
          value: "C",
          text: "All assets in the media library",
        },
        {
          value: "D",
          text: "All users in a space",
        },
      ],
      correct: ["A"],
      explanation: "A content model is the total of all content types in a space, each a building block.",
    },
    {
      id: "M2-006",
      name: "m2-006",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question: "How are content types connected to each other in a content model?",
      choices: [
        {
          value: "A",
          text: "Through comments",
        },
        {
          value: "B",
          text: "Through references",
        },
        {
          value: "C",
          text: "Through tags only",
        },
        {
          value: "D",
          text: "They can't be connected",
        },
      ],
      correct: ["B"],
      explanation: "Content types can be linked to each other through references.",
    },
    {
      id: "M2-007",
      name: "m2-007",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content models",
      type: "multiple_choice",
      question: "In the content model analogy, each content type is a…",
      choices: [
        {
          value: "A",
          text: "User role",
        },
        {
          value: "B",
          text: "Building block of the content model",
        },
        {
          value: "C",
          text: "Published web page",
        },
        {
          value: "D",
          text: "Environment",
        },
      ],
      correct: ["B"],
      explanation: "Each content type is a building block of the content model.",
    },
    {
      id: "M2-008",
      name: "m2-008",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "What are the two types of content models the course compares?",
      choices: [
        {
          value: "A",
          text: "Draft and published",
        },
        {
          value: "B",
          text: "Unstructured and well-structured",
        },
        {
          value: "C",
          text: "Public and private",
        },
        {
          value: "D",
          text: "Static and dynamic",
        },
      ],
      correct: ["B"],
      explanation: "The lesson distinguishes unstructured and well-structured content models.",
    },
    {
      id: "M2-009",
      name: "m2-009",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "Which statement about content models is correct?",
      choices: [
        {
          value: "A",
          text: "Having a content model does not automatically mean your content is structured",
        },
        {
          value: "B",
          text: "Any content model is automatically well-structured",
        },
        {
          value: "C",
          text: "A content model always has exactly one content type",
        },
        {
          value: "D",
          text: "A content model can't contain references",
        },
      ],
      correct: ["A"],
      explanation: "Having a content model does not automatically mean having structure.",
    },
    {
      id: "M2-010",
      name: "m2-010",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question:
        "An Article content type has only one content type, all information in one field, and no defined relationships. What kind of model is this?",
      choices: [
        {
          value: "A",
          text: "Well-structured",
        },
        {
          value: "B",
          text: "Unstructured",
        },
        {
          value: "C",
          text: "Hierarchical",
        },
        {
          value: "D",
          text: "Localized",
        },
      ],
      correct: ["B"],
      explanation: "One content type, one field and no relationships = unstructured.",
    },
    {
      id: "M2-011",
      name: "m2-011",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "With an unstructured model, how would you reuse an article's author info in another article?",
      choices: [
        {
          value: "A",
          text: "Use the environment alias",
        },
        {
          value: "B",
          text: "Link the Author entry with a reference",
        },
        {
          value: "C",
          text: "Use a saved view",
        },
        {
          value: "D",
          text: "Copy and paste it",
        },
      ],
      correct: ["D"],
      explanation: "In an unstructured model, the only option is copy and paste.",
    },
    {
      id: "M2-012",
      name: "m2-012",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "select_all",
      question: "Select all that apply: what defines a well-structured content model?",
      choices: [
        {
          value: "A",
          text: "All information in one field",
        },
        {
          value: "B",
          text: "One large content type with many fields",
        },
        {
          value: "C",
          text: "Content types linked to one another",
        },
        {
          value: "D",
          text: "Distinct content types",
        },
        {
          value: "E",
          text: "Well-defined fields",
        },
      ],
      correct: ["C", "D", "E"],
      explanation: "Well-structured = well-defined fields + distinct content types that are linked.",
    },
    {
      id: "M2-013",
      name: "m2-013",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "In the well-structured article example, which content types is the article split into?",
      choices: [
        {
          value: "A",
          text: "Article only",
        },
        {
          value: "B",
          text: "Blog, Category and Tag",
        },
        {
          value: "C",
          text: "Page, Section and Footer",
        },
        {
          value: "D",
          text: "Article, Author and Image",
        },
      ],
      correct: ["D"],
      explanation: "The article is divided into three content types: Article, Author and Image.",
    },
    {
      id: "M2-014",
      name: "m2-014",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "What does CORE stand for?",
      choices: [
        {
          value: "A",
          text: "Content Organized, Reviewed, Edited",
        },
        {
          value: "B",
          text: "Create Once, Reuse Everywhere",
        },
        {
          value: "C",
          text: "Central Online Repository Engine",
        },
        {
          value: "D",
          text: "Copy Once, Republish Everywhere",
        },
      ],
      correct: ["B"],
      explanation: "As a content manager, you aim to Create Once, Reuse Everywhere.",
    },
    {
      id: "M2-015",
      name: "m2-015",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "A well-structured content model",
      type: "multiple_choice",
      question: "Which model does Contentful recommend?",
      choices: [
        {
          value: "A",
          text: "Unstructured",
        },
        {
          value: "B",
          text: "Well-structured",
        },
        {
          value: "C",
          text: "Either; there's no difference",
        },
        {
          value: "D",
          text: "Whichever has fewer content types",
        },
      ],
      correct: ["B"],
      explanation: "When using Contentful, a well-structured model is recommended.",
    },
    {
      id: "M2-016",
      name: "m2-016",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "What is a content model, in Contentful's vocabulary?",
      choices: [
        {
          value: "A",
          text: "A property of a content type",
        },
        {
          value: "B",
          text: "The overall architecture of your content: a collection of content types",
        },
        {
          value: "C",
          text: "An uploaded media file",
        },
        {
          value: "D",
          text: "A single piece of content",
        },
      ],
      correct: ["B"],
      explanation: "A content model is the overall architecture, i.e. a collection of content types.",
    },
    {
      id: "M2-017",
      name: "m2-017",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "What is a content type?",
      choices: [
        {
          value: "A",
          text: "A user role",
        },
        {
          value: "B",
          text: "An uploaded file",
        },
        {
          value: "C",
          text: "The content definition, made up of fields",
        },
        {
          value: "D",
          text: "An instance of content",
        },
      ],
      correct: ["C"],
      explanation: "A content type is the content definition and is made up of fields.",
    },
    {
      id: "M2-018",
      name: "m2-018",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "Who typically designs content types and decides which fields and data types they have?",
      choices: [
        {
          value: "A",
          text: "The development team",
        },
        {
          value: "B",
          text: "Website visitors",
        },
        {
          value: "C",
          text: "Content authors",
        },
        {
          value: "D",
          text: "The billing owner",
        },
      ],
      correct: ["A"],
      explanation: "Your development team designs content types and decides fields and data types.",
    },
    {
      id: "M2-019",
      name: "m2-019",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "What is a field?",
      choices: [
        {
          value: "A",
          text: "An uploaded media file",
        },
        {
          value: "B",
          text: "A collection of content types",
        },
        {
          value: "C",
          text: "A property or characteristic that makes up a content type",
        },
        {
          value: "D",
          text: "A published page",
        },
      ],
      correct: ["C"],
      explanation: "A field represents properties or characteristics that make up a content type.",
    },
    {
      id: "M2-020",
      name: "m2-020",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "select_all",
      question: "Select all that apply: which are valid field data types in Contentful?",
      choices: [
        {
          value: "A",
          text: "Text",
        },
        {
          value: "B",
          text: "Boolean",
        },
        {
          value: "C",
          text: "Rich text",
        },
        {
          value: "D",
          text: "Video player",
        },
        {
          value: "E",
          text: "References",
        },
        {
          value: "F",
          text: "Date",
        },
        {
          value: "G",
          text: "JSON object",
        },
        {
          value: "H",
          text: "Spreadsheet",
        },
        {
          value: "I",
          text: "Media",
        },
        {
          value: "J",
          text: "Number",
        },
        {
          value: "K",
          text: "Location",
        },
      ],
      correct: ["A", "B", "C", "E", "F", "G", "I", "J", "K"],
      explanation:
        "The 9 data types: text, rich text, number, date, location, media, boolean, JSON object and references.",
    },
    {
      id: "M2-021",
      name: "m2-021",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "What is an entry?",
      choices: [
        {
          value: "A",
          text: "A piece of content based on a content type (an instance of it)",
        },
        {
          value: "B",
          text: "A media file",
        },
        {
          value: "C",
          text: "A space setting",
        },
        {
          value: "D",
          text: "The definition of a content type",
        },
      ],
      correct: ["A"],
      explanation: "An entry is a piece of content based on a content type, like an instance.",
    },
    {
      id: "M2-022",
      name: "m2-022",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "How many entries can you create from a single content type?",
      choices: [
        {
          value: "A",
          text: "At most 10",
        },
        {
          value: "B",
          text: "Exactly one",
        },
        {
          value: "C",
          text: "Many: even hundreds of thousands",
        },
        {
          value: "D",
          text: "At most 100",
        },
      ],
      correct: ["C"],
      explanation: "You might have hundreds of thousands of entries based on one content type.",
    },
    {
      id: "M2-023",
      name: "m2-023",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "What is an asset?",
      choices: [
        {
          value: "A",
          text: "Any entry with a title field",
        },
        {
          value: "B",
          text: "A content type for images",
        },
        {
          value: "C",
          text: "A saved view",
        },
        {
          value: "D",
          text: "Any media file uploaded to Contentful, such as images, video, audio or PDFs",
        },
      ],
      correct: ["D"],
      explanation: "An asset is any media file uploaded to Contentful.",
    },
    {
      id: "M2-024",
      name: "m2-024",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "Which field type lets content authors link to uploaded assets?",
      choices: [
        {
          value: "A",
          text: "Boolean",
        },
        {
          value: "B",
          text: "Reference",
        },
        {
          value: "C",
          text: "JSON object",
        },
        {
          value: "D",
          text: "Media",
        },
      ],
      correct: ["D"],
      explanation: "Content types can include media fields that link to uploaded assets.",
    },
    {
      id: "M2-025",
      name: "m2-025",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "A field links to another entry (e.g. an Author). Which field type is this?",
      choices: [
        {
          value: "A",
          text: "Number",
        },
        {
          value: "B",
          text: "Reference",
        },
        {
          value: "C",
          text: "Media",
        },
        {
          value: "D",
          text: "Location",
        },
      ],
      correct: ["B"],
      explanation: "References link to other entries; media links to assets.",
    },
    {
      id: "M2-026",
      name: "m2-026",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "A content type has a 'Featured?' yes/no field. Which data type fits best?",
      choices: [
        {
          value: "A",
          text: "JSON object",
        },
        {
          value: "B",
          text: "Location",
        },
        {
          value: "C",
          text: "Text",
        },
        {
          value: "D",
          text: "Boolean",
        },
      ],
      correct: ["D"],
      explanation: "Boolean holds yes/no values.",
    },
    {
      id: "M2-027",
      name: "m2-027",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "A store-finder needs map coordinates for each store. Which data type fits best?",
      choices: [
        {
          value: "A",
          text: "Number",
        },
        {
          value: "B",
          text: "Location",
        },
        {
          value: "C",
          text: "Date",
        },
        {
          value: "D",
          text: "Rich text",
        },
      ],
      correct: ["B"],
      explanation: "Location holds map coordinates.",
    },
    {
      id: "M2-028",
      name: "m2-028",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "Where do you create and view content that will be published on multiple channels?",
      choices: [
        {
          value: "A",
          text: "The developer's code editor",
        },
        {
          value: "B",
          text: "The organization billing page",
        },
        {
          value: "C",
          text: "The DAM",
        },
        {
          value: "D",
          text: "The Contentful Platform",
        },
      ],
      correct: ["D"],
      explanation: "The Contentful Platform is where you create and view multi-channel content.",
    },
    {
      id: "M2-029",
      name: "m2-029",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "Content modeling vocabulary",
      type: "multiple_choice",
      question: "Which field validation prevents an entry from being published if the field is empty?",
      choices: [
        {
          value: "A",
          text: "Required",
        },
        {
          value: "B",
          text: "Default value",
        },
        {
          value: "C",
          text: "Limit character count",
        },
        {
          value: "D",
          text: "Unique",
        },
      ],
      correct: ["A"],
      explanation: "A Required field must be filled in before publishing.",
    },
    {
      id: "M2-030",
      name: "m2-030",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "What is the FIRST step in Contentful's recommended content modelling process?",
      choices: [
        {
          value: "A",
          text: "Create draft content model",
        },
        {
          value: "B",
          text: "Agree on business objectives with stakeholders",
        },
        {
          value: "C",
          text: "Design the content authoring experience",
        },
        {
          value: "D",
          text: "QA & go live",
        },
      ],
      correct: ["B"],
      explanation: "The process starts with agreeing on business objectives with cross-functional stakeholders.",
    },
    {
      id: "M2-031",
      name: "m2-031",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "Put the content modelling steps in order.",
      choices: [
        {
          value: "A",
          text: "Determine governance → Agree on objectives → Draft → Authoring experience → QA → Test",
        },
        {
          value: "B",
          text: "Draft → Test → QA → Agree on objectives → Governance → Authoring experience",
        },
        {
          value: "C",
          text: "Create draft model → Agree on objectives → Test → Governance → Authoring experience → QA",
        },
        {
          value: "D",
          text: "Agree on objectives → Determine governance → Design authoring experience → Create draft model → Test in practice → QA & go live",
        },
      ],
      correct: ["D"],
      explanation: "The 6 steps: Agree, Governance, Authoring experience, Draft, Test, QA & go live.",
    },
    {
      id: "M2-032",
      name: "m2-032",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question:
        "Which step asks who can view, create, edit and publish content, and what the workflows between roles look like?",
      choices: [
        {
          value: "A",
          text: "Design the content authoring experience",
        },
        {
          value: "B",
          text: "QA & go live",
        },
        {
          value: "C",
          text: "Determine content governance",
        },
        {
          value: "D",
          text: "Test the model in practice",
        },
      ],
      correct: ["C"],
      explanation: "Governance covers permissions and workflows between roles.",
    },
    {
      id: "M2-033",
      name: "m2-033",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "select_all",
      question: "Select all that apply: how can you improve the content authoring experience when designing a model?",
      choices: [
        {
          value: "A",
          text: "Put all content into one field",
        },
        {
          value: "B",
          text: "Add as many fields as possible to every type",
        },
        {
          value: "C",
          text: "Avoid too many nested content types",
        },
        {
          value: "D",
          text: "Limit the number of fields per content type",
        },
      ],
      correct: ["C", "D"],
      explanation: "The course suggests limiting fields and avoiding too much nesting.",
    },
    {
      id: "M2-034",
      name: "m2-034",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "Personalization is an important business goal. What should you do when drafting the content model?",
      choices: [
        {
          value: "A",
          text: "Remove all references",
        },
        {
          value: "B",
          text: "Ignore it until after go-live",
        },
        {
          value: "C",
          text: "Create one content type for everything",
        },
        {
          value: "D",
          text: "Define content types that segment based on different audiences",
        },
      ],
      correct: ["D"],
      explanation: "Step 4: reflect on your strategy; for personalization, define audience-segmented content types.",
    },
    {
      id: "M2-035",
      name: "m2-035",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "In step 5 (test the model in practice), who should try the model with real content?",
      choices: [
        {
          value: "A",
          text: "Only developers",
        },
        {
          value: "B",
          text: "Designers, content authors and other stakeholders",
        },
        {
          value: "C",
          text: "Only website visitors",
        },
        {
          value: "D",
          text: "Only the billing owner",
        },
      ],
      correct: ["B"],
      explanation: "Have designers, authors and stakeholders test with real content and run usability tests.",
    },
    {
      id: "M2-036",
      name: "m2-036",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "Which two steps of the modelling process typically repeat in a loop?",
      choices: [
        {
          value: "A",
          text: "Authoring experience and Agree on objectives",
        },
        {
          value: "B",
          text: "Create draft content model and Test the model in practice",
        },
        {
          value: "C",
          text: "Agree on objectives and QA & go live",
        },
        {
          value: "D",
          text: "Governance and QA",
        },
      ],
      correct: ["B"],
      explanation: "You test and iterate on the draft model before the final QA.",
    },
    {
      id: "M2-037",
      name: "m2-037",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "select_all",
      question: "Select all that apply: how can developers push the final content model into production?",
      choices: [
        {
          value: "A",
          text: "Emailing the content to visitors",
        },
        {
          value: "B",
          text: "Migration scripts",
        },
        {
          value: "C",
          text: "The environment alias feature",
        },
        {
          value: "D",
          text: "Copying and pasting each entry",
        },
      ],
      correct: ["B", "C"],
      explanation:
        "Developers use migration scripts or the environment alias to swap the release candidate environment with production.",
    },
    {
      id: "M2-038",
      name: "m2-038",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "What does the environment alias feature do at go-live?",
      choices: [
        {
          value: "A",
          text: "Creates new user roles",
        },
        {
          value: "B",
          text: "Deletes old entries",
        },
        {
          value: "C",
          text: "Translates content into all locales",
        },
        {
          value: "D",
          text: "Swaps the release candidate environment with the production environment",
        },
      ],
      correct: ["D"],
      explanation: "The environment alias swaps your release candidate environment with production.",
    },
    {
      id: "M2-039",
      name: "m2-039",
      module: "2. Building blocks",
      section: "Design your content model",
      lesson: "The process of modelling content",
      type: "multiple_choice",
      question: "In step 6 (QA & go live), what gets the final QA pass?",
      choices: [
        {
          value: "A",
          text: "Only the billing settings",
        },
        {
          value: "B",
          text: "Only the user list",
        },
        {
          value: "C",
          text: "The content model and the front-end interface",
        },
        {
          value: "D",
          text: "Only the tags",
        },
      ],
      correct: ["C"],
      explanation: "Do a final QA pass on the content model and the front-end.",
    },
    {
      id: "M2-040",
      name: "m2-040",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Example landing page",
      type: "multiple_choice",
      question:
        "In a traditional CMS, the Colorful Coin landing page elements (hero, duplex, CTA) might be a single piece of content. What's the downside?",
      choices: [
        {
          value: "A",
          text: "It makes the page load faster",
        },
        {
          value: "B",
          text: "It improves localization",
        },
        {
          value: "C",
          text: "It allows more reuse",
        },
        {
          value: "D",
          text: "It limits your ability to reuse the content elsewhere",
        },
      ],
      correct: ["D"],
      explanation: "Treating the page as one piece of content limits reuse.",
    },
    {
      id: "M2-041",
      name: "m2-041",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Example landing page",
      type: "multiple_choice",
      question:
        "A landing page has four sections with the same image + text layout. What's the best way to model them?",
      choices: [
        {
          value: "A",
          text: "Four different content types",
        },
        {
          value: "B",
          text: "Four assets",
        },
        {
          value: "C",
          text: "One content type (e.g. Duplex) with four entries",
        },
        {
          value: "D",
          text: "One entry with four rich text fields",
        },
      ],
      correct: ["C"],
      explanation: "Same layout = one content type, many entries.",
    },
    {
      id: "M2-042",
      name: "m2-042",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Content types",
      type: "select_all",
      question:
        "Select all that apply: which content types does the course use to break down the Colorful Coin landing page?",
      choices: [
        {
          value: "A",
          text: "Hero banner component",
        },
        {
          value: "B",
          text: "Article component",
        },
        {
          value: "C",
          text: "Duplex component",
        },
        {
          value: "D",
          text: "Info block component",
        },
        {
          value: "E",
          text: "Carousel component",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "This lesson names the Hero banner, Duplex and Info block components.",
    },
    {
      id: "M2-043",
      name: "m2-043",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Content types",
      type: "multiple_choice",
      question: "What do you create in the Contentful Platform based on content types like Hero banner and Duplex?",
      choices: [
        {
          value: "A",
          text: "Environments",
        },
        {
          value: "B",
          text: "Organizations",
        },
        {
          value: "C",
          text: "Spaces",
        },
        {
          value: "D",
          text: "Entries",
        },
      ],
      correct: ["D"],
      explanation: "You take advantage of structured content by creating entries from those content types.",
    },
    {
      id: "M2-044",
      name: "m2-044",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Content types",
      type: "multiple_choice",
      question: "Why does structured content (entries based on component content types) matter?",
      choices: [
        {
          value: "A",
          text: "Entries can easily be reused across different pages and projects",
        },
        {
          value: "B",
          text: "It removes the need for publishing",
        },
        {
          value: "C",
          text: "It prevents localization",
        },
        {
          value: "D",
          text: "It hides content from editors",
        },
      ],
      correct: ["A"],
      explanation: "Entries based on component types can be reused across pages and projects.",
    },
    {
      id: "M2-045",
      name: "m2-045",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Content types",
      type: "multiple_choice",
      question: "Two sections on the landing page both come from the Duplex component. What is their relationship?",
      choices: [
        {
          value: "A",
          text: "They are two content types",
        },
        {
          value: "B",
          text: "They are two entries of the same content type",
        },
        {
          value: "C",
          text: "They are two assets",
        },
        {
          value: "D",
          text: "They are two environments",
        },
      ],
      correct: ["B"],
      explanation: "Both are entries of the Duplex component content type.",
    },
    {
      id: "M2-046",
      name: "m2-046",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "select_all",
      question: "Select all that apply: which component content types make up the full Colorful Coin landing page?",
      choices: [
        {
          value: "A",
          text: "Hero banner",
        },
        {
          value: "B",
          text: "Quote",
        },
        {
          value: "C",
          text: "Duplex",
        },
        {
          value: "D",
          text: "Video gallery",
        },
        {
          value: "E",
          text: "CTA",
        },
        {
          value: "F",
          text: "Info block",
        },
        {
          value: "G",
          text: "Carousel",
        },
      ],
      correct: ["A", "B", "C", "E", "F"],
      explanation: "The five components: Hero banner, Duplex, Info block, Quote and CTA.",
    },
    {
      id: "M2-047",
      name: "m2-047",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "Next to an entry's name you see a link icon with the number 7. What does it mean?",
      choices: [
        {
          value: "A",
          text: "The entry has 7 locales",
        },
        {
          value: "B",
          text: "The entry has 7 versions",
        },
        {
          value: "C",
          text: "7 places link to (reuse) this entry",
        },
        {
          value: "D",
          text: "The entry has 7 comments",
        },
      ],
      correct: ["C"],
      explanation: "The link number shows how many places link to the entry, i.e. reuse in action.",
    },
    {
      id: "M2-048",
      name: "m2-048",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question:
        "How can an author drop a dynamic entry (like 'Country of the visitor') into the middle of a rich text sentence?",
      choices: [
        {
          value: "A",
          text: "Use Launch",
        },
        {
          value: "B",
          text: "Add a tag",
        },
        {
          value: "C",
          text: "Use a saved view",
        },
        {
          value: "D",
          text: "Use + Embed in the rich text field to embed an entry",
        },
      ],
      correct: ["D"],
      explanation: "The rich text toolbar's Embed option inserts entries or assets inside the text.",
    },
    {
      id: "M2-049",
      name: "m2-049",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Linking entries",
      type: "multiple_choice",
      question: "What is a key part of structured content besides splitting content into pieces?",
      choices: [
        {
          value: "A",
          text: "Adding as many fields as possible",
        },
        {
          value: "B",
          text: "Establishing relationships between content types",
        },
        {
          value: "C",
          text: "Avoiding references",
        },
        {
          value: "D",
          text: "Using only one content type",
        },
      ],
      correct: ["B"],
      explanation: "A key part of structured content is establishing relationships between content types.",
    },
    {
      id: "M2-050",
      name: "m2-050",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Linking entries",
      type: "multiple_choice",
      question: "The Colorful Coin content model diagram looks like a spider web. What does the course say?",
      choices: [
        {
          value: "A",
          text: "That's OK; the arrows show how content types are linked",
        },
        {
          value: "B",
          text: "It means references are missing",
        },
        {
          value: "C",
          text: "It means the model is broken",
        },
        {
          value: "D",
          text: "It must be simplified to one type",
        },
      ],
      correct: ["A"],
      explanation: "It might look like a spider web, and that's ok.",
    },
    {
      id: "M2-051",
      name: "m2-051",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Linking entries",
      type: "multiple_choice",
      question: "Who establishes the relationships (references) between content types in a project?",
      choices: [
        {
          value: "A",
          text: "Translators",
        },
        {
          value: "B",
          text: "Website visitors",
        },
        {
          value: "C",
          text: "The billing owner",
        },
        {
          value: "D",
          text: "The development team",
        },
      ],
      correct: ["D"],
      explanation: "The diagram shows how the project's development team establishes relationships.",
    },
    {
      id: "M2-052",
      name: "m2-052",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Linking entries",
      type: "multiple_choice",
      question:
        "A landing page field must hold a Hero, two Duplexes and a CTA in a specific order. Which field type fits?",
      choices: [
        {
          value: "A",
          text: "Media",
        },
        {
          value: "B",
          text: "References, many",
        },
        {
          value: "C",
          text: "Short text",
        },
        {
          value: "D",
          text: "Reference (single)",
        },
      ],
      correct: ["B"],
      explanation: "References, many links several entries in order.",
    },
    {
      id: "M2-053",
      name: "m2-053",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "In Contentful, what is each piece of content called?",
      choices: [
        {
          value: "A",
          text: "An asset",
        },
        {
          value: "B",
          text: "A space",
        },
        {
          value: "C",
          text: "A field",
        },
        {
          value: "D",
          text: "An entry",
        },
      ],
      correct: ["D"],
      explanation: "Each piece of content is called an entry.",
    },
    {
      id: "M2-054",
      name: "m2-054",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "What are the steps to create a new entry?",
      choices: [
        {
          value: "A",
          text: "Media → Add asset → choose single",
        },
        {
          value: "B",
          text: "Content model → Add content type → Save",
        },
        {
          value: "C",
          text: "Settings → Entries → New",
        },
        {
          value: "D",
          text: "Content → Add entry → select the content type",
        },
      ],
      correct: ["D"],
      explanation: "Click Content, then Add entry, then select the content type.",
    },
    {
      id: "M2-055",
      name: "m2-055",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "Entries are based on what?",
      choices: [
        {
          value: "A",
          text: "Content types that your team has set up",
        },
        {
          value: "B",
          text: "Assets in the media library",
        },
        {
          value: "C",
          text: "Environments",
        },
        {
          value: "D",
          text: "Saved views",
        },
      ],
      correct: ["A"],
      explanation: "Each entry is based on a content type.",
    },
    {
      id: "M2-056",
      name: "m2-056",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "What status does a newly created entry start with?",
      choices: [
        {
          value: "A",
          text: "Changed",
        },
        {
          value: "B",
          text: "Archived",
        },
        {
          value: "C",
          text: "Published",
        },
        {
          value: "D",
          text: "Draft",
        },
      ],
      correct: ["D"],
      explanation: "New entries start as Draft until published.",
    },
    {
      id: "M2-057",
      name: "m2-057",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Edit an entry",
      type: "multiple_choice",
      question: "What are the steps to edit an existing entry?",
      choices: [
        {
          value: "A",
          text: "Content → click the entry you want to edit",
        },
        {
          value: "B",
          text: "Settings → Entries → Edit",
        },
        {
          value: "C",
          text: "Content model → click the content type",
        },
        {
          value: "D",
          text: "Media → select the asset",
        },
      ],
      correct: ["A"],
      explanation: "Click Content in the top menu, then click the entry.",
    },
    {
      id: "M2-058",
      name: "m2-058",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Edit an entry",
      type: "multiple_choice",
      question: "You edit a published entry's headline but don't publish. What do website visitors see?",
      choices: [
        {
          value: "A",
          text: "Nothing; the page goes blank",
        },
        {
          value: "B",
          text: "The new headline",
        },
        {
          value: "C",
          text: "The last published version",
        },
        {
          value: "D",
          text: "A draft warning",
        },
      ],
      correct: ["C"],
      explanation: "Edits are only visible after publishing; the status becomes Changed.",
    },
    {
      id: "M2-059",
      name: "m2-059",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Rollback changes",
      type: "multiple_choice",
      question: "When does Contentful save a snapshot (version) of an entry?",
      choices: [
        {
          value: "A",
          text: "Only once a day",
        },
        {
          value: "B",
          text: "Only when you archive",
        },
        {
          value: "C",
          text: "Every time you publish and then make changes to a published entry",
        },
        {
          value: "D",
          text: "Every time you type a letter",
        },
      ],
      correct: ["C"],
      explanation: "A snapshot is saved each time you publish and then change a published entry.",
    },
    {
      id: "M2-060",
      name: "m2-060",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Rollback changes",
      type: "multiple_choice",
      question: "Where do you find an entry's versions?",
      choices: [
        {
          value: "A",
          text: "In the References tab",
        },
        {
          value: "B",
          text: "In the Media tab",
        },
        {
          value: "C",
          text: "In Organization settings",
        },
        {
          value: "D",
          text: "In the entry editor sidebar, under Versions",
        },
      ],
      correct: ["D"],
      explanation: "Select the entry, then look for Versions in the sidebar.",
    },
    {
      id: "M2-061",
      name: "m2-061",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Rollback changes",
      type: "multiple_choice",
      question: "When going back through an entry's history, what can you do?",
      choices: [
        {
          value: "A",
          text: "Only restore every field of the old version",
        },
        {
          value: "B",
          text: "Only restore the oldest version",
        },
        {
          value: "C",
          text: "Cherry-pick which changes to keep or discard",
        },
        {
          value: "D",
          text: "Only view, never restore",
        },
      ],
      correct: ["C"],
      explanation: "Versions let you cherry-pick changes to keep or discard.",
    },
    {
      id: "M2-062",
      name: "m2-062",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Compare content versions",
      type: "select_all",
      question: "Select all that apply: when restoring a previous version of an entry, you can…",
      choices: [
        {
          value: "A",
          text: "Scroll through the whole entry to compare",
        },
        {
          value: "B",
          text: "Restore just one particular change",
        },
        {
          value: "C",
          text: "Compare entries from two different spaces",
        },
        {
          value: "D",
          text: "Restore all changes",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "You can restore all changes or one change, and scroll or show only differences.",
    },
    {
      id: "M2-063",
      name: "m2-063",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Compare content versions",
      type: "multiple_choice",
      question: "Which checkbox hides identical content so you only see what changed between versions?",
      choices: [
        {
          value: "A",
          text: "Show only differences",
        },
        {
          value: "B",
          text: "Compare all",
        },
        {
          value: "C",
          text: "Hide unchanged",
        },
        {
          value: "D",
          text: "Select all fields",
        },
      ],
      correct: ["A"],
      explanation: "Check Show only differences.",
    },
    {
      id: "M2-064",
      name: "m2-064",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Compare content versions",
      type: "multiple_choice",
      question: "What is the button that opens the side-by-side version comparison?",
      choices: [
        {
          value: "A",
          text: "Restore version",
        },
        {
          value: "B",
          text: "View diff",
        },
        {
          value: "C",
          text: "Compare with the current version",
        },
        {
          value: "D",
          text: "Open history",
        },
      ],
      correct: ["C"],
      explanation: "Select a version in the sidebar, then click Compare with the current version.",
    },
    {
      id: "M2-065",
      name: "m2-065",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Relate content with references",
      type: "multiple_choice",
      question: "What lets entries be nested several levels deep?",
      choices: [
        {
          value: "A",
          text: "Comments",
        },
        {
          value: "B",
          text: "Reference fields",
        },
        {
          value: "C",
          text: "Saved views",
        },
        {
          value: "D",
          text: "Tags",
        },
      ],
      correct: ["B"],
      explanation: "Entries are nested several levels deep via reference fields.",
    },
    {
      id: "M2-066",
      name: "m2-066",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Relate content with references",
      type: "multiple_choice",
      question: "Why does Contentful chunk content into pieces linked by references?",
      choices: [
        {
          value: "A",
          text: "To reuse content across your application",
        },
        {
          value: "B",
          text: "To reduce the number of locales",
        },
        {
          value: "C",
          text: "To make content harder to find",
        },
        {
          value: "D",
          text: "To avoid publishing",
        },
      ],
      correct: ["A"],
      explanation: "References allow you to reuse content across your application.",
    },
    {
      id: "M2-067",
      name: "m2-067",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Edit content in your Master environment",
      type: "select_all",
      question: "Select all that apply: why should content managers edit content in the master environment?",
      choices: [
        {
          value: "A",
          text: "The SLA for uptime and support only applies to master",
        },
        {
          value: "B",
          text: "Master is the only environment developers can't see",
        },
        {
          value: "C",
          text: "It's less confusing: no need to check your environment each time",
        },
        {
          value: "D",
          text: "It's a one-stop shop for all active content, including version history",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "Three reasons: one-stop shop, SLA only covers master, and it's less confusing.",
    },
    {
      id: "M2-068",
      name: "m2-068",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Edit content in your Master environment",
      type: "multiple_choice",
      question: "Your Contentful Service Level Agreement (SLA) for uptime and support applies to…",
      choices: [
        {
          value: "A",
          text: "Only sandbox environments",
        },
        {
          value: "B",
          text: "Only the master environment",
        },
        {
          value: "C",
          text: "Only the newest environment",
        },
        {
          value: "D",
          text: "All environments equally",
        },
      ],
      correct: ["B"],
      explanation: "The SLA for uptime and support ONLY applies to master.",
    },
    {
      id: "M2-069",
      name: "m2-069",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "multiple_choice",
      question:
        "Besides search and filters, what does the course call one of the most powerful ways to improve content discoverability?",
      choices: [
        {
          value: "A",
          text: "Using longer slugs",
        },
        {
          value: "B",
          text: "Consistent naming conventions",
        },
        {
          value: "C",
          text: "Creating more spaces",
        },
        {
          value: "D",
          text: "Archiving old content",
        },
      ],
      correct: ["B"],
      explanation: "Consistent naming conventions greatly improve discoverability.",
    },
    {
      id: "M2-070",
      name: "m2-070",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "select_all",
      question: "Select all that apply: what is true about the Internal Name field?",
      choices: [
        {
          value: "A",
          text: "It's a text field for internal use only",
        },
        {
          value: "B",
          text: "It's not visible to end users on the front end",
        },
        {
          value: "C",
          text: "It lets you create specific names to tell similar items apart",
        },
        {
          value: "D",
          text: "It's shown as the page title to visitors",
        },
      ],
      correct: ["A", "B", "C"],
      explanation:
        "The Internal Name field is internal-only, invisible to visitors, and differentiates similar content.",
    },
    {
      id: "M2-071",
      name: "m2-071",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "select_all",
      question: "Select all that apply: which are Contentful's best practices for internal naming?",
      choices: [
        {
          value: "A",
          text: "Avoid generic labels",
        },
        {
          value: "B",
          text: "Be clear and descriptive",
        },
        {
          value: "C",
          text: "Use 'final' and 'new' to mark the latest version",
        },
        {
          value: "D",
          text: "Include page or placement details",
        },
        {
          value: "E",
          text: "Use a consistent structure",
        },
      ],
      correct: ["A", "B", "D", "E"],
      explanation:
        "The four best practices: clear and descriptive, consistent structure, placement details, avoid generic labels.",
    },
    {
      id: "M2-072",
      name: "m2-072",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "multiple_choice",
      question: "Which internal name follows the course's recommendations best?",
      choices: [
        {
          value: "A",
          text: "Hero Banner – Fall Clearance – Homepage – v3",
        },
        {
          value: "B",
          text: "Banner test",
        },
        {
          value: "C",
          text: "Hero Banner Final",
        },
        {
          value: "D",
          text: "New Banner 2",
        },
      ],
      correct: ["A"],
      explanation: "Avoid generic labels like test, new or final; be specific.",
    },
    {
      id: "M2-073",
      name: "m2-073",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "multiple_choice",
      question: "Which example naming formula does the course suggest?",
      choices: [
        {
          value: "A",
          text: "Content Type – Primary Identifier – Date or Version",
        },
        {
          value: "B",
          text: "Author – Random number",
        },
        {
          value: "C",
          text: "Date only",
        },
        {
          value: "D",
          text: "Final – Final2 – Final3",
        },
      ],
      correct: ["A"],
      explanation: "Example formula: Content Type – Primary Identifier – Date or Version.",
    },
    {
      id: "M2-074",
      name: "m2-074",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "multiple_choice",
      question:
        "Two content managers both name their hero banners 'Shoe Hero Banner'. What problem does the course describe?",
      choices: [
        {
          value: "A",
          text: "The second entry is automatically deleted",
        },
        {
          value: "B",
          text: "The banners merge into one",
        },
        {
          value: "C",
          text: "Confusion: it becomes detective work to find the right banner to update",
        },
        {
          value: "D",
          text: "Contentful blocks duplicate names",
        },
      ],
      correct: ["C"],
      explanation: "Identical vague names cause confusion across many entries.",
    },
    {
      id: "M2-075",
      name: "m2-075",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Content naming conventions",
      type: "multiple_choice",
      question: "Who decides the exact formula used in the Internal Name field?",
      choices: [
        {
          value: "A",
          text: "Website visitors",
        },
        {
          value: "B",
          text: "Contentful sets one global formula",
        },
        {
          value: "C",
          text: "Your content team, based on its needs",
        },
        {
          value: "D",
          text: "The billing owner",
        },
      ],
      correct: ["C"],
      explanation: "The correct formula is determined by your content team's needs.",
    },
    {
      id: "M2-076",
      name: "m2-076",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Add an asset",
      type: "multiple_choice",
      question: "What are the steps to add a new asset?",
      choices: [
        {
          value: "A",
          text: "Apps → Marketplace → Upload",
        },
        {
          value: "B",
          text: "Settings → Media → Upload",
        },
        {
          value: "C",
          text: "Content → Add entry → Image",
        },
        {
          value: "D",
          text: "Media → Add asset → choose single or multiple",
        },
      ],
      correct: ["D"],
      explanation: "Click the Media tab, Add asset, then choose single or multiple.",
    },
    {
      id: "M2-077",
      name: "m2-077",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Add an asset",
      type: "multiple_choice",
      question: "What is the maximum asset file size on the Free tier?",
      choices: [
        {
          value: "A",
          text: "10 MB",
        },
        {
          value: "B",
          text: "1000 MB",
        },
        {
          value: "C",
          text: "100 MB",
        },
        {
          value: "D",
          text: "50 MB",
        },
      ],
      correct: ["D"],
      explanation: "Free tier: 50 MB maximum file size.",
    },
    {
      id: "M2-078",
      name: "m2-078",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Add an asset",
      type: "multiple_choice",
      question: "What is the maximum asset file size on Lite and Premium tiers?",
      choices: [
        {
          value: "A",
          text: "5000 MB",
        },
        {
          value: "B",
          text: "500 MB",
        },
        {
          value: "C",
          text: "50 MB",
        },
        {
          value: "D",
          text: "1000 MB",
        },
      ],
      correct: ["D"],
      explanation: "Lite and Premium: 1000 MB maximum file size.",
    },
    {
      id: "M2-079",
      name: "m2-079",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Add an asset",
      type: "select_all",
      question: "Select all that apply: which of these are assets in Contentful?",
      choices: [
        {
          value: "A",
          text: "Slide decks",
        },
        {
          value: "B",
          text: "Images",
        },
        {
          value: "C",
          text: "A content type",
        },
        {
          value: "D",
          text: "Videos",
        },
        {
          value: "E",
          text: "Audio files",
        },
        {
          value: "F",
          text: "A blog post",
        },
        {
          value: "G",
          text: "PDFs",
        },
      ],
      correct: ["A", "B", "D", "E", "G"],
      explanation: "Any media file is an asset; a blog post is an entry.",
    },
    {
      id: "M2-080",
      name: "m2-080",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Publish an asset",
      type: "multiple_choice",
      question: "When can you publish an asset?",
      choices: [
        {
          value: "A",
          text: "Immediately while uploading",
        },
        {
          value: "B",
          text: "Only from Launch",
        },
        {
          value: "C",
          text: "Only after 24 hours",
        },
        {
          value: "D",
          text: "Once it has been created and processed",
        },
      ],
      correct: ["D"],
      explanation: "Once an asset is created and processed, you can publish it.",
    },
    {
      id: "M2-081",
      name: "m2-081",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Publish an asset",
      type: "multiple_choice",
      question: "What are the steps to publish an asset?",
      choices: [
        {
          value: "A",
          text: "Content → Add entry → Publish",
        },
        {
          value: "B",
          text: "Media tab → select the asset → Publish",
        },
        {
          value: "C",
          text: "References → Validate",
        },
        {
          value: "D",
          text: "Settings → Assets → Publish all",
        },
      ],
      correct: ["B"],
      explanation: "In the web app, click Media, select the asset, click Publish.",
    },
    {
      id: "M2-082",
      name: "m2-082",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "multiple_choice",
      question: "What does DAM stand for?",
      choices: [
        {
          value: "A",
          text: "Digital Analytics Monitor",
        },
        {
          value: "B",
          text: "Digital Asset Management",
        },
        {
          value: "C",
          text: "Data Access Model",
        },
        {
          value: "D",
          text: "Dynamic Asset Metadata",
        },
      ],
      correct: ["B"],
      explanation: "DAM = Digital Asset Management.",
    },
    {
      id: "M2-083",
      name: "m2-083",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "multiple_choice",
      question: "What does a DAM provide?",
      choices: [
        {
          value: "A",
          text: "A place to write code",
        },
        {
          value: "B",
          text: "A billing dashboard",
        },
        {
          value: "C",
          text: "A content type editor",
        },
        {
          value: "D",
          text: "A centralized, organized repository for digital assets",
        },
      ],
      correct: ["D"],
      explanation: "A DAM provides a centralised, organised repository for your digital assets.",
    },
    {
      id: "M2-084",
      name: "m2-084",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "select_all",
      question: "Select all that apply: which are benefits of a DAM?",
      choices: [
        {
          value: "A",
          text: "Store, manage and retrieve assets quickly",
        },
        {
          value: "B",
          text: "Ensure brand consistency across channels",
        },
        {
          value: "C",
          text: "Unlimited free storage inside Contentful",
        },
        {
          value: "D",
          text: "Collaborate efficiently across teams",
        },
        {
          value: "E",
          text: "Avoid duplicate or outdated files in published content",
        },
      ],
      correct: ["A", "B", "D", "E"],
      explanation: "The four DAM benefits from the course.",
    },
    {
      id: "M2-085",
      name: "m2-085",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "multiple_choice",
      question: "When a DAM is integrated with Contentful, how do authors add assets to entries?",
      choices: [
        {
          value: "A",
          text: "They email files to developers",
        },
        {
          value: "B",
          text: "They can't use DAM assets in entries",
        },
        {
          value: "C",
          text: "They pull assets directly from the DAM into entries, without manual uploading",
        },
        {
          value: "D",
          text: "They upload each version separately into Contentful",
        },
      ],
      correct: ["C"],
      explanation: "DAM integration lets you pull assets into entries, with no manual upload or file-name management.",
    },
    {
      id: "M2-086",
      name: "m2-086",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "select_all",
      question: "Select all that apply: which are DAM providers that integrate with Contentful?",
      choices: [
        {
          value: "A",
          text: "Dropbox",
        },
        {
          value: "B",
          text: "Brandfolder",
        },
        {
          value: "C",
          text: "Bynder",
        },
        {
          value: "D",
          text: "imgix",
        },
        {
          value: "E",
          text: "Frontify",
        },
        {
          value: "F",
          text: "IntelligenceBank",
        },
        {
          value: "G",
          text: "Salesforce",
        },
        {
          value: "H",
          text: "Cloudinary",
        },
      ],
      correct: ["A", "B", "C", "D", "E", "F", "H"],
      explanation: "The course lists these seven DAM providers; Salesforce is a CRM.",
    },
    {
      id: "M2-087",
      name: "m2-087",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "multiple_choice",
      question: "Where can you find the full list of DAM tools supported by Contentful?",
      choices: [
        {
          value: "A",
          text: "The Launch calendar",
        },
        {
          value: "B",
          text: "The References tab",
        },
        {
          value: "C",
          text: "The Contentful Marketplace",
        },
        {
          value: "D",
          text: "The Organization billing page",
        },
      ],
      correct: ["C"],
      explanation: "The Contentful Marketplace has the full list.",
    },
    {
      id: "M2-088",
      name: "m2-088",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Using a Digital Asset Management service",
      type: "multiple_choice",
      question:
        "Without a DAM, a team uploads hero, social and web-optimized versions of a product image with names like 'product-final-v'. What's the risk?",
      choices: [
        {
          value: "A",
          text: "It becomes unclear which version is the approved image",
        },
        {
          value: "B",
          text: "The images become entries",
        },
        {
          value: "C",
          text: "Images get published automatically",
        },
        {
          value: "D",
          text: "Nothing; this is best practice",
        },
      ],
      correct: ["A"],
      explanation: "Versions accumulate and it becomes unclear which one is approved.",
    },
    {
      id: "M2-089",
      name: "m2-089",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Example landing page",
      type: "multiple_choice",
      question: "What is the mock brand used for the example bank landing page?",
      choices: [
        {
          value: "A",
          text: "LunaLuxe",
        },
        {
          value: "B",
          text: "Colorful Coin",
        },
        {
          value: "C",
          text: "JupitierGear",
        },
        {
          value: "D",
          text: "Acme Digital",
        },
      ],
      correct: ["B"],
      explanation: "The example bank landing page is for Colorful Coin.",
    },
    {
      id: "M2-090",
      name: "m2-090",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Example landing page",
      type: "multiple_choice",
      question: "When looking at a page to model, which parts should become their own content types?",
      choices: [
        {
          value: "A",
          text: "Nothing; the page should be one content type",
        },
        {
          value: "B",
          text: "Parts that repeat or could appear on other pages",
        },
        {
          value: "C",
          text: "Only images",
        },
        {
          value: "D",
          text: "Only the page title",
        },
      ],
      correct: ["B"],
      explanation: "Reusable or repeating sections become content types.",
    },
    {
      id: "M2-091",
      name: "m2-091",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Example landing page",
      type: "multiple_choice",
      question: "In a structured model, what does the landing page itself typically do?",
      choices: [
        {
          value: "A",
          text: "It's a locale",
        },
        {
          value: "B",
          text: "It's an asset",
        },
        {
          value: "C",
          text: "It's a content type that references its section entries in order",
        },
        {
          value: "D",
          text: "It stores every section's text in one field",
        },
      ],
      correct: ["C"],
      explanation: "The page is a container that links to its sections via references.",
    },
    {
      id: "M2-092",
      name: "m2-092",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "In the entry editor, what does the breadcrumb at the top show?",
      choices: [
        {
          value: "A",
          text: "The user's role",
        },
        {
          value: "B",
          text: "The release schedule",
        },
        {
          value: "C",
          text: "The billing plan",
        },
        {
          value: "D",
          text: "The entry's content type and the entry name",
        },
      ],
      correct: ["D"],
      explanation: "The breadcrumb shows Content type / Entry name.",
    },
    {
      id: "M2-093",
      name: "m2-093",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "What is the maximum length of a short text field in the Colorful Coin entries?",
      choices: [
        {
          value: "A",
          text: "Unlimited",
        },
        {
          value: "B",
          text: "256 characters",
        },
        {
          value: "C",
          text: "64 characters",
        },
        {
          value: "D",
          text: "1,000 characters",
        },
      ],
      correct: ["B"],
      explanation: "Short text fields showed a maximum of 256 characters.",
    },
    {
      id: "M2-094",
      name: "m2-094",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "A field shows the label 'English (United States)' next to it. What does that tell you?",
      choices: [
        {
          value: "A",
          text: "The field is archived",
        },
        {
          value: "B",
          text: "The field is localized",
        },
        {
          value: "C",
          text: "The field is a reference",
        },
        {
          value: "D",
          text: "The field is required",
        },
      ],
      correct: ["B"],
      explanation: "The locale label marks a localized field.",
    },
    {
      id: "M2-095",
      name: "m2-095",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "Which Colorful Coin component holds the customer testimonial?",
      choices: [
        {
          value: "A",
          text: "Info block component",
        },
        {
          value: "B",
          text: "Duplex component",
        },
        {
          value: "C",
          text: "Quote component",
        },
        {
          value: "D",
          text: "CTA component",
        },
      ],
      correct: ["C"],
      explanation: "The testimonial is a Quote component entry.",
    },
    {
      id: "M2-096",
      name: "m2-096",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "Which Colorful Coin component holds 'Big dreams start with a simple plan' and a button?",
      choices: [
        {
          value: "A",
          text: "Quote component",
        },
        {
          value: "B",
          text: "Hero banner component",
        },
        {
          value: "C",
          text: "CTA component",
        },
        {
          value: "D",
          text: "Duplex component",
        },
      ],
      correct: ["C"],
      explanation: "That call-to-action box is the CTA component.",
    },
    {
      id: "M2-097",
      name: "m2-097",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Entries",
      type: "multiple_choice",
      question: "Which Colorful Coin component is an image and text side by side, used several times on the page?",
      choices: [
        {
          value: "A",
          text: "Duplex component",
        },
        {
          value: "B",
          text: "Quote component",
        },
        {
          value: "C",
          text: "Hero banner component",
        },
        {
          value: "D",
          text: "CTA component",
        },
      ],
      correct: ["A"],
      explanation: "Duplex = image + text side by side.",
    },
    {
      id: "M2-098",
      name: "m2-098",
      module: "2. Building blocks",
      section: "A content model in action",
      lesson: "Linking entries",
      type: "multiple_choice",
      question: "Which field type links exactly ONE other entry?",
      choices: [
        {
          value: "A",
          text: "Rich text",
        },
        {
          value: "B",
          text: "Media",
        },
        {
          value: "C",
          text: "References, many",
        },
        {
          value: "D",
          text: "Reference",
        },
      ],
      correct: ["D"],
      explanation: "A Reference field links one entry; References, many links several.",
    },
    {
      id: "M2-099",
      name: "m2-099",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "An author clicks 'Add entry' but doesn't see a content type they need. What's a likely reason?",
      choices: [
        {
          value: "A",
          text: "The space is archived",
        },
        {
          value: "B",
          text: "Entries can't be created in master",
        },
        {
          value: "C",
          text: "Their role doesn't allow creating that content type",
        },
        {
          value: "D",
          text: "They need to publish first",
        },
      ],
      correct: ["C"],
      explanation: "You only see content types your role allows.",
    },
    {
      id: "M2-100",
      name: "m2-100",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Create an entry",
      type: "multiple_choice",
      question: "Fields marked '(required)' must be filled in before you can…",
      choices: [
        {
          value: "A",
          text: "Publish the entry",
        },
        {
          value: "B",
          text: "Save the entry",
        },
        {
          value: "C",
          text: "Open the entry",
        },
        {
          value: "D",
          text: "Comment on the entry",
        },
      ],
      correct: ["A"],
      explanation: "Required fields must be filled before publishing.",
    },
    {
      id: "M2-101",
      name: "m2-101",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Edit an entry",
      type: "multiple_choice",
      question: "You edit a published entry and click 'Publish changes'. What status does it return to?",
      choices: [
        {
          value: "A",
          text: "Changed",
        },
        {
          value: "B",
          text: "Archived",
        },
        {
          value: "C",
          text: "Published",
        },
        {
          value: "D",
          text: "Draft",
        },
      ],
      correct: ["C"],
      explanation: "After publishing changes, the entry is Published again.",
    },
    {
      id: "M2-102",
      name: "m2-102",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Edit an entry",
      type: "multiple_choice",
      question: "An entry shows a link count of 12 and you change its text. What should you keep in mind?",
      choices: [
        {
          value: "A",
          text: "The entry will be archived",
        },
        {
          value: "B",
          text: "The change won't be saved",
        },
        {
          value: "C",
          text: "Only one page will change",
        },
        {
          value: "D",
          text: "The change will appear everywhere the entry is linked",
        },
      ],
      correct: ["D"],
      explanation: "Reused entries change everywhere they're linked.",
    },
    {
      id: "M2-103",
      name: "m2-103",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Rollback changes",
      type: "multiple_choice",
      question: "What do you call choosing only certain changes from an old version to keep or discard?",
      choices: [
        {
          value: "A",
          text: "Archiving",
        },
        {
          value: "B",
          text: "Cherry-picking",
        },
        {
          value: "C",
          text: "Tagging",
        },
        {
          value: "D",
          text: "Validating",
        },
      ],
      correct: ["B"],
      explanation: "The course calls it cherry-picking changes.",
    },
    {
      id: "M2-104",
      name: "m2-104",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Rollback changes",
      type: "multiple_choice",
      question: "Which Contentful benefit does rolling back changes demonstrate?",
      choices: [
        {
          value: "A",
          text: "Version control",
        },
        {
          value: "B",
          text: "Customizable",
        },
        {
          value: "C",
          text: "Content moderation",
        },
        {
          value: "D",
          text: "Flexible localization",
        },
      ],
      correct: ["A"],
      explanation: "Rollback is version control in action.",
    },
    {
      id: "M2-105",
      name: "m2-105",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Compare content versions",
      type: "multiple_choice",
      question: "After choosing changes in the compare view, which button brings them into the entry?",
      choices: [
        {
          value: "A",
          text: "Apply changes",
        },
        {
          value: "B",
          text: "Save view",
        },
        {
          value: "C",
          text: "Close",
        },
        {
          value: "D",
          text: "Publish selected",
        },
      ],
      correct: ["A"],
      explanation: "Apply changes brings the selected changes into the entry; then publish.",
    },
    {
      id: "M2-106",
      name: "m2-106",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Relate content with references",
      type: "multiple_choice",
      question:
        "A Landing page links to a Duplex, which links to an image wrapper, which links to an asset. What is this an example of?",
      choices: [
        {
          value: "A",
          text: "Field-level localization",
        },
        {
          value: "B",
          text: "Entries nested several levels deep via reference fields",
        },
        {
          value: "C",
          text: "An unstructured model",
        },
        {
          value: "D",
          text: "A taxonomy scheme",
        },
      ],
      correct: ["B"],
      explanation: "References allow nesting several levels deep.",
    },
    {
      id: "M2-107",
      name: "m2-107",
      module: "2. Building blocks",
      section: "Create content with entries",
      lesson: "Relate content with references",
      type: "multiple_choice",
      question: "Why should you avoid very deep nesting of references?",
      choices: [
        {
          value: "A",
          text: "It deletes content",
        },
        {
          value: "B",
          text: "It makes editing harder for content authors",
        },
        {
          value: "C",
          text: "It breaks billing",
        },
        {
          value: "D",
          text: "It's not allowed at all",
        },
      ],
      correct: ["B"],
      explanation: "Too many nested content types hurt the authoring experience.",
    },
    {
      id: "M2-108",
      name: "m2-108",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Edit content in your Master environment",
      type: "multiple_choice",
      question: "What is an environment in Contentful?",
      choices: [
        {
          value: "A",
          text: "A copy of a space's content model and content, e.g. for testing",
        },
        {
          value: "B",
          text: "A publishing schedule",
        },
        {
          value: "C",
          text: "A user role",
        },
        {
          value: "D",
          text: "A locale",
        },
      ],
      correct: ["A"],
      explanation: "Environments are copies used e.g. by developers to test changes; master is the main one.",
    },
    {
      id: "M2-109",
      name: "m2-109",
      module: "2. Building blocks",
      section: "Content creation best practices",
      lesson: "Edit content in your Master environment",
      type: "multiple_choice",
      question: "Who typically uses environments other than master?",
      choices: [
        {
          value: "A",
          text: "Website visitors",
        },
        {
          value: "B",
          text: "Translators only",
        },
        {
          value: "C",
          text: "Developers, to safely test content model changes",
        },
        {
          value: "D",
          text: "Billing owners",
        },
      ],
      correct: ["C"],
      explanation: "Other environments are for developers testing changes.",
    },
    {
      id: "M2-110",
      name: "m2-110",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Publish an asset",
      type: "multiple_choice",
      question: "What status does a newly uploaded asset start with?",
      choices: [
        {
          value: "A",
          text: "Published",
        },
        {
          value: "B",
          text: "Draft",
        },
        {
          value: "C",
          text: "Changed",
        },
        {
          value: "D",
          text: "Archived",
        },
      ],
      correct: ["B"],
      explanation: "New assets start as Draft and aren't live.",
    },
    {
      id: "M2-111",
      name: "m2-111",
      module: "2. Building blocks",
      section: "Assets",
      lesson: "Publish an asset",
      type: "multiple_choice",
      question: "A published entry links to an image that's still a draft. What happens on the website?",
      choices: [
        {
          value: "A",
          text: "The image won't show",
        },
        {
          value: "B",
          text: "The entry is unpublished",
        },
        {
          value: "C",
          text: "The image shows normally",
        },
        {
          value: "D",
          text: "The image is auto-published",
        },
      ],
      correct: ["A"],
      explanation: "Linked assets need to be published too.",
    },
    {
      id: "M3-001",
      name: "m3-001",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "select_all",
      question: "Select all that apply: which are the five content operations tools covered in this module?",
      choices: [
        {
          value: "A",
          text: "Studio",
        },
        {
          value: "B",
          text: "References",
        },
        {
          value: "C",
          text: "Comments",
        },
        {
          value: "D",
          text: "Versions",
        },
        {
          value: "E",
          text: "Saved views",
        },
        {
          value: "F",
          text: "Tasks",
        },
        {
          value: "G",
          text: "Billing",
        },
      ],
      correct: ["B", "C", "D", "E", "F"],
      explanation: "The module covers Tasks, Comments, Saved views, References and Versions.",
    },
    {
      id: "M3-002",
      name: "m3-002",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "multiple_choice",
      question: "Which tool is described as 'bookmarks for search filters'?",
      choices: [
        {
          value: "A",
          text: "Saved views",
        },
        {
          value: "B",
          text: "Comments",
        },
        {
          value: "C",
          text: "Versions",
        },
        {
          value: "D",
          text: "Tags",
        },
      ],
      correct: ["A"],
      explanation: "Saved views are like bookmarks for your search filters.",
    },
    {
      id: "M3-003",
      name: "m3-003",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "multiple_choice",
      question: "A marketing campaign is only valid on Black Friday and should be reused every year. Which tool helps?",
      choices: [
        {
          value: "A",
          text: "Saved views",
        },
        {
          value: "B",
          text: "Versions",
        },
        {
          value: "C",
          text: "Tasks",
        },
        {
          value: "D",
          text: "Comments",
        },
      ],
      correct: ["B"],
      explanation: "Versions are snapshots you can roll back to, e.g. reuse a Black Friday campaign annually.",
    },
    {
      id: "M3-004",
      name: "m3-004",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "multiple_choice",
      question:
        "Which tool gathers every cross-linked entry and asset for an entry in a single view and lets you apply bulk actions?",
      choices: [
        {
          value: "A",
          text: "Recent",
        },
        {
          value: "B",
          text: "Comments",
        },
        {
          value: "C",
          text: "Saved views",
        },
        {
          value: "D",
          text: "References",
        },
      ],
      correct: ["D"],
      explanation: "The References tab gathers linked entries/assets and supports bulk actions.",
    },
    {
      id: "M3-005",
      name: "m3-005",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "multiple_choice",
      question: "Which tool lets you require teammates to complete something before an entry can be published?",
      choices: [
        {
          value: "A",
          text: "Tasks",
        },
        {
          value: "B",
          text: "Comments",
        },
        {
          value: "C",
          text: "Saved views",
        },
        {
          value: "D",
          text: "Versions",
        },
      ],
      correct: ["A"],
      explanation: "Tasks can be set to be completed before the entry can be published.",
    },
    {
      id: "M3-006",
      name: "m3-006",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "select_all",
      question: "Select all that apply: who can a task be assigned to?",
      choices: [
        {
          value: "A",
          text: "A content type",
        },
        {
          value: "B",
          text: "A team",
        },
        {
          value: "C",
          text: "An individual user",
        },
        {
          value: "D",
          text: "A locale",
        },
      ],
      correct: ["B", "C"],
      explanation: "A task can be assigned to an individual user or a team.",
    },
    {
      id: "M3-007",
      name: "m3-007",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Overview of tools",
      type: "select_all",
      question: "Select all that apply: what can you combine to build content operation processes in Contentful?",
      choices: [
        {
          value: "A",
          text: "Releases",
        },
        {
          value: "B",
          text: "Permissions",
        },
        {
          value: "C",
          text: "Roles",
        },
        {
          value: "D",
          text: "Tasks",
        },
        {
          value: "E",
          text: "Comments",
        },
        {
          value: "F",
          text: "Hosting providers",
        },
      ],
      correct: ["A", "B", "C", "D", "E"],
      explanation: "Contentful lets you combine roles, permissions, tasks, comments, releases and more.",
    },
    {
      id: "M3-008",
      name: "m3-008",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "select_all",
      question: "Select all that apply: which are entry statuses in Contentful?",
      choices: [
        {
          value: "A",
          text: "Draft",
        },
        {
          value: "B",
          text: "Changed",
        },
        {
          value: "C",
          text: "Archived",
        },
        {
          value: "D",
          text: "Published",
        },
        {
          value: "E",
          text: "Deleted",
        },
        {
          value: "F",
          text: "Scheduled",
        },
      ],
      correct: ["A", "B", "C", "D"],
      explanation: "The four entry statuses are Draft, Published, Changed and Archived.",
    },
    {
      id: "M3-009",
      name: "m3-009",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "Which status describes a record that is unpublished?",
      choices: [
        {
          value: "A",
          text: "Published",
        },
        {
          value: "B",
          text: "Changed",
        },
        {
          value: "C",
          text: "Draft",
        },
        {
          value: "D",
          text: "Archived",
        },
      ],
      correct: ["C"],
      explanation: "A draft record is unpublished.",
    },
    {
      id: "M3-010",
      name: "m3-010",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "Which status describes a record that is published and has not been modified since?",
      choices: [
        {
          value: "A",
          text: "Draft",
        },
        {
          value: "B",
          text: "Archived",
        },
        {
          value: "C",
          text: "Published",
        },
        {
          value: "D",
          text: "Changed",
        },
      ],
      correct: ["C"],
      explanation: "Published = published and not modified since.",
    },
    {
      id: "M3-011",
      name: "m3-011",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "Which status describes a record that was previously published but now has pending changes?",
      choices: [
        {
          value: "A",
          text: "Published",
        },
        {
          value: "B",
          text: "Draft",
        },
        {
          value: "C",
          text: "Changed",
        },
        {
          value: "D",
          text: "Archived",
        },
      ],
      correct: ["C"],
      explanation: "Changed = previously published with pending changes.",
    },
    {
      id: "M3-012",
      name: "m3-012",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "Which status describes a record that is not published and cannot be edited?",
      choices: [
        {
          value: "A",
          text: "Archived",
        },
        {
          value: "B",
          text: "Changed",
        },
        {
          value: "C",
          text: "Draft",
        },
        {
          value: "D",
          text: "Published",
        },
      ],
      correct: ["A"],
      explanation: "Archived = not published and can't be edited.",
    },
    {
      id: "M3-013",
      name: "m3-013",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "An entry is in Changed status. Which API still serves the previously published version?",
      choices: [
        {
          value: "A",
          text: "The Content Preview API (CPA)",
        },
        {
          value: "B",
          text: "GraphQL only",
        },
        {
          value: "C",
          text: "The Content Delivery API (CDA)",
        },
        {
          value: "D",
          text: "The Content Management API",
        },
      ],
      correct: ["C"],
      explanation: "The previously published version stays on the CDA.",
    },
    {
      id: "M3-014",
      name: "m3-014",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "An entry is in Changed status. Where are the pending changes available?",
      choices: [
        {
          value: "A",
          text: "Only in Launch",
        },
        {
          value: "B",
          text: "The Content Preview API (CPA)",
        },
        {
          value: "C",
          text: "Nowhere until published",
        },
        {
          value: "D",
          text: "The Content Delivery API (CDA)",
        },
      ],
      correct: ["B"],
      explanation: "Pending changes are available on the CPA.",
    },
    {
      id: "M3-015",
      name: "m3-015",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "Why is it important to know an entry's status?",
      choices: [
        {
          value: "A",
          text: "Statuses decide which locale is default",
        },
        {
          value: "B",
          text: "Contentful delivers content in either production or preview deployments",
        },
        {
          value: "C",
          text: "Statuses decide the billing plan",
        },
        {
          value: "D",
          text: "Statuses decide the space name",
        },
      ],
      correct: ["B"],
      explanation: "Content is delivered to production or preview, so status tells you what's where.",
    },
    {
      id: "M3-016",
      name: "m3-016",
      module: "3. Laying the foundation for smarter content operations",
      section: "Getting started",
      lesson: "Understanding publishing status",
      type: "multiple_choice",
      question: "You want to edit an archived entry. What must you do first?",
      choices: [
        {
          value: "A",
          text: "Unarchive it",
        },
        {
          value: "B",
          text: "Duplicate the space",
        },
        {
          value: "C",
          text: "Change its content type",
        },
        {
          value: "D",
          text: "Publish it",
        },
      ],
      correct: ["A"],
      explanation: "Archived entries can't be modified; unarchive first.",
    },
    {
      id: "M3-017",
      name: "m3-017",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "What are tasks?",
      type: "multiple_choice",
      question: "Who builds and maintains the Tasks app?",
      choices: [
        {
          value: "A",
          text: "A third-party Marketplace partner",
        },
        {
          value: "B",
          text: "Slack",
        },
        {
          value: "C",
          text: "Contentful",
        },
        {
          value: "D",
          text: "Your developers",
        },
      ],
      correct: ["C"],
      explanation: "The Tasks app is built and maintained by Contentful.",
    },
    {
      id: "M3-018",
      name: "m3-018",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "What are tasks?",
      type: "select_all",
      question: "Select all that apply: why are tasks valuable for content operations?",
      choices: [
        {
          value: "A",
          text: "They add an additional layer of content governance",
        },
        {
          value: "B",
          text: "They prevent entries from being published before tasks are completed",
        },
        {
          value: "C",
          text: "They translate entries automatically",
        },
        {
          value: "D",
          text: "They alert and assign users or teams a specific task",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Tasks alert/assign, add governance and prevent premature publishing.",
    },
    {
      id: "M3-019",
      name: "m3-019",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "What are tasks?",
      type: "multiple_choice",
      question: "What can you create and assign with the Tasks app?",
      choices: [
        {
          value: "A",
          text: "Tasks for environments only",
        },
        {
          value: "B",
          text: "Tasks for whole organizations",
        },
        {
          value: "C",
          text: "Tasks for individual entries",
        },
        {
          value: "D",
          text: "Tasks for billing",
        },
      ],
      correct: ["C"],
      explanation: "The Tasks app lets you create and assign tasks for individual entries.",
    },
    {
      id: "M3-020",
      name: "m3-020",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Install the Tasks app",
      type: "multiple_choice",
      question: "You want to install the Tasks app but lack the permission. What should you do?",
      choices: [
        {
          value: "A",
          text: "Use comments instead; tasks can't be installed",
        },
        {
          value: "B",
          text: "Contact your Space Admin to install it for you",
        },
        {
          value: "C",
          text: "Ask a translator",
        },
        {
          value: "D",
          text: "Install it in a different organization",
        },
      ],
      correct: ["B"],
      explanation: "If you don't have app-install permissions, contact your Space Admin.",
    },
    {
      id: "M3-021",
      name: "m3-021",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Install the Tasks app",
      type: "multiple_choice",
      question: "What permission do you need to install the Tasks app?",
      choices: [
        {
          value: "A",
          text: "No permission is needed",
        },
        {
          value: "B",
          text: "Organization billing permission",
        },
        {
          value: "C",
          text: "Permission to install apps in your space",
        },
        {
          value: "D",
          text: "Translator role",
        },
      ],
      correct: ["C"],
      explanation: "You need permissions to install apps in your space.",
    },
    {
      id: "M3-022",
      name: "m3-022",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Install the Tasks app",
      type: "multiple_choice",
      question: "Where do you find the Tasks app to install it?",
      choices: [
        {
          value: "A",
          text: "Media → Add asset",
        },
        {
          value: "B",
          text: "Content model → Sidebar",
        },
        {
          value: "C",
          text: "Apps → Marketplace → search 'Tasks'",
        },
        {
          value: "D",
          text: "Settings → Locales",
        },
      ],
      correct: ["C"],
      explanation: "In the top nav, click Apps and select Marketplace, then search Tasks.",
    },
    {
      id: "M3-023",
      name: "m3-023",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Install the Tasks app",
      type: "multiple_choice",
      question: "Put the Tasks app installation steps in order.",
      choices: [
        {
          value: "A",
          text: "Authorize access → search 'Tasks' → Marketplace → Install → select environment",
        },
        {
          value: "B",
          text: "Apps → Marketplace → search 'Tasks' and click Install → select environment → Authorize access → Install",
        },
        {
          value: "C",
          text: "Install → Authorize access → Apps → Marketplace → select environment",
        },
        {
          value: "D",
          text: "Select environment → Apps → Install → Marketplace → Authorize access",
        },
      ],
      correct: ["B"],
      explanation: "Marketplace, search, Install, choose environment, Authorize access, Install.",
    },
    {
      id: "M3-024",
      name: "m3-024",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Install the Tasks app",
      type: "multiple_choice",
      question: "During installation of the Tasks app, what do you select from the dropdown?",
      choices: [
        {
          value: "A",
          text: "The user to assign",
        },
        {
          value: "B",
          text: "The environment where you want to install the app",
        },
        {
          value: "C",
          text: "The content type",
        },
        {
          value: "D",
          text: "The locale",
        },
      ],
      correct: ["B"],
      explanation: "From the dropdown, select the environment.",
    },
    {
      id: "M3-025",
      name: "m3-025",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Add the Tasks app to the sidebar",
      type: "multiple_choice",
      question: "After installing the Tasks app, what must be done before tasks are available on entries?",
      choices: [
        {
          value: "A",
          text: "Add the Tasks app to the sidebar for every content type you want to use it for",
        },
        {
          value: "B",
          text: "Nothing; tasks work everywhere immediately",
        },
        {
          value: "C",
          text: "Publish the Tasks app",
        },
        {
          value: "D",
          text: "Create a new space",
        },
      ],
      correct: ["A"],
      explanation: "The Tasks app must be added to the sidebar per content type.",
    },
    {
      id: "M3-026",
      name: "m3-026",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Add the Tasks app to the sidebar",
      type: "multiple_choice",
      question: "How many times must the Tasks app be added to the sidebar?",
      choices: [
        {
          value: "A",
          text: "Once for every content type you want to use it for",
        },
        {
          value: "B",
          text: "Never; it appears automatically",
        },
        {
          value: "C",
          text: "Once for the whole space",
        },
        {
          value: "D",
          text: "Once per user",
        },
      ],
      correct: ["A"],
      explanation: "It must be added for every content type you want to use it for.",
    },
    {
      id: "M3-027",
      name: "m3-027",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Add the Tasks app to the sidebar",
      type: "multiple_choice",
      question: "Where do you add the Tasks app to an entry's sidebar?",
      choices: [
        {
          value: "A",
          text: "Content model → content type → Sidebar tab → Available items → + Tasks → Save",
        },
        {
          value: "B",
          text: "Settings → Roles",
        },
        {
          value: "C",
          text: "Content → entry → Comments tab",
        },
        {
          value: "D",
          text: "Apps → Installed apps → Sidebar",
        },
      ],
      correct: ["A"],
      explanation: "Open the content type, go to Sidebar, add Tasks from Available items, then Save.",
    },
    {
      id: "M3-028",
      name: "m3-028",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Create and assign a task",
      type: "multiple_choice",
      question: "Where are tasks created and managed?",
      choices: [
        {
          value: "A",
          text: "In the Launch calendar only",
        },
        {
          value: "B",
          text: "In the Tasks section of the entry or page editor sidebar",
        },
        {
          value: "C",
          text: "In Organization settings",
        },
        {
          value: "D",
          text: "In the Media tab",
        },
      ],
      correct: ["B"],
      explanation: "Tasks are created and managed in the Tasks section of the entry/page editor.",
    },
    {
      id: "M3-029",
      name: "m3-029",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Create and assign a task",
      type: "select_all",
      question: "Select all that apply: what can you fill in when creating a task?",
      choices: [
        {
          value: "A",
          text: "A due date (optional)",
        },
        {
          value: "B",
          text: "A locale",
        },
        {
          value: "C",
          text: "A custom description",
        },
        {
          value: "D",
          text: "Assign to a user or a team",
        },
        {
          value: "E",
          text: "A priority level",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "Description, assignee (user or team) and an optional due date.",
    },
    {
      id: "M3-030",
      name: "m3-030",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Create and assign a task",
      type: "multiple_choice",
      question: "Is the due date required when creating a task?",
      choices: [
        {
          value: "A",
          text: "No, it's optional",
        },
        {
          value: "B",
          text: "Only on Premium",
        },
        {
          value: "C",
          text: "Yes, always",
        },
        {
          value: "D",
          text: "Only for teams",
        },
      ],
      correct: ["A"],
      explanation: "The due date is optional.",
    },
    {
      id: "M3-031",
      name: "m3-031",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Create and assign a task",
      type: "multiple_choice",
      question: "After you create and assign a task, how is the assignee informed?",
      choices: [
        {
          value: "A",
          text: "They receive an email notification",
        },
        {
          value: "B",
          text: "Nothing happens",
        },
        {
          value: "C",
          text: "A text message",
        },
        {
          value: "D",
          text: "A Slack message only",
        },
      ],
      correct: ["A"],
      explanation: "The user(s) receive an email notification.",
    },
    {
      id: "M3-032",
      name: "m3-032",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "View pending tasks",
      type: "multiple_choice",
      question: "An orange notification icon appears over your user icon. What does it mean?",
      choices: [
        {
          value: "A",
          text: "Your entry was archived",
        },
        {
          value: "B",
          text: "You have a pending task waiting to be completed",
        },
        {
          value: "C",
          text: "Your task is urgent",
        },
        {
          value: "D",
          text: "You were mentioned in a comment",
        },
      ],
      correct: ["B"],
      explanation: "Orange = a pending task.",
    },
    {
      id: "M3-033",
      name: "m3-033",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "View pending tasks",
      type: "multiple_choice",
      question: "The notification icon over your user icon is red. What does it mean?",
      choices: [
        {
          value: "A",
          text: "Your subscription expired",
        },
        {
          value: "B",
          text: "A version was restored",
        },
        {
          value: "C",
          text: "A task was deleted",
        },
        {
          value: "D",
          text: "A task is urgent",
        },
      ],
      correct: ["D"],
      explanation: "If the task is urgent, the icon is red.",
    },
    {
      id: "M3-034",
      name: "m3-034",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "View pending tasks",
      type: "multiple_choice",
      question: "How do you open your list of pending tasks in the web app?",
      choices: [
        {
          value: "A",
          text: "Media → Tasks",
        },
        {
          value: "B",
          text: "Click your user icon → Pending tasks",
        },
        {
          value: "C",
          text: "Content → Recent",
        },
        {
          value: "D",
          text: "Settings → Tasks",
        },
      ],
      correct: ["B"],
      explanation: "Click your user icon and select Pending tasks.",
    },
    {
      id: "M3-035",
      name: "m3-035",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "View pending tasks",
      type: "multiple_choice",
      question: "How do you access the Pending Tasks page from Launch?",
      choices: [
        {
          value: "A",
          text: "Click 'View all my tasks' under the Tasks area in the entry or page editor",
        },
        {
          value: "B",
          text: "Use Release Actions",
        },
        {
          value: "C",
          text: "Use the bento menu → Tasks",
        },
        {
          value: "D",
          text: "Open the calendar",
        },
      ],
      correct: ["A"],
      explanation: "From Launch, use View all my tasks.",
    },
    {
      id: "M3-036",
      name: "m3-036",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Complete, reopen, and delete tasks",
      type: "multiple_choice",
      question: "Where do you resolve (complete) a task?",
      choices: [
        {
          value: "A",
          text: "By archiving the entry",
        },
        {
          value: "B",
          text: "On the Pending Tasks page, via the three-dot menu → Resolve",
        },
        {
          value: "C",
          text: "In the Content model",
        },
        {
          value: "D",
          text: "In the Launch calendar",
        },
      ],
      correct: ["B"],
      explanation: "Go to Pending Tasks and use the three-dot menu to Resolve or Delete.",
    },
    {
      id: "M3-037",
      name: "m3-037",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Complete, reopen, and delete tasks",
      type: "multiple_choice",
      question: "Where do you reopen a resolved task?",
      choices: [
        {
          value: "A",
          text: "On the Pending Tasks page",
        },
        {
          value: "B",
          text: "Tasks can't be reopened",
        },
        {
          value: "C",
          text: "In Organization settings",
        },
        {
          value: "D",
          text: "In the entry editor where the task was created → sidebar Tasks → Reopen",
        },
      ],
      correct: ["D"],
      explanation: "Reopen from the entry editor where the task was originally created.",
    },
    {
      id: "M3-038",
      name: "m3-038",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Complete, reopen, and delete tasks",
      type: "select_all",
      question: "Select all that apply: what can admins do with tasks?",
      choices: [
        {
          value: "A",
          text: "View tasks for any user in the space",
        },
        {
          value: "B",
          text: "Resolve tasks for any user",
        },
        {
          value: "C",
          text: "Change a user's billing plan",
        },
        {
          value: "D",
          text: "Delete tasks for any user",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Admins can view, resolve and delete tasks for any user in the space.",
    },
    {
      id: "M3-039",
      name: "m3-039",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Complete, reopen, and delete tasks",
      type: "select_all",
      question: "Select all that apply: where can you delete a task?",
      choices: [
        {
          value: "A",
          text: "In the entry editor sidebar",
        },
        {
          value: "B",
          text: "On the Pending Tasks page",
        },
        {
          value: "C",
          text: "In the Media tab",
        },
      ],
      correct: ["A", "B"],
      explanation: "You can delete from the Pending Tasks page or the entry editor.",
    },
    {
      id: "M3-040",
      name: "m3-040",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Complete, reopen, and delete tasks",
      type: "multiple_choice",
      question: "What happens to a task on the Pending Tasks page after you resolve it?",
      choices: [
        {
          value: "A",
          text: "It is published",
        },
        {
          value: "B",
          text: "It is emailed to all users",
        },
        {
          value: "C",
          text: "It disappears from the Pending Tasks page",
        },
        {
          value: "D",
          text: "It moves to Archived",
        },
      ],
      correct: ["C"],
      explanation: "The task disappears from the Pending Tasks page.",
    },
    {
      id: "M3-041",
      name: "m3-041",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "What are comments?",
      type: "multiple_choice",
      question: "Do you need to install an app from the Marketplace to use comments?",
      choices: [
        {
          value: "A",
          text: "Only on Premium",
        },
        {
          value: "B",
          text: "Yes, the Tasks app",
        },
        {
          value: "C",
          text: "No, comments are available to all customers without installing an app",
        },
        {
          value: "D",
          text: "Yes, the Comments app",
        },
      ],
      correct: ["C"],
      explanation: "Comments don't need a Marketplace app.",
    },
    {
      id: "M3-042",
      name: "m3-042",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "What are comments?",
      type: "select_all",
      question: "Select all that apply: where can you leave comments?",
      choices: [
        {
          value: "A",
          text: "On a specific field",
        },
        {
          value: "B",
          text: "Directly in an entry",
        },
        {
          value: "C",
          text: "On an organization's billing page",
        },
      ],
      correct: ["A", "B"],
      explanation: "You can leave comments in an entry or on a field.",
    },
    {
      id: "M3-043",
      name: "m3-043",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "What are comments?",
      type: "multiple_choice",
      question: "Why are comments useful for content operations?",
      choices: [
        {
          value: "A",
          text: "They let users collaborate without leaving the web app",
        },
        {
          value: "B",
          text: "They translate content",
        },
        {
          value: "C",
          text: "They replace roles",
        },
        {
          value: "D",
          text: "They block publishing",
        },
      ],
      correct: ["A"],
      explanation: "Comments allow collaboration without leaving the web app.",
    },
    {
      id: "M3-044",
      name: "m3-044",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Create and reply to comments",
      type: "multiple_choice",
      question: "Where do you create and reply to comments?",
      choices: [
        {
          value: "A",
          text: "The Comments tab in the entry sidebar",
        },
        {
          value: "B",
          text: "The Media tab",
        },
        {
          value: "C",
          text: "Organization settings",
        },
        {
          value: "D",
          text: "The References tab",
        },
      ],
      correct: ["A"],
      explanation: "Navigate to the Comments tab in the entry sidebar.",
    },
    {
      id: "M3-045",
      name: "m3-045",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Create and reply to comments",
      type: "select_all",
      question: "Select all that apply: what do comments help you do?",
      choices: [
        {
          value: "A",
          text: "Track conversations within the entry",
        },
        {
          value: "B",
          text: "Schedule releases",
        },
        {
          value: "C",
          text: "Create a dialogue between collaborators on the content's progress",
        },
      ],
      correct: ["A", "C"],
      explanation: "Comments track conversations in the entry and create dialogue between collaborators.",
    },
    {
      id: "M3-046",
      name: "m3-046",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "multiple_choice",
      question: "How do you mention a collaborator in a comment?",
      choices: [
        {
          value: "A",
          text: "Add a tag",
        },
        {
          value: "B",
          text: "Assign a task",
        },
        {
          value: "C",
          text: "Type '@' followed by their name",
        },
        {
          value: "D",
          text: "Type '#' followed by their name",
        },
      ],
      correct: ["C"],
      explanation: "Include '@' followed by the name.",
    },
    {
      id: "M3-047",
      name: "m3-047",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "select_all",
      question: "Select all that apply: who can you mention in a comment?",
      choices: [
        {
          value: "A",
          text: "Teams",
        },
        {
          value: "B",
          text: "Individual collaborators",
        },
        {
          value: "C",
          text: "Anyone outside the space by email",
        },
      ],
      correct: ["A", "B"],
      explanation: "You can mention individuals and teams.",
    },
    {
      id: "M3-048",
      name: "m3-048",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "multiple_choice",
      question: "Who defines teams within a space?",
      choices: [
        {
          value: "A",
          text: "Website visitors",
        },
        {
          value: "B",
          text: "Admins",
        },
        {
          value: "C",
          text: "Freelancers",
        },
        {
          value: "D",
          text: "Authors",
        },
      ],
      correct: ["B"],
      explanation: "Teams are defined by admins within a space.",
    },
    {
      id: "M3-049",
      name: "m3-049",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "multiple_choice",
      question: "You're mentioned in a comment. What happens next?",
      choices: [
        {
          value: "A",
          text: "You're added to the space as Admin",
        },
        {
          value: "B",
          text: "The entry is published",
        },
        {
          value: "C",
          text: "You get nothing",
        },
        {
          value: "D",
          text: "You get an email notification directing you to the entry",
        },
      ],
      correct: ["D"],
      explanation: "Mentioned users/teams get an email that directs them to the entry.",
    },
    {
      id: "M3-050",
      name: "m3-050",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "multiple_choice",
      question:
        "A comment @mentions Sam. Later, someone replies in the same thread without mentioning Sam. Does Sam get an email?",
      choices: [
        {
          value: "A",
          text: "Yes, but only for replies from admins",
        },
        {
          value: "B",
          text: "Only if the entry is published",
        },
        {
          value: "C",
          text: "No; replies and updates after the mention aren't automatically notified",
        },
        {
          value: "D",
          text: "Yes, for every reply",
        },
      ],
      correct: ["C"],
      explanation: "Following responses (replies or updates) are not subject to automatic notifications.",
    },
    {
      id: "M3-051",
      name: "m3-051",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Mentions in comments",
      type: "multiple_choice",
      question: "You mention a team in a comment. Who gets notified?",
      choices: [
        {
          value: "A",
          text: "Only the first member",
        },
        {
          value: "B",
          text: "Only the team admin",
        },
        {
          value: "C",
          text: "Each member of the team receives an email notification",
        },
        {
          value: "D",
          text: "Nobody",
        },
      ],
      correct: ["C"],
      explanation: "Each mentioned collaborator or team receives an email.",
    },
    {
      id: "M3-052",
      name: "m3-052",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Resolving comments",
      type: "multiple_choice",
      question: "How do you resolve a comment?",
      choices: [
        {
          value: "A",
          text: "Use the three-dot menu on the Pending Tasks page",
        },
        {
          value: "B",
          text: "Archive the comment",
        },
        {
          value: "C",
          text: "Click the checkmark in the top right corner of the comment box",
        },
        {
          value: "D",
          text: "Delete the entry",
        },
      ],
      correct: ["C"],
      explanation: "Resolve comments by clicking the checkmark.",
    },
    {
      id: "M3-053",
      name: "m3-053",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Resolving comments",
      type: "multiple_choice",
      question: "Where does a comment go when you resolve it?",
      choices: [
        {
          value: "A",
          text: "It becomes a task",
        },
        {
          value: "B",
          text: "It's removed from the 'Open comments' section",
        },
        {
          value: "C",
          text: "It moves to the Media tab",
        },
        {
          value: "D",
          text: "It's deleted permanently",
        },
      ],
      correct: ["B"],
      explanation: "Resolving removes it from Open comments.",
    },
    {
      id: "M3-054",
      name: "m3-054",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Resolving comments",
      type: "multiple_choice",
      question: "How do you view all resolved comments?",
      choices: [
        {
          value: "A",
          text: "Click the filter icon at the top of the comments sidebar",
        },
        {
          value: "B",
          text: "Open the References tab",
        },
        {
          value: "C",
          text: "Open Versions",
        },
        {
          value: "D",
          text: "Check Pending tasks",
        },
      ],
      correct: ["A"],
      explanation: "Use the filter icon to view resolved comments.",
    },
    {
      id: "M3-055",
      name: "m3-055",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Resolving comments",
      type: "multiple_choice",
      question: "How can you tell a comment was resolved?",
      choices: [
        {
          value: "A",
          text: "It's crossed out",
        },
        {
          value: "B",
          text: "It shows a lock icon",
        },
        {
          value: "C",
          text: "It turns red",
        },
        {
          value: "D",
          text: "A green checkmark appears at the top of the comment",
        },
      ],
      correct: ["D"],
      explanation: "A green checkmark indicates the comment was resolved.",
    },
    {
      id: "M3-056",
      name: "m3-056",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Resolving comments",
      type: "multiple_choice",
      question: "How do you unresolve a comment?",
      choices: [
        {
          value: "A",
          text: "Recreate the comment",
        },
        {
          value: "B",
          text: "Click on the checkmark again; it moves back to 'Open comments'",
        },
        {
          value: "C",
          text: "It can't be unresolved",
        },
        {
          value: "D",
          text: "Reopen it from the Pending Tasks page",
        },
      ],
      correct: ["B"],
      explanation: "Clicking the checkmark again unresolves it.",
    },
    {
      id: "M3-057",
      name: "m3-057",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Field-level comments",
      type: "multiple_choice",
      question: "What are field-level comments for?",
      choices: [
        {
          value: "A",
          text: "Giving feedback or discussing specific fields of your content",
        },
        {
          value: "B",
          text: "Commenting on the whole organization",
        },
        {
          value: "C",
          text: "Commenting on billing",
        },
        {
          value: "D",
          text: "Commenting on environments",
        },
      ],
      correct: ["A"],
      explanation: "Field-level comments let editors discuss specific fields.",
    },
    {
      id: "M3-058",
      name: "m3-058",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Field-level comments",
      type: "multiple_choice",
      question: "After adding a comment to a field, what appears?",
      choices: [
        {
          value: "A",
          text: "A new task",
        },
        {
          value: "B",
          text: "A field pointer icon with a number counter on the right side of the field",
        },
        {
          value: "C",
          text: "A locale label",
        },
        {
          value: "D",
          text: "A red border around the entry",
        },
      ],
      correct: ["B"],
      explanation: "A field pointer icon with a counter appears on the right of the field.",
    },
    {
      id: "M3-059",
      name: "m3-059",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Field-level comments",
      type: "multiple_choice",
      question: "When you click a field pointer, how is the comment shown in the sidebar?",
      choices: [
        {
          value: "A",
          text: "In a new browser tab",
        },
        {
          value: "B",
          text: "In the Launch calendar",
        },
        {
          value: "C",
          text: "With the author's role as the header",
        },
        {
          value: "D",
          text: "With the corresponding field name as the header",
        },
      ],
      correct: ["D"],
      explanation: "The comment appears with the field name as the header.",
    },
    {
      id: "M3-060",
      name: "m3-060",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Field-level comments",
      type: "multiple_choice",
      question: "How do you add a comment to the 'Page title' field?",
      choices: [
        {
          value: "A",
          text: "Add a tag called Page title",
        },
        {
          value: "B",
          text: "Type @Page title in any comment",
        },
        {
          value: "C",
          text: "Create a task named Page title",
        },
        {
          value: "D",
          text: "Select the field, then post a comment in the sidebar",
        },
      ],
      correct: ["D"],
      explanation: "Select the field and post a comment in the sidebar.",
    },
    {
      id: "M3-061",
      name: "m3-061",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "Where is the master list of all content entries in your space?",
      choices: [
        {
          value: "A",
          text: "Organization settings",
        },
        {
          value: "B",
          text: "The Content tab",
        },
        {
          value: "C",
          text: "The Media tab",
        },
        {
          value: "D",
          text: "The Content model tab",
        },
      ],
      correct: ["B"],
      explanation: "The Content tab holds the master list of all entries.",
    },
    {
      id: "M3-062",
      name: "m3-062",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "What does a view display?",
      choices: [
        {
          value: "A",
          text: "A list of releases",
        },
        {
          value: "B",
          text: "A list of the entries you searched for",
        },
        {
          value: "C",
          text: "A list of locales",
        },
        {
          value: "D",
          text: "A list of users",
        },
      ],
      correct: ["B"],
      explanation: "A view displays a list of the entries you searched for.",
    },
    {
      id: "M3-063",
      name: "m3-063",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "Who can create views and share them across the entire space?",
      choices: [
        {
          value: "A",
          text: "Only the organization owner",
        },
        {
          value: "B",
          text: "Translators",
        },
        {
          value: "C",
          text: "Freelancers",
        },
        {
          value: "D",
          text: "Space admins",
        },
      ],
      correct: ["D"],
      explanation: "Space admins can create and share views space-wide.",
    },
    {
      id: "M3-064",
      name: "m3-064",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "You save a view under 'my views'. Who can see it?",
      choices: [
        {
          value: "A",
          text: "Selected roles",
        },
        {
          value: "B",
          text: "All admins",
        },
        {
          value: "C",
          text: "Only you",
        },
        {
          value: "D",
          text: "Everyone in the organization",
        },
      ],
      correct: ["C"],
      explanation: "My views are only visible to you.",
    },
    {
      id: "M3-065",
      name: "m3-065",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "You save a view under 'shared views'. What can you choose next?",
      choices: [
        {
          value: "A",
          text: "Which roles should see the view",
        },
        {
          value: "B",
          text: "Which plan to upgrade to",
        },
        {
          value: "C",
          text: "Which environment to delete",
        },
        {
          value: "D",
          text: "Which locale the view uses",
        },
      ],
      correct: ["A"],
      explanation: "For shared views, you select which roles see it.",
    },
    {
      id: "M3-066",
      name: "m3-066",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "What are saved views?",
      type: "multiple_choice",
      question: "What is the purpose of saving content views with filters?",
      choices: [
        {
          value: "A",
          text: "To archive content",
        },
        {
          value: "B",
          text: "To accelerate content discovery for you and your team",
        },
        {
          value: "C",
          text: "To translate content",
        },
        {
          value: "D",
          text: "To publish entries",
        },
      ],
      correct: ["B"],
      explanation: "Saved views accelerate discovery.",
    },
    {
      id: "M3-067",
      name: "m3-067",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Create and save a new view",
      type: "multiple_choice",
      question: "Put the steps to create and save a new view in order.",
      choices: [
        {
          value: "A",
          text: "Search for content → click View → Create new view → choose visibility → Save view",
        },
        {
          value: "B",
          text: "Save view → Search → View → Create new view",
        },
        {
          value: "C",
          text: "Create new view → Save view → Search → choose visibility",
        },
        {
          value: "D",
          text: "View → Save view → Search → Create new view",
        },
      ],
      correct: ["A"],
      explanation: "Search, View, Create new view, visibility, Save view; it appears in the left sidebar.",
    },
    {
      id: "M3-069",
      name: "m3-069",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Create and save a new view",
      type: "multiple_choice",
      question: "Where does a saved view appear after you save it?",
      choices: [
        {
          value: "A",
          text: "In the left sidebar",
        },
        {
          value: "B",
          text: "In the References tab",
        },
        {
          value: "C",
          text: "In your email",
        },
        {
          value: "D",
          text: "In the Launch calendar",
        },
      ],
      correct: ["A"],
      explanation: "The saved view appears in the left sidebar.",
    },
    {
      id: "M3-070",
      name: "m3-070",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Recent views",
      type: "multiple_choice",
      question: "Where can you view and return to content you recently opened or edited?",
      choices: [
        {
          value: "A",
          text: "Content → Scheduled",
        },
        {
          value: "B",
          text: "Media → Recent uploads",
        },
        {
          value: "C",
          text: "Content → Recent",
        },
        {
          value: "D",
          text: "Launch → Calendar",
        },
      ],
      correct: ["C"],
      explanation: "Recent lists content you recently opened or edited.",
    },
    {
      id: "M3-071",
      name: "m3-071",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Recent views",
      type: "multiple_choice",
      question: "Do you need to create or save anything to use Recent?",
      choices: [
        {
          value: "A",
          text: "Yes, ask an admin",
        },
        {
          value: "B",
          text: "Yes, install an app",
        },
        {
          value: "C",
          text: "No, it's automatic",
        },
        {
          value: "D",
          text: "Yes, create a saved view",
        },
      ],
      correct: ["C"],
      explanation: "Recent is built in; no setup needed.",
    },
    {
      id: "M3-072",
      name: "m3-072",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Tips for customising and filtering",
      type: "multiple_choice",
      question: "What should you do first before creating and sharing views for your team?",
      choices: [
        {
          value: "A",
          text: "Create as many views as possible",
        },
        {
          value: "B",
          text: "Consult the needs of your team",
        },
        {
          value: "C",
          text: "Upgrade to Premium",
        },
        {
          value: "D",
          text: "Delete existing views",
        },
      ],
      correct: ["B"],
      explanation: "Be sure to consult the needs of your team first.",
    },
    {
      id: "M3-073",
      name: "m3-073",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Tips for customising and filtering",
      type: "multiple_choice",
      question: "CTAs on your site change often. What does the course suggest?",
      choices: [
        {
          value: "A",
          text: "Archive all CTAs",
        },
        {
          value: "B",
          text: "Move CTAs to a new space",
        },
        {
          value: "C",
          text: "Remove the CTA content type",
        },
        {
          value: "D",
          text: "Create a view of all CTA component entries",
        },
      ],
      correct: ["D"],
      explanation: "Create a view of all CTA component entries for quick access.",
    },
    {
      id: "M3-074",
      name: "m3-074",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Tips for customising and filtering",
      type: "multiple_choice",
      question: "Hero banners are rotated monthly. What does the course suggest?",
      choices: [
        {
          value: "A",
          text: "Use comments",
        },
        {
          value: "B",
          text: "Create a new content type each month",
        },
        {
          value: "C",
          text: "Create a view for all hero banner component entries",
        },
        {
          value: "D",
          text: "Delete old hero banners",
        },
      ],
      correct: ["C"],
      explanation: "Create a view for all hero banner component entries.",
    },
    {
      id: "M3-075",
      name: "m3-075",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Tips for customising and filtering",
      type: "multiple_choice",
      question: "Which kind of view does the course suggest you can also create, save and share?",
      choices: [
        {
          value: "A",
          text: "A view of billing invoices",
        },
        {
          value: "B",
          text: "A view of deleted entries",
        },
        {
          value: "C",
          text: "A view of other organizations' content",
        },
        {
          value: "D",
          text: "A view for a specific audience",
        },
      ],
      correct: ["D"],
      explanation: "The course suggests views for a specific audience as well.",
    },
    {
      id: "M3-076",
      name: "m3-076",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "What does the Reference view let you do?",
      choices: [
        {
          value: "A",
          text: "Gather every cross-linked entry and asset for an entry in a single view and apply bulk actions",
        },
        {
          value: "B",
          text: "Manage billing",
        },
        {
          value: "C",
          text: "Translate an entry",
        },
        {
          value: "D",
          text: "Create content types",
        },
      ],
      correct: ["A"],
      explanation: "The Reference view gathers linked content and supports bulk actions.",
    },
    {
      id: "M3-077",
      name: "m3-077",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "select_all",
      question: "Select all that apply: which bulk actions are available in the Reference view?",
      choices: [
        {
          value: "A",
          text: "Translate selected",
        },
        {
          value: "B",
          text: "Unpublish selected",
        },
        {
          value: "C",
          text: "Validate selected",
        },
        {
          value: "D",
          text: "Publish selected",
        },
        {
          value: "E",
          text: "Archive selected",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "The three bulk actions: Publish, Validate and Unpublish selected.",
    },
    {
      id: "M3-078",
      name: "m3-078",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "Which pricing plan includes the Reference view?",
      choices: [
        {
          value: "A",
          text: "Premium",
        },
        {
          value: "B",
          text: "All plans",
        },
        {
          value: "C",
          text: "Free",
        },
        {
          value: "D",
          text: "Lite",
        },
      ],
      correct: ["A"],
      explanation: "The Reference view is only available on the Premium plan.",
    },
    {
      id: "M3-079",
      name: "m3-079",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "What does 'Validate selected' do?",
      choices: [
        {
          value: "A",
          text: "Translates entries",
        },
        {
          value: "B",
          text: "Deletes invalid entries",
        },
        {
          value: "C",
          text: "Checks that the selected content passes validation checks",
        },
        {
          value: "D",
          text: "Publishes everything",
        },
      ],
      correct: ["C"],
      explanation: "Validate your content to make sure it passes validation checks.",
    },
    {
      id: "M3-080",
      name: "m3-080",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "select_all",
      question: "Select all that apply: what are benefits of the Reference view?",
      choices: [
        {
          value: "A",
          text: "Fewer errors",
        },
        {
          value: "B",
          text: "A better overview of your content",
        },
        {
          value: "C",
          text: "Greater confidence that all content is published",
        },
        {
          value: "D",
          text: "A faster workflow",
        },
        {
          value: "E",
          text: "Unlimited bulk action size",
        },
      ],
      correct: ["A", "B", "C", "D"],
      explanation: "It reduces errors, speeds up workflow, gives an overview and confidence.",
    },
    {
      id: "M3-081",
      name: "m3-081",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "What is the maximum number of items per bulk action?",
      choices: [
        {
          value: "A",
          text: "50",
        },
        {
          value: "B",
          text: "200",
        },
        {
          value: "C",
          text: "500",
        },
        {
          value: "D",
          text: "1,000",
        },
      ],
      correct: ["B"],
      explanation: "Technical limits: 200 items per bulk action.",
    },
    {
      id: "M3-082",
      name: "m3-082",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "How many active bulk actions can run at the same time per space?",
      choices: [
        {
          value: "A",
          text: "200",
        },
        {
          value: "B",
          text: "5",
        },
        {
          value: "C",
          text: "1",
        },
        {
          value: "D",
          text: "10",
        },
      ],
      correct: ["B"],
      explanation: "Technical limits: 5 active bulk actions per space.",
    },
    {
      id: "M3-083",
      name: "m3-083",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "What are references?",
      type: "multiple_choice",
      question: "How many levels deep can references go?",
      choices: [
        {
          value: "A",
          text: "10",
        },
        {
          value: "B",
          text: "5",
        },
        {
          value: "C",
          text: "3",
        },
        {
          value: "D",
          text: "Unlimited",
        },
      ],
      correct: ["A"],
      explanation: "Technical limits: references 10 levels deep.",
    },
    {
      id: "M3-084",
      name: "m3-084",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Troubleshooting references",
      type: "multiple_choice",
      question: "When is the References view best to use?",
      choices: [
        {
          value: "A",
          text: "Only in sandbox environments",
        },
        {
          value: "B",
          text: "Only for assets",
        },
        {
          value: "C",
          text: "Only for highly connected content",
        },
        {
          value: "D",
          text: "For viewing and publishing simpler content structures",
        },
      ],
      correct: ["D"],
      explanation: "The References view is best for simpler content structures.",
    },
    {
      id: "M3-085",
      name: "m3-085",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Troubleshooting references",
      type: "multiple_choice",
      question: "Your content is highly connected and the References view is hard to navigate. What should you do?",
      choices: [
        {
          value: "A",
          text: "Publish all references anyway",
        },
        {
          value: "B",
          text: "Delete the references",
        },
        {
          value: "C",
          text: "Create a new space",
        },
        {
          value: "D",
          text: "Individually select the entries and assets you want to publish",
        },
      ],
      correct: ["D"],
      explanation: "You may need to select entries and assets individually.",
    },
    {
      id: "M3-086",
      name: "m3-086",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish all references",
      type: "multiple_choice",
      question: "What are the steps to publish an entry and all its references?",
      choices: [
        {
          value: "A",
          text: "Content model → Sidebar → Publish",
        },
        {
          value: "B",
          text: "Media → select asset → Publish",
        },
        {
          value: "C",
          text: "Launch → calendar → Publish",
        },
        {
          value: "D",
          text: "Content → open the entry → References tab → click 'All' → Publish selected",
        },
      ],
      correct: ["D"],
      explanation: "Open the entry, go to References, tick All, then Publish selected.",
    },
    {
      id: "M3-087",
      name: "m3-087",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish all references",
      type: "multiple_choice",
      question: "After 'Publish selected' with All ticked, what is published?",
      choices: [
        {
          value: "A",
          text: "Nothing; it only validates",
        },
        {
          value: "B",
          text: "Only assets",
        },
        {
          value: "C",
          text: "Only the parent entry",
        },
        {
          value: "D",
          text: "The entry and all of its referenced entries",
        },
      ],
      correct: ["D"],
      explanation: "Your entry and all of its referenced entries are published.",
    },
    {
      id: "M3-088",
      name: "m3-088",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish selected references",
      type: "multiple_choice",
      question: "How do you publish only some of an entry's references?",
      choices: [
        {
          value: "A",
          text: "Tick 'All' → Publish selected",
        },
        {
          value: "B",
          text: "References tab → tick the checkboxes of the entries/assets you want → Publish selected",
        },
        {
          value: "C",
          text: "Use comments",
        },
        {
          value: "D",
          text: "Use Recent",
        },
      ],
      correct: ["B"],
      explanation: "Click the checkboxes against the references you want, then Publish selected.",
    },
    {
      id: "M3-089",
      name: "m3-089",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Validate a reference",
      type: "multiple_choice",
      question: "You select 10 references and one has a validation error. How many are published?",
      choices: [
        {
          value: "A",
          text: "10",
        },
        {
          value: "B",
          text: "None",
        },
        {
          value: "C",
          text: "Only the one with the error",
        },
        {
          value: "D",
          text: "9",
        },
      ],
      correct: ["B"],
      explanation: "If any selected reference has an error, none are published, to avoid inconsistencies.",
    },
    {
      id: "M3-090",
      name: "m3-090",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Validate a reference",
      type: "multiple_choice",
      question: "Why does Contentful publish none of the selected references if one has an error?",
      choices: [
        {
          value: "A",
          text: "To speed up publishing",
        },
        {
          value: "B",
          text: "To save storage",
        },
        {
          value: "C",
          text: "To protect billing data",
        },
        {
          value: "D",
          text: "To avoid inconsistencies in your content",
        },
      ],
      correct: ["D"],
      explanation: "It's all or nothing to avoid inconsistencies.",
    },
    {
      id: "M3-091",
      name: "m3-091",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Validate a reference",
      type: "multiple_choice",
      question: "How are entries and assets with errors shown in the reference list?",
      choices: [
        {
          value: "A",
          text: "They are deleted",
        },
        {
          value: "B",
          text: "They are hidden",
        },
        {
          value: "C",
          text: "They are moved to the end",
        },
        {
          value: "D",
          text: "They are highlighted",
        },
      ],
      correct: ["D"],
      explanation: "Entries and assets with errors are highlighted.",
    },
    {
      id: "M3-092",
      name: "m3-092",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Validate a reference",
      type: "multiple_choice",
      question: "How do you fix an entry with a validation error from the reference list?",
      choices: [
        {
          value: "A",
          text: "Delete it and recreate it",
        },
        {
          value: "B",
          text: "Archive the parent entry",
        },
        {
          value: "C",
          text: "Ask Contentful support",
        },
        {
          value: "D",
          text: "Click it to open its slide-in editor and make the fixes",
        },
      ],
      correct: ["D"],
      explanation: "Click the entry/asset to open its slide-in editor.",
    },
    {
      id: "M3-093",
      name: "m3-093",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Remove the References tab",
      type: "multiple_choice",
      question: "Where do you remove the References tab from the entry editor of a content type?",
      choices: [
        {
          value: "A",
          text: "Apps → Installed apps",
        },
        {
          value: "B",
          text: "Content model → Sidebar tab → remove Tasks",
        },
        {
          value: "C",
          text: "Settings → Roles",
        },
        {
          value: "D",
          text: "Content model → content type → Entry editors tab → click X on References → Save",
        },
      ],
      correct: ["D"],
      explanation: "Use the Entry editors tab of the content type.",
    },
    {
      id: "M3-094",
      name: "m3-094",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Remove the References tab",
      type: "multiple_choice",
      question:
        "In the content type editor, Tasks is added in the ___ tab and the References tab is removed in the ___ tab.",
      choices: [
        {
          value: "A",
          text: "Sidebar · Entry editors",
        },
        {
          value: "B",
          text: "Fields · Sidebar",
        },
        {
          value: "C",
          text: "Sidebar · Fields",
        },
        {
          value: "D",
          text: "Entry editors · Sidebar",
        },
      ],
      correct: ["A"],
      explanation: "Tasks are added via Sidebar; the References tab is removed via Entry editors.",
    },
    {
      id: "M3-095",
      name: "m3-095",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "What are versions?",
      type: "multiple_choice",
      question: "What is a version?",
      choices: [
        {
          value: "A",
          text: "A snapshot of an entry at a specific time",
        },
        {
          value: "B",
          text: "A locale",
        },
        {
          value: "C",
          text: "A release",
        },
        {
          value: "D",
          text: "A copy of a space",
        },
      ],
      correct: ["A"],
      explanation: "A version is a snapshot of an entry at a specific time.",
    },
    {
      id: "M3-096",
      name: "m3-096",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "What are versions?",
      type: "multiple_choice",
      question: "When are new versions saved?",
      choices: [
        {
          value: "A",
          text: "Only when archiving",
        },
        {
          value: "B",
          text: "When further changes are made and published after the entry was first published",
        },
        {
          value: "C",
          text: "Every hour automatically",
        },
        {
          value: "D",
          text: "Every time you save a draft",
        },
      ],
      correct: ["B"],
      explanation: "After an entry is published, further published changes are saved as versions.",
    },
    {
      id: "M3-097",
      name: "m3-097",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "What are versions?",
      type: "multiple_choice",
      question: "In which environment is versioning available?",
      choices: [
        {
          value: "A",
          text: "Only in Launch",
        },
        {
          value: "B",
          text: "Only the master environment",
        },
        {
          value: "C",
          text: "All environments",
        },
        {
          value: "D",
          text: "Only sandbox environments",
        },
      ],
      correct: ["B"],
      explanation: "Versioning is only available on the master environment.",
    },
    {
      id: "M3-098",
      name: "m3-098",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "What are versions?",
      type: "multiple_choice",
      question: "Where can you track an entry's versions?",
      choices: [
        {
          value: "A",
          text: "In the Media tab",
        },
        {
          value: "B",
          text: "In the Pending Tasks page",
        },
        {
          value: "C",
          text: "In the sidebar of the entry editor",
        },
        {
          value: "D",
          text: "In Organization settings",
        },
      ],
      correct: ["C"],
      explanation: "Track versions in the entry editor sidebar.",
    },
    {
      id: "M3-099",
      name: "m3-099",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Compare published versions",
      type: "multiple_choice",
      question: "In the version compare screen, which side shows the old version?",
      choices: [
        {
          value: "A",
          text: "The right side",
        },
        {
          value: "B",
          text: "The top",
        },
        {
          value: "C",
          text: "The left side",
        },
        {
          value: "D",
          text: "A separate tab",
        },
      ],
      correct: ["C"],
      explanation: "Left = old version (pick the date), right = current version.",
    },
    {
      id: "M3-100",
      name: "m3-100",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Compare published versions",
      type: "multiple_choice",
      question: "How do you choose which value to keep for an individual field when comparing versions?",
      choices: [
        {
          value: "A",
          text: "Select the radio button for that field on the old or current side",
        },
        {
          value: "B",
          text: "Drag the field",
        },
        {
          value: "C",
          text: "Add a comment",
        },
        {
          value: "D",
          text: "Tick Show only differences",
        },
      ],
      correct: ["A"],
      explanation: "Each field has a radio button to choose old or current.",
    },
    {
      id: "M3-101",
      name: "m3-101",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Compare published versions",
      type: "multiple_choice",
      question: "Which option switches every field to the old version at once?",
      choices: [
        {
          value: "A",
          text: "Show only differences",
        },
        {
          value: "B",
          text: "Select all fields from this version",
        },
        {
          value: "C",
          text: "Apply all",
        },
        {
          value: "D",
          text: "Restore everything",
        },
      ],
      correct: ["B"],
      explanation: "Select all fields from this version restores the whole old version.",
    },
    {
      id: "M3-102",
      name: "m3-102",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Access versions",
      type: "multiple_choice",
      question: "How many published versions does the entry editor sidebar show?",
      choices: [
        {
          value: "A",
          text: "The last 10",
        },
        {
          value: "B",
          text: "The last 3",
        },
        {
          value: "C",
          text: "The last 7",
        },
        {
          value: "D",
          text: "All of them",
        },
      ],
      correct: ["C"],
      explanation: "The entry editor only shows the last 7 published versions.",
    },
    {
      id: "M3-103",
      name: "m3-103",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Access versions",
      type: "multiple_choice",
      question: "Where can you find ALL previously published versions of an entry?",
      choices: [
        {
          value: "A",
          text: "In Organization settings",
        },
        {
          value: "B",
          text: "In the Media tab",
        },
        {
          value: "C",
          text: "In the Launch calendar",
        },
        {
          value: "D",
          text: "In the title (date) dropdown on the comparison page",
        },
      ],
      correct: ["D"],
      explanation: "All versions are available via the title dropdown on the comparison page.",
    },
    {
      id: "M3-104",
      name: "m3-104",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Restore a previously published version",
      type: "multiple_choice",
      question: "You restore an old version and click 'Apply changes'. Is it live?",
      choices: [
        {
          value: "A",
          text: "Yes, after 24 hours",
        },
        {
          value: "B",
          text: "No, changes won't take effect until you publish the entry",
        },
        {
          value: "C",
          text: "Only in preview",
        },
        {
          value: "D",
          text: "Yes, immediately",
        },
      ],
      correct: ["B"],
      explanation: "Changes won't take effect until you publish.",
    },
    {
      id: "M3-105",
      name: "m3-105",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Restore a previously published version",
      type: "multiple_choice",
      question: "Put the steps to restore a previous version in order.",
      choices: [
        {
          value: "A",
          text: "Select the entry → sidebar Versions → select a version → Compare with current version → choose changes → Apply changes → publish",
        },
        {
          value: "B",
          text: "Versions → publish → Apply changes → Compare",
        },
        {
          value: "C",
          text: "Apply changes → select version → publish → Compare",
        },
        {
          value: "D",
          text: "Publish → Compare → Versions → Apply",
        },
      ],
      correct: ["A"],
      explanation: "Open the entry, choose the version, compare, apply, then publish.",
    },
    {
      id: "M3-106",
      name: "m3-106",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Restore a previously published version",
      type: "multiple_choice",
      question: "After clicking 'Apply changes' on a published entry, what is its status?",
      choices: [
        {
          value: "A",
          text: "Archived",
        },
        {
          value: "B",
          text: "Draft",
        },
        {
          value: "C",
          text: "Published",
        },
        {
          value: "D",
          text: "Changed",
        },
      ],
      correct: ["D"],
      explanation: "The entry now has pending changes, so it's Changed until you publish.",
    },
    {
      id: "M3-107",
      name: "m3-107",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "What are tasks?",
      type: "select_all",
      question: "Select all that apply: what does a task have?",
      choices: [
        {
          value: "A",
          text: "A locale",
        },
        {
          value: "B",
          text: "An assignee (user or team)",
        },
        {
          value: "C",
          text: "An optional due date",
        },
        {
          value: "D",
          text: "A description",
        },
        {
          value: "E",
          text: "A content type",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "Tasks have a description, assignee and optional due date.",
    },
    {
      id: "M3-108",
      name: "m3-108",
      module: "3. Laying the foundation for smarter content operations",
      section: "Tasks",
      lesson: "Create and assign a task",
      type: "multiple_choice",
      question: "What should a task description provide?",
      choices: [
        {
          value: "A",
          text: "The locale code",
        },
        {
          value: "B",
          text: "Instructions on which actions should be taken for the entry",
        },
        {
          value: "C",
          text: "The billing details",
        },
        {
          value: "D",
          text: "The entry's full text",
        },
      ],
      correct: ["B"],
      explanation: "Add a description with instructions on the actions to take.",
    },
    {
      id: "M3-109",
      name: "m3-109",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Create and reply to comments",
      type: "multiple_choice",
      question: "When writing a comment, what does typing '@' do?",
      choices: [
        {
          value: "A",
          text: "Lets you mention and notify a user or team",
        },
        {
          value: "B",
          text: "Creates a task",
        },
        {
          value: "C",
          text: "Adds a tag",
        },
        {
          value: "D",
          text: "Publishes the entry",
        },
      ],
      correct: ["A"],
      explanation: "Type @ to mention and notify a user or team.",
    },
    {
      id: "M3-110",
      name: "m3-110",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "Create and reply to comments",
      type: "multiple_choice",
      question: "Where in the entry sidebar is the Comments tab?",
      choices: [
        {
          value: "A",
          text: "In Organization settings",
        },
        {
          value: "B",
          text: "In the Media tab",
        },
        {
          value: "C",
          text: "In Launch",
        },
        {
          value: "D",
          text: "Next to the General and Info tabs",
        },
      ],
      correct: ["D"],
      explanation: "The sidebar has General · Comments · Info tabs.",
    },
    {
      id: "M3-111",
      name: "m3-111",
      module: "3. Laying the foundation for smarter content operations",
      section: "Comments",
      lesson: "What are comments?",
      type: "multiple_choice",
      question: "What's the difference between comments and tasks regarding publishing?",
      choices: [
        {
          value: "A",
          text: "Comments block publishing; tasks can't",
        },
        {
          value: "B",
          text: "Both block publishing",
        },
        {
          value: "C",
          text: "Tasks can block publishing; comments can't",
        },
        {
          value: "D",
          text: "Neither can be used on entries",
        },
      ],
      correct: ["C"],
      explanation: "Comments are for conversation; tasks can prevent publishing.",
    },
    {
      id: "M3-112",
      name: "m3-112",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Recent views",
      type: "select_all",
      question: "Select all that apply: which columns does the Recent table show?",
      choices: [
        {
          value: "A",
          text: "Content Type",
        },
        {
          value: "B",
          text: "Activity",
        },
        {
          value: "C",
          text: "Billing owner",
        },
        {
          value: "D",
          text: "Name",
        },
        {
          value: "E",
          text: "Status",
        },
      ],
      correct: ["A", "B", "D", "E"],
      explanation: "Recent shows Name, Status, Content Type and Activity.",
    },
    {
      id: "M3-113",
      name: "m3-113",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Recent views",
      type: "multiple_choice",
      question: "What does the Activity column in Recent show?",
      choices: [
        {
          value: "A",
          text: "The number of versions",
        },
        {
          value: "B",
          text: "What you did (e.g. viewed or published) and when",
        },
        {
          value: "C",
          text: "Who owns the billing",
        },
        {
          value: "D",
          text: "The locale",
        },
      ],
      correct: ["B"],
      explanation: "Activity shows your action and its timing.",
    },
    {
      id: "M3-114",
      name: "m3-114",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Create and save a new view",
      type: "multiple_choice",
      question: "Where do views that only you can see appear in the sidebar?",
      choices: [
        {
          value: "A",
          text: "Under Shared views",
        },
        {
          value: "B",
          text: "In the Media tab",
        },
        {
          value: "C",
          text: "Under Private views (with a lock icon)",
        },
        {
          value: "D",
          text: "Under Status",
        },
      ],
      correct: ["C"],
      explanation: "Private views are only visible to you.",
    },
    {
      id: "M3-115",
      name: "m3-115",
      module: "3. Laying the foundation for smarter content operations",
      section: "Saved views",
      lesson: "Create and save a new view",
      type: "multiple_choice",
      question: "What is the maximum length of a saved view's name?",
      choices: [
        {
          value: "A",
          text: "No limit",
        },
        {
          value: "B",
          text: "32 characters",
        },
        {
          value: "C",
          text: "256 characters",
        },
        {
          value: "D",
          text: "8 characters",
        },
      ],
      correct: ["B"],
      explanation: "The Save as view dialog limits the name to 32 characters.",
    },
    {
      id: "M3-116",
      name: "m3-116",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Troubleshooting references",
      type: "multiple_choice",
      question: "Why can publishing 'All' on a highly connected homepage be risky?",
      choices: [
        {
          value: "A",
          text: "It deletes content",
        },
        {
          value: "B",
          text: "It may publish other people's unfinished drafts",
        },
        {
          value: "C",
          text: "It changes billing",
        },
        {
          value: "D",
          text: "It removes locales",
        },
      ],
      correct: ["B"],
      explanation: "On highly connected content, select only what you need.",
    },
    {
      id: "M3-117",
      name: "m3-117",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish selected references",
      type: "multiple_choice",
      question: "What's the only difference between 'publish all references' and 'publish selected references'?",
      choices: [
        {
          value: "A",
          text: "Ticking individual checkboxes instead of the 'All' checkbox",
        },
        {
          value: "B",
          text: "One uses Launch",
        },
        {
          value: "C",
          text: "One is Free only",
        },
        {
          value: "D",
          text: "One needs a custom role",
        },
      ],
      correct: ["A"],
      explanation: "Both use Publish selected; the selection differs.",
    },
    {
      id: "M3-118",
      name: "m3-118",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish selected references",
      type: "multiple_choice",
      question: "In the References tab, which quick-select options let you tick items by status?",
      choices: [
        {
          value: "A",
          text: "Locale codes",
        },
        {
          value: "B",
          text: "Archived only",
        },
        {
          value: "C",
          text: "Tags",
        },
        {
          value: "D",
          text: "Changed, Draft and Published",
        },
      ],
      correct: ["D"],
      explanation: "The Select area includes All, Changed, Draft and Published.",
    },
    {
      id: "M3-119",
      name: "m3-119",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Publish all references",
      type: "multiple_choice",
      question: "Before clicking 'All' and 'Publish selected', what's a good first check?",
      choices: [
        {
          value: "A",
          text: "Delete old versions",
        },
        {
          value: "B",
          text: "Change the locale",
        },
        {
          value: "C",
          text: "Archive the entry",
        },
        {
          value: "D",
          text: "Run 'Validate selected' to catch errors",
        },
      ],
      correct: ["D"],
      explanation: "Validating first catches errors before publishing.",
    },
    {
      id: "M3-120",
      name: "m3-120",
      module: "3. Laying the foundation for smarter content operations",
      section: "References",
      lesson: "Remove the References tab",
      type: "multiple_choice",
      question: "Is the References tab removed for the whole space or per content type?",
      choices: [
        {
          value: "A",
          text: "Per locale",
        },
        {
          value: "B",
          text: "Per content type",
        },
        {
          value: "C",
          text: "Per user",
        },
        {
          value: "D",
          text: "For the whole space",
        },
      ],
      correct: ["B"],
      explanation: "It's removed from the entry editor of a specific content type.",
    },
    {
      id: "M3-121",
      name: "m3-121",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Access versions",
      type: "multiple_choice",
      question: "Put the steps to access an entry's versions in order.",
      choices: [
        {
          value: "A",
          text: "Versions → select the entry → publish",
        },
        {
          value: "B",
          text: "Media → Versions → Compare",
        },
        {
          value: "C",
          text: "Select the entry → sidebar Versions → select a version → Compare with current version",
        },
        {
          value: "D",
          text: "Compare → select the entry → Versions",
        },
      ],
      correct: ["C"],
      explanation: "Open the entry, find Versions, choose one, compare.",
    },
    {
      id: "M3-122",
      name: "m3-122",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "What are versions?",
      type: "multiple_choice",
      question: "Does saving a draft (never published) create versions?",
      choices: [
        {
          value: "A",
          text: "Yes, every save",
        },
        {
          value: "B",
          text: "No, versions are saved after an entry has been published",
        },
        {
          value: "C",
          text: "Only in sandbox",
        },
        {
          value: "D",
          text: "Only on Premium",
        },
      ],
      correct: ["B"],
      explanation: "Versions start after the entry has been published.",
    },
    {
      id: "M3-123",
      name: "m3-123",
      module: "3. Laying the foundation for smarter content operations",
      section: "Versions",
      lesson: "Compare published versions",
      type: "multiple_choice",
      question: "In the compare screen, what does 'Show only differences (4)' mean?",
      choices: [
        {
          value: "A",
          text: "4 users edited it",
        },
        {
          value: "B",
          text: "4 fields differ between the two versions",
        },
        {
          value: "C",
          text: "There are 4 versions",
        },
        {
          value: "D",
          text: "4 locales exist",
        },
      ],
      correct: ["B"],
      explanation: "The number shows how many fields differ.",
    },
    {
      id: "M4-001",
      name: "m4-001",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "What does an organization role control?",
      choices: [
        {
          value: "A",
          text: "Which fields are required",
        },
        {
          value: "B",
          text: "Whether a user can invite new users or update the organization's subscription plan and billing",
        },
        {
          value: "C",
          text: "Which locale a user edits",
        },
        {
          value: "D",
          text: "The actions a user can perform on content in a space",
        },
      ],
      correct: ["B"],
      explanation: "Organization roles are for administering the organization.",
    },
    {
      id: "M4-002",
      name: "m4-002",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "What do space roles control?",
      choices: [
        {
          value: "A",
          text: "Inviting users to the organization",
        },
        {
          value: "B",
          text: "Billing and subscription",
        },
        {
          value: "C",
          text: "The actions a user can perform within a particular space",
        },
        {
          value: "D",
          text: "Creating new organizations",
        },
      ],
      correct: ["C"],
      explanation: "Space roles cover actions a user can perform within a space.",
    },
    {
      id: "M4-003",
      name: "m4-003",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "How many organization roles can a user have?",
      choices: [
        {
          value: "A",
          text: "Exactly one",
        },
        {
          value: "B",
          text: "One per space",
        },
        {
          value: "C",
          text: "As many as needed",
        },
        {
          value: "D",
          text: "None",
        },
      ],
      correct: ["A"],
      explanation: "Every user needs, and can only have, one organization role.",
    },
    {
      id: "M4-004",
      name: "m4-004",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "Who is assigned the Owner role by default?",
      choices: [
        {
          value: "A",
          text: "The first person invited",
        },
        {
          value: "B",
          text: "Every admin",
        },
        {
          value: "C",
          text: "The user who creates the organization",
        },
        {
          value: "D",
          text: "Contentful support",
        },
      ],
      correct: ["C"],
      explanation: "By default, the creator of the organization is the Owner.",
    },
    {
      id: "M4-005",
      name: "m4-005",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "When is a user's organization role assigned?",
      choices: [
        {
          value: "A",
          text: "When they join a team",
        },
        {
          value: "B",
          text: "When they publish their first entry",
        },
        {
          value: "C",
          text: "When a space is created",
        },
        {
          value: "D",
          text: "When the user is invited to the organization",
        },
      ],
      correct: ["D"],
      explanation: "Organization roles are assigned when a user is invited.",
    },
    {
      id: "M4-006",
      name: "m4-006",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "select_all",
      question: "Select all that apply: which are the four organization roles?",
      choices: [
        {
          value: "A",
          text: "Developer",
        },
        {
          value: "B",
          text: "Freelancer",
        },
        {
          value: "C",
          text: "Org Admin",
        },
        {
          value: "D",
          text: "Owner",
        },
        {
          value: "E",
          text: "Editor",
        },
        {
          value: "F",
          text: "Member",
        },
      ],
      correct: ["A", "C", "D", "F"],
      explanation: "The four organization roles: Owner, Org Admin, Developer and Member.",
    },
    {
      id: "M4-007",
      name: "m4-007",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question:
        "Which organization role can manage everything at the organization level except billing and subscription?",
      choices: [
        {
          value: "A",
          text: "Member",
        },
        {
          value: "B",
          text: "Developer",
        },
        {
          value: "C",
          text: "Org Admin",
        },
        {
          value: "D",
          text: "Owner",
        },
      ],
      correct: ["C"],
      explanation: "Org Admin = everything except billing and subscription.",
    },
    {
      id: "M4-008",
      name: "m4-008",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "Which organization role can only access the spaces and teams they are added to?",
      choices: [
        {
          value: "A",
          text: "Member",
        },
        {
          value: "B",
          text: "Owner",
        },
        {
          value: "C",
          text: "Org Admin",
        },
        {
          value: "D",
          text: "Developer",
        },
      ],
      correct: ["A"],
      explanation: "Member = only spaces and teams they're added to.",
    },
    {
      id: "M4-009",
      name: "m4-009",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question:
        "Which organization role can manage organizational development entities and access the spaces and teams they're added to?",
      choices: [
        {
          value: "A",
          text: "Owner",
        },
        {
          value: "B",
          text: "Developer",
        },
        {
          value: "C",
          text: "Member",
        },
        {
          value: "D",
          text: "Org Admin",
        },
      ],
      correct: ["B"],
      explanation: "Developer manages org development entities.",
    },
    {
      id: "M4-010",
      name: "m4-010",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "How many Owners must an organization have at minimum?",
      choices: [
        {
          value: "A",
          text: "Zero",
        },
        {
          value: "B",
          text: "Exactly two",
        },
        {
          value: "C",
          text: "At least one",
        },
        {
          value: "D",
          text: "One per space",
        },
      ],
      correct: ["C"],
      explanation: "There must always be at least one owner.",
    },
    {
      id: "M4-011",
      name: "m4-011",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "Which organization role will most users in your organization have?",
      choices: [
        {
          value: "A",
          text: "Owner",
        },
        {
          value: "B",
          text: "Developer",
        },
        {
          value: "C",
          text: "Member",
        },
        {
          value: "D",
          text: "Org Admin",
        },
      ],
      correct: ["C"],
      explanation: "Most users in your space will be Members.",
    },
    {
      id: "M4-012",
      name: "m4-012",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "select_all",
      question: "Select all that apply: what is true about space roles?",
      choices: [
        {
          value: "A",
          text: "An individual space role and a team space role combine their permissions",
        },
        {
          value: "B",
          text: "They can be assigned to individual users and to teams",
        },
        {
          value: "C",
          text: "Every user can only have one space role in total",
        },
        {
          value: "D",
          text: "A user in multiple spaces can have different roles per space",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Space roles go to users and teams, can differ per space, and combine.",
    },
    {
      id: "M4-013",
      name: "m4-013",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "Space roles can be customized on which plans?",
      choices: [
        {
          value: "A",
          text: "Lite plans only",
        },
        {
          value: "B",
          text: "Free plans",
        },
        {
          value: "C",
          text: "Enterprise (Premium) plans",
        },
        {
          value: "D",
          text: "All plans",
        },
      ],
      correct: ["C"],
      explanation: "Space roles can be customized on enterprise plans.",
    },
    {
      id: "M4-014",
      name: "m4-014",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "select_all",
      question: "Select all that apply: what can an Org Admin do?",
      choices: [
        {
          value: "A",
          text: "Add spaces",
        },
        {
          value: "B",
          text: "Invite users to the organization, add them to spaces and assign space roles",
        },
        {
          value: "C",
          text: "Edit billing and subscription",
        },
        {
          value: "D",
          text: "See all spaces in the organization",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Org Admins manage spaces and people, but not billing.",
    },
    {
      id: "M4-015",
      name: "m4-015",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "select_all",
      question: "Select all that apply: what can a Space Admin do?",
      choices: [
        {
          value: "A",
          text: "Change roles for users who are in the space through a team",
        },
        {
          value: "B",
          text: "Create new roles (if available)",
        },
        {
          value: "C",
          text: "Change space roles for individual users",
        },
        {
          value: "D",
          text: "Edit permissions for each role within a space",
        },
        {
          value: "E",
          text: "Delete and duplicate roles",
        },
      ],
      correct: ["B", "C", "D", "E"],
      explanation: "Space Admins manage roles inside a space, but not for users added via a team.",
    },
    {
      id: "M4-016",
      name: "m4-016",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question:
        "A Space Admin wants to change the role of a user who is part of the space only through a team. Can they do it as an individual change?",
      choices: [
        {
          value: "A",
          text: "No; Space Admins can change roles only for individual users, not those in the space as a team",
        },
        {
          value: "B",
          text: "Yes, always",
        },
        {
          value: "C",
          text: "Only on Free plans",
        },
        {
          value: "D",
          text: "Only the user can",
        },
      ],
      correct: ["A"],
      explanation: "Space Admins can't change space roles for users who are part of the space as a team.",
    },
    {
      id: "M4-017",
      name: "m4-017",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Organisation roles vs. space roles",
      type: "multiple_choice",
      question: "What's the difference between spaces and organizations?",
      choices: [
        {
          value: "A",
          text: "They're the same thing",
        },
        {
          value: "B",
          text: "Spaces are for developers only",
        },
        {
          value: "C",
          text: "Spaces are where you interact with content; organizations are where you administer your spaces",
        },
        {
          value: "D",
          text: "Organizations hold content; spaces hold billing",
        },
      ],
      correct: ["C"],
      explanation: "Spaces = content work; organizations = administration.",
    },
    {
      id: "M4-018",
      name: "m4-018",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "select_all",
      question: "Select all that apply: which kinds of space roles exist?",
      choices: [
        {
          value: "A",
          text: "Default roles with preset permissions",
        },
        {
          value: "B",
          text: "Custom roles with permissions selected by users",
        },
        {
          value: "C",
          text: "Billing roles",
        },
      ],
      correct: ["A", "B"],
      explanation: "There are default roles and custom roles.",
    },
    {
      id: "M4-019",
      name: "m4-019",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "select_all",
      question: "Select all that apply: which are the five default space roles?",
      choices: [
        {
          value: "A",
          text: "Author",
        },
        {
          value: "B",
          text: "Owner",
        },
        {
          value: "C",
          text: "Freelancer",
        },
        {
          value: "D",
          text: "Member",
        },
        {
          value: "E",
          text: "Translator",
        },
        {
          value: "F",
          text: "Admin",
        },
        {
          value: "G",
          text: "Editor",
        },
      ],
      correct: ["A", "C", "E", "F", "G"],
      explanation: "Default space roles: Admin, Editor, Author, Translator, Freelancer.",
    },
    {
      id: "M4-020",
      name: "m4-020",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which default space role has unlimited access to all content and actions in the space?",
      choices: [
        {
          value: "A",
          text: "Editor",
        },
        {
          value: "B",
          text: "Admin",
        },
        {
          value: "C",
          text: "Owner",
        },
        {
          value: "D",
          text: "Author",
        },
      ],
      correct: ["B"],
      explanation: "Administrators have unlimited access in the space.",
    },
    {
      id: "M4-021",
      name: "m4-021",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question:
        "Which default space role can create, edit, publish, archive and delete all content (under a master environment)?",
      choices: [
        {
          value: "A",
          text: "Freelancer",
        },
        {
          value: "B",
          text: "Translator",
        },
        {
          value: "C",
          text: "Author",
        },
        {
          value: "D",
          text: "Editor",
        },
      ],
      correct: ["D"],
      explanation: "Editors can create, edit, publish, archive and delete all content.",
    },
    {
      id: "M4-022",
      name: "m4-022",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which default space role can create and edit all content but cannot publish?",
      choices: [
        {
          value: "A",
          text: "Editor",
        },
        {
          value: "B",
          text: "Author",
        },
        {
          value: "C",
          text: "Admin",
        },
        {
          value: "D",
          text: "Translator",
        },
      ],
      correct: ["B"],
      explanation: "Authors create and edit all content but can't publish.",
    },
    {
      id: "M4-023",
      name: "m4-023",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which default space role can edit content only in a selected locale?",
      choices: [
        {
          value: "A",
          text: "Translator",
        },
        {
          value: "B",
          text: "Editor",
        },
        {
          value: "C",
          text: "Author",
        },
        {
          value: "D",
          text: "Freelancer",
        },
      ],
      correct: ["A"],
      explanation: "Translators edit content in a selected locale.",
    },
    {
      id: "M4-024",
      name: "m4-024",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question:
        "Which default space role can create content and edit or delete only the content they create, but cannot publish?",
      choices: [
        {
          value: "A",
          text: "Freelancer",
        },
        {
          value: "B",
          text: "Editor",
        },
        {
          value: "C",
          text: "Translator",
        },
        {
          value: "D",
          text: "Author",
        },
      ],
      correct: ["A"],
      explanation: "Freelancers edit/delete only their own content and can't publish.",
    },
    {
      id: "M4-025",
      name: "m4-025",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "select_all",
      question: "Select all that apply: which default space roles cannot publish content?",
      choices: [
        {
          value: "A",
          text: "Freelancer",
        },
        {
          value: "B",
          text: "Editor",
        },
        {
          value: "C",
          text: "Admin",
        },
        {
          value: "D",
          text: "Author",
        },
      ],
      correct: ["A", "D"],
      explanation: "Authors and Freelancers can't publish.",
    },
    {
      id: "M4-026",
      name: "m4-026",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Who is assigned the Administrator role in a space by default?",
      choices: [
        {
          value: "A",
          text: "Nobody",
        },
        {
          value: "B",
          text: "The organization Owner always",
        },
        {
          value: "C",
          text: "The first Author",
        },
        {
          value: "D",
          text: "The user who creates the space",
        },
      ],
      correct: ["D"],
      explanation: "A user who creates a space is assigned the Administrator role.",
    },
    {
      id: "M4-027",
      name: "m4-027",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Who can edit and delete roles in a space?",
      choices: [
        {
          value: "A",
          text: "Only space Administrators",
        },
        {
          value: "B",
          text: "Authors",
        },
        {
          value: "C",
          text: "Any user",
        },
        {
          value: "D",
          text: "Editors",
        },
      ],
      correct: ["A"],
      explanation: "Only space Administrators can edit and delete roles.",
    },
    {
      id: "M4-028",
      name: "m4-028",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which statement about the space Administrator role is correct?",
      choices: [
        {
          value: "A",
          text: "It's removed when a space is created",
        },
        {
          value: "B",
          text: "It can be renamed by Authors",
        },
        {
          value: "C",
          text: "Any Editor can delete it",
        },
        {
          value: "D",
          text: "It cannot be changed or deleted",
        },
      ],
      correct: ["D"],
      explanation: "The administrator role cannot be changed or deleted.",
    },
    {
      id: "M4-029",
      name: "m4-029",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which space roles are available on the Free plan?",
      choices: [
        {
          value: "A",
          text: "All default roles",
        },
        {
          value: "B",
          text: "Administrator and Editor",
        },
        {
          value: "C",
          text: "Only Administrator",
        },
        {
          value: "D",
          text: "Administrator, Editor and Author",
        },
      ],
      correct: ["B"],
      explanation: "Free: Administrator and Editor.",
    },
    {
      id: "M4-030",
      name: "m4-030",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "multiple_choice",
      question: "Which space roles are available on the Lite plan?",
      choices: [
        {
          value: "A",
          text: "Administrator and Editor",
        },
        {
          value: "B",
          text: "Administrator, Editor and Author",
        },
        {
          value: "C",
          text: "All roles including Custom",
        },
        {
          value: "D",
          text: "Translator and Freelancer only",
        },
      ],
      correct: ["B"],
      explanation: "Lite adds Author.",
    },
    {
      id: "M4-031",
      name: "m4-031",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding space roles and permissions",
      type: "select_all",
      question: "Select all that apply: which roles require a Premium plan (or above)?",
      choices: [
        {
          value: "A",
          text: "Administrator",
        },
        {
          value: "B",
          text: "Custom roles",
        },
        {
          value: "C",
          text: "Editor",
        },
        {
          value: "D",
          text: "Freelancer",
        },
        {
          value: "E",
          text: "Translator",
        },
      ],
      correct: ["B", "D", "E"],
      explanation: "Translator, Freelancer and Custom roles are Premium and above.",
    },
    {
      id: "M4-032",
      name: "m4-032",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "Is a custom role an organization role or a space role?",
      choices: [
        {
          value: "A",
          text: "Neither",
        },
        {
          value: "B",
          text: "Both",
        },
        {
          value: "C",
          text: "An organization role",
        },
        {
          value: "D",
          text: "A space role",
        },
      ],
      correct: ["D"],
      explanation: "A custom role is a space role, not an organization role.",
    },
    {
      id: "M4-033",
      name: "m4-033",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "Who sets up and allocates permissions for custom roles?",
      choices: [
        {
          value: "A",
          text: "The Space Admin",
        },
        {
          value: "B",
          text: "Contentful support",
        },
        {
          value: "C",
          text: "Any Author",
        },
        {
          value: "D",
          text: "The Translator",
        },
      ],
      correct: ["A"],
      explanation: "Your Space Admin sets up custom roles.",
    },
    {
      id: "M4-034",
      name: "m4-034",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "Which plan lets you create custom roles?",
      choices: [
        {
          value: "A",
          text: "Premium",
        },
        {
          value: "B",
          text: "Any plan",
        },
        {
          value: "C",
          text: "Free",
        },
        {
          value: "D",
          text: "Lite",
        },
      ],
      correct: ["A"],
      explanation: "Custom roles are available on Premium plans.",
    },
    {
      id: "M4-035",
      name: "m4-035",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "What's the main rule to remember about permissions?",
      choices: [
        {
          value: "A",
          text: "Anything that is not explicitly allowed is denied",
        },
        {
          value: "B",
          text: "All permissions are allowed by default",
        },
        {
          value: "C",
          text: "Anything not explicitly denied is allowed",
        },
        {
          value: "D",
          text: "Permissions only apply to assets",
        },
      ],
      correct: ["A"],
      explanation: "Anything not explicitly allowed is denied.",
    },
    {
      id: "M4-036",
      name: "m4-036",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question:
        "A Legal Approver custom role has rules to read and edit Terms and Conditions entries but nothing about publishing. Can they publish?",
      choices: [
        {
          value: "A",
          text: "Only assets",
        },
        {
          value: "B",
          text: "Only on Fridays",
        },
        {
          value: "C",
          text: "No",
        },
        {
          value: "D",
          text: "Yes",
        },
      ],
      correct: ["C"],
      explanation: "Publishing wasn't explicitly allowed, so it's denied.",
    },
    {
      id: "M4-037",
      name: "m4-037",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "Where do space admins access role permissions?",
      choices: [
        {
          value: "A",
          text: "Apps → Marketplace",
        },
        {
          value: "B",
          text: "Media → Settings",
        },
        {
          value: "C",
          text: "Settings → Roles and permissions",
        },
        {
          value: "D",
          text: "Content model → Sidebar",
        },
      ],
      correct: ["C"],
      explanation: "Space admins go to Settings > Roles and permissions.",
    },
    {
      id: "M4-038",
      name: "m4-038",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "select_all",
      question: "Select all that apply: which permission tabs can be customized for roles?",
      choices: [
        {
          value: "A",
          text: "Content",
        },
        {
          value: "B",
          text: "Billing",
        },
        {
          value: "C",
          text: "Environments",
        },
        {
          value: "D",
          text: "Media",
        },
        {
          value: "E",
          text: "Permissions",
        },
        {
          value: "F",
          text: "Locales",
        },
      ],
      correct: ["A", "C", "D", "E"],
      explanation: "The tabs: Content, Media, Environments and Permissions.",
    },
    {
      id: "M4-039",
      name: "m4-039",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "select_all",
      question: "Select all that apply: which actions can be configured in the Content tab?",
      choices: [
        {
          value: "A",
          text: "Invite users",
        },
        {
          value: "B",
          text: "Archive/unarchive",
        },
        {
          value: "C",
          text: "Publish/unpublish",
        },
        {
          value: "D",
          text: "Delete",
        },
        {
          value: "E",
          text: "Edit",
        },
        {
          value: "F",
          text: "Read",
        },
        {
          value: "G",
          text: "Bill",
        },
        {
          value: "H",
          text: "Create",
        },
      ],
      correct: ["B", "C", "D", "E", "F", "H"],
      explanation: "Content actions: read, edit, create, delete, archive/unarchive, publish/unpublish.",
    },
    {
      id: "M4-040",
      name: "m4-040",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "In the Content tab, which entry scopes can a rule apply to?",
      choices: [
        {
          value: "A",
          text: "Only archived entries",
        },
        {
          value: "B",
          text: "Only published entries",
        },
        {
          value: "C",
          text: "Any entry, entries created by the user, or a specific entry",
        },
        {
          value: "D",
          text: "Only entries in other spaces",
        },
      ],
      correct: ["C"],
      explanation: "Entries: any entry, entries created by user, a specific entry.",
    },
    {
      id: "M4-041",
      name: "m4-041",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "In the Content tab, which content type scopes can a rule apply to?",
      choices: [
        {
          value: "A",
          text: "All content types or a specific content type",
        },
        {
          value: "B",
          text: "Only reference fields",
        },
        {
          value: "C",
          text: "Only media fields",
        },
        {
          value: "D",
          text: "Only one locale",
        },
      ],
      correct: ["A"],
      explanation: "Content types: all content types or a specific one.",
    },
    {
      id: "M4-042",
      name: "m4-042",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "What does the Media tab let you configure permissions for?",
      choices: [
        {
          value: "A",
          text: "API keys",
        },
        {
          value: "B",
          text: "Assets",
        },
        {
          value: "C",
          text: "Entries",
        },
        {
          value: "D",
          text: "Locales",
        },
      ],
      correct: ["B"],
      explanation: "The Media tab configures permissions for assets.",
    },
    {
      id: "M4-043",
      name: "m4-043",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "In the Media tab, the Legal Approver can read and edit assets with a certain tag. Which tag?",
      choices: [
        {
          value: "A",
          text: "Legal",
        },
        {
          value: "B",
          text: "Draft",
        },
        {
          value: "C",
          text: "Public",
        },
        {
          value: "D",
          text: "Approved",
        },
      ],
      correct: ["A"],
      explanation: "The example allows read/edit on any asset tagged 'legal'.",
    },
    {
      id: "M4-044",
      name: "m4-044",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "select_all",
      question: "Select all that apply: what can you configure in the Environments tab?",
      choices: [
        {
          value: "A",
          text: "Managing content types",
        },
        {
          value: "B",
          text: "Billing",
        },
        {
          value: "C",
          text: "Managing tags",
        },
        {
          value: "D",
          text: "Access to environments",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "Environments tab: access environments, manage content types, manage tags.",
    },
    {
      id: "M4-045",
      name: "m4-045",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "select_all",
      question: "Select all that apply: what does the Permissions tab cover?",
      choices: [
        {
          value: "A",
          text: "Publishing entries",
        },
        {
          value: "B",
          text: "Accessing existing API keys",
        },
        {
          value: "C",
          text: "Modifying space settings",
        },
        {
          value: "D",
          text: "Creating/updating API keys",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "Permissions tab: space settings, accessing API keys, creating/updating API keys.",
    },
    {
      id: "M4-046",
      name: "m4-046",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "What is the default state of the options in the Permissions tab?",
      choices: [
        {
          value: "A",
          text: "All unchecked",
        },
        {
          value: "B",
          text: "Only space settings checked",
        },
        {
          value: "C",
          text: "Depends on the locale",
        },
        {
          value: "D",
          text: "All checked",
        },
      ],
      correct: ["A"],
      explanation: "They're unchecked by default because most roles shouldn't change these settings.",
    },
    {
      id: "M4-047",
      name: "m4-047",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "select_all",
      question: "Select all that apply: which questions should you answer before creating custom roles?",
      choices: [
        {
          value: "A",
          text: "Who needs access to this space and its content?",
        },
        {
          value: "B",
          text: "What level of access does each person need, and do I need roles beyond the out-of-the-box ones?",
        },
        {
          value: "C",
          text: "Which colour should the role badge be?",
        },
      ],
      correct: ["A", "B"],
      explanation: "Ask who needs access and what level of access is needed.",
    },
    {
      id: "M4-048",
      name: "m4-048",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding custom roles and permissions",
      type: "multiple_choice",
      question: "Are role permissions customizable only for custom roles?",
      choices: [
        {
          value: "A",
          text: "Only for Freelancers",
        },
        {
          value: "B",
          text: "Yes, only custom roles",
        },
        {
          value: "C",
          text: "Only for the Admin role",
        },
        {
          value: "D",
          text: "No, they can be customized for both out-of-the-box and custom roles",
        },
      ],
      correct: ["D"],
      explanation: "Permissions can be customized for both out-of-the-box and custom roles.",
    },
    {
      id: "M4-049",
      name: "m4-049",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "What is a team in Contentful?",
      choices: [
        {
          value: "A",
          text: "A group of locales",
        },
        {
          value: "B",
          text: "A group of spaces",
        },
        {
          value: "C",
          text: "A group of content types",
        },
        {
          value: "D",
          text: "A group of users working in the same organization",
        },
      ],
      correct: ["D"],
      explanation: "A team is a group of users in the same organization.",
    },
    {
      id: "M4-050",
      name: "m4-050",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "What is the main benefit of teams?",
      choices: [
        {
          value: "A",
          text: "Creating content types",
        },
        {
          value: "B",
          text: "Managing large groups of users with far fewer clicks",
        },
        {
          value: "C",
          text: "Translating content automatically",
        },
        {
          value: "D",
          text: "Hosting websites",
        },
      ],
      correct: ["B"],
      explanation: "Teams make it easy to manage large groups of users.",
    },
    {
      id: "M4-051",
      name: "m4-051",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "Which plan are teams available on?",
      choices: [
        {
          value: "A",
          text: "Premium",
        },
        {
          value: "B",
          text: "Free",
        },
        {
          value: "C",
          text: "All plans",
        },
        {
          value: "D",
          text: "Lite",
        },
      ],
      correct: ["A"],
      explanation: "Teams are only available on Premium.",
    },
    {
      id: "M4-052",
      name: "m4-052",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question:
        "A user is an Author individually and an Editor through a team (no custom deny rules). Which permissions apply?",
      choices: [
        {
          value: "A",
          text: "No permissions",
        },
        {
          value: "B",
          text: "The combined (most permissive) set: everything an Author and an Editor can do",
        },
        {
          value: "C",
          text: "Only Author permissions",
        },
        {
          value: "D",
          text: "Only Editor permissions",
        },
      ],
      correct: ["B"],
      explanation: "In most cases, a user has the most permissive set of access rights.",
    },
    {
      id: "M4-053",
      name: "m4-053",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "When does the MOST RESTRICTIVE set of permissions apply to a user with multiple roles?",
      choices: [
        {
          value: "A",
          text: "When the user is an Owner",
        },
        {
          value: "B",
          text: "Never",
        },
        {
          value: "C",
          text: "Always",
        },
        {
          value: "D",
          text: "When a custom role explicitly denies certain activities",
        },
      ],
      correct: ["D"],
      explanation: "Custom roles with explicit denies make the most restrictive permissions apply.",
    },
    {
      id: "M4-054",
      name: "m4-054",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "What does the course suggest about individual access rights once you use teams?",
      choices: [
        {
          value: "A",
          text: "You might manage all access through teams and keep individual roles for exceptional cases",
        },
        {
          value: "B",
          text: "You must delete all teams",
        },
        {
          value: "C",
          text: "Individual roles are required for everyone",
        },
        {
          value: "D",
          text: "Teams and individual roles can't coexist",
        },
      ],
      correct: ["A"],
      explanation: "Consider managing access via teams, reserving individual roles for exceptions.",
    },
    {
      id: "M4-055",
      name: "m4-055",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "In a functional team (e.g. all translators), how should space roles be assigned?",
      choices: [
        {
          value: "A",
          text: "Give the team the same space memberships and the same space role",
        },
        {
          value: "B",
          text: "Teams can't have roles",
        },
        {
          value: "C",
          text: "Give each member a different organization role",
        },
        {
          value: "D",
          text: "Give no role to the team and assign individually",
        },
      ],
      correct: ["A"],
      explanation: "Functional teams share space memberships and space roles.",
    },
    {
      id: "M4-056",
      name: "m4-056",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question:
        "In a cross-functional team (e.g. a new campaign with mixed roles), how should space roles be assigned?",
      choices: [
        {
          value: "A",
          text: "Give the whole team one role",
        },
        {
          value: "B",
          text: "Give the team the same space memberships but assign roles individually",
        },
        {
          value: "C",
          text: "Don't add the team to any space",
        },
        {
          value: "D",
          text: "Make everyone an Admin",
        },
      ],
      correct: ["B"],
      explanation: "Cross-functional teams share memberships, but roles are assigned at the individual level.",
    },
    {
      id: "M4-057",
      name: "m4-057",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "Who can create and manage teams?",
      choices: [
        {
          value: "A",
          text: "Space Editors",
        },
        {
          value: "B",
          text: "Authors",
        },
        {
          value: "C",
          text: "Freelancers",
        },
        {
          value: "D",
          text: "Organization Owners or Organization Admins",
        },
      ],
      correct: ["D"],
      explanation: "You need to be an Organization Owner or Admin.",
    },
    {
      id: "M4-058",
      name: "m4-058",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "multiple_choice",
      question: "Where do you create a new team?",
      choices: [
        {
          value: "A",
          text: "Organization settings and subscriptions → Teams → add/new team",
        },
        {
          value: "B",
          text: "Media → Teams",
        },
        {
          value: "C",
          text: "Launch → Teams",
        },
        {
          value: "D",
          text: "Content model → Teams",
        },
      ],
      correct: ["A"],
      explanation: "Go to Organization settings, choose Teams, add a team.",
    },
    {
      id: "M4-059",
      name: "m4-059",
      module: "4. Optimizing content operations for scale",
      section: "Roles and governance",
      lesson: "Understanding teams",
      type: "select_all",
      question: "Select all that apply: what are the two main ways customers organize teams?",
      choices: [
        {
          value: "A",
          text: "Locale teams",
        },
        {
          value: "B",
          text: "Cross-functional teams",
        },
        {
          value: "C",
          text: "Functional teams",
        },
        {
          value: "D",
          text: "Billing teams",
        },
      ],
      correct: ["B", "C"],
      explanation: "Functional and cross-functional teams.",
    },
    {
      id: "M4-060",
      name: "m4-060",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question: "What does a workflow represent?",
      choices: [
        {
          value: "A",
          text: "A user role",
        },
        {
          value: "B",
          text: "The content production lifecycle",
        },
        {
          value: "C",
          text: "A content type",
        },
        {
          value: "D",
          text: "The billing cycle",
        },
      ],
      correct: ["B"],
      explanation: "A workflow represents the content production lifecycle.",
    },
    {
      id: "M4-061",
      name: "m4-061",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question: "What does the Workflows feature help ensure?",
      choices: [
        {
          value: "A",
          text: "That content is translated automatically",
        },
        {
          value: "B",
          text: "That billing is correct",
        },
        {
          value: "C",
          text: "That images are compressed",
        },
        {
          value: "D",
          text: "That the right people take the right actions, from first draft to publication",
        },
      ],
      correct: ["D"],
      explanation: "Workflows keep content flowing by ensuring the right people take the right actions.",
    },
    {
      id: "M4-062",
      name: "m4-062",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question: "Which plan is Workflows available on?",
      choices: [
        {
          value: "A",
          text: "Lite",
        },
        {
          value: "B",
          text: "Premium",
        },
        {
          value: "C",
          text: "All plans",
        },
        {
          value: "D",
          text: "Free",
        },
      ],
      correct: ["B"],
      explanation: "Workflows is only available on Premium.",
    },
    {
      id: "M4-063",
      name: "m4-063",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "select_all",
      question: "Select all that apply: what can teams define for each workflow step?",
      choices: [
        {
          value: "A",
          text: "Who needs to be involved",
        },
        {
          value: "B",
          text: "What actions must be taken",
        },
        {
          value: "C",
          text: "When a step is complete",
        },
        {
          value: "D",
          text: "Which fields the content type has",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Each step defines who, what actions and when it's complete.",
    },
    {
      id: "M4-064",
      name: "m4-064",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "select_all",
      question: "Select all that apply: how can workflow steps keep stakeholders informed?",
      choices: [
        {
          value: "A",
          text: "Send Slack notifications",
        },
        {
          value: "B",
          text: "Send Microsoft Teams notifications",
        },
        {
          value: "C",
          text: "Send email notifications",
        },
        {
          value: "D",
          text: "Generate Contentful Tasks",
        },
        {
          value: "E",
          text: "Send SMS to customers",
        },
      ],
      correct: ["A", "B", "C", "D"],
      explanation: "Steps can generate Tasks and notify via email, Slack or Microsoft Teams.",
    },
    {
      id: "M4-065",
      name: "m4-065",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question: "What kinds of processes does Workflows automate?",
      choices: [
        {
          value: "A",
          text: "Image creation",
        },
        {
          value: "B",
          text: "Manual and error-prone processes like collaboration, editing, reviews and approvals",
        },
        {
          value: "C",
          text: "Website hosting",
        },
        {
          value: "D",
          text: "Payment processing",
        },
      ],
      correct: ["B"],
      explanation: "Workflows automates manual, error-prone processes.",
    },
    {
      id: "M4-066",
      name: "m4-066",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question:
        "In the example workflow, after the editor reviews the author's draft and requests changes, what does the author do next?",
      choices: [
        {
          value: "A",
          text: "Archives the entry",
        },
        {
          value: "B",
          text: "Publishes the entry",
        },
        {
          value: "C",
          text: "Asks Legal to publish",
        },
        {
          value: "D",
          text: "Makes the changes and re-submits for review",
        },
      ],
      correct: ["D"],
      explanation: "Ted makes changes and resubmits; Marsha then approves.",
    },
    {
      id: "M4-067",
      name: "m4-067",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question:
        "In the example workflow, who reviews the content after the editor approves the edit and before publishing?",
      choices: [
        {
          value: "A",
          text: "Legal",
        },
        {
          value: "B",
          text: "The customer",
        },
        {
          value: "C",
          text: "The designer",
        },
        {
          value: "D",
          text: "The author again",
        },
      ],
      correct: ["A"],
      explanation: "Marsha asks Legal to review before publishing.",
    },
    {
      id: "M4-068",
      name: "m4-068",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Contentful Workflows",
      type: "multiple_choice",
      question: "Can an editor request further changes after content is published in the example workflow?",
      choices: [
        {
          value: "A",
          text: "No, published content is locked",
        },
        {
          value: "B",
          text: "Only via Launch",
        },
        {
          value: "C",
          text: "Only Owners can",
        },
        {
          value: "D",
          text: "Yes, she can request further changes in a published entry",
        },
      ],
      correct: ["D"],
      explanation: "Marsha can request further changes in a published entry.",
    },
    {
      id: "M4-069",
      name: "m4-069",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "Who has permission to create a workflow?",
      choices: [
        {
          value: "A",
          text: "Space owners and admins",
        },
        {
          value: "B",
          text: "Translators",
        },
        {
          value: "C",
          text: "Freelancers",
        },
        {
          value: "D",
          text: "Authors",
        },
      ],
      correct: ["A"],
      explanation: "Only space owners and admins can create workflows.",
    },
    {
      id: "M4-070",
      name: "m4-070",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "Where do you go to create a workflow?",
      choices: [
        {
          value: "A",
          text: "Content model → Workflows",
        },
        {
          value: "B",
          text: "The 'AI & Automations' tab → Workflows",
        },
        {
          value: "C",
          text: "Organization settings → Workflows",
        },
        {
          value: "D",
          text: "Media → Workflows",
        },
      ],
      correct: ["B"],
      explanation: "Navigate to AI & Automations and select Workflows.",
    },
    {
      id: "M4-071",
      name: "m4-071",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "There are no workflows yet. Which button do you click?",
      choices: [
        {
          value: "A",
          text: "Start workflow",
        },
        {
          value: "B",
          text: "Add Step",
        },
        {
          value: "C",
          text: "New release",
        },
        {
          value: "D",
          text: "Create your first Workflow",
        },
      ],
      correct: ["D"],
      explanation: "If none are configured, click Create your first Workflow.",
    },
    {
      id: "M4-072",
      name: "m4-072",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "select_all",
      question: "Select all that apply: which fields are required when setting up a new workflow and its steps?",
      choices: [
        {
          value: "A",
          text: "The workflow description",
        },
        {
          value: "B",
          text: "The step description",
        },
        {
          value: "C",
          text: "The workflow name",
        },
        {
          value: "D",
          text: "Each step's name",
        },
      ],
      correct: ["C", "D"],
      explanation: "Name is required; descriptions are optional.",
    },
    {
      id: "M4-073",
      name: "m4-073",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "Where do you choose which content types a workflow applies to?",
      choices: [
        {
          value: "A",
          text: "In Settings → Locales",
        },
        {
          value: "B",
          text: "In the Media tab",
        },
        {
          value: "C",
          text: "Under 'Content types' on the Workflow details page",
        },
        {
          value: "D",
          text: "In each entry's References tab",
        },
      ],
      correct: ["C"],
      explanation: "Under Content types, select the content type(s).",
    },
    {
      id: "M4-074",
      name: "m4-074",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "select_all",
      question: "Select all that apply: what are the Workflow Start options?",
      choices: [
        {
          value: "A",
          text: "Random",
        },
        {
          value: "B",
          text: "Scheduled by Launch only",
        },
        {
          value: "C",
          text: "Manual",
        },
        {
          value: "D",
          text: "Automatic",
        },
      ],
      correct: ["C", "D"],
      explanation: "Workflow Start can be manual or automatic.",
    },
    {
      id: "M4-075",
      name: "m4-075",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "With 'Automatic start', what happens to new entries?",
      choices: [
        {
          value: "A",
          text: "They're archived",
        },
        {
          value: "B",
          text: "They are automatically set to the first step once created",
        },
        {
          value: "C",
          text: "They're published immediately",
        },
        {
          value: "D",
          text: "Nothing until an admin approves",
        },
      ],
      correct: ["B"],
      explanation: "Automatic start sets new entries to the first step.",
    },
    {
      id: "M4-076",
      name: "m4-076",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "Does Automatic start apply to entries created BEFORE the workflow was configured?",
      choices: [
        {
          value: "A",
          text: "Only to published entries",
        },
        {
          value: "B",
          text: "No, only to new entries or pages created after it is configured to the sidebar",
        },
        {
          value: "C",
          text: "Yes, to all entries",
        },
        {
          value: "D",
          text: "Only to archived entries",
        },
      ],
      correct: ["B"],
      explanation: "Automatic start applies to new entries/pages created after configuration.",
    },
    {
      id: "M4-077",
      name: "m4-077",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "With 'Manual start', how is an entry moved to the first step?",
      choices: [
        {
          value: "A",
          text: "Click 'Start workflow' in the sidebar",
        },
        {
          value: "B",
          text: "Publish the entry",
        },
        {
          value: "C",
          text: "It happens automatically",
        },
        {
          value: "D",
          text: "Add a tag",
        },
      ],
      correct: ["A"],
      explanation: "For manual start, click Start workflow in the sidebar.",
    },
    {
      id: "M4-078",
      name: "m4-078",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "select_all",
      question: "Select all that apply: what can you set when adding a workflow step?",
      choices: [
        {
          value: "A",
          text: "Description details",
        },
        {
          value: "B",
          text: "A color to visually separate steps",
        },
        {
          value: "C",
          text: "A billing plan",
        },
        {
          value: "D",
          text: "A step name",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Add step: name, color and description.",
    },
    {
      id: "M4-079",
      name: "m4-079",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "What do 'Rules' on a workflow step configure?",
      choices: [
        {
          value: "A",
          text: "Which assets are public",
        },
        {
          value: "B",
          text: "Who can change steps or cancel workflows, and who can edit an entry in this step",
        },
        {
          value: "C",
          text: "The billing owner",
        },
        {
          value: "D",
          text: "Which locales exist",
        },
      ],
      correct: ["B"],
      explanation: "Rules set who can change steps/cancel and who can edit in the step.",
    },
    {
      id: "M4-080",
      name: "m4-080",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "What do 'Automations' on a workflow step configure?",
      choices: [
        {
          value: "A",
          text: "Who can cancel the workflow",
        },
        {
          value: "B",
          text: "Actions triggered automatically when the step is reached",
        },
        {
          value: "C",
          text: "Which users are Owners",
        },
        {
          value: "D",
          text: "Which content types exist",
        },
      ],
      correct: ["B"],
      explanation: "Automations are actions executed automatically when the step is reached.",
    },
    {
      id: "M4-081",
      name: "m4-081",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "select_all",
      question: "Select all that apply: which actions can be added as workflow automations?",
      choices: [
        {
          value: "A",
          text: "Tasks",
        },
        {
          value: "B",
          text: "Notifications",
        },
        {
          value: "C",
          text: "AI actions",
        },
        {
          value: "D",
          text: "Billing changes",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Actions include AI actions, notifications or tasks.",
    },
    {
      id: "M4-082",
      name: "m4-082",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Create a Workflow",
      type: "multiple_choice",
      question: "Can a workflow step complete itself and move to the next step?",
      choices: [
        {
          value: "A",
          text: "Only in Launch",
        },
        {
          value: "B",
          text: "Only with the Owner role",
        },
        {
          value: "C",
          text: "Yes, by configuring an automation to proceed to the next step after it completes",
        },
        {
          value: "D",
          text: "No, never",
        },
      ],
      correct: ["C"],
      explanation: "Optionally enable a step to auto-complete via automation.",
    },
    {
      id: "M4-083",
      name: "m4-083",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "select_all",
      question: "Select all that apply: which factors should you consider when creating workflows?",
      choices: [
        {
          value: "A",
          text: "Your team",
        },
        {
          value: "B",
          text: "Your technical set up",
        },
        {
          value: "C",
          text: "Governance",
        },
        {
          value: "D",
          text: "Internal vs. external workflows",
        },
        {
          value: "E",
          text: "Your website's colour scheme",
        },
        {
          value: "F",
          text: "Localization",
        },
      ],
      correct: ["A", "B", "C", "D", "F"],
      explanation: "The five factors: team, governance, internal vs external, technical set up, localization.",
    },
    {
      id: "M4-084",
      name: "m4-084",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "multiple_choice",
      question:
        "Which workflow planning factor asks whether you'll use webhooks for notifications or the Content Management API?",
      choices: [
        {
          value: "A",
          text: "Governance",
        },
        {
          value: "B",
          text: "Localization",
        },
        {
          value: "C",
          text: "Your team",
        },
        {
          value: "D",
          text: "Your technical set up",
        },
      ],
      correct: ["D"],
      explanation: "Technical set up covers webhooks, the CMA and other integrations.",
    },
    {
      id: "M4-085",
      name: "m4-085",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "multiple_choice",
      question:
        "Which workflow planning factor asks whether localized content needs a separate workflow and whether you work with external translators?",
      choices: [
        {
          value: "A",
          text: "Technical set up",
        },
        {
          value: "B",
          text: "Your team",
        },
        {
          value: "C",
          text: "Localization",
        },
        {
          value: "D",
          text: "Governance",
        },
      ],
      correct: ["C"],
      explanation: "Localization covers separate workflows and external translators.",
    },
    {
      id: "M4-086",
      name: "m4-086",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "multiple_choice",
      question: "Which workflow planning factor asks what user roles and permissions are needed?",
      choices: [
        {
          value: "A",
          text: "Technical set up",
        },
        {
          value: "B",
          text: "Your team",
        },
        {
          value: "C",
          text: "Localization",
        },
        {
          value: "D",
          text: "Governance",
        },
      ],
      correct: ["D"],
      explanation: "Governance covers user roles and permissions.",
    },
    {
      id: "M4-087",
      name: "m4-087",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "multiple_choice",
      question:
        "Which workflow planning factor asks how the team works internally and which tools it uses outside Contentful?",
      choices: [
        {
          value: "A",
          text: "Internal vs. external workflows",
        },
        {
          value: "B",
          text: "Your team",
        },
        {
          value: "C",
          text: "Governance",
        },
        {
          value: "D",
          text: "Localization",
        },
      ],
      correct: ["A"],
      explanation: "Internal vs external looks at internal process and outside tools.",
    },
    {
      id: "M4-088",
      name: "m4-088",
      module: "4. Optimizing content operations for scale",
      section: "Workflows",
      lesson: "Workflows for your team",
      type: "multiple_choice",
      question: "Which workflow planning factor asks which roles need to be incorporated into the content workflow?",
      choices: [
        {
          value: "A",
          text: "Localization",
        },
        {
          value: "B",
          text: "Your team",
        },
        {
          value: "C",
          text: "Technical set up",
        },
        {
          value: "D",
          text: "Governance",
        },
      ],
      correct: ["B"],
      explanation: "Your team = which roles are part of the workflow.",
    },
    {
      id: "M4-089",
      name: "m4-089",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "What is content preview?",
      type: "multiple_choice",
      question: "What does content preview let content managers do?",
      choices: [
        {
          value: "A",
          text: "Translate content",
        },
        {
          value: "B",
          text: "See how content looks on a local or online site before publishing",
        },
        {
          value: "C",
          text: "Publish content automatically",
        },
        {
          value: "D",
          text: "Delete old versions",
        },
      ],
      correct: ["B"],
      explanation: "Preview shows how content looks before publishing.",
    },
    {
      id: "M4-090",
      name: "m4-090",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "What is content preview?",
      type: "select_all",
      question: "Select all that apply: which preview modes does Contentful support?",
      choices: [
        {
          value: "A",
          text: "Traditional content preview",
        },
        {
          value: "B",
          text: "Live preview",
        },
        {
          value: "C",
          text: "Billing preview",
        },
        {
          value: "D",
          text: "Print preview",
        },
      ],
      correct: ["A", "B"],
      explanation: "Contentful supports traditional content preview and live preview.",
    },
    {
      id: "M4-091",
      name: "m4-091",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "What is content preview?",
      type: "multiple_choice",
      question: "Where does traditional content preview open?",
      choices: [
        {
          value: "A",
          text: "In a new tab",
        },
        {
          value: "B",
          text: "In an email",
        },
        {
          value: "C",
          text: "On the same page as the entry editor",
        },
        {
          value: "D",
          text: "In Launch",
        },
      ],
      correct: ["A"],
      explanation: "Traditional preview opens in a new tab.",
    },
    {
      id: "M4-092",
      name: "m4-092",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "What is content preview?",
      type: "multiple_choice",
      question: "Which preview mode shows content on the same page as the entry editor, with changes live as you type?",
      choices: [
        {
          value: "A",
          text: "Live preview",
        },
        {
          value: "B",
          text: "Version compare",
        },
        {
          value: "C",
          text: "Launch preview",
        },
        {
          value: "D",
          text: "Traditional content preview",
        },
      ],
      correct: ["A"],
      explanation: "Live preview shows content on the same page and updates as you type.",
    },
    {
      id: "M4-093",
      name: "m4-093",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "What is content preview?",
      type: "multiple_choice",
      question: "In traditional content preview, where do you switch between preview modes?",
      choices: [
        {
          value: "A",
          text: "In the web app's 'Content preview' window; the selected mode applies to all your content previews",
        },
        {
          value: "B",
          text: "In Launch",
        },
        {
          value: "C",
          text: "In Organization settings",
        },
        {
          value: "D",
          text: "In each entry's References tab",
        },
      ],
      correct: ["A"],
      explanation: "You switch modes in the Content preview window; it applies to all previews.",
    },
    {
      id: "M4-094",
      name: "m4-094",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "When is it typically easiest to set up content previews?",
      choices: [
        {
          value: "A",
          text: "Only during migrations",
        },
        {
          value: "B",
          text: "At the beginning of a Contentful project",
        },
        {
          value: "C",
          text: "After launch",
        },
        {
          value: "D",
          text: "Never",
        },
      ],
      correct: ["B"],
      explanation: "It's typically easier to set up previews at the beginning.",
    },
    {
      id: "M4-095",
      name: "m4-095",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Who are the end users of Contentful whose needs should be prioritized when planning previews?",
      choices: [
        {
          value: "A",
          text: "Billing owners",
        },
        {
          value: "B",
          text: "Website visitors",
        },
        {
          value: "C",
          text: "Content authors",
        },
        {
          value: "D",
          text: "Developers only",
        },
      ],
      correct: ["C"],
      explanation: "Content authors are the end users; involve them early.",
    },
    {
      id: "M4-096",
      name: "m4-096",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "At what level are content previews configured?",
      choices: [
        {
          value: "A",
          text: "Space level (from the master environment), available in all environments",
        },
        {
          value: "B",
          text: "Environment level, separately in each",
        },
        {
          value: "C",
          text: "Entry level",
        },
        {
          value: "D",
          text: "Organization level only",
        },
      ],
      correct: ["A"],
      explanation: "Previews are configured at space level from master and are available in all environments.",
    },
    {
      id: "M4-097",
      name: "m4-097",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Which permission is required to set up a content preview?",
      choices: [
        {
          value: "A",
          text: "Translator",
        },
        {
          value: "B",
          text: "Publish entries",
        },
        {
          value: "C",
          text: "Create API keys only",
        },
        {
          value: "D",
          text: "Modify space settings",
        },
      ],
      correct: ["D"],
      explanation: "Only users with Modify space settings can set up a preview.",
    },
    {
      id: "M4-098",
      name: "m4-098",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "From which environment can you set up content previews?",
      choices: [
        {
          value: "A",
          text: "Only master",
        },
        {
          value: "B",
          text: "Any environment",
        },
        {
          value: "C",
          text: "Only sandbox",
        },
        {
          value: "D",
          text: "Only the newest environment",
        },
      ],
      correct: ["A"],
      explanation: "You won't see the setup option in any environment except master.",
    },
    {
      id: "M4-099",
      name: "m4-099",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Authors usually want to preview their work in the context of a 'root'. What is a root?",
      choices: [
        {
          value: "A",
          text: "An assembly content type (like a page) that has a URL",
        },
        {
          value: "B",
          text: "A single CTA or quote component",
        },
        {
          value: "C",
          text: "An asset",
        },
        {
          value: "D",
          text: "A locale",
        },
      ],
      correct: ["A"],
      explanation: "Roots are assembly content types that must have a URL.",
    },
    {
      id: "M4-100",
      name: "m4-100",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "What does the course recommend instead of previewing a single quote or CTA?",
      choices: [
        {
          value: "A",
          text: "Previewing only assets",
        },
        {
          value: "B",
          text: "Not previewing at all",
        },
        {
          value: "C",
          text: "Previewing every component separately",
        },
        {
          value: "D",
          text: "Previewing the root page that contains it, so authors see it in context",
        },
      ],
      correct: ["D"],
      explanation: "Authors want to preview in the context of a root, not a single component.",
    },
    {
      id: "M4-101",
      name: "m4-101",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Why was a preview set up for Post (blog post page) rather than Author in the example?",
      choices: [
        {
          value: "A",
          text: "Previewing Post is more useful to content authors",
        },
        {
          value: "B",
          text: "Author can't have a URL field",
        },
        {
          value: "C",
          text: "Post is cheaper",
        },
        {
          value: "D",
          text: "Author is archived",
        },
      ],
      correct: ["A"],
      explanation: "Post previews are more useful than Author previews.",
    },
    {
      id: "M4-102",
      name: "m4-102",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Can you create multiple preview platforms?",
      choices: [
        {
          value: "A",
          text: "Only on Free",
        },
        {
          value: "B",
          text: "Yes, e.g. for web, mobile and kiosk, all available in the entry editor",
        },
        {
          value: "C",
          text: "No, only one per organization",
        },
        {
          value: "D",
          text: "Only one per locale",
        },
      ],
      correct: ["B"],
      explanation: "Contentful allows multiple preview platforms in the entry editor.",
    },
    {
      id: "M4-103",
      name: "m4-103",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "Can you preview content locally?",
      choices: [
        {
          value: "A",
          text: "Yes, you can use localhost",
        },
        {
          value: "B",
          text: "Only for assets",
        },
        {
          value: "C",
          text: "No, only on live sites",
        },
        {
          value: "D",
          text: "Only in Launch",
        },
      ],
      correct: ["A"],
      explanation: "You can use localhost to preview locally.",
    },
    {
      id: "M4-104",
      name: "m4-104",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Traditional content preview",
      type: "multiple_choice",
      question: "After a preview is set up for a content type, which button becomes available in its entries?",
      choices: [
        {
          value: "A",
          text: "Publish selected",
        },
        {
          value: "B",
          text: "Open Live Preview",
        },
        {
          value: "C",
          text: "Start workflow",
        },
        {
          value: "D",
          text: "Add to Release",
        },
      ],
      correct: ["B"],
      explanation: "Since a preview is set up, Open Live Preview is enabled for authors.",
    },
    {
      id: "M4-105",
      name: "m4-105",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "multiple_choice",
      question: "Which entry editors are compatible with live preview?",
      choices: [
        {
          value: "A",
          text: "Both the default entry editor and any custom entry editor",
        },
        {
          value: "B",
          text: "Neither",
        },
        {
          value: "C",
          text: "Only the default editor",
        },
        {
          value: "D",
          text: "Only custom editors",
        },
      ],
      correct: ["A"],
      explanation: "Both default and custom entry editors work with live preview.",
    },
    {
      id: "M4-106",
      name: "m4-106",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "multiple_choice",
      question: "Which entry editor tab's content does live preview display?",
      choices: [
        {
          value: "A",
          text: "The right-most tab",
        },
        {
          value: "B",
          text: "The Tags tab",
        },
        {
          value: "C",
          text: "The References tab",
        },
        {
          value: "D",
          text: "The left-most tab",
        },
      ],
      correct: ["D"],
      explanation: "Live preview displays the content of the left-most editor tab.",
    },
    {
      id: "M4-107",
      name: "m4-107",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "multiple_choice",
      question: "Where do you change the order of entry editor tabs?",
      choices: [
        {
          value: "A",
          text: "The Sidebar tab",
        },
        {
          value: "B",
          text: "The Entry editors tab of the content type",
        },
        {
          value: "C",
          text: "The Media tab",
        },
        {
          value: "D",
          text: "Settings → Locales",
        },
      ],
      correct: ["B"],
      explanation: "Modify tab order in the content type's Entry editors tab.",
    },
    {
      id: "M4-108",
      name: "m4-108",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "multiple_choice",
      question: "What do you need for side-by-side previewing and editing?",
      choices: [
        {
          value: "A",
          text: "A custom role",
        },
        {
          value: "B",
          text: "A Premium workflow",
        },
        {
          value: "C",
          text: "The live preview SDK",
        },
        {
          value: "D",
          text: "A content preview set up; no code changes required",
        },
      ],
      correct: ["D"],
      explanation: "Side-by-side needs only a content preview, no code.",
    },
    {
      id: "M4-109",
      name: "m4-109",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "select_all",
      question: "Select all that apply: which live preview features require the live preview SDK?",
      choices: [
        {
          value: "A",
          text: "Live updates",
        },
        {
          value: "B",
          text: "Side-by-side previewing and editing",
        },
        {
          value: "C",
          text: "Inspector mode",
        },
      ],
      correct: ["A", "C"],
      explanation: "Live updates and inspector mode need the SDK (a developer).",
    },
    {
      id: "M4-110",
      name: "m4-110",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview requirements",
      type: "multiple_choice",
      question: "Who do you need to work with to activate live preview's advanced features?",
      choices: [
        {
          value: "A",
          text: "A developer, to initialize the live preview SDK",
        },
        {
          value: "B",
          text: "A translator",
        },
        {
          value: "C",
          text: "Nobody",
        },
        {
          value: "D",
          text: "The billing owner",
        },
      ],
      correct: ["A"],
      explanation: "Advanced features require a developer to initialize the SDK.",
    },
    {
      id: "M4-111",
      name: "m4-111",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "select_all",
      question: "Select all that apply: which are live preview's special features?",
      choices: [
        {
          value: "A",
          text: "Inspector mode",
        },
        {
          value: "B",
          text: "Live updates",
        },
        {
          value: "C",
          text: "Automatic translation",
        },
        {
          value: "D",
          text: "Copy links to share with others",
        },
        {
          value: "E",
          text: "Side-by-side previewing and editing",
        },
      ],
      correct: ["A", "B", "D", "E"],
      explanation: "The four features: side-by-side, share links, live updates, inspector mode.",
    },
    {
      id: "M4-112",
      name: "m4-112",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "multiple_choice",
      question: "Can you share a live preview link with someone who has no Contentful account?",
      choices: [
        {
          value: "A",
          text: "No",
        },
        {
          value: "B",
          text: "Only Owners",
        },
        {
          value: "C",
          text: "Only teams",
        },
        {
          value: "D",
          text: "Yes",
        },
      ],
      correct: ["D"],
      explanation: "You can share links even with people without a Contentful account.",
    },
    {
      id: "M4-113",
      name: "m4-113",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "multiple_choice",
      question: "Which feature shows your edits in the preview pane simultaneously, without refreshing?",
      choices: [
        {
          value: "A",
          text: "Copy links",
        },
        {
          value: "B",
          text: "Inspector mode",
        },
        {
          value: "C",
          text: "Side-by-side editing",
        },
        {
          value: "D",
          text: "Live updates",
        },
      ],
      correct: ["D"],
      explanation: "Live updates show changes as you edit without refreshing.",
    },
    {
      id: "M4-114",
      name: "m4-114",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "multiple_choice",
      question:
        "You click 'Edit' on a heading on the website preview and jump straight to its source field. Which feature is this?",
      choices: [
        {
          value: "A",
          text: "Live updates",
        },
        {
          value: "B",
          text: "Side-by-side editing",
        },
        {
          value: "C",
          text: "Inspector mode",
        },
        {
          value: "D",
          text: "Copy links",
        },
      ],
      correct: ["C"],
      explanation: "Inspector mode jumps to the source field.",
    },
    {
      id: "M4-115",
      name: "m4-115",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "multiple_choice",
      question: "Which feature lets you edit and preview on the same web app page without switching tabs?",
      choices: [
        {
          value: "A",
          text: "Inspector mode",
        },
        {
          value: "B",
          text: "Traditional preview",
        },
        {
          value: "C",
          text: "Side-by-side previewing and editing",
        },
        {
          value: "D",
          text: "Copy links",
        },
      ],
      correct: ["C"],
      explanation: "Side-by-side means no switching between tabs.",
    },
    {
      id: "M4-116",
      name: "m4-116",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Ways to publish content",
      type: "select_all",
      question: "Select all that apply: what are the two main options for publishing content?",
      choices: [
        {
          value: "A",
          text: "The Launch app",
        },
        {
          value: "B",
          text: "The Media tab",
        },
        {
          value: "C",
          text: "The Publish Changes button",
        },
        {
          value: "D",
          text: "Comments",
        },
      ],
      correct: ["A", "C"],
      explanation: "Two options: Publish Changes button and Launch.",
    },
    {
      id: "M4-117",
      name: "m4-117",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Ways to publish content",
      type: "multiple_choice",
      question: "Which option is ideal for quick updates?",
      choices: [
        {
          value: "A",
          text: "The Launch app",
        },
        {
          value: "B",
          text: "Workflows",
        },
        {
          value: "C",
          text: "Saved views",
        },
        {
          value: "D",
          text: "The Publish Changes button",
        },
      ],
      correct: ["D"],
      explanation: "The Publish Changes button is ideal for quick updates.",
    },
    {
      id: "M4-118",
      name: "m4-118",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Ways to publish content",
      type: "select_all",
      question: "Select all that apply: what can the Publish Changes button do?",
      choices: [
        {
          value: "A",
          text: "Unpublish or archive entries",
        },
        {
          value: "B",
          text: "Publish related references at the same time",
        },
        {
          value: "C",
          text: "Publish changes instantly",
        },
        {
          value: "D",
          text: "Group content into a scheduled release",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Publish button: publish instantly, unpublish/archive, publish references.",
    },
    {
      id: "M4-119",
      name: "m4-119",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Ways to publish content",
      type: "multiple_choice",
      question: "Which option is best for managing larger releases?",
      choices: [
        {
          value: "A",
          text: "The Publish Changes button",
        },
        {
          value: "B",
          text: "The Launch app",
        },
        {
          value: "C",
          text: "Comments",
        },
        {
          value: "D",
          text: "Recent",
        },
      ],
      correct: ["B"],
      explanation: "Launch is perfect for larger releases.",
    },
    {
      id: "M4-120",
      name: "m4-120",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Ways to publish content",
      type: "select_all",
      question: "Select all that apply: when can a Launch release be published?",
      choices: [
        {
          value: "A",
          text: "Immediately",
        },
        {
          value: "B",
          text: "Only on weekends",
        },
        {
          value: "C",
          text: "On a scheduled date in the future",
        },
      ],
      correct: ["A", "C"],
      explanation: "Releases can go live now or on a scheduled date.",
    },
    {
      id: "M4-121",
      name: "m4-121",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "multiple_choice",
      question: "What is Launch?",
      choices: [
        {
          value: "A",
          text: "A Contentful app to view, manage, coordinate and publish large groups of content",
        },
        {
          value: "B",
          text: "A DAM",
        },
        {
          value: "C",
          text: "A content type",
        },
        {
          value: "D",
          text: "A CRM",
        },
      ],
      correct: ["A"],
      explanation: "Launch is a Contentful app for large groups of content.",
    },
    {
      id: "M4-122",
      name: "m4-122",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "multiple_choice",
      question: "What is a release in Launch?",
      choices: [
        {
          value: "A",
          text: "A user role",
        },
        {
          value: "B",
          text: "A locale",
        },
        {
          value: "C",
          text: "A group of content made of entries, assets, or both",
        },
        {
          value: "D",
          text: "A single version of an entry",
        },
      ],
      correct: ["C"],
      explanation: "A release is a group of entries, assets or both.",
    },
    {
      id: "M4-123",
      name: "m4-123",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "select_all",
      question: "Select all that apply: what are release actions?",
      choices: [
        {
          value: "A",
          text: "Deleting a space",
        },
        {
          value: "B",
          text: "Unpublishing now or in the future",
        },
        {
          value: "C",
          text: "Publishing now or in the future",
        },
        {
          value: "D",
          text: "Translating",
        },
      ],
      correct: ["B", "C"],
      explanation: "Release actions include publishing or unpublishing, now or later.",
    },
    {
      id: "M4-124",
      name: "m4-124",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "multiple_choice",
      question: "How can you track releases to improve publishing timelines?",
      choices: [
        {
          value: "A",
          text: "On a calendar",
        },
        {
          value: "B",
          text: "In the References tab only",
        },
        {
          value: "C",
          text: "In comments",
        },
        {
          value: "D",
          text: "In the Media tab",
        },
      ],
      correct: ["A"],
      explanation: "You can track releases on a calendar.",
    },
    {
      id: "M4-125",
      name: "m4-125",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "select_all",
      question: "Select all that apply: how does Launch help editorial teams?",
      choices: [
        {
          value: "A",
          text: "Time publishing to improve workflows and information security",
        },
        {
          value: "B",
          text: "Time and track major campaigns from a single interface and spot scheduling conflicts",
        },
        {
          value: "C",
          text: "Deliver mass content changes without rescheduling each piece",
        },
        {
          value: "D",
          text: "Automatically write content for you",
        },
        {
          value: "E",
          text: "Authors from different teams can add content to a single release with its own schedule",
        },
      ],
      correct: ["A", "B", "C", "E"],
      explanation: "The four Launch benefits from the course.",
    },
    {
      id: "M4-126",
      name: "m4-126",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "select_all",
      question: "Select all that apply: which are Launch use cases?",
      choices: [
        {
          value: "A",
          text: "Ecommerce (rebrand and publish campaigns for new regions)",
        },
        {
          value: "B",
          text: "Marketing & rebranding (weekly sales, holiday promotions, events)",
        },
        {
          value: "C",
          text: "Knowledge base (securely release content)",
        },
        {
          value: "D",
          text: "Billing management",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Use cases: marketing & rebranding, knowledge base, ecommerce.",
    },
    {
      id: "M4-127",
      name: "m4-127",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Intro to Launch",
      type: "multiple_choice",
      question: "Why is Launch especially helpful for large projects or campaigns?",
      choices: [
        {
          value: "A",
          text: "It removes the need for roles",
        },
        {
          value: "B",
          text: "It hosts the website",
        },
        {
          value: "C",
          text: "It writes content automatically",
        },
        {
          value: "D",
          text: "Authors contribute at different times, and Launch makes tracking and publishing that staggered work easier",
        },
      ],
      correct: ["D"],
      explanation: "Staggered content development causes headaches; Launch helps manage it.",
    },
    {
      id: "M4-128",
      name: "m4-128",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Launch and the Contentful platform",
      type: "select_all",
      question: "Select all that apply: what do you need to install Launch from the web app?",
      choices: [
        {
          value: "A",
          text: "To be a space admin",
        },
        {
          value: "B",
          text: "A Contentful plan that includes Launch",
        },
        {
          value: "C",
          text: "To be the organization Owner",
        },
        {
          value: "D",
          text: "To install it in the space where you want to use it",
        },
      ],
      correct: ["A", "B", "D"],
      explanation: "Requirements: a plan with Launch, the right space, and space admin.",
    },
    {
      id: "M4-129",
      name: "m4-129",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Launch and the Contentful platform",
      type: "multiple_choice",
      question: "How do you open Launch from the web app?",
      choices: [
        {
          value: "A",
          text: "Apps (main menu) → Launch",
        },
        {
          value: "B",
          text: "Media → Launch",
        },
        {
          value: "C",
          text: "Content model → Launch",
        },
        {
          value: "D",
          text: "Settings → Launch",
        },
      ],
      correct: ["A"],
      explanation: "Select Apps in the main menu, then Launch.",
    },
    {
      id: "M4-130",
      name: "m4-130",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Launch and the Contentful platform",
      type: "multiple_choice",
      question: "How do you get back to the web app from Launch?",
      choices: [
        {
          value: "A",
          text: "Release Actions → web app",
        },
        {
          value: "B",
          text: "The calendar",
        },
        {
          value: "C",
          text: "The bento menu in the top right corner → web app",
        },
        {
          value: "D",
          text: "The browser back button only",
        },
      ],
      correct: ["C"],
      explanation: "Select the bento menu in the top right, then web app.",
    },
    {
      id: "M4-131",
      name: "m4-131",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Launch and the Contentful platform",
      type: "multiple_choice",
      question: "You scheduled a single entry in the web app. Will it appear in Launch?",
      choices: [
        {
          value: "A",
          text: "Yes, in Launch's calendar view",
        },
        {
          value: "B",
          text: "Only if it's an asset",
        },
        {
          value: "C",
          text: "Only after syncing manually",
        },
        {
          value: "D",
          text: "No, Launch only shows releases",
        },
      ],
      correct: ["A"],
      explanation: "Scheduled entries/assets from the web app show in the calendar view.",
    },
    {
      id: "M4-132",
      name: "m4-132",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Launch and the Contentful platform",
      type: "multiple_choice",
      question: "Can you continue scheduling single entries or assets in the web app after installing Launch?",
      choices: [
        {
          value: "A",
          text: "No, all scheduling moves to Launch",
        },
        {
          value: "B",
          text: "Only assets",
        },
        {
          value: "C",
          text: "Only on Free",
        },
        {
          value: "D",
          text: "Yes, and content stays in sync between the two",
        },
      ],
      correct: ["D"],
      explanation: "You can keep using the web app; the workflow is seamless with no sync worries.",
    },
    {
      id: "M4-133",
      name: "m4-133",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Scheduling options",
      type: "multiple_choice",
      question: "Which feature schedules a single entry or asset to publish or unpublish at a specific date and time?",
      choices: [
        {
          value: "A",
          text: "Workflows",
        },
        {
          value: "B",
          text: "Scheduled Actions",
        },
        {
          value: "C",
          text: "Launch releases",
        },
        {
          value: "D",
          text: "Saved views",
        },
      ],
      correct: ["B"],
      explanation: "Scheduled Actions handle individual entries/assets.",
    },
    {
      id: "M4-134",
      name: "m4-134",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Scheduling options",
      type: "multiple_choice",
      question: "How do you schedule multiple entries or assets at once?",
      choices: [
        {
          value: "A",
          text: "Use the References tab only",
        },
        {
          value: "B",
          text: "Add them to a Release in Launch and schedule it in bulk",
        },
        {
          value: "C",
          text: "Use Scheduled Actions on each",
        },
        {
          value: "D",
          text: "Use comments",
        },
      ],
      correct: ["B"],
      explanation: "Use Launch to add content to a release, scheduled in bulk.",
    },
    {
      id: "M4-135",
      name: "m4-135",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Scheduling options",
      type: "multiple_choice",
      question: "Where can you view all the content and assets in a release?",
      choices: [
        {
          value: "A",
          text: "In Settings",
        },
        {
          value: "B",
          text: "In the Recent list",
        },
        {
          value: "C",
          text: "In the Media tab",
        },
        {
          value: "D",
          text: "In the Release view in Launch",
        },
      ],
      correct: ["D"],
      explanation: "You can view all content and assets in your Release.",
    },
    {
      id: "M4-136",
      name: "m4-136",
      module: "4. Optimizing content operations for scale",
      section: "Preview your content",
      lesson: "Live preview special features",
      type: "select_all",
      question: "Select all that apply: which live preview features work WITHOUT the live preview SDK?",
      choices: [
        {
          value: "A",
          text: "Copy links to share",
        },
        {
          value: "B",
          text: "Side-by-side previewing and editing",
        },
        {
          value: "C",
          text: "Inspector mode",
        },
        {
          value: "D",
          text: "Live updates",
        },
      ],
      correct: ["A", "B"],
      explanation: "Only live updates and inspector mode need the SDK.",
    },
    {
      id: "M4-137",
      name: "m4-137",
      module: "4. Optimizing content operations for scale",
      section: "Publish your content",
      lesson: "Scheduling options",
      type: "select_all",
      question: "Select all that apply: which actions can Scheduled Actions perform on a single entry or asset?",
      choices: [
        {
          value: "A",
          text: "Translate at a specific time",
        },
        {
          value: "B",
          text: "Unpublish at a specific date and time",
        },
        {
          value: "C",
          text: "Publish at a specific date and time",
        },
      ],
      correct: ["B", "C"],
      explanation: "Scheduled Actions publish or unpublish at a chosen time.",
    },
    {
      id: "M5-001",
      name: "m5-001",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "multiple_choice",
      question: "What are tags in Contentful?",
      choices: [
        {
          value: "A",
          text: "Content types",
        },
        {
          value: "B",
          text: "Hierarchical categories built at the organization level",
        },
        {
          value: "C",
          text: "Quick, flat labels assigned to entries and assets",
        },
        {
          value: "D",
          text: "User roles",
        },
      ],
      correct: ["C"],
      explanation: "Tags are quick, flat labels on entries and assets.",
    },
    {
      id: "M5-002",
      name: "m5-002",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "select_all",
      question: "Select all that apply: what can tags be assigned to?",
      choices: [
        {
          value: "A",
          text: "Assets",
        },
        {
          value: "B",
          text: "Users",
        },
        {
          value: "C",
          text: "Organizations",
        },
        {
          value: "D",
          text: "Entries",
        },
      ],
      correct: ["A", "D"],
      explanation: "Tags are assigned to entries and assets.",
    },
    {
      id: "M5-003",
      name: "m5-003",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "select_all",
      question: "Select all that apply: when are tags particularly useful?",
      choices: [
        {
          value: "A",
          text: "Grouping and filtering content across various content types",
        },
        {
          value: "B",
          text: "Supporting governance with permissions based on tags",
        },
        {
          value: "C",
          text: "Enforcing required categorization before publishing",
        },
        {
          value: "D",
          text: "When several teams work in the same space",
        },
      ],
      correct: ["A", "B", "D"],
      explanation:
        "Tags help group/filter across types, multi-team spaces and tag-based permissions. Required categorization is taxonomy.",
    },
    {
      id: "M5-004",
      name: "m5-004",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "select_all",
      question: "Select all that apply: which statements about tag features are true?",
      choices: [
        {
          value: "A",
          text: "Tags are shared across all spaces in the organization",
        },
        {
          value: "B",
          text: "The web app supports bulk tag updating",
        },
        {
          value: "C",
          text: "Tags are managed at the space level",
        },
        {
          value: "D",
          text: "Tags can be public or private",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "Tags are per space, public or private, and support bulk updates.",
    },
    {
      id: "M5-005",
      name: "m5-005",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "select_all",
      question: "Select all that apply: public tags are accessible through which APIs?",
      choices: [
        {
          value: "A",
          text: "Content Delivery API (CDA)",
        },
        {
          value: "B",
          text: "The billing API",
        },
        {
          value: "C",
          text: "GraphQL",
        },
        {
          value: "D",
          text: "Content Preview API (CPA)",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "Public tags are available via CDA, CPA and GraphQL.",
    },
    {
      id: "M5-006",
      name: "m5-006",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "multiple_choice",
      question: "How can tags support a governance strategy?",
      choices: [
        {
          value: "A",
          text: "Tags translate content",
        },
        {
          value: "B",
          text: "Tags replace roles",
        },
        {
          value: "C",
          text: "Tags automatically publish content",
        },
        {
          value: "D",
          text: "Permissions can be assigned based on specific tags, so sensitive content is accessible only to the right users",
        },
      ],
      correct: ["D"],
      explanation: "Tag-based permissions restrict sensitive content.",
    },
    {
      id: "M5-007",
      name: "m5-007",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Defining Tags",
      type: "multiple_choice",
      question: "What does 'flat' mean for tags?",
      choices: [
        {
          value: "A",
          text: "Tags are invisible",
        },
        {
          value: "B",
          text: "No hierarchy: tags have no parent/child relationships",
        },
        {
          value: "C",
          text: "Tags can't be searched",
        },
        {
          value: "D",
          text: "Tags only apply to assets",
        },
      ],
      correct: ["B"],
      explanation: "Flat labels have no hierarchy.",
    },
    {
      id: "M5-008",
      name: "m5-008",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Story The marketing maze",
      type: "multiple_choice",
      question:
        "JupitierGear's content was impossible to find and people edited the wrong content. What simple solution did they introduce?",
      choices: [
        {
          value: "A",
          text: "Deleting old content",
        },
        {
          value: "B",
          text: "A separate CMS",
        },
        {
          value: "C",
          text: "A tagging system (team, campaign and content stage tags)",
        },
        {
          value: "D",
          text: "A new space per writer",
        },
      ],
      correct: ["C"],
      explanation: "Greg introduced tags for team ownership, campaigns and content stage.",
    },
    {
      id: "M5-009",
      name: "m5-009",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Story The marketing maze",
      type: "select_all",
      question: "Select all that apply: why did tags work for JupitierGear?",
      choices: [
        {
          value: "A",
          text: "No structural changes to content models needed",
        },
        {
          value: "B",
          text: "Teams could collaborate in the same space without stepping on each other's toes",
        },
        {
          value: "C",
          text: "Quick and flexible to set up",
        },
        {
          value: "D",
          text: "Tags enforced required categorization",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Tags were quick, needed no model changes and supported collaboration.",
    },
    {
      id: "M5-010",
      name: "m5-010",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Story The marketing maze",
      type: "multiple_choice",
      question: "In the JupitierGear story, how did the legal team quickly check content needing review?",
      choices: [
        {
          value: "A",
          text: "They read every entry",
        },
        {
          value: "B",
          text: "They created saved views filtering content tagged NeedsReview",
        },
        {
          value: "C",
          text: "They used version history",
        },
        {
          value: "D",
          text: "They used Launch",
        },
      ],
      correct: ["B"],
      explanation: "Legal used saved views for everything tagged NeedsReview.",
    },
    {
      id: "M5-011",
      name: "m5-011",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Tags review",
      type: "select_all",
      question: "Select all that apply: which are limitations of tags?",
      choices: [
        {
          value: "A",
          text: "Limited to 1,000 total tags and 100 tags per entry",
        },
        {
          value: "B",
          text: "Cannot be made mandatory",
        },
        {
          value: "C",
          text: "No support for hierarchy",
        },
        {
          value: "D",
          text: "Cannot be localized",
        },
        {
          value: "E",
          text: "Cannot be used for filtering",
        },
      ],
      correct: ["A", "B", "C", "D"],
      explanation: "Tag limitations: no hierarchy, not mandatory, not localized, 1,000 total / 100 per entry.",
    },
    {
      id: "M5-012",
      name: "m5-012",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Tags review",
      type: "multiple_choice",
      question: "What is the maximum total number of tags?",
      choices: [
        {
          value: "A",
          text: "100",
        },
        {
          value: "B",
          text: "1,000",
        },
        {
          value: "C",
          text: "2,000",
        },
        {
          value: "D",
          text: "Unlimited",
        },
      ],
      correct: ["B"],
      explanation: "Tags are limited to 1,000 total.",
    },
    {
      id: "M5-013",
      name: "m5-013",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Tags review",
      type: "multiple_choice",
      question: "What is the maximum number of tags per entry?",
      choices: [
        {
          value: "A",
          text: "Unlimited",
        },
        {
          value: "B",
          text: "10",
        },
        {
          value: "C",
          text: "100",
        },
        {
          value: "D",
          text: "1,000",
        },
      ],
      correct: ["C"],
      explanation: "Tags are limited to 100 per entry.",
    },
    {
      id: "M5-014",
      name: "m5-014",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Tags review",
      type: "multiple_choice",
      question: "Can a tag be made mandatory before an entry is published?",
      choices: [
        {
          value: "A",
          text: "Yes, but only for assets",
        },
        {
          value: "B",
          text: "No; tags cannot be made mandatory (use taxonomy for required categorization)",
        },
        {
          value: "C",
          text: "Yes, on every plan",
        },
        {
          value: "D",
          text: "Only public tags can be mandatory",
        },
      ],
      correct: ["B"],
      explanation: "Tags cannot be made mandatory.",
    },
    {
      id: "M5-015",
      name: "m5-015",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Defining Taxonomy",
      type: "multiple_choice",
      question: "What is taxonomy in Contentful?",
      choices: [
        {
          value: "A",
          text: "A user role",
        },
        {
          value: "B",
          text: "A hierarchical system that organizes content using established, reusable terms",
        },
        {
          value: "C",
          text: "A publishing schedule",
        },
        {
          value: "D",
          text: "Flat labels on entries",
        },
      ],
      correct: ["B"],
      explanation: "Taxonomy is a hierarchical system of established, reusable terms.",
    },
    {
      id: "M5-016",
      name: "m5-016",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Defining Taxonomy",
      type: "multiple_choice",
      question: "What is the primary goal of Contentful's taxonomy feature?",
      choices: [
        {
          value: "A",
          text: "Improving content discoverability and scalability",
        },
        {
          value: "B",
          text: "Reducing billing costs",
        },
        {
          value: "C",
          text: "Translating content",
        },
        {
          value: "D",
          text: "Replacing roles",
        },
      ],
      correct: ["A"],
      explanation: "Taxonomy aims to improve discoverability and scalability.",
    },
    {
      id: "M5-017",
      name: "m5-017",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Defining Taxonomy",
      type: "multiple_choice",
      question: "A user searches the taxonomy term 'Asia'. Will content classified as 'India' appear?",
      choices: [
        {
          value: "A",
          text: "Only in Launch",
        },
        {
          value: "B",
          text: "Only if tagged too",
        },
        {
          value: "C",
          text: "No, only exact matches",
        },
        {
          value: "D",
          text: "Yes, structured search includes nested terms",
        },
      ],
      correct: ["D"],
      explanation: "Searching 'Asia' also includes nested terms like 'India'.",
    },
    {
      id: "M5-018",
      name: "m5-018",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Defining Taxonomy",
      type: "select_all",
      question: "Select all that apply: what are key benefits of taxonomy?",
      choices: [
        {
          value: "A",
          text: "Unlimited localization",
        },
        {
          value: "B",
          text: "Enforcing required categorization before publishing",
        },
        {
          value: "C",
          text: "Consistency across different spaces",
        },
        {
          value: "D",
          text: "Structured search including nested terms",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "Taxonomy enforces required categorization, consistency across spaces and structured search.",
    },
    {
      id: "M5-019",
      name: "m5-019",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Defining Taxonomy",
      type: "multiple_choice",
      question: "Taxonomy supports nested categories and subcategories. What does this help align with?",
      choices: [
        {
          value: "A",
          text: "Locales",
        },
        {
          value: "B",
          text: "Billing plans",
        },
        {
          value: "C",
          text: "User roles",
        },
        {
          value: "D",
          text: "Business hierarchies",
        },
      ],
      correct: ["D"],
      explanation: "Nested categories align with business hierarchies.",
    },
    {
      id: "M5-020",
      name: "m5-020",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Story Organizing an unwieldy knowledge base",
      type: "multiple_choice",
      question: "Why did the help center team's tags (MobileApp, Mobile_App…) become unmanageable?",
      choices: [
        {
          value: "A",
          text: "Tags were too expensive",
        },
        {
          value: "B",
          text: "Tags were hierarchical",
        },
        {
          value: "C",
          text: "Tags were flat and freeform, so people created their own inconsistent versions",
        },
        {
          value: "D",
          text: "Tags were required",
        },
      ],
      correct: ["C"],
      explanation: "Flat, freeform tags led to inconsistent variants.",
    },
    {
      id: "M5-021",
      name: "m5-021",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Story Organizing an unwieldy knowledge base",
      type: "select_all",
      question: "Select all that apply: why did taxonomy work for the help center team?",
      choices: [
        {
          value: "A",
          text: "It let anyone create terms freely",
        },
        {
          value: "B",
          text: "It supported hierarchical relationships (e.g. Mobile App under Software)",
        },
        {
          value: "C",
          text: "It enforced classification standards",
        },
        {
          value: "D",
          text: "It provided consistent terminology across spaces and teams",
        },
      ],
      correct: ["B", "C", "D"],
      explanation: "Taxonomy gave hierarchy, consistent terminology and enforced standards.",
    },
    {
      id: "M5-022",
      name: "m5-022",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Story Organizing an unwieldy knowledge base",
      type: "multiple_choice",
      question: "How did the help center ensure every new article was properly categorized?",
      choices: [
        {
          value: "A",
          text: "Comments",
        },
        {
          value: "B",
          text: "Saved views",
        },
        {
          value: "C",
          text: "Optional tags",
        },
        {
          value: "D",
          text: "Required taxonomy fields",
        },
      ],
      correct: ["D"],
      explanation: "Required taxonomy fields ensured every article was categorized.",
    },
    {
      id: "M5-023",
      name: "m5-023",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "Where is taxonomy built?",
      choices: [
        {
          value: "A",
          text: "At the entry level",
        },
        {
          value: "B",
          text: "At the space level",
        },
        {
          value: "C",
          text: "At the environment level",
        },
        {
          value: "D",
          text: "At the organization level",
        },
      ],
      correct: ["D"],
      explanation: "Taxonomy is built at the organization level.",
    },
    {
      id: "M5-024",
      name: "m5-024",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "How is taxonomy applied to content?",
      choices: [
        {
          value: "A",
          text: "It's enabled per locale",
        },
        {
          value: "B",
          text: "It's enabled per asset only",
        },
        {
          value: "C",
          text: "It's enabled per user",
        },
        {
          value: "D",
          text: "It's enabled per content type",
        },
      ],
      correct: ["D"],
      explanation: "Taxonomy is enabled per content type.",
    },
    {
      id: "M5-025",
      name: "m5-025",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "select_all",
      question: "Select all that apply: which are limitations of taxonomy?",
      choices: [
        {
          value: "A",
          text: "Cannot be localized (yet)",
        },
        {
          value: "B",
          text: "Only 3 taxonomy schemes and 2,000 concepts per organization",
        },
        {
          value: "C",
          text: "Only admins can create/edit taxonomy terms",
        },
        {
          value: "D",
          text: "Cannot be shared across spaces",
        },
      ],
      correct: ["A", "B", "C"],
      explanation: "Taxonomy limits: no localization yet, 3 schemes/2,000 concepts, admins only.",
    },
    {
      id: "M5-026",
      name: "m5-026",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "How many taxonomy schemes can an organization have?",
      choices: [
        {
          value: "A",
          text: "10",
        },
        {
          value: "B",
          text: "1,000",
        },
        {
          value: "C",
          text: "3",
        },
        {
          value: "D",
          text: "1",
        },
      ],
      correct: ["C"],
      explanation: "Only 3 taxonomy schemes per organization.",
    },
    {
      id: "M5-027",
      name: "m5-027",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "How many taxonomy concepts can an organization have?",
      choices: [
        {
          value: "A",
          text: "2,000",
        },
        {
          value: "B",
          text: "100",
        },
        {
          value: "C",
          text: "1,000",
        },
        {
          value: "D",
          text: "Unlimited",
        },
      ],
      correct: ["A"],
      explanation: "2,000 concepts per organization.",
    },
    {
      id: "M5-028",
      name: "m5-028",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "Who can create or edit taxonomy terms?",
      choices: [
        {
          value: "A",
          text: "Freelancers",
        },
        {
          value: "B",
          text: "Any author",
        },
        {
          value: "C",
          text: "Only admins",
        },
        {
          value: "D",
          text: "Translators",
        },
      ],
      correct: ["C"],
      explanation: "Governance: only admins can create/edit taxonomy terms.",
    },
    {
      id: "M5-029",
      name: "m5-029",
      module: "5. Advanced content management strategies",
      section: "Taxonomy",
      lesson: "Taxonomy review",
      type: "multiple_choice",
      question: "Which statement about taxonomy and spaces is correct?",
      choices: [
        {
          value: "A",
          text: "Taxonomy is set per entry",
        },
        {
          value: "B",
          text: "Each space has its own separate taxonomy",
        },
        {
          value: "C",
          text: "Taxonomy is shared across multiple spaces",
        },
        {
          value: "D",
          text: "Taxonomy only works in sandbox environments",
        },
      ],
      correct: ["C"],
      explanation: "Taxonomy is shared across multiple spaces.",
    },
    {
      id: "M5-030",
      name: "m5-030",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "What is the scope of tags vs taxonomy?",
      choices: [
        {
          value: "A",
          text: "Both organization-level",
        },
        {
          value: "B",
          text: "Tags: space-level · Taxonomy: organization-level",
        },
        {
          value: "C",
          text: "Tags: organization-level · Taxonomy: space-level",
        },
        {
          value: "D",
          text: "Both space-level",
        },
      ],
      correct: ["B"],
      explanation: "Tags are space-level; taxonomy is organization-level.",
    },
    {
      id: "M5-031",
      name: "m5-031",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "What is the structure of tags vs taxonomy?",
      choices: [
        {
          value: "A",
          text: "Both hierarchical",
        },
        {
          value: "B",
          text: "Both flat",
        },
        {
          value: "C",
          text: "Tags: hierarchical · Taxonomy: flat",
        },
        {
          value: "D",
          text: "Tags: flat · Taxonomy: hierarchical",
        },
      ],
      correct: ["D"],
      explanation: "Tags are flat; taxonomy is hierarchical.",
    },
    {
      id: "M5-032",
      name: "m5-032",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "What is the governance of tags vs taxonomy?",
      choices: [
        {
          value: "A",
          text: "Tags: admin-defined · Taxonomy: free-form",
        },
        {
          value: "B",
          text: "Both admin-only",
        },
        {
          value: "C",
          text: "Both free-form",
        },
        {
          value: "D",
          text: "Tags: free-form (role-based) · Taxonomy: strict (admin-defined)",
        },
      ],
      correct: ["D"],
      explanation: "Tags are free-form; taxonomy is strict and admin-defined.",
    },
    {
      id: "M5-033",
      name: "m5-033",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "Which supports required fields (publishing validation)?",
      choices: [
        {
          value: "A",
          text: "Both",
        },
        {
          value: "B",
          text: "Tags only",
        },
        {
          value: "C",
          text: "Taxonomy only",
        },
        {
          value: "D",
          text: "Neither",
        },
      ],
      correct: ["C"],
      explanation: "Only taxonomy supports required fields.",
    },
    {
      id: "M5-034",
      name: "m5-034",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "Which supports localization?",
      choices: [
        {
          value: "A",
          text: "Taxonomy only",
        },
        {
          value: "B",
          text: "Tags only",
        },
        {
          value: "C",
          text: "Neither",
        },
        {
          value: "D",
          text: "Both",
        },
      ],
      correct: ["C"],
      explanation: "Neither tags nor taxonomy support localization.",
    },
    {
      id: "M5-035",
      name: "m5-035",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "What is each best used for?",
      choices: [
        {
          value: "A",
          text: "Both for billing",
        },
        {
          value: "B",
          text: "Both only for assets",
        },
        {
          value: "C",
          text: "Tags: rich categorization · Taxonomy: quick segmentation",
        },
        {
          value: "D",
          text: "Tags: quick segmentation · Taxonomy: rich categorization",
        },
      ],
      correct: ["D"],
      explanation: "Use cases: tags = quick segmentation, taxonomy = rich categorization.",
    },
    {
      id: "M5-036",
      name: "m5-036",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "Which supports search that includes the hierarchy?",
      choices: [
        {
          value: "A",
          text: "Neither",
        },
        {
          value: "B",
          text: "Taxonomy",
        },
        {
          value: "C",
          text: "Both equally",
        },
        {
          value: "D",
          text: "Tags",
        },
      ],
      correct: ["B"],
      explanation: "Taxonomy filtering/search includes hierarchy.",
    },
    {
      id: "M5-037",
      name: "m5-037",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Tags vs. Taxonomy - Key Differences",
      type: "multiple_choice",
      question: "Can you use tags and taxonomy together?",
      choices: [
        {
          value: "A",
          text: "Only on Free",
        },
        {
          value: "B",
          text: "Yes, to meet diverse content management needs",
        },
        {
          value: "C",
          text: "Only in sandbox",
        },
        {
          value: "D",
          text: "No, you must pick one",
        },
      ],
      correct: ["B"],
      explanation: "Pro tip: use both together.",
    },
    {
      id: "M5-038",
      name: "m5-038",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Story Freedom and control",
      type: "multiple_choice",
      question: "Why did the SaaS team stop using ONLY tags?",
      choices: [
        {
          value: "A",
          text: "Tags were too rigid",
        },
        {
          value: "B",
          text: "The freeform nature led to too many similar tags and inconsistent usage",
        },
        {
          value: "C",
          text: "Tags couldn't filter",
        },
        {
          value: "D",
          text: "Tags were too expensive",
        },
      ],
      correct: ["B"],
      explanation: "Tags alone caused confusion from freeform usage.",
    },
    {
      id: "M5-039",
      name: "m5-039",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Story Freedom and control",
      type: "multiple_choice",
      question: "Why did the SaaS team stop using ONLY taxonomy?",
      choices: [
        {
          value: "A",
          text: "It couldn't be required",
        },
        {
          value: "B",
          text: "It was too freeform",
        },
        {
          value: "C",
          text: "It was space-level",
        },
        {
          value: "D",
          text: "It was too rigid for fast-paced campaign work or experimental content",
        },
      ],
      correct: ["D"],
      explanation: "Taxonomy alone was too rigid for campaigns and experiments.",
    },
    {
      id: "M5-040",
      name: "m5-040",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Story Freedom and control",
      type: "multiple_choice",
      question: "In the hybrid solution, what did taxonomy handle?",
      choices: [
        {
          value: "A",
          text: "Scheduling",
        },
        {
          value: "B",
          text: "Short-term, flexible filtering",
        },
        {
          value: "C",
          text: "Structured, long-term classification",
        },
        {
          value: "D",
          text: "Billing",
        },
      ],
      correct: ["C"],
      explanation: "Taxonomy handled structured, long-term classification.",
    },
    {
      id: "M5-041",
      name: "m5-041",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Story Freedom and control",
      type: "multiple_choice",
      question: "In the hybrid solution, what did tags handle?",
      choices: [
        {
          value: "A",
          text: "User management",
        },
        {
          value: "B",
          text: "Asset storage",
        },
        {
          value: "C",
          text: "Short-term, flexible filtering (campaigns, teams, statuses)",
        },
        {
          value: "D",
          text: "Structured, long-term classification",
        },
      ],
      correct: ["C"],
      explanation: "Tags were used for short-term, flexible filtering.",
    },
    {
      id: "M5-042",
      name: "m5-042",
      module: "5. Advanced content management strategies",
      section: "Using both tags and taxonomy",
      lesson: "Story Freedom and control",
      type: "multiple_choice",
      question: "Why could teams quickly add or update tags in the hybrid setup?",
      choices: [
        {
          value: "A",
          text: "Tags are lightweight and don't need admin-level permissions",
        },
        {
          value: "B",
          text: "Tags are organization-level",
        },
        {
          value: "C",
          text: "Tags are hierarchical",
        },
        {
          value: "D",
          text: "Tags are required",
        },
      ],
      correct: ["A"],
      explanation: "Tags are lightweight; teams don't need admin permissions.",
    },
    {
      id: "M5-043",
      name: "m5-043",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "select_all",
      question: "Select all that apply: what does localization involve beyond translation?",
      choices: [
        {
          value: "A",
          text: "Tone and messaging",
        },
        {
          value: "B",
          text: "Cultural references and images",
        },
        {
          value: "C",
          text: "Changing the billing plan",
        },
        {
          value: "D",
          text: "Regulatory information",
        },
        {
          value: "E",
          text: "Currencies",
        },
        {
          value: "F",
          text: "Date and number formats",
        },
      ],
      correct: ["A", "B", "D", "E", "F"],
      explanation: "Localization adapts language, tone, presentation, formats, currencies and regulations.",
    },
    {
      id: "M5-044",
      name: "m5-044",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "What standard does Contentful use to manage locales?",
      choices: [
        {
          value: "A",
          text: "Country calling codes",
        },
        {
          value: "B",
          text: "Time zones",
        },
        {
          value: "C",
          text: "IETF language tags",
        },
        {
          value: "D",
          text: "ISO currency codes",
        },
      ],
      correct: ["C"],
      explanation: "Contentful uses IETF language tags (language-region).",
    },
    {
      id: "M5-045",
      name: "m5-045",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "What does the locale 'de-AT' represent?",
      choices: [
        {
          value: "A",
          text: "Austrian German currency",
        },
        {
          value: "B",
          text: "German as spoken in Austria",
        },
        {
          value: "C",
          text: "German as spoken in Germany",
        },
        {
          value: "D",
          text: "English in Austria",
        },
      ],
      correct: ["B"],
      explanation: "de-AT = German as spoken in Austria.",
    },
    {
      id: "M5-046",
      name: "m5-046",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "What does the locale 'en-GB' represent?",
      choices: [
        {
          value: "A",
          text: "English as spoken in the United Kingdom",
        },
        {
          value: "B",
          text: "German in Britain",
        },
        {
          value: "C",
          text: "English as spoken in the United States",
        },
        {
          value: "D",
          text: "English in Germany",
        },
      ],
      correct: ["A"],
      explanation: "en-GB = English as spoken in the UK.",
    },
    {
      id: "M5-047",
      name: "m5-047",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "Can you create locales that aren't provided out of the box?",
      choices: [
        {
          value: "A",
          text: "Yes, you can create custom locales",
        },
        {
          value: "B",
          text: "Only one per space",
        },
        {
          value: "C",
          text: "Only on Free",
        },
        {
          value: "D",
          text: "No, only built-in locales",
        },
      ],
      correct: ["A"],
      explanation: "Contentful lets you create custom locales.",
    },
    {
      id: "M5-048",
      name: "m5-048",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "Germany and Austria both speak German. Why use separate locales?",
      choices: [
        {
          value: "A",
          text: "To double the price",
        },
        {
          value: "B",
          text: "Contentful requires one locale per country by law",
        },
        {
          value: "C",
          text: "Locales can't share a language",
        },
        {
          value: "D",
          text: "Words, phrases and usage norms differ between regions",
        },
      ],
      correct: ["D"],
      explanation: "Regional differences matter even within the same language.",
    },
    {
      id: "M5-049",
      name: "m5-049",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Defining Localization",
      type: "multiple_choice",
      question: "What do locales define?",
      choices: [
        {
          value: "A",
          text: "How content types are structured",
        },
        {
          value: "B",
          text: "When releases go live",
        },
        {
          value: "C",
          text: "How content is served based on users' language and regional preferences",
        },
        {
          value: "D",
          text: "Which users can log in",
        },
      ],
      correct: ["C"],
      explanation: "Locales define how content is served by language and region.",
    },
    {
      id: "M5-050",
      name: "m5-050",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Story - Localisation strategy",
      type: "multiple_choice",
      question: "Put LunaLuxe's localization steps in order.",
      choices: [
        {
          value: "A",
          text: "Translate → Write → Set up locales → Define goals → Publish",
        },
        {
          value: "B",
          text: "Write → Publish → Define goals → Translate → Set up locales",
        },
        {
          value: "C",
          text: "Define goals → Set up locales → Write in the default language → Translate and adapt → Publish localized content",
        },
        {
          value: "D",
          text: "Set up locales → Translate → Define goals → Publish → Write",
        },
      ],
      correct: ["C"],
      explanation: "The five steps in order.",
    },
    {
      id: "M5-051",
      name: "m5-051",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Story - Localisation strategy",
      type: "multiple_choice",
      question: "In LunaLuxe's story, what served as the source of truth?",
      choices: [
        {
          value: "A",
          text: "Content written in the default language (en-US)",
        },
        {
          value: "B",
          text: "The French translation",
        },
        {
          value: "C",
          text: "The Launch calendar",
        },
        {
          value: "D",
          text: "Google Translate output",
        },
      ],
      correct: ["A"],
      explanation: "Writers created content in English (en-US) as the source of truth.",
    },
    {
      id: "M5-052",
      name: "m5-052",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Story - Localisation strategy",
      type: "multiple_choice",
      question: "How did LunaLuxe handle translation?",
      choices: [
        {
          value: "A",
          text: "Copy and paste from competitors",
        },
        {
          value: "B",
          text: "Professional translation services through a Contentful Marketplace app, adapting not just translating",
        },
        {
          value: "C",
          text: "Google Translate",
        },
        {
          value: "D",
          text: "No translation",
        },
      ],
      correct: ["B"],
      explanation: "They used professional translators via a Marketplace app and localized content.",
    },
    {
      id: "M5-053",
      name: "m5-053",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Story - Localisation strategy",
      type: "multiple_choice",
      question: "How did LunaLuxe launch France two weeks before other markets?",
      choices: [
        {
          value: "A",
          text: "Locale-specific publishing, with each locale on its own schedule",
        },
        {
          value: "B",
          text: "A separate organization",
        },
        {
          value: "C",
          text: "Changing the default locale",
        },
        {
          value: "D",
          text: "Deleting other locales",
        },
      ],
      correct: ["A"],
      explanation: "Each localized version had its own schedule using locale-specific publishing.",
    },
    {
      id: "M5-054",
      name: "m5-054",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "multiple_choice",
      question: "What does locale-based publishing let you do?",
      choices: [
        {
          value: "A",
          text: "Publish all locales only together",
        },
        {
          value: "B",
          text: "Create custom locales",
        },
        {
          value: "C",
          text: "Translate content automatically",
        },
        {
          value: "D",
          text: "Publish content for specific locales independently",
        },
      ],
      correct: ["D"],
      explanation: "Locale-based publishing publishes specific locales independently.",
    },
    {
      id: "M5-055",
      name: "m5-055",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "select_all",
      question: "Select all that apply: which are key features of locale-based publishing?",
      choices: [
        {
          value: "A",
          text: "Isolated publishing without impacting other locales",
        },
        {
          value: "B",
          text: "Publishing one locale republishes all others",
        },
        {
          value: "C",
          text: "Flexible, asynchronous editing per locale",
        },
        {
          value: "D",
          text: "Settings configured per environment",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "Isolated publishing, flexible editing, environment-specific settings.",
    },
    {
      id: "M5-056",
      name: "m5-056",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "multiple_choice",
      question: "How do you turn on locale-based publishing?",
      choices: [
        {
          value: "A",
          text: "Launch → Release Actions",
        },
        {
          value: "B",
          text: "Apps → Marketplace → Locales",
        },
        {
          value: "C",
          text: "Content model → Fields → Localization",
        },
        {
          value: "D",
          text: "Settings → Locales → Publishing options → Locale-based (un)publishing → Save",
        },
      ],
      correct: ["D"],
      explanation: "Go to Settings > Locales, choose Locale-based (un)publishing, Save.",
    },
    {
      id: "M5-057",
      name: "m5-057",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "multiple_choice",
      question: "Which plan is locale-based publishing available on?",
      choices: [
        {
          value: "A",
          text: "All plans",
        },
        {
          value: "B",
          text: "Premium",
        },
        {
          value: "C",
          text: "Free",
        },
        {
          value: "D",
          text: "Lite",
        },
      ],
      correct: ["B"],
      explanation: "Locale-based publishing is Premium only.",
    },
    {
      id: "M5-058",
      name: "m5-058",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "select_all",
      question: "Select all that apply: which two publishing options exist for locales?",
      choices: [
        {
          value: "A",
          text: "Publish only the default locale ever",
        },
        {
          value: "B",
          text: "Locale-based publishing (select specific locales)",
        },
        {
          value: "C",
          text: "Publish all locales (one click)",
        },
      ],
      correct: ["B", "C"],
      explanation: "You can publish all locales or select specific ones.",
    },
    {
      id: "M5-059",
      name: "m5-059",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Locale based publishing",
      type: "multiple_choice",
      question: "Are locale publishing settings configured per space or per environment?",
      choices: [
        {
          value: "A",
          text: "Per organization",
        },
        {
          value: "B",
          text: "Per user",
        },
        {
          value: "C",
          text: "Per entry",
        },
        {
          value: "D",
          text: "Per environment",
        },
      ],
      correct: ["D"],
      explanation: "Locale publishing settings are environment-specific.",
    },
    {
      id: "M5-060",
      name: "m5-060",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "select_all",
      question: "Select all that apply: what should determine which localization approach you choose?",
      choices: [
        {
          value: "A",
          text: "How your localized content needs to evolve",
        },
        {
          value: "B",
          text: "Your logo colour",
        },
        {
          value: "C",
          text: "Your team structure",
        },
        {
          value: "D",
          text: "The complexity of your content model",
        },
      ],
      correct: ["A", "C", "D"],
      explanation: "The choice depends on team structure, model complexity and how content will evolve.",
    },
    {
      id: "M5-061",
      name: "m5-061",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question: "In field-level localization, how are languages stored?",
      choices: [
        {
          value: "A",
          text: "Each language is a separate organization",
        },
        {
          value: "B",
          text: "Each language is a separate entry",
        },
        {
          value: "C",
          text: "Each entry contains localized versions of individual fields",
        },
        {
          value: "D",
          text: "Each language is a separate space",
        },
      ],
      correct: ["C"],
      explanation: "Field-level: localized versions of fields within one entry.",
    },
    {
      id: "M5-062",
      name: "m5-062",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question: "When is field-level localization most useful?",
      choices: [
        {
          value: "A",
          text: "When content is never translated",
        },
        {
          value: "B",
          text: "When each region needs completely different messaging",
        },
        {
          value: "C",
          text: "When the content structure stays the same across languages and only the text changes",
        },
        {
          value: "D",
          text: "When you have no locales",
        },
      ],
      correct: ["C"],
      explanation: "Field-level suits consistent structure where only text changes.",
    },
    {
      id: "M5-063",
      name: "m5-063",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question: "In entry-level localization, how are languages stored?",
      choices: [
        {
          value: "A",
          text: "Each language is maintained in a separate entry",
        },
        {
          value: "B",
          text: "Each language is a separate environment",
        },
        {
          value: "C",
          text: "All languages share one field",
        },
        {
          value: "D",
          text: "Each field has a version per locale",
        },
      ],
      correct: ["A"],
      explanation: "Entry-level: a separate entry per language.",
    },
    {
      id: "M5-064",
      name: "m5-064",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question:
        "Regional marketing teams in Italy and Canada want full control over their own version of a store announcement. Which approach fits?",
      choices: [
        {
          value: "A",
          text: "Entry-level localization",
        },
        {
          value: "B",
          text: "No localization",
        },
        {
          value: "C",
          text: "Field-level localization",
        },
        {
          value: "D",
          text: "Tags only",
        },
      ],
      correct: ["A"],
      explanation: "Entry-level gives more freedom per locale.",
    },
    {
      id: "M5-065",
      name: "m5-065",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question:
        "A travel company translates the same Destination Guide (title, description, tips) into English, French and Spanish. Which approach fits?",
      choices: [
        {
          value: "A",
          text: "Entry-level localization",
        },
        {
          value: "B",
          text: "Launch",
        },
        {
          value: "C",
          text: "Taxonomy",
        },
        {
          value: "D",
          text: "Field-level localization",
        },
      ],
      correct: ["D"],
      explanation: "Same structure, only text changes = field-level.",
    },
    {
      id: "M5-066",
      name: "m5-066",
      module: "5. Advanced content management strategies",
      section: "Localization",
      lesson: "Localization in action",
      type: "multiple_choice",
      question: "In entry-level localization, how are the separate language entries connected?",
      choices: [
        {
          value: "A",
          text: "Shared metadata links them together",
        },
        {
          value: "B",
          text: "Through comments",
        },
        {
          value: "C",
          text: "They aren't connected",
        },
        {
          value: "D",
          text: "Through billing",
        },
      ],
      correct: ["A"],
      explanation: "Each version is a separate entry linked by shared metadata.",
    },
    {
      id: "MX-001",
      name: "mx-001",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A freelance writer should draft content but never publish, and only edit their own entries. Which default space role fits?",
      choices: [
        {
          value: "A",
          text: "Editor",
        },
        {
          value: "B",
          text: "Author",
        },
        {
          value: "C",
          text: "Translator",
        },
        {
          value: "D",
          text: "Freelancer",
        },
      ],
      correct: ["D"],
      explanation: "Freelancers create content and edit/delete only their own, without publishing.",
    },
    {
      id: "MX-002",
      name: "mx-002",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "An in-house copywriter should edit ALL content in the space but not publish. Which default space role fits?",
      choices: [
        {
          value: "A",
          text: "Admin",
        },
        {
          value: "B",
          text: "Freelancer",
        },
        {
          value: "C",
          text: "Editor",
        },
        {
          value: "D",
          text: "Author",
        },
      ],
      correct: ["D"],
      explanation: "Authors create and edit all content but can't publish.",
    },
    {
      id: "MX-003",
      name: "mx-003",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A German translator should only edit content in the de-DE locale. Which default space role fits, and which plan is needed?",
      choices: [
        {
          value: "A",
          text: "Author, on Lite",
        },
        {
          value: "B",
          text: "Translator, on a Premium plan",
        },
        {
          value: "C",
          text: "Editor, on Free",
        },
        {
          value: "D",
          text: "Freelancer, on Lite",
        },
      ],
      correct: ["B"],
      explanation: "Translators edit a selected locale; the role needs Premium.",
    },
    {
      id: "MX-004",
      name: "mx-004",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "Legal must sign off before a page can go live. Which tool can block publishing until it's done?",
      choices: [
        {
          value: "A",
          text: "A comment mentioning Legal",
        },
        {
          value: "B",
          text: "A saved view",
        },
        {
          value: "C",
          text: "A tag called Legal",
        },
        {
          value: "D",
          text: "A task assigned to Legal",
        },
      ],
      correct: ["D"],
      explanation:
        "Tasks can prevent entries from being published before they're completed; comments can't block publishing.",
    },
    {
      id: "MX-005",
      name: "mx-005",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "You want a teammate's opinion on a headline, without blocking publishing. Which tool fits?",
      choices: [
        {
          value: "A",
          text: "A task",
        },
        {
          value: "B",
          text: "A Launch release",
        },
        {
          value: "C",
          text: "A custom role",
        },
        {
          value: "D",
          text: "A field-level comment with an @mention",
        },
      ],
      correct: ["D"],
      explanation: "Comments are for conversation; field-level comments target a specific field.",
    },
    {
      id: "MX-006",
      name: "mx-006",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A whole Black Friday campaign (pages, components and images) must go live together at 00:00. Which tool fits best?",
      choices: [
        {
          value: "A",
          text: "Scheduled Actions on one entry",
        },
        {
          value: "B",
          text: "A Launch release scheduled for 00:00",
        },
        {
          value: "C",
          text: "Comments",
        },
        {
          value: "D",
          text: "A saved view",
        },
      ],
      correct: ["B"],
      explanation: "Many items going live together = a scheduled Launch release.",
    },
    {
      id: "MX-007",
      name: "mx-007",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "One blog post must go live next Monday at 9:00. Which tool fits best?",
      choices: [
        {
          value: "A",
          text: "A workflow",
        },
        {
          value: "B",
          text: "A Launch release with 50 items",
        },
        {
          value: "C",
          text: "A saved view",
        },
        {
          value: "D",
          text: "Scheduled Actions",
        },
      ],
      correct: ["D"],
      explanation: "Scheduling a single entry = Scheduled Actions.",
    },
    {
      id: "MX-008",
      name: "mx-008",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A landing page links to 20 draft entries and images that are all ready. What's the fastest way to publish everything together right now (Premium plan)?",
      choices: [
        {
          value: "A",
          text: "Publish each entry one by one",
        },
        {
          value: "B",
          text: "Archive and unarchive",
        },
        {
          value: "C",
          text: "Create a new space",
        },
        {
          value: "D",
          text: "References tab → All → Validate selected → Publish selected",
        },
      ],
      correct: ["D"],
      explanation: "The Reference view's bulk actions publish all references at once.",
    },
    {
      id: "MX-009",
      name: "mx-009",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "An intern published a wrong price yesterday. You want only the price field back, keeping today's new image. What do you do?",
      choices: [
        {
          value: "A",
          text: "Archive the entry",
        },
        {
          value: "B",
          text: "Restore every field from the old version",
        },
        {
          value: "C",
          text: "Versions → compare with current version → pick the old value for the price field only → Apply changes → publish",
        },
        {
          value: "D",
          text: "Delete the entry and recreate it",
        },
      ],
      correct: ["C"],
      explanation: "Versions let you cherry-pick individual fields, then publish.",
    },
    {
      id: "MX-010",
      name: "mx-010",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "You can't find last year's Black Friday version because the sidebar only shows recent ones. Where do you look?",
      choices: [
        {
          value: "A",
          text: "The Pending Tasks page",
        },
        {
          value: "B",
          text: "The title (date) dropdown on the comparison page",
        },
        {
          value: "C",
          text: "Organization settings",
        },
        {
          value: "D",
          text: "The Media tab",
        },
      ],
      correct: ["B"],
      explanation: "The sidebar shows the last 7; the comparison page dropdown shows all.",
    },
    {
      id: "MX-011",
      name: "mx-011",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "Your team edits content in a sandbox environment and complains there's no version history. Why?",
      choices: [
        {
          value: "A",
          text: "Versioning is Free plan only",
        },
        {
          value: "B",
          text: "Versions are deleted daily",
        },
        {
          value: "C",
          text: "Versioning is only available in the master environment",
        },
        {
          value: "D",
          text: "Versioning needs the Tasks app",
        },
      ],
      correct: ["C"],
      explanation: "Versioning only works on master.",
    },
    {
      id: "MX-012",
      name: "mx-012",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "Every help article must be classified by product before publishing, using the same terms across 3 spaces. What should you use?",
      choices: [
        {
          value: "A",
          text: "Tags",
        },
        {
          value: "B",
          text: "Saved views",
        },
        {
          value: "C",
          text: "Taxonomy with required categorization",
        },
        {
          value: "D",
          text: "Comments",
        },
      ],
      correct: ["C"],
      explanation: "Taxonomy is organization-level, shared across spaces and can be required.",
    },
    {
      id: "MX-013",
      name: "mx-013",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A marketing team needs quick, temporary labels like 'Campaign:Q2Launch' that anyone can add without admin rights. What should they use?",
      choices: [
        {
          value: "A",
          text: "Environments",
        },
        {
          value: "B",
          text: "Custom roles",
        },
        {
          value: "C",
          text: "Taxonomy",
        },
        {
          value: "D",
          text: "Tags",
        },
      ],
      correct: ["D"],
      explanation: "Tags are lightweight, flexible and don't need admin permissions.",
    },
    {
      id: "MX-014",
      name: "mx-014",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "English and Spanish versions of a page are ready, but German is still being translated. On Premium, how can you go live with only the ready languages?",
      choices: [
        {
          value: "A",
          text: "Publish all locales",
        },
        {
          value: "B",
          text: "Locale-based publishing: publish only en-US and es-MX",
        },
        {
          value: "C",
          text: "Delete the German locale",
        },
        {
          value: "D",
          text: "Use a saved view",
        },
      ],
      correct: ["B"],
      explanation: "Locale-based publishing publishes locales independently.",
    },
    {
      id: "MX-015",
      name: "mx-015",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "Authors want to see their edits appear on the real page as they type, and click page elements to jump to fields. What's required?",
      choices: [
        {
          value: "A",
          text: "A content preview setup plus the live preview SDK (live updates and inspector mode)",
        },
        {
          value: "B",
          text: "Only a saved view",
        },
        {
          value: "C",
          text: "Only a custom role",
        },
        {
          value: "D",
          text: "Only the Tasks app",
        },
      ],
      correct: ["A"],
      explanation: "Live updates and inspector mode need the live preview SDK.",
    },
    {
      id: "MX-016",
      name: "mx-016",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A new colleague needs access to three spaces as an Editor in each, along with 20 other editors. What's the most efficient approach (Premium)?",
      choices: [
        {
          value: "A",
          text: "Make them all Owners",
        },
        {
          value: "B",
          text: "Add each user to each space manually",
        },
        {
          value: "C",
          text: "Create three organizations",
        },
        {
          value: "D",
          text: "Create a functional team, add it to the three spaces with the Editor role",
        },
      ],
      correct: ["D"],
      explanation: "Teams let you manage large groups with far fewer clicks.",
    },
    {
      id: "MX-017",
      name: "mx-017",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "A user needs to invite people and add spaces but must not see billing. Which organization role fits?",
      choices: [
        {
          value: "A",
          text: "Member",
        },
        {
          value: "B",
          text: "Owner",
        },
        {
          value: "C",
          text: "Org Admin",
        },
        {
          value: "D",
          text: "Developer",
        },
      ],
      correct: ["C"],
      explanation: "Org Admin can do everything at org level except billing and subscription.",
    },
    {
      id: "MX-018",
      name: "mx-018",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "The same author bio appears on 50 articles and must be updated in one place. How should it be modelled?",
      choices: [
        {
          value: "A",
          text: "Copy the bio into each article",
        },
        {
          value: "B",
          text: "Put the bio in a tag",
        },
        {
          value: "C",
          text: "Put the bio in a comment",
        },
        {
          value: "D",
          text: "A separate Author content type linked by a reference field",
        },
      ],
      correct: ["D"],
      explanation: "Well-structured models use references for reuse (CORE).",
    },
    {
      id: "MX-019",
      name: "mx-019",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A content type has 40 fields and references nested 8 levels deep, and authors find it hard to use. Which modelling step was likely skipped?",
      choices: [
        {
          value: "A",
          text: "Determine content governance",
        },
        {
          value: "B",
          text: "QA & go live",
        },
        {
          value: "C",
          text: "Design the content authoring experience",
        },
        {
          value: "D",
          text: "Agree on business objectives",
        },
      ],
      correct: ["C"],
      explanation: "Limit fields and avoid too much nesting to improve the authoring experience.",
    },
    {
      id: "MX-020",
      name: "mx-020",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "Developers are ready to move a tested content model into production with minimal downtime. Which feature can swap environments?",
      choices: [
        {
          value: "A",
          text: "Tags",
        },
        {
          value: "B",
          text: "Launch",
        },
        {
          value: "C",
          text: "Environment alias",
        },
        {
          value: "D",
          text: "Saved views",
        },
      ],
      correct: ["C"],
      explanation: "The environment alias swaps the release candidate environment with production.",
    },
    {
      id: "MX-021",
      name: "mx-021",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "You want an image to appear on the live site, but the published entry shows a broken image. What's the likely cause?",
      choices: [
        {
          value: "A",
          text: "The entry is archived",
        },
        {
          value: "B",
          text: "The locale is custom",
        },
        {
          value: "C",
          text: "The linked asset is still a draft and wasn't published",
        },
        {
          value: "D",
          text: "The tag is private",
        },
      ],
      correct: ["C"],
      explanation: "Linked assets must be published too.",
    },
    {
      id: "MX-022",
      name: "mx-022",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "A team uploads a 1.5 GB video on a Premium plan and the upload fails. Why?",
      choices: [
        {
          value: "A",
          text: "Premium allows only 50 MB",
        },
        {
          value: "B",
          text: "Videos aren't assets",
        },
        {
          value: "C",
          text: "Videos need Launch",
        },
        {
          value: "D",
          text: "The maximum asset file size on Lite/Premium is 1000 MB",
        },
      ],
      correct: ["D"],
      explanation: "Lite and Premium allow max 1000 MB per file.",
    },
    {
      id: "MX-023",
      name: "mx-023",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "Your company is on the Lite plan and wants a Translator role. What must change?",
      choices: [
        {
          value: "A",
          text: "Create a custom role on Lite",
        },
        {
          value: "B",
          text: "Upgrade to Premium; Translator is Premium-only",
        },
        {
          value: "C",
          text: "Switch to Free",
        },
        {
          value: "D",
          text: "Nothing; Lite includes Translator",
        },
      ],
      correct: ["B"],
      explanation: "Translator, Freelancer and Custom roles need Premium.",
    },
    {
      id: "MX-024",
      name: "mx-024",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A custom role lets a user edit blog posts, and their team role (Editor) lets them publish, but the custom role explicitly denies publishing. Can they publish?",
      choices: [
        {
          value: "A",
          text: "Only on weekends",
        },
        {
          value: "B",
          text: "Yes; the most permissive always wins",
        },
        {
          value: "C",
          text: "No; an explicit deny in a custom role makes the most restrictive permissions apply",
        },
        {
          value: "D",
          text: "Only assets",
        },
      ],
      correct: ["C"],
      explanation: "Explicit denies in custom roles override the usual most-permissive rule.",
    },
    {
      id: "MX-025",
      name: "mx-025",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "Reviewers keep missing that they need to review content, and nothing moves to the next stage automatically. Which Premium feature defines steps, owners and notifications?",
      choices: [
        {
          value: "A",
          text: "Tags",
        },
        {
          value: "B",
          text: "Saved views",
        },
        {
          value: "C",
          text: "Workflows",
        },
        {
          value: "D",
          text: "Recent",
        },
      ],
      correct: ["C"],
      explanation: "Workflows define steps, who's involved, actions and notifications.",
    },
    {
      id: "MX-026",
      name: "mx-026",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "You want every new Landing page entry to enter the review workflow immediately when created. Which setting?",
      choices: [
        {
          value: "A",
          text: "Workflow Start: Manual",
        },
        {
          value: "B",
          text: "Remove the References tab",
        },
        {
          value: "C",
          text: "Workflow Start: Automatic start",
        },
        {
          value: "D",
          text: "Steps progress off",
        },
      ],
      correct: ["C"],
      explanation: "Automatic start places new entries on the first step.",
    },
    {
      id: "MX-027",
      name: "mx-027",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A content editor at JupitierGear only wants to see EU summer campaign content every morning in one click. What should they set up?",
      choices: [
        {
          value: "A",
          text: "A new space",
        },
        {
          value: "B",
          text: "A custom role",
        },
        {
          value: "C",
          text: "A Launch release",
        },
        {
          value: "D",
          text: "A saved view filtered by tags Team:EU and Campaign:Summer2028",
        },
      ],
      correct: ["D"],
      explanation: "Combine tag filters and save the view.",
    },
    {
      id: "MX-028",
      name: "mx-028",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "You need to set up a content preview but can't find the option. You're in a sandbox environment. What's wrong?",
      choices: [
        {
          value: "A",
          text: "Previews are Free plan only",
        },
        {
          value: "B",
          text: "Previews are set up from the master environment only",
        },
        {
          value: "C",
          text: "Previews need Launch",
        },
        {
          value: "D",
          text: "Previews need a tag",
        },
      ],
      correct: ["B"],
      explanation: "The preview setup option only appears in master.",
    },
    {
      id: "MX-029",
      name: "mx-029",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question:
        "A stakeholder without a Contentful account wants to see a page before it's published. What can you do?",
      choices: [
        {
          value: "A",
          text: "Publish the page",
        },
        {
          value: "B",
          text: "Make them an Owner",
        },
        {
          value: "C",
          text: "Export the entry",
        },
        {
          value: "D",
          text: "Copy a link from live preview and share it",
        },
      ],
      correct: ["D"],
      explanation: "Live preview links can be shared with people without an account.",
    },
    {
      id: "MX-030",
      name: "mx-030",
      module: "Mixed scenarios",
      section: "Cross-module scenarios",
      lesson: "Scenario",
      type: "multiple_choice",
      question: "Two content managers keep editing the wrong 'Hero Banner' entries. What best practice fixes this?",
      choices: [
        {
          value: "A",
          text: "Use more environments",
        },
        {
          value: "B",
          text: "Delete duplicate entries daily",
        },
        {
          value: "C",
          text: "Consistent, descriptive internal names (e.g. Hero Banner – Shoe Launch – Homepage – 2024)",
        },
        {
          value: "D",
          text: "Use only one content type",
        },
      ],
      correct: ["C"],
      explanation: "Naming conventions with the Internal Name field improve discoverability.",
    },
  ],
};
