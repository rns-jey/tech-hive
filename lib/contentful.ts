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
    type: "multiple_choice = exactly one correct option · select_all = select all that apply (every value in correct must be chosen, and nothing else)",
    correct: "array of choice values (the choice text)",
  },
  question_count: 480,
  modules: [
    {
      name: "1. Introduction to Contentful",
      question_count: 42,
    },
    {
      name: "2. Building blocks",
      question_count: 100,
    },
    {
      name: "3. Laying the foundation for smarter content operations",
      question_count: 115,
    },
    {
      name: "4. Optimizing content operations for scale",
      question_count: 130,
    },
    {
      name: "5. Advanced content management strategies",
      question_count: 63,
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
          value: "Design, branding and printing",
        },
        {
          value: "Billing, subscriptions and invoicing",
        },
        {
          value: "Coding, hosting and deployment",
        },
        {
          value: "Content authoring, collaboration and governance",
        },
      ],
      correct: ["Content authoring, collaboration and governance"],
      explanation:
        "A content manager owns the content itself: getting it written (authoring), coordinating the people who work on it (collaboration) and keeping it consistent and controlled (governance). Billing, coding and printing belong to finance, developers and design.",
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
          value: "Simplifying content creation",
        },
        {
          value: "Managing the company's billing and subscription",
        },
        {
          value: "Publishing content quickly",
        },
        {
          value: "Keeping content fresh, accurate and aligned with brand voice",
        },
        {
          value: "Writing the website's front-end code",
        },
        {
          value: "Standardizing editorial workflows",
        },
      ],
      correct: [
        "Simplifying content creation",
        "Publishing content quickly",
        "Keeping content fresh, accurate and aligned with brand voice",
        "Standardizing editorial workflows",
      ],
      explanation:
        "Each correct option is about getting good content out efficiently: easier creation, consistent workflows, fast publishing and accurate, on-brand content. Billing and front-end code are other teams' jobs.",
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
          value: "Only external translators",
        },
        {
          value: "Only the finance team",
        },
        {
          value: "Software developers and content architects",
        },
        {
          value: "Only end customers",
        },
      ],
      correct: ["Software developers and content architects"],
      explanation:
        "The content model is both a technical structure and an editorial one. Architects design it and developers build on it, while content managers know how the content is actually written and reused, so all three shape it together.",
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
          value: "Launch",
        },
        {
          value: "Tags and Taxonomy",
        },
        {
          value: "Saved views",
        },
        {
          value: "Content model",
        },
      ],
      correct: ["Content model"],
      explanation:
        "Reusable content and templates come from structure: the content model defines content types that can be filled in and reused across pages. Launch publishes, tags classify and saved views filter. None of them define structure.",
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
          value: "Live preview",
        },
        {
          value: "Versions",
        },
        {
          value: "Content model",
        },
        {
          value: "Tags and Taxonomy",
        },
      ],
      correct: ["Tags and Taxonomy"],
      explanation:
        "Classification and metadata are what tags and taxonomy are for: labelling content so it can be filtered and found. The content model defines structure, not classification.",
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
          value: "Workflows, Live preview and Launch",
        },
        {
          value: "Content model only",
        },
        {
          value: "Tags and Taxonomy",
        },
        {
          value: "Media library only",
        },
      ],
      correct: ["Workflows, Live preview and Launch"],
      explanation:
        "Campaigns need coordination: workflows route content through review, live preview lets everyone see it before it's live, and Launch publishes the whole campaign together. That shared visibility is the transparency.",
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
          value: "Governance and user management (roles & permissions)",
        },
        {
          value: "Content authoring tools",
        },
        {
          value: "Launch",
        },
        {
          value: "Creating entries",
        },
      ],
      correct: ["Governance and user management (roles & permissions)"],
      explanation:
        "Governance and quality assurance are about controlling who can do what. Roles and permissions decide who can create, edit and publish, which stops mistakes and duplicate content at the source.",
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
          value: "Payroll accountants",
        },
        {
          value: "Designers",
        },
        {
          value: "Authors",
        },
        {
          value: "Editors",
        },
        {
          value: "Software developers",
        },
        {
          value: "Content architects",
        },
      ],
      correct: ["Designers", "Authors", "Editors", "Software developers", "Content architects"],
      explanation:
        "A content manager sits in the middle of the content process: architects design the model, developers build it, designers shape how it looks, and authors and editors write and approve it. Payroll has nothing to do with content.",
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
          value: "It's normal; a strong content model and publishing process now help you scale later",
        },
        {
          value: "Contentful can only be used by teams of 5 or more",
        },
        {
          value: "You must upgrade to Premium first",
        },
        {
          value: "It's not allowed; each role needs a separate user",
        },
      ],
      correct: ["It's normal; a strong content model and publishing process now help you scale later"],
      explanation:
        "Contentful doesn't require separate users per role, so one person can wear every hat. Setting up a solid model and process early means that when the team grows, new people slot into roles that already exist.",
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
          value: "Freelancer",
        },
        {
          value: "Translator",
        },
        {
          value: "Designer",
        },
        {
          value: "Content architect",
        },
      ],
      correct: ["Content architect"],
      explanation:
        "Deciding which content types and fields exist is designing the content model, which is the content architect's job. Designers shape the visual presentation, not the content structure.",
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
          value: "A digital experience platform (DXP)",
        },
        {
          value: "An enterprise resource planning (ERP) system",
        },
        {
          value: "A traditional CMS",
        },
        {
          value: "A customer relationship management (CRM) system",
        },
      ],
      correct: ["A digital experience platform (DXP)"],
      explanation:
        "Contentful structures content so it's machine-readable, delivered to any channel and extended with other tools. That's what makes it a DXP. A traditional CMS ties content to one channel, and ERP and CRM systems manage business and customer data, not content.",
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
          value: "Storing customer data",
        },
        {
          value: "Managing product prices and stock",
        },
        {
          value: "Delivering structured content to many channels",
        },
        {
          value: "Managing content for a single channel, like a website or app",
        },
      ],
      correct: ["Managing content for a single channel, like a website or app"],
      explanation:
        "A traditional CMS stores content together with the pages that display it, so it's built around one channel, like a website. Delivering to many channels is what headless CMSes and DXPs add.",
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
          value: "It stores content inside the website's HTML",
        },
        {
          value: "It only works offline",
        },
        {
          value: "It removes the need for content types",
        },
        {
          value: "It decouples content from presentation, so content can be delivered to multiple channels",
        },
      ],
      correct: ["It decouples content from presentation, so content can be delivered to multiple channels"],
      explanation:
        "\"Headless\" means the presentation layer (the head) is removed. Content is stored on its own and delivered to whatever front-end asks for it, which is what makes multi-channel delivery possible.",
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
          value: "Structured",
        },
        {
          value: "Stored as unstructured page blobs",
        },
        {
          value: "Easily machine-readable",
        },
        {
          value: "Extensible (integrate with various tools)",
        },
        {
          value: "Limited to one website",
        },
      ],
      correct: ["Structured", "Easily machine-readable", "Extensible (integrate with various tools)"],
      explanation:
        "A DXP goes beyond headless: content is broken into structured pieces, machines can read it, and it connects to other tools. Page blobs and a single website describe a traditional CMS.",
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
          value: "Contentful with multiple channels",
        },
        {
          value: "A DXP like Contentful",
        },
        {
          value: "A traditional CMS",
        },
        {
          value: "A headless CMS",
        },
      ],
      correct: ["A traditional CMS"],
      explanation:
        "The same description on three channels means the content must live separately from any one presentation. A traditional CMS ties content to a single channel, so you'd end up copying it, while headless and DXP options deliver it everywhere from one source.",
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
          value: "The mobile app's design",
        },
        {
          value: "The platform that organizes and stores content (Contentful)",
        },
        {
          value: "The website visitors see",
        },
        {
          value: "The visitor's web browser",
        },
      ],
      correct: ["The platform that organizes and stores content (Contentful)"],
      explanation:
        "The back-end is where content lives and is managed. The website, the app and the browser are all front-ends: they display the content the back-end delivers.",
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
          value: "Developers no longer need to build websites",
        },
        {
          value: "Content can only be shown on one website",
        },
        {
          value: "The same content can be managed once and distributed to multiple channels and platforms",
        },
        {
          value: "Content no longer needs a content model",
        },
      ],
      correct: ["The same content can be managed once and distributed to multiple channels and platforms"],
      explanation:
        "Once content isn't tied to one presentation, any front-end can use it. You edit it once and it goes to the website, the app and any other channel, instead of maintaining copies for each.",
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
          value: "A framework for organizing and defining relationships between types of content",
        },
        {
          value: "A framework for writing CSS",
        },
        {
          value: "A framework for hosting videos",
        },
        {
          value: "A framework for billing customers",
        },
      ],
      correct: ["A framework for organizing and defining relationships between types of content"],
      explanation:
        "Separating content from presentation only works if the content is well organized. The content model is the framework for that: it defines the content types and how they link to each other.",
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
          value: "Understanding the technical backbone helps you create, edit and manage content more efficiently",
        },
        {
          value: "Because content managers must write front-end code",
        },
        {
          value: "Because the back-end is managed by content managers only",
        },
        {
          value: "Because the exam requires coding",
        },
      ],
      correct: ["Understanding the technical backbone helps you create, edit and manage content more efficiently"],
      explanation:
        "You don't need to code, but knowing that content is stored once and delivered to many channels explains why you structure it the way you do. That makes creating and managing content faster.",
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
          value: "Page index metadata",
        },
        {
          value: "Product information management",
        },
        {
          value: "Personal information manager",
        },
        {
          value: "Publishing integration module",
        },
      ],
      correct: ["Product information management"],
      explanation:
        "A PIM holds product information such as prices, sizes and specs. In a Contentful setup it's one of the systems that feeds product data into your digital experiences, alongside the content itself.",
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
          value: "PIM",
        },
        {
          value: "CRM",
        },
        {
          value: "DAM",
        },
        {
          value: "ERP",
        },
      ],
      correct: ["CRM"],
      explanation:
        "Salesforce manages customer data and relationships, which is what a CRM (customer relationship management) system does. A PIM handles product data and a DAM handles digital assets.",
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
          value: "Developers must approve every content change",
        },
        {
          value: "Content moderation",
        },
        {
          value: "Independence",
        },
        {
          value: "Version control",
        },
        {
          value: "Flexible localization",
        },
        {
          value: "Customizable",
        },
        {
          value: "Reusable content",
        },
      ],
      correct: [
        "Content moderation",
        "Independence",
        "Version control",
        "Flexible localization",
        "Customizable",
        "Reusable content",
      ],
      explanation:
        "The six benefits all give content teams more control: reuse content, customize the tools, work without developers, roll back changes, localize and control approvals. Requiring developer approval for every change is the opposite of independence.",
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
          value: "Customizable",
        },
        {
          value: "Independence",
        },
        {
          value: "Reusable content",
        },
        {
          value: "Content moderation",
        },
      ],
      correct: ["Reusable content"],
      explanation:
        "The content is stored once and every channel uses that one copy, so an update in one place appears everywhere. That's reusable content.",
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
          value: "Independence",
        },
        {
          value: "Version control",
        },
        {
          value: "Reusable content",
        },
        {
          value: "Customizable",
        },
      ],
      correct: ["Independence"],
      explanation:
        "Because content is separate from code, content teams can change it themselves without a developer deploying anything. That's independence.",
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
          value: "Independence",
        },
        {
          value: "Customizable",
        },
        {
          value: "Content moderation",
        },
        {
          value: "Flexible localization",
        },
      ],
      correct: ["Customizable"],
      explanation:
        "Widgets and integrations let you adapt Contentful to the tools your team already uses, instead of changing how you work. That's what customizable means.",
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
          value: "Version control",
        },
        {
          value: "Independence",
        },
        {
          value: "Content moderation",
        },
        {
          value: "Reusable content",
        },
      ],
      correct: ["Version control"],
      explanation:
        "Contentful keeps earlier published versions, so you can see what changed and restore an old one. Tracking and restoring history is version control.",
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
          value: "Reusable content",
        },
        {
          value: "Version control",
        },
        {
          value: "Customizable",
        },
        {
          value: "Flexible localization",
        },
      ],
      correct: ["Flexible localization"],
      explanation:
        "Tailoring text and images to a country or audience is localization. Contentful handles it per field or per entry, which is what makes it flexible.",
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
          value: "Flexible localization",
        },
        {
          value: "Independence",
        },
        {
          value: "Content moderation",
        },
        {
          value: "Reusable content",
        },
      ],
      correct: ["Content moderation"],
      explanation:
        "Roles, permissions and approval steps control what can be published and by whom. That's content moderation: content gets reviewed before it goes live.",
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
          value: "The Contentful Platform and Excel",
        },
        {
          value: "Launch and Slack",
        },
        {
          value: "The Contentful Platform (web app) and Launch",
        },
        {
          value: "Studio and Jira",
        },
      ],
      correct: ["The Contentful Platform (web app) and Launch"],
      explanation:
        "The web app is where content is created and managed, and Launch is where groups of content are scheduled and published. Excel, Slack and Jira are outside tools, not Contentful applications.",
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
          value: "The organization billing page",
        },
        {
          value: "The Contentful Platform",
        },
        {
          value: "Launch",
        },
        {
          value: "The developer CLI",
        },
      ],
      correct: ["The Contentful Platform"],
      explanation:
        "Day-to-day work like creating, editing and reviewing entries happens in the web app. Launch is only for coordinating releases, so you'll use it less often.",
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
          value: "Managing, scheduling and tracking the bulk publishing of groups of content or individual pieces",
        },
        {
          value: "Managing billing and invoices",
        },
        {
          value: "Writing front-end code",
        },
        {
          value: "Designing content types",
        },
      ],
      correct: ["Managing, scheduling and tracking the bulk publishing of groups of content or individual pieces"],
      explanation:
        "Launch exists for publishing content together: you group entries and assets into a release, then publish or schedule them at once and track them on a calendar. Billing, code and content types are managed elsewhere.",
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
          value: "Premium only",
        },
        {
          value: "Lite and Premium",
        },
        {
          value: "Free and Lite",
        },
        {
          value: "Free only",
        },
      ],
      correct: ["Lite and Premium"],
      explanation:
        "Launch is a paid feature, so it isn't on the Free plan. It comes with both paid plans, Lite and Premium.",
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
          value: "Launch can only handle single entries",
        },
        {
          value: "Launch can only handle groups of content",
        },
        {
          value: "Launch can only handle assets",
        },
        {
          value: "Launch can handle groups of content or individual pieces",
        },
      ],
      correct: ["Launch can handle groups of content or individual pieces"],
      explanation:
        "Releases can hold many items, but nothing stops a release from holding just one. That's why Launch handles both groups of content and individual pieces.",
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
          value: "The space",
        },
        {
          value: "The content type",
        },
        {
          value: "The environment",
        },
        {
          value: "The organization",
        },
      ],
      correct: ["The organization"],
      explanation:
        "Everything sits inside an organization: it holds the spaces, and spaces hold environments, content types and entries. Billing and users are managed at the organization level for the same reason.",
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
          value: "Entries directly",
        },
        {
          value: "Content types directly",
        },
        {
          value: "A subscription plan",
        },
        {
          value: "Spaces",
        },
        {
          value: "Users",
        },
      ],
      correct: ["A subscription plan", "Spaces", "Users"],
      explanation:
        "An organization is the administrative layer: it holds the subscription plan, the users and the spaces. Entries and content types live inside spaces, not directly in the organization.",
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
          value: "Workspace: where all content for one project is created within an organization",
        },
        {
          value: "Web space: the hosting for your website",
        },
        {
          value: "Space role: a permission set",
        },
        {
          value: "Storage space: your file quota",
        },
      ],
      correct: ["Workspace: where all content for one project is created within an organization"],
      explanation:
        "A space is the workspace for one project, so all of that project's content and its structure are kept together. Hosting, permissions and storage quotas are separate concepts.",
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
          value: "Assets",
        },
        {
          value: "Entries",
        },
        {
          value: "A subscription plan",
        },
        {
          value: "A content model",
        },
        {
          value: "Content types",
        },
      ],
      correct: ["Assets", "Entries", "A content model", "Content types"],
      explanation:
        "A space is self-contained: it has its own content model and content types, plus the entries and assets built from them. The subscription plan applies to the whole organization, not to each space.",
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
          value: "Spaces can't contain assets",
        },
        {
          value: "Content can be shared across spaces",
        },
        {
          value: "Each organization can only have one space",
        },
        {
          value: "Content can never leave its space",
        },
      ],
      correct: ["Content can be shared across spaces"],
      explanation:
        "Spaces keep projects separate, but they aren't walled off. Content can be shared across spaces, so you don't have to recreate it for each project.",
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
          value: "Only view published pages",
        },
        {
          value: "Add, edit, manage and publish content as entries and assets",
        },
        {
          value: "Only manage billing",
        },
        {
          value: "Only write code",
        },
      ],
      correct: ["Add, edit, manage and publish content as entries and assets"],
      explanation:
        "The web app is the working tool for authors and editors: they create entries and assets, edit and organize them, and publish them. Viewing published pages, billing and code all happen elsewhere.",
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
          value: "Content architect",
        },
        {
          value: "Designer",
        },
        {
          value: "Editor",
        },
        {
          value: "Software developer",
        },
      ],
      correct: ["Editor"],
      explanation:
        "Editors are the quality gate: authors write, and editors review, correct and approve before anything is published. Architects and developers work on structure and code, not on reviewing content.",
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
          value: "Editor",
        },
        {
          value: "Translator",
        },
        {
          value: "Software developer",
        },
        {
          value: "Author",
        },
      ],
      correct: ["Software developer"],
      explanation:
        "Contentful only stores and delivers content, so someone has to build the site or app that displays it. That's the software developer, who connects the front-end to Contentful through its APIs.",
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
          value: "It lowers the subscription price",
        },
        {
          value: "It helps you scale successfully in the future",
        },
        {
          value: "It's required to log in",
        },
        {
          value: "It removes the need for editors",
        },
      ],
      correct: ["It helps you scale successfully in the future"],
      explanation:
        "Changing a content model after lots of content exists is hard, because every entry follows the old structure. Getting the model and process right early, while the team is small, lets you grow without rebuilding.",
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
          value: "Branding can't be changed at all",
        },
        {
          value: "Hundreds of pages must be updated manually by copying and pasting",
        },
        {
          value: "Only developers can view the pages",
        },
        {
          value: "The CMS automatically updates every page",
        },
      ],
      correct: ["Hundreds of pages must be updated manually by copying and pasting"],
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
          value: "Spreadsheet imports",
        },
        {
          value: "Image compression",
        },
        {
          value: "Page templates in HTML",
        },
        {
          value: "Content modeling",
        },
      ],
      correct: ["Content modeling"],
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
          value: "The hosting servers of your website",
        },
        {
          value: "The users and billing of your organization",
        },
        {
          value: "The colours and fonts of your website",
        },
        {
          value: "The structure and organization of your content in a space",
        },
      ],
      correct: ["The structure and organization of your content in a space"],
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
          value: "Faster web hosting",
        },
        {
          value: "Reusability",
        },
        {
          value: "Effective content management",
        },
        {
          value: "Lower subscription prices",
        },
        {
          value: "Consistency",
        },
      ],
      correct: ["Reusability", "Effective content management", "Consistency"],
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
          value: "The total of all content types within a space",
        },
        {
          value: "All entries across the organization",
        },
        {
          value: "All assets in the media library",
        },
        {
          value: "All users in a space",
        },
      ],
      correct: ["The total of all content types within a space"],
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
          value: "Through comments",
        },
        {
          value: "Through references",
        },
        {
          value: "Through tags only",
        },
        {
          value: "They can't be connected",
        },
      ],
      correct: ["Through references"],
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
          value: "User role",
        },
        {
          value: "Building block of the content model",
        },
        {
          value: "Published web page",
        },
        {
          value: "Environment",
        },
      ],
      correct: ["Building block of the content model"],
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
          value: "Draft and published",
        },
        {
          value: "Unstructured and well-structured",
        },
        {
          value: "Public and private",
        },
        {
          value: "Static and dynamic",
        },
      ],
      correct: ["Unstructured and well-structured"],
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
          value: "Having a content model does not automatically mean your content is structured",
        },
        {
          value: "Any content model is automatically well-structured",
        },
        {
          value: "A content model always has exactly one content type",
        },
        {
          value: "A content model can't contain references",
        },
      ],
      correct: ["Having a content model does not automatically mean your content is structured"],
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
          value: "Well-structured",
        },
        {
          value: "Unstructured",
        },
        {
          value: "Hierarchical",
        },
        {
          value: "Localized",
        },
      ],
      correct: ["Unstructured"],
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
          value: "Use the environment alias",
        },
        {
          value: "Link the Author entry with a reference",
        },
        {
          value: "Use a saved view",
        },
        {
          value: "Copy and paste it",
        },
      ],
      correct: ["Copy and paste it"],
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
          value: "All information in one field",
        },
        {
          value: "One large content type with many fields",
        },
        {
          value: "Content types linked to one another",
        },
        {
          value: "Distinct content types",
        },
        {
          value: "Well-defined fields",
        },
      ],
      correct: ["Content types linked to one another", "Distinct content types", "Well-defined fields"],
      explanation: "Well-structured = well-defined fields + distinct content types that are linked.",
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
          value: "Content Organized, Reviewed, Edited",
        },
        {
          value: "Create Once, Reuse Everywhere",
        },
        {
          value: "Central Online Repository Engine",
        },
        {
          value: "Copy Once, Republish Everywhere",
        },
      ],
      correct: ["Create Once, Reuse Everywhere"],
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
          value: "Unstructured",
        },
        {
          value: "Well-structured",
        },
        {
          value: "Either; there's no difference",
        },
        {
          value: "Whichever has fewer content types",
        },
      ],
      correct: ["Well-structured"],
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
          value: "A property of a content type",
        },
        {
          value: "The overall architecture of your content: a collection of content types",
        },
        {
          value: "An uploaded media file",
        },
        {
          value: "A single piece of content",
        },
      ],
      correct: ["The overall architecture of your content: a collection of content types"],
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
          value: "A user role",
        },
        {
          value: "An uploaded file",
        },
        {
          value: "The content definition, made up of fields",
        },
        {
          value: "An instance of content",
        },
      ],
      correct: ["The content definition, made up of fields"],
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
          value: "The development team",
        },
        {
          value: "Website visitors",
        },
        {
          value: "Content authors",
        },
        {
          value: "The billing owner",
        },
      ],
      correct: ["The development team"],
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
          value: "An uploaded media file",
        },
        {
          value: "A collection of content types",
        },
        {
          value: "A property or characteristic that makes up a content type",
        },
        {
          value: "A published page",
        },
      ],
      correct: ["A property or characteristic that makes up a content type"],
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
          value: "Text",
        },
        {
          value: "Boolean",
        },
        {
          value: "Rich text",
        },
        {
          value: "Video player",
        },
        {
          value: "References",
        },
        {
          value: "Date",
        },
        {
          value: "JSON object",
        },
        {
          value: "Spreadsheet",
        },
        {
          value: "Media",
        },
        {
          value: "Number",
        },
        {
          value: "Location",
        },
      ],
      correct: ["Text", "Boolean", "Rich text", "References", "Date", "JSON object", "Media", "Number", "Location"],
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
          value: "A piece of content based on a content type (an instance of it)",
        },
        {
          value: "A media file",
        },
        {
          value: "A space setting",
        },
        {
          value: "The definition of a content type",
        },
      ],
      correct: ["A piece of content based on a content type (an instance of it)"],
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
          value: "At most 10",
        },
        {
          value: "Exactly one",
        },
        {
          value: "Many: even hundreds of thousands",
        },
        {
          value: "At most 100",
        },
      ],
      correct: ["Many: even hundreds of thousands"],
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
          value: "Any entry with a title field",
        },
        {
          value: "A content type for images",
        },
        {
          value: "A saved view",
        },
        {
          value: "Any media file uploaded to Contentful, such as images, video, audio or PDFs",
        },
      ],
      correct: ["Any media file uploaded to Contentful, such as images, video, audio or PDFs"],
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
          value: "Boolean",
        },
        {
          value: "Reference",
        },
        {
          value: "JSON object",
        },
        {
          value: "Media",
        },
      ],
      correct: ["Media"],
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
          value: "Number",
        },
        {
          value: "Reference",
        },
        {
          value: "Media",
        },
        {
          value: "Location",
        },
      ],
      correct: ["Reference"],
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
          value: "JSON object",
        },
        {
          value: "Location",
        },
        {
          value: "Text",
        },
        {
          value: "Boolean",
        },
      ],
      correct: ["Boolean"],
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
          value: "Number",
        },
        {
          value: "Location",
        },
        {
          value: "Date",
        },
        {
          value: "Rich text",
        },
      ],
      correct: ["Location"],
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
          value: "The developer's code editor",
        },
        {
          value: "The organization billing page",
        },
        {
          value: "The DAM",
        },
        {
          value: "The Contentful Platform",
        },
      ],
      correct: ["The Contentful Platform"],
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
          value: "Required",
        },
        {
          value: "Default value",
        },
        {
          value: "Limit character count",
        },
        {
          value: "Unique",
        },
      ],
      correct: ["Required"],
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
          value: "Create draft content model",
        },
        {
          value: "Agree on business objectives with stakeholders",
        },
        {
          value: "Design the content authoring experience",
        },
        {
          value: "QA & go live",
        },
      ],
      correct: ["Agree on business objectives with stakeholders"],
      explanation: "The process starts with agreeing on business objectives with cross-functional stakeholders.",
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
          value: "Design the content authoring experience",
        },
        {
          value: "QA & go live",
        },
        {
          value: "Determine content governance",
        },
        {
          value: "Test the model in practice",
        },
      ],
      correct: ["Determine content governance"],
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
          value: "Put all content into one field",
        },
        {
          value: "Add as many fields as possible to every type",
        },
        {
          value: "Avoid too many nested content types",
        },
        {
          value: "Limit the number of fields per content type",
        },
      ],
      correct: ["Avoid too many nested content types", "Limit the number of fields per content type"],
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
          value: "Remove all references",
        },
        {
          value: "Ignore it until after go-live",
        },
        {
          value: "Create one content type for everything",
        },
        {
          value: "Define content types that segment based on different audiences",
        },
      ],
      correct: ["Define content types that segment based on different audiences"],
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
          value: "Only developers",
        },
        {
          value: "Designers, content authors and other stakeholders",
        },
        {
          value: "Only website visitors",
        },
        {
          value: "Only the billing owner",
        },
      ],
      correct: ["Designers, content authors and other stakeholders"],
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
          value: "Authoring experience and Agree on objectives",
        },
        {
          value: "Create draft content model and Test the model in practice",
        },
        {
          value: "Agree on objectives and QA & go live",
        },
        {
          value: "Governance and QA",
        },
      ],
      correct: ["Create draft content model and Test the model in practice"],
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
          value: "Emailing the content to visitors",
        },
        {
          value: "Migration scripts",
        },
        {
          value: "The environment alias feature",
        },
        {
          value: "Copying and pasting each entry",
        },
      ],
      correct: ["Migration scripts", "The environment alias feature"],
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
          value: "Creates new user roles",
        },
        {
          value: "Deletes old entries",
        },
        {
          value: "Translates content into all locales",
        },
        {
          value: "Swaps the release candidate environment with the production environment",
        },
      ],
      correct: ["Swaps the release candidate environment with the production environment"],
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
          value: "Only the billing settings",
        },
        {
          value: "Only the user list",
        },
        {
          value: "The content model and the front-end interface",
        },
        {
          value: "Only the tags",
        },
      ],
      correct: ["The content model and the front-end interface"],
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
          value: "It makes the page load faster",
        },
        {
          value: "It improves localization",
        },
        {
          value: "It allows more reuse",
        },
        {
          value: "It limits your ability to reuse the content elsewhere",
        },
      ],
      correct: ["It limits your ability to reuse the content elsewhere"],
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
          value: "Four different content types",
        },
        {
          value: "Four assets",
        },
        {
          value: "One content type (e.g. Duplex) with four entries",
        },
        {
          value: "One entry with four rich text fields",
        },
      ],
      correct: ["One content type (e.g. Duplex) with four entries"],
      explanation: "Same layout = one content type, many entries.",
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
          value: "Environments",
        },
        {
          value: "Organizations",
        },
        {
          value: "Spaces",
        },
        {
          value: "Entries",
        },
      ],
      correct: ["Entries"],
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
          value: "Entries can easily be reused across different pages and projects",
        },
        {
          value: "It removes the need for publishing",
        },
        {
          value: "It prevents localization",
        },
        {
          value: "It hides content from editors",
        },
      ],
      correct: ["Entries can easily be reused across different pages and projects"],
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
          value: "They are two content types",
        },
        {
          value: "They are two entries of the same content type",
        },
        {
          value: "They are two assets",
        },
        {
          value: "They are two environments",
        },
      ],
      correct: ["They are two entries of the same content type"],
      explanation: "Both are entries of the Duplex component content type.",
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
          value: "The entry has 7 locales",
        },
        {
          value: "The entry has 7 versions",
        },
        {
          value: "7 places link to (reuse) this entry",
        },
        {
          value: "The entry has 7 comments",
        },
      ],
      correct: ["7 places link to (reuse) this entry"],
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
          value: "Use Launch",
        },
        {
          value: "Add a tag",
        },
        {
          value: "Use a saved view",
        },
        {
          value: "Use + Embed in the rich text field to embed an entry",
        },
      ],
      correct: ["Use + Embed in the rich text field to embed an entry"],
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
          value: "Adding as many fields as possible",
        },
        {
          value: "Establishing relationships between content types",
        },
        {
          value: "Avoiding references",
        },
        {
          value: "Using only one content type",
        },
      ],
      correct: ["Establishing relationships between content types"],
      explanation: "A key part of structured content is establishing relationships between content types.",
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
          value: "Translators",
        },
        {
          value: "Website visitors",
        },
        {
          value: "The billing owner",
        },
        {
          value: "The development team",
        },
      ],
      correct: ["The development team"],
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
          value: "Media",
        },
        {
          value: "References, many",
        },
        {
          value: "Short text",
        },
        {
          value: "Reference (single)",
        },
      ],
      correct: ["References, many"],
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
          value: "An asset",
        },
        {
          value: "A space",
        },
        {
          value: "A field",
        },
        {
          value: "An entry",
        },
      ],
      correct: ["An entry"],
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
          value: "Media → Add asset → choose single",
        },
        {
          value: "Content model → Add content type → Save",
        },
        {
          value: "Settings → Entries → New",
        },
        {
          value: "Content → Add entry → select the content type",
        },
      ],
      correct: ["Content → Add entry → select the content type"],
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
          value: "Content types that your team has set up",
        },
        {
          value: "Assets in the media library",
        },
        {
          value: "Environments",
        },
        {
          value: "Saved views",
        },
      ],
      correct: ["Content types that your team has set up"],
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
          value: "Changed",
        },
        {
          value: "Archived",
        },
        {
          value: "Published",
        },
        {
          value: "Draft",
        },
      ],
      correct: ["Draft"],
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
          value: "Content → click the entry you want to edit",
        },
        {
          value: "Settings → Entries → Edit",
        },
        {
          value: "Content model → click the content type",
        },
        {
          value: "Media → select the asset",
        },
      ],
      correct: ["Content → click the entry you want to edit"],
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
          value: "Nothing; the page goes blank",
        },
        {
          value: "The new headline",
        },
        {
          value: "The last published version",
        },
        {
          value: "A draft warning",
        },
      ],
      correct: ["The last published version"],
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
          value: "Only once a day",
        },
        {
          value: "Only when you archive",
        },
        {
          value: "Every time you publish and then make changes to a published entry",
        },
        {
          value: "Every time you type a letter",
        },
      ],
      correct: ["Every time you publish and then make changes to a published entry"],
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
          value: "In the References tab",
        },
        {
          value: "In the Media tab",
        },
        {
          value: "In Organization settings",
        },
        {
          value: "In the entry editor sidebar, under Versions",
        },
      ],
      correct: ["In the entry editor sidebar, under Versions"],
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
          value: "Only restore every field of the old version",
        },
        {
          value: "Only restore the oldest version",
        },
        {
          value: "Cherry-pick which changes to keep or discard",
        },
        {
          value: "Only view, never restore",
        },
      ],
      correct: ["Cherry-pick which changes to keep or discard"],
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
          value: "Scroll through the whole entry to compare",
        },
        {
          value: "Restore just one particular change",
        },
        {
          value: "Compare entries from two different spaces",
        },
        {
          value: "Restore all changes",
        },
      ],
      correct: [
        "Scroll through the whole entry to compare",
        "Restore just one particular change",
        "Restore all changes",
      ],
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
          value: "Show only differences",
        },
        {
          value: "Compare all",
        },
        {
          value: "Hide unchanged",
        },
        {
          value: "Select all fields",
        },
      ],
      correct: ["Show only differences"],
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
          value: "Restore version",
        },
        {
          value: "View diff",
        },
        {
          value: "Compare with the current version",
        },
        {
          value: "Open history",
        },
      ],
      correct: ["Compare with the current version"],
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
          value: "Comments",
        },
        {
          value: "Reference fields",
        },
        {
          value: "Saved views",
        },
        {
          value: "Tags",
        },
      ],
      correct: ["Reference fields"],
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
          value: "To reuse content across your application",
        },
        {
          value: "To reduce the number of locales",
        },
        {
          value: "To make content harder to find",
        },
        {
          value: "To avoid publishing",
        },
      ],
      correct: ["To reuse content across your application"],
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
          value: "The SLA for uptime and support only applies to master",
        },
        {
          value: "Master is the only environment developers can't see",
        },
        {
          value: "It's less confusing: no need to check your environment each time",
        },
        {
          value: "It's a one-stop shop for all active content, including version history",
        },
      ],
      correct: [
        "The SLA for uptime and support only applies to master",
        "It's less confusing: no need to check your environment each time",
        "It's a one-stop shop for all active content, including version history",
      ],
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
          value: "Only sandbox environments",
        },
        {
          value: "Only the master environment",
        },
        {
          value: "Only the newest environment",
        },
        {
          value: "All environments equally",
        },
      ],
      correct: ["Only the master environment"],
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
          value: "Using longer slugs",
        },
        {
          value: "Consistent naming conventions",
        },
        {
          value: "Creating more spaces",
        },
        {
          value: "Archiving old content",
        },
      ],
      correct: ["Consistent naming conventions"],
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
          value: "It's a text field for internal use only",
        },
        {
          value: "It's not visible to end users on the front end",
        },
        {
          value: "It lets you create specific names to tell similar items apart",
        },
        {
          value: "It's shown as the page title to visitors",
        },
      ],
      correct: [
        "It's a text field for internal use only",
        "It's not visible to end users on the front end",
        "It lets you create specific names to tell similar items apart",
      ],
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
          value: "Avoid generic labels",
        },
        {
          value: "Be clear and descriptive",
        },
        {
          value: "Use 'final' and 'new' to mark the latest version",
        },
        {
          value: "Include page or placement details",
        },
        {
          value: "Use a consistent structure",
        },
      ],
      correct: [
        "Avoid generic labels",
        "Be clear and descriptive",
        "Include page or placement details",
        "Use a consistent structure",
      ],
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
          value: "Hero Banner – Fall Clearance – Homepage – v3",
        },
        {
          value: "Banner test",
        },
        {
          value: "Hero Banner Final",
        },
        {
          value: "New Banner 2",
        },
      ],
      correct: ["Hero Banner – Fall Clearance – Homepage – v3"],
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
          value: "Content Type – Primary Identifier – Date or Version",
        },
        {
          value: "Author – Random number",
        },
        {
          value: "Date only",
        },
        {
          value: "Final – Final2 – Final3",
        },
      ],
      correct: ["Content Type – Primary Identifier – Date or Version"],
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
          value: "The second entry is automatically deleted",
        },
        {
          value: "The banners merge into one",
        },
        {
          value: "Confusion: it becomes detective work to find the right banner to update",
        },
        {
          value: "Contentful blocks duplicate names",
        },
      ],
      correct: ["Confusion: it becomes detective work to find the right banner to update"],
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
          value: "Website visitors",
        },
        {
          value: "Contentful sets one global formula",
        },
        {
          value: "Your content team, based on its needs",
        },
        {
          value: "The billing owner",
        },
      ],
      correct: ["Your content team, based on its needs"],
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
          value: "Apps → Marketplace → Upload",
        },
        {
          value: "Settings → Media → Upload",
        },
        {
          value: "Content → Add entry → Image",
        },
        {
          value: "Media → Add asset → choose single or multiple",
        },
      ],
      correct: ["Media → Add asset → choose single or multiple"],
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
          value: "10 MB",
        },
        {
          value: "1000 MB",
        },
        {
          value: "100 MB",
        },
        {
          value: "50 MB",
        },
      ],
      correct: ["50 MB"],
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
          value: "5000 MB",
        },
        {
          value: "500 MB",
        },
        {
          value: "50 MB",
        },
        {
          value: "1000 MB",
        },
      ],
      correct: ["1000 MB"],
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
          value: "Slide decks",
        },
        {
          value: "Images",
        },
        {
          value: "A content type",
        },
        {
          value: "Videos",
        },
        {
          value: "Audio files",
        },
        {
          value: "A blog post",
        },
        {
          value: "PDFs",
        },
      ],
      correct: ["Slide decks", "Images", "Videos", "Audio files", "PDFs"],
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
          value: "Immediately while uploading",
        },
        {
          value: "Only from Launch",
        },
        {
          value: "Only after 24 hours",
        },
        {
          value: "Once it has been created and processed",
        },
      ],
      correct: ["Once it has been created and processed"],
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
          value: "Content → Add entry → Publish",
        },
        {
          value: "Media tab → select the asset → Publish",
        },
        {
          value: "References → Validate",
        },
        {
          value: "Settings → Assets → Publish all",
        },
      ],
      correct: ["Media tab → select the asset → Publish"],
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
          value: "Digital Analytics Monitor",
        },
        {
          value: "Digital Asset Management",
        },
        {
          value: "Data Access Model",
        },
        {
          value: "Dynamic Asset Metadata",
        },
      ],
      correct: ["Digital Asset Management"],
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
          value: "A place to write code",
        },
        {
          value: "A billing dashboard",
        },
        {
          value: "A content type editor",
        },
        {
          value: "A centralized, organized repository for digital assets",
        },
      ],
      correct: ["A centralized, organized repository for digital assets"],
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
          value: "Store, manage and retrieve assets quickly",
        },
        {
          value: "Ensure brand consistency across channels",
        },
        {
          value: "Unlimited free storage inside Contentful",
        },
        {
          value: "Collaborate efficiently across teams",
        },
        {
          value: "Avoid duplicate or outdated files in published content",
        },
      ],
      correct: [
        "Store, manage and retrieve assets quickly",
        "Ensure brand consistency across channels",
        "Collaborate efficiently across teams",
        "Avoid duplicate or outdated files in published content",
      ],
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
          value: "They email files to developers",
        },
        {
          value: "They can't use DAM assets in entries",
        },
        {
          value: "They pull assets directly from the DAM into entries, without manual uploading",
        },
        {
          value: "They upload each version separately into Contentful",
        },
      ],
      correct: ["They pull assets directly from the DAM into entries, without manual uploading"],
      explanation: "DAM integration lets you pull assets into entries, with no manual upload or file-name management.",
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
          value: "The Launch calendar",
        },
        {
          value: "The References tab",
        },
        {
          value: "The Contentful Marketplace",
        },
        {
          value: "The Organization billing page",
        },
      ],
      correct: ["The Contentful Marketplace"],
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
          value: "It becomes unclear which version is the approved image",
        },
        {
          value: "The images become entries",
        },
        {
          value: "Images get published automatically",
        },
        {
          value: "Nothing; this is best practice",
        },
      ],
      correct: ["It becomes unclear which version is the approved image"],
      explanation: "Versions accumulate and it becomes unclear which one is approved.",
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
          value: "Nothing; the page should be one content type",
        },
        {
          value: "Parts that repeat or could appear on other pages",
        },
        {
          value: "Only images",
        },
        {
          value: "Only the page title",
        },
      ],
      correct: ["Parts that repeat or could appear on other pages"],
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
          value: "It's a locale",
        },
        {
          value: "It's an asset",
        },
        {
          value: "It's a content type that references its section entries in order",
        },
        {
          value: "It stores every section's text in one field",
        },
      ],
      correct: ["It's a content type that references its section entries in order"],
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
          value: "The user's role",
        },
        {
          value: "The release schedule",
        },
        {
          value: "The billing plan",
        },
        {
          value: "The entry's content type and the entry name",
        },
      ],
      correct: ["The entry's content type and the entry name"],
      explanation: "The breadcrumb shows Content type / Entry name.",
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
          value: "The field is archived",
        },
        {
          value: "The field is localized",
        },
        {
          value: "The field is a reference",
        },
        {
          value: "The field is required",
        },
      ],
      correct: ["The field is localized"],
      explanation: "The locale label marks a localized field.",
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
          value: "Rich text",
        },
        {
          value: "Media",
        },
        {
          value: "References, many",
        },
        {
          value: "Reference",
        },
      ],
      correct: ["Reference"],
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
          value: "The space is archived",
        },
        {
          value: "Entries can't be created in master",
        },
        {
          value: "Their role doesn't allow creating that content type",
        },
        {
          value: "They need to publish first",
        },
      ],
      correct: ["Their role doesn't allow creating that content type"],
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
          value: "Publish the entry",
        },
        {
          value: "Save the entry",
        },
        {
          value: "Open the entry",
        },
        {
          value: "Comment on the entry",
        },
      ],
      correct: ["Publish the entry"],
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
          value: "Changed",
        },
        {
          value: "Archived",
        },
        {
          value: "Published",
        },
        {
          value: "Draft",
        },
      ],
      correct: ["Published"],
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
          value: "The entry will be archived",
        },
        {
          value: "The change won't be saved",
        },
        {
          value: "Only one page will change",
        },
        {
          value: "The change will appear everywhere the entry is linked",
        },
      ],
      correct: ["The change will appear everywhere the entry is linked"],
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
          value: "Archiving",
        },
        {
          value: "Cherry-picking",
        },
        {
          value: "Tagging",
        },
        {
          value: "Validating",
        },
      ],
      correct: ["Cherry-picking"],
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
          value: "Version control",
        },
        {
          value: "Customizable",
        },
        {
          value: "Content moderation",
        },
        {
          value: "Flexible localization",
        },
      ],
      correct: ["Version control"],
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
          value: "Apply changes",
        },
        {
          value: "Save view",
        },
        {
          value: "Close",
        },
        {
          value: "Publish selected",
        },
      ],
      correct: ["Apply changes"],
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
          value: "Field-level localization",
        },
        {
          value: "Entries nested several levels deep via reference fields",
        },
        {
          value: "An unstructured model",
        },
        {
          value: "A taxonomy scheme",
        },
      ],
      correct: ["Entries nested several levels deep via reference fields"],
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
          value: "It deletes content",
        },
        {
          value: "It makes editing harder for content authors",
        },
        {
          value: "It breaks billing",
        },
        {
          value: "It's not allowed at all",
        },
      ],
      correct: ["It makes editing harder for content authors"],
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
          value: "A copy of a space's content model and content, e.g. for testing",
        },
        {
          value: "A publishing schedule",
        },
        {
          value: "A user role",
        },
        {
          value: "A locale",
        },
      ],
      correct: ["A copy of a space's content model and content, e.g. for testing"],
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
          value: "Website visitors",
        },
        {
          value: "Translators only",
        },
        {
          value: "Developers, to safely test content model changes",
        },
        {
          value: "Billing owners",
        },
      ],
      correct: ["Developers, to safely test content model changes"],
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
          value: "Published",
        },
        {
          value: "Draft",
        },
        {
          value: "Changed",
        },
        {
          value: "Archived",
        },
      ],
      correct: ["Draft"],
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
          value: "The image won't show",
        },
        {
          value: "The entry is unpublished",
        },
        {
          value: "The image shows normally",
        },
        {
          value: "The image is auto-published",
        },
      ],
      correct: ["The image won't show"],
      explanation: "Linked assets need to be published too.",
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
          value: "Saved views",
        },
        {
          value: "Comments",
        },
        {
          value: "Versions",
        },
        {
          value: "Tags",
        },
      ],
      correct: ["Saved views"],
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
          value: "Saved views",
        },
        {
          value: "Versions",
        },
        {
          value: "Tasks",
        },
        {
          value: "Comments",
        },
      ],
      correct: ["Versions"],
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
          value: "Recent",
        },
        {
          value: "Comments",
        },
        {
          value: "Saved views",
        },
        {
          value: "References",
        },
      ],
      correct: ["References"],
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
          value: "Tasks",
        },
        {
          value: "Comments",
        },
        {
          value: "Saved views",
        },
        {
          value: "Versions",
        },
      ],
      correct: ["Tasks"],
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
          value: "A content type",
        },
        {
          value: "A team",
        },
        {
          value: "An individual user",
        },
        {
          value: "A locale",
        },
      ],
      correct: ["A team", "An individual user"],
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
          value: "Releases",
        },
        {
          value: "Permissions",
        },
        {
          value: "Roles",
        },
        {
          value: "Tasks",
        },
        {
          value: "Comments",
        },
        {
          value: "Hosting providers",
        },
      ],
      correct: ["Releases", "Permissions", "Roles", "Tasks", "Comments"],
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
          value: "Draft",
        },
        {
          value: "Changed",
        },
        {
          value: "Archived",
        },
        {
          value: "Published",
        },
        {
          value: "Deleted",
        },
        {
          value: "Scheduled",
        },
      ],
      correct: ["Draft", "Changed", "Archived", "Published"],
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
          value: "Published",
        },
        {
          value: "Changed",
        },
        {
          value: "Draft",
        },
        {
          value: "Archived",
        },
      ],
      correct: ["Draft"],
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
          value: "Draft",
        },
        {
          value: "Archived",
        },
        {
          value: "Published",
        },
        {
          value: "Changed",
        },
      ],
      correct: ["Published"],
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
          value: "Published",
        },
        {
          value: "Draft",
        },
        {
          value: "Changed",
        },
        {
          value: "Archived",
        },
      ],
      correct: ["Changed"],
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
          value: "Archived",
        },
        {
          value: "Changed",
        },
        {
          value: "Draft",
        },
        {
          value: "Published",
        },
      ],
      correct: ["Archived"],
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
          value: "The Content Preview API (CPA)",
        },
        {
          value: "GraphQL only",
        },
        {
          value: "The Content Delivery API (CDA)",
        },
        {
          value: "The Content Management API",
        },
      ],
      correct: ["The Content Delivery API (CDA)"],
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
          value: "Only in Launch",
        },
        {
          value: "The Content Preview API (CPA)",
        },
        {
          value: "Nowhere until published",
        },
        {
          value: "The Content Delivery API (CDA)",
        },
      ],
      correct: ["The Content Preview API (CPA)"],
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
          value: "Statuses decide which locale is default",
        },
        {
          value: "Contentful delivers content in either production or preview deployments",
        },
        {
          value: "Statuses decide the billing plan",
        },
        {
          value: "Statuses decide the space name",
        },
      ],
      correct: ["Contentful delivers content in either production or preview deployments"],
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
          value: "Unarchive it",
        },
        {
          value: "Duplicate the space",
        },
        {
          value: "Change its content type",
        },
        {
          value: "Publish it",
        },
      ],
      correct: ["Unarchive it"],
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
          value: "A third-party Marketplace partner",
        },
        {
          value: "Slack",
        },
        {
          value: "Contentful",
        },
        {
          value: "Your developers",
        },
      ],
      correct: ["Contentful"],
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
          value: "They add an additional layer of content governance",
        },
        {
          value: "They prevent entries from being published before tasks are completed",
        },
        {
          value: "They translate entries automatically",
        },
        {
          value: "They alert and assign users or teams a specific task",
        },
      ],
      correct: [
        "They add an additional layer of content governance",
        "They prevent entries from being published before tasks are completed",
        "They alert and assign users or teams a specific task",
      ],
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
          value: "Tasks for environments only",
        },
        {
          value: "Tasks for whole organizations",
        },
        {
          value: "Tasks for individual entries",
        },
        {
          value: "Tasks for billing",
        },
      ],
      correct: ["Tasks for individual entries"],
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
          value: "Use comments instead; tasks can't be installed",
        },
        {
          value: "Contact your Space Admin to install it for you",
        },
        {
          value: "Ask a translator",
        },
        {
          value: "Install it in a different organization",
        },
      ],
      correct: ["Contact your Space Admin to install it for you"],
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
          value: "No permission is needed",
        },
        {
          value: "Organization billing permission",
        },
        {
          value: "Permission to install apps in your space",
        },
        {
          value: "Translator role",
        },
      ],
      correct: ["Permission to install apps in your space"],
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
          value: "Media → Add asset",
        },
        {
          value: "Content model → Sidebar",
        },
        {
          value: "Apps → Marketplace → search 'Tasks'",
        },
        {
          value: "Settings → Locales",
        },
      ],
      correct: ["Apps → Marketplace → search 'Tasks'"],
      explanation: "In the top nav, click Apps and select Marketplace, then search Tasks.",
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
          value: "The user to assign",
        },
        {
          value: "The environment where you want to install the app",
        },
        {
          value: "The content type",
        },
        {
          value: "The locale",
        },
      ],
      correct: ["The environment where you want to install the app"],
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
          value: "Add the Tasks app to the sidebar for every content type you want to use it for",
        },
        {
          value: "Nothing; tasks work everywhere immediately",
        },
        {
          value: "Publish the Tasks app",
        },
        {
          value: "Create a new space",
        },
      ],
      correct: ["Add the Tasks app to the sidebar for every content type you want to use it for"],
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
          value: "Once for every content type you want to use it for",
        },
        {
          value: "Never; it appears automatically",
        },
        {
          value: "Once for the whole space",
        },
        {
          value: "Once per user",
        },
      ],
      correct: ["Once for every content type you want to use it for"],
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
          value: "Content model → content type → Sidebar tab → Available items → + Tasks → Save",
        },
        {
          value: "Settings → Roles",
        },
        {
          value: "Content → entry → Comments tab",
        },
        {
          value: "Apps → Installed apps → Sidebar",
        },
      ],
      correct: ["Content model → content type → Sidebar tab → Available items → + Tasks → Save"],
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
          value: "In the Launch calendar only",
        },
        {
          value: "In the Tasks section of the entry or page editor sidebar",
        },
        {
          value: "In Organization settings",
        },
        {
          value: "In the Media tab",
        },
      ],
      correct: ["In the Tasks section of the entry or page editor sidebar"],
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
          value: "A due date (optional)",
        },
        {
          value: "A locale",
        },
        {
          value: "A custom description",
        },
        {
          value: "Assign to a user or a team",
        },
        {
          value: "A priority level",
        },
      ],
      correct: ["A due date (optional)", "A custom description", "Assign to a user or a team"],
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
          value: "No, it's optional",
        },
        {
          value: "Only on Premium",
        },
        {
          value: "Yes, always",
        },
        {
          value: "Only for teams",
        },
      ],
      correct: ["No, it's optional"],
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
          value: "They receive an email notification",
        },
        {
          value: "Nothing happens",
        },
        {
          value: "A text message",
        },
        {
          value: "A Slack message only",
        },
      ],
      correct: ["They receive an email notification"],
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
          value: "Your entry was archived",
        },
        {
          value: "You have a pending task waiting to be completed",
        },
        {
          value: "Your task is urgent",
        },
        {
          value: "You were mentioned in a comment",
        },
      ],
      correct: ["You have a pending task waiting to be completed"],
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
          value: "Your subscription expired",
        },
        {
          value: "A version was restored",
        },
        {
          value: "A task was deleted",
        },
        {
          value: "A task is urgent",
        },
      ],
      correct: ["A task is urgent"],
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
          value: "Media → Tasks",
        },
        {
          value: "Click your user icon → Pending tasks",
        },
        {
          value: "Content → Recent",
        },
        {
          value: "Settings → Tasks",
        },
      ],
      correct: ["Click your user icon → Pending tasks"],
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
          value: "Click 'View all my tasks' under the Tasks area in the entry or page editor",
        },
        {
          value: "Use Release Actions",
        },
        {
          value: "Use the bento menu → Tasks",
        },
        {
          value: "Open the calendar",
        },
      ],
      correct: ["Click 'View all my tasks' under the Tasks area in the entry or page editor"],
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
          value: "By archiving the entry",
        },
        {
          value: "On the Pending Tasks page, via the three-dot menu → Resolve",
        },
        {
          value: "In the Content model",
        },
        {
          value: "In the Launch calendar",
        },
      ],
      correct: ["On the Pending Tasks page, via the three-dot menu → Resolve"],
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
          value: "On the Pending Tasks page",
        },
        {
          value: "Tasks can't be reopened",
        },
        {
          value: "In Organization settings",
        },
        {
          value: "In the entry editor where the task was created → sidebar Tasks → Reopen",
        },
      ],
      correct: ["In the entry editor where the task was created → sidebar Tasks → Reopen"],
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
          value: "View tasks for any user in the space",
        },
        {
          value: "Resolve tasks for any user",
        },
        {
          value: "Change a user's billing plan",
        },
        {
          value: "Delete tasks for any user",
        },
      ],
      correct: ["View tasks for any user in the space", "Resolve tasks for any user", "Delete tasks for any user"],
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
          value: "In the entry editor sidebar",
        },
        {
          value: "On the Pending Tasks page",
        },
        {
          value: "In the Media tab",
        },
      ],
      correct: ["In the entry editor sidebar", "On the Pending Tasks page"],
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
          value: "It is published",
        },
        {
          value: "It is emailed to all users",
        },
        {
          value: "It disappears from the Pending Tasks page",
        },
        {
          value: "It moves to Archived",
        },
      ],
      correct: ["It disappears from the Pending Tasks page"],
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
          value: "Only on Premium",
        },
        {
          value: "Yes, the Tasks app",
        },
        {
          value: "No, comments are available to all customers without installing an app",
        },
        {
          value: "Yes, the Comments app",
        },
      ],
      correct: ["No, comments are available to all customers without installing an app"],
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
          value: "On a specific field",
        },
        {
          value: "Directly in an entry",
        },
        {
          value: "On an organization's billing page",
        },
      ],
      correct: ["On a specific field", "Directly in an entry"],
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
          value: "They let users collaborate without leaving the web app",
        },
        {
          value: "They translate content",
        },
        {
          value: "They replace roles",
        },
        {
          value: "They block publishing",
        },
      ],
      correct: ["They let users collaborate without leaving the web app"],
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
          value: "The Comments tab in the entry sidebar",
        },
        {
          value: "The Media tab",
        },
        {
          value: "Organization settings",
        },
        {
          value: "The References tab",
        },
      ],
      correct: ["The Comments tab in the entry sidebar"],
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
          value: "Track conversations within the entry",
        },
        {
          value: "Schedule releases",
        },
        {
          value: "Create a dialogue between collaborators on the content's progress",
        },
      ],
      correct: [
        "Track conversations within the entry",
        "Create a dialogue between collaborators on the content's progress",
      ],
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
          value: "Add a tag",
        },
        {
          value: "Assign a task",
        },
        {
          value: "Type '@' followed by their name",
        },
        {
          value: "Type '#' followed by their name",
        },
      ],
      correct: ["Type '@' followed by their name"],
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
          value: "Teams",
        },
        {
          value: "Individual collaborators",
        },
        {
          value: "Anyone outside the space by email",
        },
      ],
      correct: ["Teams", "Individual collaborators"],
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
          value: "Website visitors",
        },
        {
          value: "Admins",
        },
        {
          value: "Freelancers",
        },
        {
          value: "Authors",
        },
      ],
      correct: ["Admins"],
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
          value: "You're added to the space as Admin",
        },
        {
          value: "The entry is published",
        },
        {
          value: "You get nothing",
        },
        {
          value: "You get an email notification directing you to the entry",
        },
      ],
      correct: ["You get an email notification directing you to the entry"],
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
          value: "Yes, but only for replies from admins",
        },
        {
          value: "Only if the entry is published",
        },
        {
          value: "No; replies and updates after the mention aren't automatically notified",
        },
        {
          value: "Yes, for every reply",
        },
      ],
      correct: ["No; replies and updates after the mention aren't automatically notified"],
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
          value: "Only the first member",
        },
        {
          value: "Only the team admin",
        },
        {
          value: "Each member of the team receives an email notification",
        },
        {
          value: "Nobody",
        },
      ],
      correct: ["Each member of the team receives an email notification"],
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
          value: "Use the three-dot menu on the Pending Tasks page",
        },
        {
          value: "Archive the comment",
        },
        {
          value: "Click the checkmark in the top right corner of the comment box",
        },
        {
          value: "Delete the entry",
        },
      ],
      correct: ["Click the checkmark in the top right corner of the comment box"],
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
          value: "It becomes a task",
        },
        {
          value: "It's removed from the 'Open comments' section",
        },
        {
          value: "It moves to the Media tab",
        },
        {
          value: "It's deleted permanently",
        },
      ],
      correct: ["It's removed from the 'Open comments' section"],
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
          value: "Click the filter icon at the top of the comments sidebar",
        },
        {
          value: "Open the References tab",
        },
        {
          value: "Open Versions",
        },
        {
          value: "Check Pending tasks",
        },
      ],
      correct: ["Click the filter icon at the top of the comments sidebar"],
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
          value: "It's crossed out",
        },
        {
          value: "It shows a lock icon",
        },
        {
          value: "It turns red",
        },
        {
          value: "A green checkmark appears at the top of the comment",
        },
      ],
      correct: ["A green checkmark appears at the top of the comment"],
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
          value: "Recreate the comment",
        },
        {
          value: "Click on the checkmark again; it moves back to 'Open comments'",
        },
        {
          value: "It can't be unresolved",
        },
        {
          value: "Reopen it from the Pending Tasks page",
        },
      ],
      correct: ["Click on the checkmark again; it moves back to 'Open comments'"],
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
          value: "Giving feedback or discussing specific fields of your content",
        },
        {
          value: "Commenting on the whole organization",
        },
        {
          value: "Commenting on billing",
        },
        {
          value: "Commenting on environments",
        },
      ],
      correct: ["Giving feedback or discussing specific fields of your content"],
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
          value: "A new task",
        },
        {
          value: "A field pointer icon with a number counter on the right side of the field",
        },
        {
          value: "A locale label",
        },
        {
          value: "A red border around the entry",
        },
      ],
      correct: ["A field pointer icon with a number counter on the right side of the field"],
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
          value: "In a new browser tab",
        },
        {
          value: "In the Launch calendar",
        },
        {
          value: "With the author's role as the header",
        },
        {
          value: "With the corresponding field name as the header",
        },
      ],
      correct: ["With the corresponding field name as the header"],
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
          value: "Add a tag called Page title",
        },
        {
          value: "Type @Page title in any comment",
        },
        {
          value: "Create a task named Page title",
        },
        {
          value: "Select the field, then post a comment in the sidebar",
        },
      ],
      correct: ["Select the field, then post a comment in the sidebar"],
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
          value: "Organization settings",
        },
        {
          value: "The Content tab",
        },
        {
          value: "The Media tab",
        },
        {
          value: "The Content model tab",
        },
      ],
      correct: ["The Content tab"],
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
          value: "A list of releases",
        },
        {
          value: "A list of the entries you searched for",
        },
        {
          value: "A list of locales",
        },
        {
          value: "A list of users",
        },
      ],
      correct: ["A list of the entries you searched for"],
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
          value: "Only the organization owner",
        },
        {
          value: "Translators",
        },
        {
          value: "Freelancers",
        },
        {
          value: "Space admins",
        },
      ],
      correct: ["Space admins"],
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
          value: "Selected roles",
        },
        {
          value: "All admins",
        },
        {
          value: "Only you",
        },
        {
          value: "Everyone in the organization",
        },
      ],
      correct: ["Only you"],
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
          value: "Which roles should see the view",
        },
        {
          value: "Which plan to upgrade to",
        },
        {
          value: "Which environment to delete",
        },
        {
          value: "Which locale the view uses",
        },
      ],
      correct: ["Which roles should see the view"],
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
          value: "To archive content",
        },
        {
          value: "To accelerate content discovery for you and your team",
        },
        {
          value: "To translate content",
        },
        {
          value: "To publish entries",
        },
      ],
      correct: ["To accelerate content discovery for you and your team"],
      explanation: "Saved views accelerate discovery.",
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
          value: "In the left sidebar",
        },
        {
          value: "In the References tab",
        },
        {
          value: "In your email",
        },
        {
          value: "In the Launch calendar",
        },
      ],
      correct: ["In the left sidebar"],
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
          value: "Content → Scheduled",
        },
        {
          value: "Media → Recent uploads",
        },
        {
          value: "Content → Recent",
        },
        {
          value: "Launch → Calendar",
        },
      ],
      correct: ["Content → Recent"],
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
          value: "Yes, ask an admin",
        },
        {
          value: "Yes, install an app",
        },
        {
          value: "No, it's automatic",
        },
        {
          value: "Yes, create a saved view",
        },
      ],
      correct: ["No, it's automatic"],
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
          value: "Create as many views as possible",
        },
        {
          value: "Consult the needs of your team",
        },
        {
          value: "Upgrade to Premium",
        },
        {
          value: "Delete existing views",
        },
      ],
      correct: ["Consult the needs of your team"],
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
          value: "Archive all CTAs",
        },
        {
          value: "Move CTAs to a new space",
        },
        {
          value: "Remove the CTA content type",
        },
        {
          value: "Create a view of all CTA component entries",
        },
      ],
      correct: ["Create a view of all CTA component entries"],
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
          value: "Use comments",
        },
        {
          value: "Create a new content type each month",
        },
        {
          value: "Create a view for all hero banner component entries",
        },
        {
          value: "Delete old hero banners",
        },
      ],
      correct: ["Create a view for all hero banner component entries"],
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
          value: "A view of billing invoices",
        },
        {
          value: "A view of deleted entries",
        },
        {
          value: "A view of other organizations' content",
        },
        {
          value: "A view for a specific audience",
        },
      ],
      correct: ["A view for a specific audience"],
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
          value: "Gather every cross-linked entry and asset for an entry in a single view and apply bulk actions",
        },
        {
          value: "Manage billing",
        },
        {
          value: "Translate an entry",
        },
        {
          value: "Create content types",
        },
      ],
      correct: ["Gather every cross-linked entry and asset for an entry in a single view and apply bulk actions"],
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
          value: "Translate selected",
        },
        {
          value: "Unpublish selected",
        },
        {
          value: "Validate selected",
        },
        {
          value: "Publish selected",
        },
        {
          value: "Archive selected",
        },
      ],
      correct: ["Unpublish selected", "Validate selected", "Publish selected"],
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
          value: "Premium",
        },
        {
          value: "All plans",
        },
        {
          value: "Free",
        },
        {
          value: "Lite",
        },
      ],
      correct: ["Premium"],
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
          value: "Translates entries",
        },
        {
          value: "Deletes invalid entries",
        },
        {
          value: "Checks that the selected content passes validation checks",
        },
        {
          value: "Publishes everything",
        },
      ],
      correct: ["Checks that the selected content passes validation checks"],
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
          value: "Fewer errors",
        },
        {
          value: "A better overview of your content",
        },
        {
          value: "Greater confidence that all content is published",
        },
        {
          value: "A faster workflow",
        },
        {
          value: "Unlimited bulk action size",
        },
      ],
      correct: [
        "Fewer errors",
        "A better overview of your content",
        "Greater confidence that all content is published",
        "A faster workflow",
      ],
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
          value: "50",
        },
        {
          value: "200",
        },
        {
          value: "500",
        },
        {
          value: "1,000",
        },
      ],
      correct: ["200"],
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
          value: "200",
        },
        {
          value: "5",
        },
        {
          value: "1",
        },
        {
          value: "10",
        },
      ],
      correct: ["5"],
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
          value: "10",
        },
        {
          value: "5",
        },
        {
          value: "3",
        },
        {
          value: "Unlimited",
        },
      ],
      correct: ["10"],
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
          value: "Only in sandbox environments",
        },
        {
          value: "Only for assets",
        },
        {
          value: "Only for highly connected content",
        },
        {
          value: "For viewing and publishing simpler content structures",
        },
      ],
      correct: ["For viewing and publishing simpler content structures"],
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
          value: "Publish all references anyway",
        },
        {
          value: "Delete the references",
        },
        {
          value: "Create a new space",
        },
        {
          value: "Individually select the entries and assets you want to publish",
        },
      ],
      correct: ["Individually select the entries and assets you want to publish"],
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
          value: "Content model → Sidebar → Publish",
        },
        {
          value: "Media → select asset → Publish",
        },
        {
          value: "Launch → calendar → Publish",
        },
        {
          value: "Content → open the entry → References tab → click 'All' → Publish selected",
        },
      ],
      correct: ["Content → open the entry → References tab → click 'All' → Publish selected"],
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
          value: "Nothing; it only validates",
        },
        {
          value: "Only assets",
        },
        {
          value: "Only the parent entry",
        },
        {
          value: "The entry and all of its referenced entries",
        },
      ],
      correct: ["The entry and all of its referenced entries"],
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
          value: "Tick 'All' → Publish selected",
        },
        {
          value: "References tab → tick the checkboxes of the entries/assets you want → Publish selected",
        },
        {
          value: "Use comments",
        },
        {
          value: "Use Recent",
        },
      ],
      correct: ["References tab → tick the checkboxes of the entries/assets you want → Publish selected"],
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
          value: "10",
        },
        {
          value: "None",
        },
        {
          value: "Only the one with the error",
        },
        {
          value: "9",
        },
      ],
      correct: ["None"],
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
          value: "To speed up publishing",
        },
        {
          value: "To save storage",
        },
        {
          value: "To protect billing data",
        },
        {
          value: "To avoid inconsistencies in your content",
        },
      ],
      correct: ["To avoid inconsistencies in your content"],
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
          value: "They are deleted",
        },
        {
          value: "They are hidden",
        },
        {
          value: "They are moved to the end",
        },
        {
          value: "They are highlighted",
        },
      ],
      correct: ["They are highlighted"],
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
          value: "Delete it and recreate it",
        },
        {
          value: "Archive the parent entry",
        },
        {
          value: "Ask Contentful support",
        },
        {
          value: "Click it to open its slide-in editor and make the fixes",
        },
      ],
      correct: ["Click it to open its slide-in editor and make the fixes"],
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
          value: "Apps → Installed apps",
        },
        {
          value: "Content model → Sidebar tab → remove Tasks",
        },
        {
          value: "Settings → Roles",
        },
        {
          value: "Content model → content type → Entry editors tab → click X on References → Save",
        },
      ],
      correct: ["Content model → content type → Entry editors tab → click X on References → Save"],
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
          value: "Sidebar · Entry editors",
        },
        {
          value: "Fields · Sidebar",
        },
        {
          value: "Sidebar · Fields",
        },
        {
          value: "Entry editors · Sidebar",
        },
      ],
      correct: ["Sidebar · Entry editors"],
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
          value: "A snapshot of an entry at a specific time",
        },
        {
          value: "A locale",
        },
        {
          value: "A release",
        },
        {
          value: "A copy of a space",
        },
      ],
      correct: ["A snapshot of an entry at a specific time"],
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
          value: "Only when archiving",
        },
        {
          value: "When further changes are made and published after the entry was first published",
        },
        {
          value: "Every hour automatically",
        },
        {
          value: "Every time you save a draft",
        },
      ],
      correct: ["When further changes are made and published after the entry was first published"],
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
          value: "Only in Launch",
        },
        {
          value: "Only the master environment",
        },
        {
          value: "All environments",
        },
        {
          value: "Only sandbox environments",
        },
      ],
      correct: ["Only the master environment"],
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
          value: "In the Media tab",
        },
        {
          value: "In the Pending Tasks page",
        },
        {
          value: "In the sidebar of the entry editor",
        },
        {
          value: "In Organization settings",
        },
      ],
      correct: ["In the sidebar of the entry editor"],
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
          value: "The right side",
        },
        {
          value: "The top",
        },
        {
          value: "The left side",
        },
        {
          value: "A separate tab",
        },
      ],
      correct: ["The left side"],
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
          value: "Select the radio button for that field on the old or current side",
        },
        {
          value: "Drag the field",
        },
        {
          value: "Add a comment",
        },
        {
          value: "Tick Show only differences",
        },
      ],
      correct: ["Select the radio button for that field on the old or current side"],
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
          value: "Show only differences",
        },
        {
          value: "Select all fields from this version",
        },
        {
          value: "Apply all",
        },
        {
          value: "Restore everything",
        },
      ],
      correct: ["Select all fields from this version"],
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
          value: "The last 10",
        },
        {
          value: "The last 3",
        },
        {
          value: "The last 7",
        },
        {
          value: "All of them",
        },
      ],
      correct: ["The last 7"],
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
          value: "In Organization settings",
        },
        {
          value: "In the Media tab",
        },
        {
          value: "In the Launch calendar",
        },
        {
          value: "In the title (date) dropdown on the comparison page",
        },
      ],
      correct: ["In the title (date) dropdown on the comparison page"],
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
          value: "Yes, after 24 hours",
        },
        {
          value: "No, changes won't take effect until you publish the entry",
        },
        {
          value: "Only in preview",
        },
        {
          value: "Yes, immediately",
        },
      ],
      correct: ["No, changes won't take effect until you publish the entry"],
      explanation: "Changes won't take effect until you publish.",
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
          value: "Archived",
        },
        {
          value: "Draft",
        },
        {
          value: "Published",
        },
        {
          value: "Changed",
        },
      ],
      correct: ["Changed"],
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
          value: "A locale",
        },
        {
          value: "An assignee (user or team)",
        },
        {
          value: "An optional due date",
        },
        {
          value: "A description",
        },
        {
          value: "A content type",
        },
      ],
      correct: ["An assignee (user or team)", "An optional due date", "A description"],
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
          value: "The locale code",
        },
        {
          value: "Instructions on which actions should be taken for the entry",
        },
        {
          value: "The billing details",
        },
        {
          value: "The entry's full text",
        },
      ],
      correct: ["Instructions on which actions should be taken for the entry"],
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
          value: "Lets you mention and notify a user or team",
        },
        {
          value: "Creates a task",
        },
        {
          value: "Adds a tag",
        },
        {
          value: "Publishes the entry",
        },
      ],
      correct: ["Lets you mention and notify a user or team"],
      explanation: "Type @ to mention and notify a user or team.",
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
          value: "Comments block publishing; tasks can't",
        },
        {
          value: "Both block publishing",
        },
        {
          value: "Tasks can block publishing; comments can't",
        },
        {
          value: "Neither can be used on entries",
        },
      ],
      correct: ["Tasks can block publishing; comments can't"],
      explanation: "Comments are for conversation; tasks can prevent publishing.",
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
          value: "The number of versions",
        },
        {
          value: "What you did (e.g. viewed or published) and when",
        },
        {
          value: "Who owns the billing",
        },
        {
          value: "The locale",
        },
      ],
      correct: ["What you did (e.g. viewed or published) and when"],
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
          value: "Under Shared views",
        },
        {
          value: "In the Media tab",
        },
        {
          value: "Under Private views (with a lock icon)",
        },
        {
          value: "Under Status",
        },
      ],
      correct: ["Under Private views (with a lock icon)"],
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
          value: "No limit",
        },
        {
          value: "32 characters",
        },
        {
          value: "256 characters",
        },
        {
          value: "8 characters",
        },
      ],
      correct: ["32 characters"],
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
          value: "It deletes content",
        },
        {
          value: "It may publish other people's unfinished drafts",
        },
        {
          value: "It changes billing",
        },
        {
          value: "It removes locales",
        },
      ],
      correct: ["It may publish other people's unfinished drafts"],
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
          value: "Ticking individual checkboxes instead of the 'All' checkbox",
        },
        {
          value: "One uses Launch",
        },
        {
          value: "One is Free only",
        },
        {
          value: "One needs a custom role",
        },
      ],
      correct: ["Ticking individual checkboxes instead of the 'All' checkbox"],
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
          value: "Locale codes",
        },
        {
          value: "Archived only",
        },
        {
          value: "Tags",
        },
        {
          value: "Changed, Draft and Published",
        },
      ],
      correct: ["Changed, Draft and Published"],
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
          value: "Delete old versions",
        },
        {
          value: "Change the locale",
        },
        {
          value: "Archive the entry",
        },
        {
          value: "Run 'Validate selected' to catch errors",
        },
      ],
      correct: ["Run 'Validate selected' to catch errors"],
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
          value: "Per locale",
        },
        {
          value: "Per content type",
        },
        {
          value: "Per user",
        },
        {
          value: "For the whole space",
        },
      ],
      correct: ["Per content type"],
      explanation: "It's removed from the entry editor of a specific content type.",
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
          value: "Yes, every save",
        },
        {
          value: "No, versions are saved after an entry has been published",
        },
        {
          value: "Only in sandbox",
        },
        {
          value: "Only on Premium",
        },
      ],
      correct: ["No, versions are saved after an entry has been published"],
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
          value: "4 users edited it",
        },
        {
          value: "4 fields differ between the two versions",
        },
        {
          value: "There are 4 versions",
        },
        {
          value: "4 locales exist",
        },
      ],
      correct: ["4 fields differ between the two versions"],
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
          value: "Which fields are required",
        },
        {
          value: "Whether a user can invite new users or update the organization's subscription plan and billing",
        },
        {
          value: "Which locale a user edits",
        },
        {
          value: "The actions a user can perform on content in a space",
        },
      ],
      correct: ["Whether a user can invite new users or update the organization's subscription plan and billing"],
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
          value: "Inviting users to the organization",
        },
        {
          value: "Billing and subscription",
        },
        {
          value: "The actions a user can perform within a particular space",
        },
        {
          value: "Creating new organizations",
        },
      ],
      correct: ["The actions a user can perform within a particular space"],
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
          value: "Exactly one",
        },
        {
          value: "One per space",
        },
        {
          value: "As many as needed",
        },
        {
          value: "None",
        },
      ],
      correct: ["Exactly one"],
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
          value: "The first person invited",
        },
        {
          value: "Every admin",
        },
        {
          value: "The user who creates the organization",
        },
        {
          value: "Contentful support",
        },
      ],
      correct: ["The user who creates the organization"],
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
          value: "When they join a team",
        },
        {
          value: "When they publish their first entry",
        },
        {
          value: "When a space is created",
        },
        {
          value: "When the user is invited to the organization",
        },
      ],
      correct: ["When the user is invited to the organization"],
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
          value: "Developer",
        },
        {
          value: "Freelancer",
        },
        {
          value: "Org Admin",
        },
        {
          value: "Owner",
        },
        {
          value: "Editor",
        },
        {
          value: "Member",
        },
      ],
      correct: ["Developer", "Org Admin", "Owner", "Member"],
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
          value: "Member",
        },
        {
          value: "Developer",
        },
        {
          value: "Org Admin",
        },
        {
          value: "Owner",
        },
      ],
      correct: ["Org Admin"],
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
          value: "Member",
        },
        {
          value: "Owner",
        },
        {
          value: "Org Admin",
        },
        {
          value: "Developer",
        },
      ],
      correct: ["Member"],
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
          value: "Owner",
        },
        {
          value: "Developer",
        },
        {
          value: "Member",
        },
        {
          value: "Org Admin",
        },
      ],
      correct: ["Developer"],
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
          value: "Zero",
        },
        {
          value: "Exactly two",
        },
        {
          value: "At least one",
        },
        {
          value: "One per space",
        },
      ],
      correct: ["At least one"],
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
          value: "Owner",
        },
        {
          value: "Developer",
        },
        {
          value: "Member",
        },
        {
          value: "Org Admin",
        },
      ],
      correct: ["Member"],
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
          value: "An individual space role and a team space role combine their permissions",
        },
        {
          value: "They can be assigned to individual users and to teams",
        },
        {
          value: "Every user can only have one space role in total",
        },
        {
          value: "A user in multiple spaces can have different roles per space",
        },
      ],
      correct: [
        "An individual space role and a team space role combine their permissions",
        "They can be assigned to individual users and to teams",
        "A user in multiple spaces can have different roles per space",
      ],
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
          value: "Lite plans only",
        },
        {
          value: "Free plans",
        },
        {
          value: "Enterprise (Premium) plans",
        },
        {
          value: "All plans",
        },
      ],
      correct: ["Enterprise (Premium) plans"],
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
          value: "Add spaces",
        },
        {
          value: "Invite users to the organization, add them to spaces and assign space roles",
        },
        {
          value: "Edit billing and subscription",
        },
        {
          value: "See all spaces in the organization",
        },
      ],
      correct: [
        "Add spaces",
        "Invite users to the organization, add them to spaces and assign space roles",
        "See all spaces in the organization",
      ],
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
          value: "Change roles for users who are in the space through a team",
        },
        {
          value: "Create new roles (if available)",
        },
        {
          value: "Change space roles for individual users",
        },
        {
          value: "Edit permissions for each role within a space",
        },
        {
          value: "Delete and duplicate roles",
        },
      ],
      correct: [
        "Create new roles (if available)",
        "Change space roles for individual users",
        "Edit permissions for each role within a space",
        "Delete and duplicate roles",
      ],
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
          value: "No; Space Admins can change roles only for individual users, not those in the space as a team",
        },
        {
          value: "Yes, always",
        },
        {
          value: "Only on Free plans",
        },
        {
          value: "Only the user can",
        },
      ],
      correct: ["No; Space Admins can change roles only for individual users, not those in the space as a team"],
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
          value: "They're the same thing",
        },
        {
          value: "Spaces are for developers only",
        },
        {
          value: "Spaces are where you interact with content; organizations are where you administer your spaces",
        },
        {
          value: "Organizations hold content; spaces hold billing",
        },
      ],
      correct: ["Spaces are where you interact with content; organizations are where you administer your spaces"],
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
          value: "Default roles with preset permissions",
        },
        {
          value: "Custom roles with permissions selected by users",
        },
        {
          value: "Billing roles",
        },
      ],
      correct: ["Default roles with preset permissions", "Custom roles with permissions selected by users"],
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
          value: "Author",
        },
        {
          value: "Owner",
        },
        {
          value: "Freelancer",
        },
        {
          value: "Member",
        },
        {
          value: "Translator",
        },
        {
          value: "Admin",
        },
        {
          value: "Editor",
        },
      ],
      correct: ["Author", "Freelancer", "Translator", "Admin", "Editor"],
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
          value: "Editor",
        },
        {
          value: "Admin",
        },
        {
          value: "Owner",
        },
        {
          value: "Author",
        },
      ],
      correct: ["Admin"],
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
          value: "Freelancer",
        },
        {
          value: "Translator",
        },
        {
          value: "Author",
        },
        {
          value: "Editor",
        },
      ],
      correct: ["Editor"],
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
          value: "Editor",
        },
        {
          value: "Author",
        },
        {
          value: "Admin",
        },
        {
          value: "Translator",
        },
      ],
      correct: ["Author"],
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
          value: "Translator",
        },
        {
          value: "Editor",
        },
        {
          value: "Author",
        },
        {
          value: "Freelancer",
        },
      ],
      correct: ["Translator"],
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
          value: "Freelancer",
        },
        {
          value: "Editor",
        },
        {
          value: "Translator",
        },
        {
          value: "Author",
        },
      ],
      correct: ["Freelancer"],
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
          value: "Freelancer",
        },
        {
          value: "Editor",
        },
        {
          value: "Admin",
        },
        {
          value: "Author",
        },
      ],
      correct: ["Freelancer", "Author"],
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
          value: "Nobody",
        },
        {
          value: "The organization Owner always",
        },
        {
          value: "The first Author",
        },
        {
          value: "The user who creates the space",
        },
      ],
      correct: ["The user who creates the space"],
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
          value: "Only space Administrators",
        },
        {
          value: "Authors",
        },
        {
          value: "Any user",
        },
        {
          value: "Editors",
        },
      ],
      correct: ["Only space Administrators"],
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
          value: "It's removed when a space is created",
        },
        {
          value: "It can be renamed by Authors",
        },
        {
          value: "Any Editor can delete it",
        },
        {
          value: "It cannot be changed or deleted",
        },
      ],
      correct: ["It cannot be changed or deleted"],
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
          value: "All default roles",
        },
        {
          value: "Administrator and Editor",
        },
        {
          value: "Only Administrator",
        },
        {
          value: "Administrator, Editor and Author",
        },
      ],
      correct: ["Administrator and Editor"],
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
          value: "Administrator and Editor",
        },
        {
          value: "Administrator, Editor and Author",
        },
        {
          value: "All roles including Custom",
        },
        {
          value: "Translator and Freelancer only",
        },
      ],
      correct: ["Administrator, Editor and Author"],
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
          value: "Administrator",
        },
        {
          value: "Custom roles",
        },
        {
          value: "Editor",
        },
        {
          value: "Freelancer",
        },
        {
          value: "Translator",
        },
      ],
      correct: ["Custom roles", "Freelancer", "Translator"],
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
          value: "Neither",
        },
        {
          value: "Both",
        },
        {
          value: "An organization role",
        },
        {
          value: "A space role",
        },
      ],
      correct: ["A space role"],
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
          value: "The Space Admin",
        },
        {
          value: "Contentful support",
        },
        {
          value: "Any Author",
        },
        {
          value: "The Translator",
        },
      ],
      correct: ["The Space Admin"],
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
          value: "Premium",
        },
        {
          value: "Any plan",
        },
        {
          value: "Free",
        },
        {
          value: "Lite",
        },
      ],
      correct: ["Premium"],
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
          value: "Anything that is not explicitly allowed is denied",
        },
        {
          value: "All permissions are allowed by default",
        },
        {
          value: "Anything not explicitly denied is allowed",
        },
        {
          value: "Permissions only apply to assets",
        },
      ],
      correct: ["Anything that is not explicitly allowed is denied"],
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
          value: "Only assets",
        },
        {
          value: "Only on Fridays",
        },
        {
          value: "No",
        },
        {
          value: "Yes",
        },
      ],
      correct: ["No"],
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
          value: "Apps → Marketplace",
        },
        {
          value: "Media → Settings",
        },
        {
          value: "Settings → Roles and permissions",
        },
        {
          value: "Content model → Sidebar",
        },
      ],
      correct: ["Settings → Roles and permissions"],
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
          value: "Content",
        },
        {
          value: "Billing",
        },
        {
          value: "Environments",
        },
        {
          value: "Media",
        },
        {
          value: "Permissions",
        },
        {
          value: "Locales",
        },
      ],
      correct: ["Content", "Environments", "Media", "Permissions"],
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
          value: "Invite users",
        },
        {
          value: "Archive/unarchive",
        },
        {
          value: "Publish/unpublish",
        },
        {
          value: "Delete",
        },
        {
          value: "Edit",
        },
        {
          value: "Read",
        },
        {
          value: "Bill",
        },
        {
          value: "Create",
        },
      ],
      correct: ["Archive/unarchive", "Publish/unpublish", "Delete", "Edit", "Read", "Create"],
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
          value: "Only archived entries",
        },
        {
          value: "Only published entries",
        },
        {
          value: "Any entry, entries created by the user, or a specific entry",
        },
        {
          value: "Only entries in other spaces",
        },
      ],
      correct: ["Any entry, entries created by the user, or a specific entry"],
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
          value: "All content types or a specific content type",
        },
        {
          value: "Only reference fields",
        },
        {
          value: "Only media fields",
        },
        {
          value: "Only one locale",
        },
      ],
      correct: ["All content types or a specific content type"],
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
          value: "API keys",
        },
        {
          value: "Assets",
        },
        {
          value: "Entries",
        },
        {
          value: "Locales",
        },
      ],
      correct: ["Assets"],
      explanation: "The Media tab configures permissions for assets.",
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
          value: "Managing content types",
        },
        {
          value: "Billing",
        },
        {
          value: "Managing tags",
        },
        {
          value: "Access to environments",
        },
      ],
      correct: ["Managing content types", "Managing tags", "Access to environments"],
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
          value: "Publishing entries",
        },
        {
          value: "Accessing existing API keys",
        },
        {
          value: "Modifying space settings",
        },
        {
          value: "Creating/updating API keys",
        },
      ],
      correct: ["Accessing existing API keys", "Modifying space settings", "Creating/updating API keys"],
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
          value: "All unchecked",
        },
        {
          value: "Only space settings checked",
        },
        {
          value: "Depends on the locale",
        },
        {
          value: "All checked",
        },
      ],
      correct: ["All unchecked"],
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
          value: "Who needs access to this space and its content?",
        },
        {
          value: "What level of access does each person need, and do I need roles beyond the out-of-the-box ones?",
        },
        {
          value: "Which colour should the role badge be?",
        },
      ],
      correct: [
        "Who needs access to this space and its content?",
        "What level of access does each person need, and do I need roles beyond the out-of-the-box ones?",
      ],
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
          value: "Only for Freelancers",
        },
        {
          value: "Yes, only custom roles",
        },
        {
          value: "Only for the Admin role",
        },
        {
          value: "No, they can be customized for both out-of-the-box and custom roles",
        },
      ],
      correct: ["No, they can be customized for both out-of-the-box and custom roles"],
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
          value: "A group of locales",
        },
        {
          value: "A group of spaces",
        },
        {
          value: "A group of content types",
        },
        {
          value: "A group of users working in the same organization",
        },
      ],
      correct: ["A group of users working in the same organization"],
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
          value: "Creating content types",
        },
        {
          value: "Managing large groups of users with far fewer clicks",
        },
        {
          value: "Translating content automatically",
        },
        {
          value: "Hosting websites",
        },
      ],
      correct: ["Managing large groups of users with far fewer clicks"],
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
          value: "Premium",
        },
        {
          value: "Free",
        },
        {
          value: "All plans",
        },
        {
          value: "Lite",
        },
      ],
      correct: ["Premium"],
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
          value: "No permissions",
        },
        {
          value: "The combined (most permissive) set: everything an Author and an Editor can do",
        },
        {
          value: "Only Author permissions",
        },
        {
          value: "Only Editor permissions",
        },
      ],
      correct: ["The combined (most permissive) set: everything an Author and an Editor can do"],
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
          value: "When the user is an Owner",
        },
        {
          value: "Never",
        },
        {
          value: "Always",
        },
        {
          value: "When a custom role explicitly denies certain activities",
        },
      ],
      correct: ["When a custom role explicitly denies certain activities"],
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
          value: "You might manage all access through teams and keep individual roles for exceptional cases",
        },
        {
          value: "You must delete all teams",
        },
        {
          value: "Individual roles are required for everyone",
        },
        {
          value: "Teams and individual roles can't coexist",
        },
      ],
      correct: ["You might manage all access through teams and keep individual roles for exceptional cases"],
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
          value: "Give the team the same space memberships and the same space role",
        },
        {
          value: "Teams can't have roles",
        },
        {
          value: "Give each member a different organization role",
        },
        {
          value: "Give no role to the team and assign individually",
        },
      ],
      correct: ["Give the team the same space memberships and the same space role"],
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
          value: "Give the whole team one role",
        },
        {
          value: "Give the team the same space memberships but assign roles individually",
        },
        {
          value: "Don't add the team to any space",
        },
        {
          value: "Make everyone an Admin",
        },
      ],
      correct: ["Give the team the same space memberships but assign roles individually"],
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
          value: "Space Editors",
        },
        {
          value: "Authors",
        },
        {
          value: "Freelancers",
        },
        {
          value: "Organization Owners or Organization Admins",
        },
      ],
      correct: ["Organization Owners or Organization Admins"],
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
          value: "Organization settings and subscriptions → Teams → add/new team",
        },
        {
          value: "Media → Teams",
        },
        {
          value: "Launch → Teams",
        },
        {
          value: "Content model → Teams",
        },
      ],
      correct: ["Organization settings and subscriptions → Teams → add/new team"],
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
          value: "Locale teams",
        },
        {
          value: "Cross-functional teams",
        },
        {
          value: "Functional teams",
        },
        {
          value: "Billing teams",
        },
      ],
      correct: ["Cross-functional teams", "Functional teams"],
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
          value: "A user role",
        },
        {
          value: "The content production lifecycle",
        },
        {
          value: "A content type",
        },
        {
          value: "The billing cycle",
        },
      ],
      correct: ["The content production lifecycle"],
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
          value: "That content is translated automatically",
        },
        {
          value: "That billing is correct",
        },
        {
          value: "That images are compressed",
        },
        {
          value: "That the right people take the right actions, from first draft to publication",
        },
      ],
      correct: ["That the right people take the right actions, from first draft to publication"],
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
          value: "Lite",
        },
        {
          value: "Premium",
        },
        {
          value: "All plans",
        },
        {
          value: "Free",
        },
      ],
      correct: ["Premium"],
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
          value: "Who needs to be involved",
        },
        {
          value: "What actions must be taken",
        },
        {
          value: "When a step is complete",
        },
        {
          value: "Which fields the content type has",
        },
      ],
      correct: ["Who needs to be involved", "What actions must be taken", "When a step is complete"],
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
          value: "Send Slack notifications",
        },
        {
          value: "Send Microsoft Teams notifications",
        },
        {
          value: "Send email notifications",
        },
        {
          value: "Generate Contentful Tasks",
        },
        {
          value: "Send SMS to customers",
        },
      ],
      correct: [
        "Send Slack notifications",
        "Send Microsoft Teams notifications",
        "Send email notifications",
        "Generate Contentful Tasks",
      ],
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
          value: "Image creation",
        },
        {
          value: "Manual and error-prone processes like collaboration, editing, reviews and approvals",
        },
        {
          value: "Website hosting",
        },
        {
          value: "Payment processing",
        },
      ],
      correct: ["Manual and error-prone processes like collaboration, editing, reviews and approvals"],
      explanation: "Workflows automates manual, error-prone processes.",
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
          value: "Space owners and admins",
        },
        {
          value: "Translators",
        },
        {
          value: "Freelancers",
        },
        {
          value: "Authors",
        },
      ],
      correct: ["Space owners and admins"],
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
          value: "Content model → Workflows",
        },
        {
          value: "The 'AI & Automations' tab → Workflows",
        },
        {
          value: "Organization settings → Workflows",
        },
        {
          value: "Media → Workflows",
        },
      ],
      correct: ["The 'AI & Automations' tab → Workflows"],
      explanation: "Navigate to AI & Automations and select Workflows.",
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
          value: "The workflow description",
        },
        {
          value: "The step description",
        },
        {
          value: "The workflow name",
        },
        {
          value: "Each step's name",
        },
      ],
      correct: ["The workflow name", "Each step's name"],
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
          value: "In Settings → Locales",
        },
        {
          value: "In the Media tab",
        },
        {
          value: "Under 'Content types' on the Workflow details page",
        },
        {
          value: "In each entry's References tab",
        },
      ],
      correct: ["Under 'Content types' on the Workflow details page"],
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
          value: "Random",
        },
        {
          value: "Scheduled by Launch only",
        },
        {
          value: "Manual",
        },
        {
          value: "Automatic",
        },
      ],
      correct: ["Manual", "Automatic"],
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
          value: "They're archived",
        },
        {
          value: "They are automatically set to the first step once created",
        },
        {
          value: "They're published immediately",
        },
        {
          value: "Nothing until an admin approves",
        },
      ],
      correct: ["They are automatically set to the first step once created"],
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
          value: "Only to published entries",
        },
        {
          value: "No, only to new entries or pages created after it is configured to the sidebar",
        },
        {
          value: "Yes, to all entries",
        },
        {
          value: "Only to archived entries",
        },
      ],
      correct: ["No, only to new entries or pages created after it is configured to the sidebar"],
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
          value: "Click 'Start workflow' in the sidebar",
        },
        {
          value: "Publish the entry",
        },
        {
          value: "It happens automatically",
        },
        {
          value: "Add a tag",
        },
      ],
      correct: ["Click 'Start workflow' in the sidebar"],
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
          value: "Description details",
        },
        {
          value: "A color to visually separate steps",
        },
        {
          value: "A billing plan",
        },
        {
          value: "A step name",
        },
      ],
      correct: ["Description details", "A color to visually separate steps", "A step name"],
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
          value: "Which assets are public",
        },
        {
          value: "Who can change steps or cancel workflows, and who can edit an entry in this step",
        },
        {
          value: "The billing owner",
        },
        {
          value: "Which locales exist",
        },
      ],
      correct: ["Who can change steps or cancel workflows, and who can edit an entry in this step"],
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
          value: "Who can cancel the workflow",
        },
        {
          value: "Actions triggered automatically when the step is reached",
        },
        {
          value: "Which users are Owners",
        },
        {
          value: "Which content types exist",
        },
      ],
      correct: ["Actions triggered automatically when the step is reached"],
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
          value: "Tasks",
        },
        {
          value: "Notifications",
        },
        {
          value: "AI actions",
        },
        {
          value: "Billing changes",
        },
      ],
      correct: ["Tasks", "Notifications", "AI actions"],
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
          value: "Only in Launch",
        },
        {
          value: "Only with the Owner role",
        },
        {
          value: "Yes, by configuring an automation to proceed to the next step after it completes",
        },
        {
          value: "No, never",
        },
      ],
      correct: ["Yes, by configuring an automation to proceed to the next step after it completes"],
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
          value: "Your team",
        },
        {
          value: "Your technical set up",
        },
        {
          value: "Governance",
        },
        {
          value: "Internal vs. external workflows",
        },
        {
          value: "Your website's colour scheme",
        },
        {
          value: "Localization",
        },
      ],
      correct: ["Your team", "Your technical set up", "Governance", "Internal vs. external workflows", "Localization"],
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
          value: "Governance",
        },
        {
          value: "Localization",
        },
        {
          value: "Your team",
        },
        {
          value: "Your technical set up",
        },
      ],
      correct: ["Your technical set up"],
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
          value: "Technical set up",
        },
        {
          value: "Your team",
        },
        {
          value: "Localization",
        },
        {
          value: "Governance",
        },
      ],
      correct: ["Localization"],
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
          value: "Technical set up",
        },
        {
          value: "Your team",
        },
        {
          value: "Localization",
        },
        {
          value: "Governance",
        },
      ],
      correct: ["Governance"],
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
          value: "Internal vs. external workflows",
        },
        {
          value: "Your team",
        },
        {
          value: "Governance",
        },
        {
          value: "Localization",
        },
      ],
      correct: ["Internal vs. external workflows"],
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
          value: "Localization",
        },
        {
          value: "Your team",
        },
        {
          value: "Technical set up",
        },
        {
          value: "Governance",
        },
      ],
      correct: ["Your team"],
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
          value: "Translate content",
        },
        {
          value: "See how content looks on a local or online site before publishing",
        },
        {
          value: "Publish content automatically",
        },
        {
          value: "Delete old versions",
        },
      ],
      correct: ["See how content looks on a local or online site before publishing"],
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
          value: "Traditional content preview",
        },
        {
          value: "Live preview",
        },
        {
          value: "Billing preview",
        },
        {
          value: "Print preview",
        },
      ],
      correct: ["Traditional content preview", "Live preview"],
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
          value: "In a new tab",
        },
        {
          value: "In an email",
        },
        {
          value: "On the same page as the entry editor",
        },
        {
          value: "In Launch",
        },
      ],
      correct: ["In a new tab"],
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
          value: "Live preview",
        },
        {
          value: "Version compare",
        },
        {
          value: "Launch preview",
        },
        {
          value: "Traditional content preview",
        },
      ],
      correct: ["Live preview"],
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
          value: "In the web app's 'Content preview' window; the selected mode applies to all your content previews",
        },
        {
          value: "In Launch",
        },
        {
          value: "In Organization settings",
        },
        {
          value: "In each entry's References tab",
        },
      ],
      correct: ["In the web app's 'Content preview' window; the selected mode applies to all your content previews"],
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
          value: "Only during migrations",
        },
        {
          value: "At the beginning of a Contentful project",
        },
        {
          value: "After launch",
        },
        {
          value: "Never",
        },
      ],
      correct: ["At the beginning of a Contentful project"],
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
          value: "Billing owners",
        },
        {
          value: "Website visitors",
        },
        {
          value: "Content authors",
        },
        {
          value: "Developers only",
        },
      ],
      correct: ["Content authors"],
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
          value: "Space level (from the master environment), available in all environments",
        },
        {
          value: "Environment level, separately in each",
        },
        {
          value: "Entry level",
        },
        {
          value: "Organization level only",
        },
      ],
      correct: ["Space level (from the master environment), available in all environments"],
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
          value: "Translator",
        },
        {
          value: "Publish entries",
        },
        {
          value: "Create API keys only",
        },
        {
          value: "Modify space settings",
        },
      ],
      correct: ["Modify space settings"],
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
          value: "Only master",
        },
        {
          value: "Any environment",
        },
        {
          value: "Only sandbox",
        },
        {
          value: "Only the newest environment",
        },
      ],
      correct: ["Only master"],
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
          value: "An assembly content type (like a page) that has a URL",
        },
        {
          value: "A single CTA or quote component",
        },
        {
          value: "An asset",
        },
        {
          value: "A locale",
        },
      ],
      correct: ["An assembly content type (like a page) that has a URL"],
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
          value: "Previewing only assets",
        },
        {
          value: "Not previewing at all",
        },
        {
          value: "Previewing every component separately",
        },
        {
          value: "Previewing the root page that contains it, so authors see it in context",
        },
      ],
      correct: ["Previewing the root page that contains it, so authors see it in context"],
      explanation: "Authors want to preview in the context of a root, not a single component.",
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
          value: "Only on Free",
        },
        {
          value: "Yes, e.g. for web, mobile and kiosk, all available in the entry editor",
        },
        {
          value: "No, only one per organization",
        },
        {
          value: "Only one per locale",
        },
      ],
      correct: ["Yes, e.g. for web, mobile and kiosk, all available in the entry editor"],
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
          value: "Yes, you can use localhost",
        },
        {
          value: "Only for assets",
        },
        {
          value: "No, only on live sites",
        },
        {
          value: "Only in Launch",
        },
      ],
      correct: ["Yes, you can use localhost"],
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
          value: "Publish selected",
        },
        {
          value: "Open Live Preview",
        },
        {
          value: "Start workflow",
        },
        {
          value: "Add to Release",
        },
      ],
      correct: ["Open Live Preview"],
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
          value: "Both the default entry editor and any custom entry editor",
        },
        {
          value: "Neither",
        },
        {
          value: "Only the default editor",
        },
        {
          value: "Only custom editors",
        },
      ],
      correct: ["Both the default entry editor and any custom entry editor"],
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
          value: "The right-most tab",
        },
        {
          value: "The Tags tab",
        },
        {
          value: "The References tab",
        },
        {
          value: "The left-most tab",
        },
      ],
      correct: ["The left-most tab"],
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
          value: "The Sidebar tab",
        },
        {
          value: "The Entry editors tab of the content type",
        },
        {
          value: "The Media tab",
        },
        {
          value: "Settings → Locales",
        },
      ],
      correct: ["The Entry editors tab of the content type"],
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
          value: "A custom role",
        },
        {
          value: "A Premium workflow",
        },
        {
          value: "The live preview SDK",
        },
        {
          value: "A content preview set up; no code changes required",
        },
      ],
      correct: ["A content preview set up; no code changes required"],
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
          value: "Live updates",
        },
        {
          value: "Side-by-side previewing and editing",
        },
        {
          value: "Inspector mode",
        },
      ],
      correct: ["Live updates", "Inspector mode"],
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
          value: "A developer, to initialize the live preview SDK",
        },
        {
          value: "A translator",
        },
        {
          value: "Nobody",
        },
        {
          value: "The billing owner",
        },
      ],
      correct: ["A developer, to initialize the live preview SDK"],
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
          value: "Inspector mode",
        },
        {
          value: "Live updates",
        },
        {
          value: "Automatic translation",
        },
        {
          value: "Copy links to share with others",
        },
        {
          value: "Side-by-side previewing and editing",
        },
      ],
      correct: [
        "Inspector mode",
        "Live updates",
        "Copy links to share with others",
        "Side-by-side previewing and editing",
      ],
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
          value: "No",
        },
        {
          value: "Only Owners",
        },
        {
          value: "Only teams",
        },
        {
          value: "Yes",
        },
      ],
      correct: ["Yes"],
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
          value: "Copy links",
        },
        {
          value: "Inspector mode",
        },
        {
          value: "Side-by-side editing",
        },
        {
          value: "Live updates",
        },
      ],
      correct: ["Live updates"],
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
          value: "Live updates",
        },
        {
          value: "Side-by-side editing",
        },
        {
          value: "Inspector mode",
        },
        {
          value: "Copy links",
        },
      ],
      correct: ["Inspector mode"],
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
          value: "Inspector mode",
        },
        {
          value: "Traditional preview",
        },
        {
          value: "Side-by-side previewing and editing",
        },
        {
          value: "Copy links",
        },
      ],
      correct: ["Side-by-side previewing and editing"],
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
          value: "The Launch app",
        },
        {
          value: "The Media tab",
        },
        {
          value: "The Publish Changes button",
        },
        {
          value: "Comments",
        },
      ],
      correct: ["The Launch app", "The Publish Changes button"],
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
          value: "The Launch app",
        },
        {
          value: "Workflows",
        },
        {
          value: "Saved views",
        },
        {
          value: "The Publish Changes button",
        },
      ],
      correct: ["The Publish Changes button"],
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
          value: "Unpublish or archive entries",
        },
        {
          value: "Publish related references at the same time",
        },
        {
          value: "Publish changes instantly",
        },
        {
          value: "Group content into a scheduled release",
        },
      ],
      correct: [
        "Unpublish or archive entries",
        "Publish related references at the same time",
        "Publish changes instantly",
      ],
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
          value: "The Publish Changes button",
        },
        {
          value: "The Launch app",
        },
        {
          value: "Comments",
        },
        {
          value: "Recent",
        },
      ],
      correct: ["The Launch app"],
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
          value: "Immediately",
        },
        {
          value: "Only on weekends",
        },
        {
          value: "On a scheduled date in the future",
        },
      ],
      correct: ["Immediately", "On a scheduled date in the future"],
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
          value: "A Contentful app to view, manage, coordinate and publish large groups of content",
        },
        {
          value: "A DAM",
        },
        {
          value: "A content type",
        },
        {
          value: "A CRM",
        },
      ],
      correct: ["A Contentful app to view, manage, coordinate and publish large groups of content"],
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
          value: "A user role",
        },
        {
          value: "A locale",
        },
        {
          value: "A group of content made of entries, assets, or both",
        },
        {
          value: "A single version of an entry",
        },
      ],
      correct: ["A group of content made of entries, assets, or both"],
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
          value: "Deleting a space",
        },
        {
          value: "Unpublishing now or in the future",
        },
        {
          value: "Publishing now or in the future",
        },
        {
          value: "Translating",
        },
      ],
      correct: ["Unpublishing now or in the future", "Publishing now or in the future"],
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
          value: "On a calendar",
        },
        {
          value: "In the References tab only",
        },
        {
          value: "In comments",
        },
        {
          value: "In the Media tab",
        },
      ],
      correct: ["On a calendar"],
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
          value: "Time publishing to improve workflows and information security",
        },
        {
          value: "Time and track major campaigns from a single interface and spot scheduling conflicts",
        },
        {
          value: "Deliver mass content changes without rescheduling each piece",
        },
        {
          value: "Automatically write content for you",
        },
        {
          value: "Authors from different teams can add content to a single release with its own schedule",
        },
      ],
      correct: [
        "Time publishing to improve workflows and information security",
        "Time and track major campaigns from a single interface and spot scheduling conflicts",
        "Deliver mass content changes without rescheduling each piece",
        "Authors from different teams can add content to a single release with its own schedule",
      ],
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
          value: "Ecommerce (rebrand and publish campaigns for new regions)",
        },
        {
          value: "Marketing & rebranding (weekly sales, holiday promotions, events)",
        },
        {
          value: "Knowledge base (securely release content)",
        },
        {
          value: "Billing management",
        },
      ],
      correct: [
        "Ecommerce (rebrand and publish campaigns for new regions)",
        "Marketing & rebranding (weekly sales, holiday promotions, events)",
        "Knowledge base (securely release content)",
      ],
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
          value: "It removes the need for roles",
        },
        {
          value: "It hosts the website",
        },
        {
          value: "It writes content automatically",
        },
        {
          value: "Authors contribute at different times, and Launch makes tracking and publishing that staggered work easier",
        },
      ],
      correct: [
        "Authors contribute at different times, and Launch makes tracking and publishing that staggered work easier",
      ],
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
          value: "To be a space admin",
        },
        {
          value: "A Contentful plan that includes Launch",
        },
        {
          value: "To be the organization Owner",
        },
        {
          value: "To install it in the space where you want to use it",
        },
      ],
      correct: [
        "To be a space admin",
        "A Contentful plan that includes Launch",
        "To install it in the space where you want to use it",
      ],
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
          value: "Apps (main menu) → Launch",
        },
        {
          value: "Media → Launch",
        },
        {
          value: "Content model → Launch",
        },
        {
          value: "Settings → Launch",
        },
      ],
      correct: ["Apps (main menu) → Launch"],
      explanation: "Select Apps in the main menu, then Launch.",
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
          value: "Yes, in Launch's calendar view",
        },
        {
          value: "Only if it's an asset",
        },
        {
          value: "Only after syncing manually",
        },
        {
          value: "No, Launch only shows releases",
        },
      ],
      correct: ["Yes, in Launch's calendar view"],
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
          value: "No, all scheduling moves to Launch",
        },
        {
          value: "Only assets",
        },
        {
          value: "Only on Free",
        },
        {
          value: "Yes, and content stays in sync between the two",
        },
      ],
      correct: ["Yes, and content stays in sync between the two"],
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
          value: "Workflows",
        },
        {
          value: "Scheduled Actions",
        },
        {
          value: "Launch releases",
        },
        {
          value: "Saved views",
        },
      ],
      correct: ["Scheduled Actions"],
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
          value: "Use the References tab only",
        },
        {
          value: "Add them to a Release in Launch and schedule it in bulk",
        },
        {
          value: "Use Scheduled Actions on each",
        },
        {
          value: "Use comments",
        },
      ],
      correct: ["Add them to a Release in Launch and schedule it in bulk"],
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
          value: "In Settings",
        },
        {
          value: "In the Recent list",
        },
        {
          value: "In the Media tab",
        },
        {
          value: "In the Release view in Launch",
        },
      ],
      correct: ["In the Release view in Launch"],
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
          value: "Copy links to share",
        },
        {
          value: "Side-by-side previewing and editing",
        },
        {
          value: "Inspector mode",
        },
        {
          value: "Live updates",
        },
      ],
      correct: ["Copy links to share", "Side-by-side previewing and editing"],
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
          value: "Translate at a specific time",
        },
        {
          value: "Unpublish at a specific date and time",
        },
        {
          value: "Publish at a specific date and time",
        },
      ],
      correct: ["Unpublish at a specific date and time", "Publish at a specific date and time"],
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
          value: "Content types",
        },
        {
          value: "Hierarchical categories built at the organization level",
        },
        {
          value: "Quick, flat labels assigned to entries and assets",
        },
        {
          value: "User roles",
        },
      ],
      correct: ["Quick, flat labels assigned to entries and assets"],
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
          value: "Assets",
        },
        {
          value: "Users",
        },
        {
          value: "Organizations",
        },
        {
          value: "Entries",
        },
      ],
      correct: ["Assets", "Entries"],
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
          value: "Grouping and filtering content across various content types",
        },
        {
          value: "Supporting governance with permissions based on tags",
        },
        {
          value: "Enforcing required categorization before publishing",
        },
        {
          value: "When several teams work in the same space",
        },
      ],
      correct: [
        "Grouping and filtering content across various content types",
        "Supporting governance with permissions based on tags",
        "When several teams work in the same space",
      ],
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
          value: "Tags are shared across all spaces in the organization",
        },
        {
          value: "The web app supports bulk tag updating",
        },
        {
          value: "Tags are managed at the space level",
        },
        {
          value: "Tags can be public or private",
        },
      ],
      correct: [
        "The web app supports bulk tag updating",
        "Tags are managed at the space level",
        "Tags can be public or private",
      ],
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
          value: "Content Delivery API (CDA)",
        },
        {
          value: "The billing API",
        },
        {
          value: "GraphQL",
        },
        {
          value: "Content Preview API (CPA)",
        },
      ],
      correct: ["Content Delivery API (CDA)", "GraphQL", "Content Preview API (CPA)"],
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
          value: "Tags translate content",
        },
        {
          value: "Tags replace roles",
        },
        {
          value: "Tags automatically publish content",
        },
        {
          value: "Permissions can be assigned based on specific tags, so sensitive content is accessible only to the right users",
        },
      ],
      correct: [
        "Permissions can be assigned based on specific tags, so sensitive content is accessible only to the right users",
      ],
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
          value: "Tags are invisible",
        },
        {
          value: "No hierarchy: tags have no parent/child relationships",
        },
        {
          value: "Tags can't be searched",
        },
        {
          value: "Tags only apply to assets",
        },
      ],
      correct: ["No hierarchy: tags have no parent/child relationships"],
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
          value: "Deleting old content",
        },
        {
          value: "A separate CMS",
        },
        {
          value: "A tagging system (team, campaign and content stage tags)",
        },
        {
          value: "A new space per writer",
        },
      ],
      correct: ["A tagging system (team, campaign and content stage tags)"],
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
          value: "No structural changes to content models needed",
        },
        {
          value: "Teams could collaborate in the same space without stepping on each other's toes",
        },
        {
          value: "Quick and flexible to set up",
        },
        {
          value: "Tags enforced required categorization",
        },
      ],
      correct: [
        "No structural changes to content models needed",
        "Teams could collaborate in the same space without stepping on each other's toes",
        "Quick and flexible to set up",
      ],
      explanation: "Tags were quick, needed no model changes and supported collaboration.",
    },
    {
      id: "M5-010",
      name: "m5-010",
      module: "5. Advanced content management strategies",
      section: "Tags",
      lesson: "Story The marketing maze",
      type: "multiple_choice",
      question:
        "Your legal team must check certain entries before they go live, but keeps losing track of which ones need their review. What's the quickest way to give them a list of everything waiting for them?",
      choices: [
        {
          value: "Ask them to open and check every entry in the space",
        },
        {
          value: "Tag those entries NeedsReview and share a saved view filtered by that tag",
        },
        {
          value: "Have them check each entry's version history",
        },
        {
          value: "Add the entries to a Launch release",
        },
      ],
      correct: ["Tag those entries NeedsReview and share a saved view filtered by that tag"],
      explanation:
        "The tag marks which entries need legal's attention, and a saved view filtered by that tag turns them into a one-click list that stays current as entries are tagged. Version history shows past changes and Launch schedules publishing; neither tells legal what's waiting for them.",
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
          value: "Limited to 1,000 total tags and 100 tags per entry",
        },
        {
          value: "Cannot be made mandatory",
        },
        {
          value: "No support for hierarchy",
        },
        {
          value: "Cannot be localized",
        },
        {
          value: "Cannot be used for filtering",
        },
      ],
      correct: [
        "Limited to 1,000 total tags and 100 tags per entry",
        "Cannot be made mandatory",
        "No support for hierarchy",
        "Cannot be localized",
      ],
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
          value: "100",
        },
        {
          value: "1,000",
        },
        {
          value: "2,000",
        },
        {
          value: "Unlimited",
        },
      ],
      correct: ["1,000"],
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
          value: "Unlimited",
        },
        {
          value: "10",
        },
        {
          value: "100",
        },
        {
          value: "1,000",
        },
      ],
      correct: ["100"],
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
          value: "Yes, but only for assets",
        },
        {
          value: "No; tags cannot be made mandatory (use taxonomy for required categorization)",
        },
        {
          value: "Yes, on every plan",
        },
        {
          value: "Only public tags can be mandatory",
        },
      ],
      correct: ["No; tags cannot be made mandatory (use taxonomy for required categorization)"],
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
          value: "A user role",
        },
        {
          value: "A hierarchical system that organizes content using established, reusable terms",
        },
        {
          value: "A publishing schedule",
        },
        {
          value: "Flat labels on entries",
        },
      ],
      correct: ["A hierarchical system that organizes content using established, reusable terms"],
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
          value: "Improving content discoverability and scalability",
        },
        {
          value: "Reducing billing costs",
        },
        {
          value: "Translating content",
        },
        {
          value: "Replacing roles",
        },
      ],
      correct: ["Improving content discoverability and scalability"],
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
          value: "Only in Launch",
        },
        {
          value: "Only if tagged too",
        },
        {
          value: "No, only exact matches",
        },
        {
          value: "Yes, structured search includes nested terms",
        },
      ],
      correct: ["Yes, structured search includes nested terms"],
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
          value: "Unlimited localization",
        },
        {
          value: "Enforcing required categorization before publishing",
        },
        {
          value: "Consistency across different spaces",
        },
        {
          value: "Structured search including nested terms",
        },
      ],
      correct: [
        "Enforcing required categorization before publishing",
        "Consistency across different spaces",
        "Structured search including nested terms",
      ],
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
          value: "Locales",
        },
        {
          value: "Billing plans",
        },
        {
          value: "User roles",
        },
        {
          value: "Business hierarchies",
        },
      ],
      correct: ["Business hierarchies"],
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
          value: "Tags were too expensive",
        },
        {
          value: "Tags were hierarchical",
        },
        {
          value: "Tags were flat and freeform, so people created their own inconsistent versions",
        },
        {
          value: "Tags were required",
        },
      ],
      correct: ["Tags were flat and freeform, so people created their own inconsistent versions"],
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
          value: "It let anyone create terms freely",
        },
        {
          value: "It supported hierarchical relationships (e.g. Mobile App under Software)",
        },
        {
          value: "It enforced classification standards",
        },
        {
          value: "It provided consistent terminology across spaces and teams",
        },
      ],
      correct: [
        "It supported hierarchical relationships (e.g. Mobile App under Software)",
        "It enforced classification standards",
        "It provided consistent terminology across spaces and teams",
      ],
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
          value: "Comments",
        },
        {
          value: "Saved views",
        },
        {
          value: "Optional tags",
        },
        {
          value: "Required taxonomy fields",
        },
      ],
      correct: ["Required taxonomy fields"],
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
          value: "At the entry level",
        },
        {
          value: "At the space level",
        },
        {
          value: "At the environment level",
        },
        {
          value: "At the organization level",
        },
      ],
      correct: ["At the organization level"],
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
          value: "It's enabled per locale",
        },
        {
          value: "It's enabled per asset only",
        },
        {
          value: "It's enabled per user",
        },
        {
          value: "It's enabled per content type",
        },
      ],
      correct: ["It's enabled per content type"],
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
          value: "Cannot be localized (yet)",
        },
        {
          value: "Only 3 taxonomy schemes and 2,000 concepts per organization",
        },
        {
          value: "Only admins can create/edit taxonomy terms",
        },
        {
          value: "Cannot be shared across spaces",
        },
      ],
      correct: [
        "Cannot be localized (yet)",
        "Only 3 taxonomy schemes and 2,000 concepts per organization",
        "Only admins can create/edit taxonomy terms",
      ],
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
          value: "10",
        },
        {
          value: "1,000",
        },
        {
          value: "3",
        },
        {
          value: "1",
        },
      ],
      correct: ["3"],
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
          value: "2,000",
        },
        {
          value: "100",
        },
        {
          value: "1,000",
        },
        {
          value: "Unlimited",
        },
      ],
      correct: ["2,000"],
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
          value: "Freelancers",
        },
        {
          value: "Any author",
        },
        {
          value: "Only admins",
        },
        {
          value: "Translators",
        },
      ],
      correct: ["Only admins"],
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
          value: "Taxonomy is set per entry",
        },
        {
          value: "Each space has its own separate taxonomy",
        },
        {
          value: "Taxonomy is shared across multiple spaces",
        },
        {
          value: "Taxonomy only works in sandbox environments",
        },
      ],
      correct: ["Taxonomy is shared across multiple spaces"],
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
          value: "Both organization-level",
        },
        {
          value: "Tags: space-level · Taxonomy: organization-level",
        },
        {
          value: "Tags: organization-level · Taxonomy: space-level",
        },
        {
          value: "Both space-level",
        },
      ],
      correct: ["Tags: space-level · Taxonomy: organization-level"],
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
          value: "Both hierarchical",
        },
        {
          value: "Both flat",
        },
        {
          value: "Tags: hierarchical · Taxonomy: flat",
        },
        {
          value: "Tags: flat · Taxonomy: hierarchical",
        },
      ],
      correct: ["Tags: flat · Taxonomy: hierarchical"],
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
          value: "Tags: admin-defined · Taxonomy: free-form",
        },
        {
          value: "Both admin-only",
        },
        {
          value: "Both free-form",
        },
        {
          value: "Tags: free-form (role-based) · Taxonomy: strict (admin-defined)",
        },
      ],
      correct: ["Tags: free-form (role-based) · Taxonomy: strict (admin-defined)"],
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
          value: "Both",
        },
        {
          value: "Tags only",
        },
        {
          value: "Taxonomy only",
        },
        {
          value: "Neither",
        },
      ],
      correct: ["Taxonomy only"],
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
          value: "Taxonomy only",
        },
        {
          value: "Tags only",
        },
        {
          value: "Neither",
        },
        {
          value: "Both",
        },
      ],
      correct: ["Neither"],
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
          value: "Both for billing",
        },
        {
          value: "Both only for assets",
        },
        {
          value: "Tags: rich categorization · Taxonomy: quick segmentation",
        },
        {
          value: "Tags: quick segmentation · Taxonomy: rich categorization",
        },
      ],
      correct: ["Tags: quick segmentation · Taxonomy: rich categorization"],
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
          value: "Neither",
        },
        {
          value: "Taxonomy",
        },
        {
          value: "Both equally",
        },
        {
          value: "Tags",
        },
      ],
      correct: ["Taxonomy"],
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
          value: "Only on Free",
        },
        {
          value: "Yes, to meet diverse content management needs",
        },
        {
          value: "Only in sandbox",
        },
        {
          value: "No, you must pick one",
        },
      ],
      correct: ["Yes, to meet diverse content management needs"],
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
          value: "Tags were too rigid",
        },
        {
          value: "The freeform nature led to too many similar tags and inconsistent usage",
        },
        {
          value: "Tags couldn't filter",
        },
        {
          value: "Tags were too expensive",
        },
      ],
      correct: ["The freeform nature led to too many similar tags and inconsistent usage"],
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
          value: "It couldn't be required",
        },
        {
          value: "It was too freeform",
        },
        {
          value: "It was space-level",
        },
        {
          value: "It was too rigid for fast-paced campaign work or experimental content",
        },
      ],
      correct: ["It was too rigid for fast-paced campaign work or experimental content"],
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
          value: "Scheduling",
        },
        {
          value: "Short-term, flexible filtering",
        },
        {
          value: "Structured, long-term classification",
        },
        {
          value: "Billing",
        },
      ],
      correct: ["Structured, long-term classification"],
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
          value: "User management",
        },
        {
          value: "Asset storage",
        },
        {
          value: "Short-term, flexible filtering (campaigns, teams, statuses)",
        },
        {
          value: "Structured, long-term classification",
        },
      ],
      correct: ["Short-term, flexible filtering (campaigns, teams, statuses)"],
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
          value: "Tags are lightweight and don't need admin-level permissions",
        },
        {
          value: "Tags are organization-level",
        },
        {
          value: "Tags are hierarchical",
        },
        {
          value: "Tags are required",
        },
      ],
      correct: ["Tags are lightweight and don't need admin-level permissions"],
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
          value: "Tone and messaging",
        },
        {
          value: "Cultural references and images",
        },
        {
          value: "Changing the billing plan",
        },
        {
          value: "Regulatory information",
        },
        {
          value: "Currencies",
        },
        {
          value: "Date and number formats",
        },
      ],
      correct: [
        "Tone and messaging",
        "Cultural references and images",
        "Regulatory information",
        "Currencies",
        "Date and number formats",
      ],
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
          value: "Country calling codes",
        },
        {
          value: "Time zones",
        },
        {
          value: "IETF language tags",
        },
        {
          value: "ISO currency codes",
        },
      ],
      correct: ["IETF language tags"],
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
          value: "Austrian German currency",
        },
        {
          value: "German as spoken in Austria",
        },
        {
          value: "German as spoken in Germany",
        },
        {
          value: "English in Austria",
        },
      ],
      correct: ["German as spoken in Austria"],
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
          value: "English as spoken in the United Kingdom",
        },
        {
          value: "German in Britain",
        },
        {
          value: "English as spoken in the United States",
        },
        {
          value: "English in Germany",
        },
      ],
      correct: ["English as spoken in the United Kingdom"],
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
          value: "Yes, you can create custom locales",
        },
        {
          value: "Only one per space",
        },
        {
          value: "Only on Free",
        },
        {
          value: "No, only built-in locales",
        },
      ],
      correct: ["Yes, you can create custom locales"],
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
          value: "To double the price",
        },
        {
          value: "Contentful requires one locale per country by law",
        },
        {
          value: "Locales can't share a language",
        },
        {
          value: "Words, phrases and usage norms differ between regions",
        },
      ],
      correct: ["Words, phrases and usage norms differ between regions"],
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
          value: "How content types are structured",
        },
        {
          value: "When releases go live",
        },
        {
          value: "How content is served based on users' language and regional preferences",
        },
        {
          value: "Which users can log in",
        },
      ],
      correct: ["How content is served based on users' language and regional preferences"],
      explanation: "Locales define how content is served by language and region.",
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
          value: "Locale-specific publishing, with each locale on its own schedule",
        },
        {
          value: "A separate organization",
        },
        {
          value: "Changing the default locale",
        },
        {
          value: "Deleting other locales",
        },
      ],
      correct: ["Locale-specific publishing, with each locale on its own schedule"],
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
          value: "Publish all locales only together",
        },
        {
          value: "Create custom locales",
        },
        {
          value: "Translate content automatically",
        },
        {
          value: "Publish content for specific locales independently",
        },
      ],
      correct: ["Publish content for specific locales independently"],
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
          value: "Isolated publishing without impacting other locales",
        },
        {
          value: "Publishing one locale republishes all others",
        },
        {
          value: "Flexible, asynchronous editing per locale",
        },
        {
          value: "Settings configured per environment",
        },
      ],
      correct: [
        "Isolated publishing without impacting other locales",
        "Flexible, asynchronous editing per locale",
        "Settings configured per environment",
      ],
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
          value: "Launch → Release Actions",
        },
        {
          value: "Apps → Marketplace → Locales",
        },
        {
          value: "Content model → Fields → Localization",
        },
        {
          value: "Settings → Locales → Publishing options → Locale-based (un)publishing → Save",
        },
      ],
      correct: ["Settings → Locales → Publishing options → Locale-based (un)publishing → Save"],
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
          value: "All plans",
        },
        {
          value: "Premium",
        },
        {
          value: "Free",
        },
        {
          value: "Lite",
        },
      ],
      correct: ["Premium"],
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
          value: "Publish only the default locale ever",
        },
        {
          value: "Locale-based publishing (select specific locales)",
        },
        {
          value: "Publish all locales (one click)",
        },
      ],
      correct: ["Locale-based publishing (select specific locales)", "Publish all locales (one click)"],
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
          value: "Per organization",
        },
        {
          value: "Per user",
        },
        {
          value: "Per entry",
        },
        {
          value: "Per environment",
        },
      ],
      correct: ["Per environment"],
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
          value: "How your localized content needs to evolve",
        },
        {
          value: "Your logo colour",
        },
        {
          value: "Your team structure",
        },
        {
          value: "The complexity of your content model",
        },
      ],
      correct: [
        "How your localized content needs to evolve",
        "Your team structure",
        "The complexity of your content model",
      ],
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
          value: "Each language is a separate organization",
        },
        {
          value: "Each language is a separate entry",
        },
        {
          value: "Each entry contains localized versions of individual fields",
        },
        {
          value: "Each language is a separate space",
        },
      ],
      correct: ["Each entry contains localized versions of individual fields"],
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
          value: "When content is never translated",
        },
        {
          value: "When each region needs completely different messaging",
        },
        {
          value: "When the content structure stays the same across languages and only the text changes",
        },
        {
          value: "When you have no locales",
        },
      ],
      correct: ["When the content structure stays the same across languages and only the text changes"],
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
          value: "Each language is maintained in a separate entry",
        },
        {
          value: "Each language is a separate environment",
        },
        {
          value: "All languages share one field",
        },
        {
          value: "Each field has a version per locale",
        },
      ],
      correct: ["Each language is maintained in a separate entry"],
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
          value: "Entry-level localization",
        },
        {
          value: "No localization",
        },
        {
          value: "Field-level localization",
        },
        {
          value: "Tags only",
        },
      ],
      correct: ["Entry-level localization"],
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
          value: "Entry-level localization",
        },
        {
          value: "Launch",
        },
        {
          value: "Taxonomy",
        },
        {
          value: "Field-level localization",
        },
      ],
      correct: ["Field-level localization"],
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
          value: "Shared metadata links them together",
        },
        {
          value: "Through comments",
        },
        {
          value: "They aren't connected",
        },
        {
          value: "Through billing",
        },
      ],
      correct: ["Shared metadata links them together"],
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
          value: "Editor",
        },
        {
          value: "Author",
        },
        {
          value: "Translator",
        },
        {
          value: "Freelancer",
        },
      ],
      correct: ["Freelancer"],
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
          value: "Admin",
        },
        {
          value: "Freelancer",
        },
        {
          value: "Editor",
        },
        {
          value: "Author",
        },
      ],
      correct: ["Author"],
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
          value: "Author, on Lite",
        },
        {
          value: "Translator, on a Premium plan",
        },
        {
          value: "Editor, on Free",
        },
        {
          value: "Freelancer, on Lite",
        },
      ],
      correct: ["Translator, on a Premium plan"],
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
          value: "A comment mentioning Legal",
        },
        {
          value: "A saved view",
        },
        {
          value: "A tag called Legal",
        },
        {
          value: "A task assigned to Legal",
        },
      ],
      correct: ["A task assigned to Legal"],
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
          value: "A task",
        },
        {
          value: "A Launch release",
        },
        {
          value: "A custom role",
        },
        {
          value: "A field-level comment with an @mention",
        },
      ],
      correct: ["A field-level comment with an @mention"],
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
          value: "Scheduled Actions on one entry",
        },
        {
          value: "A Launch release scheduled for 00:00",
        },
        {
          value: "Comments",
        },
        {
          value: "A saved view",
        },
      ],
      correct: ["A Launch release scheduled for 00:00"],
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
          value: "A workflow",
        },
        {
          value: "A Launch release with 50 items",
        },
        {
          value: "A saved view",
        },
        {
          value: "Scheduled Actions",
        },
      ],
      correct: ["Scheduled Actions"],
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
          value: "Publish each entry one by one",
        },
        {
          value: "Archive and unarchive",
        },
        {
          value: "Create a new space",
        },
        {
          value: "References tab → All → Validate selected → Publish selected",
        },
      ],
      correct: ["References tab → All → Validate selected → Publish selected"],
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
          value: "Archive the entry",
        },
        {
          value: "Restore every field from the old version",
        },
        {
          value: "Versions → compare with current version → pick the old value for the price field only → Apply changes → publish",
        },
        {
          value: "Delete the entry and recreate it",
        },
      ],
      correct: [
        "Versions → compare with current version → pick the old value for the price field only → Apply changes → publish",
      ],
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
          value: "The Pending Tasks page",
        },
        {
          value: "The title (date) dropdown on the comparison page",
        },
        {
          value: "Organization settings",
        },
        {
          value: "The Media tab",
        },
      ],
      correct: ["The title (date) dropdown on the comparison page"],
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
          value: "Versioning is Free plan only",
        },
        {
          value: "Versions are deleted daily",
        },
        {
          value: "Versioning is only available in the master environment",
        },
        {
          value: "Versioning needs the Tasks app",
        },
      ],
      correct: ["Versioning is only available in the master environment"],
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
          value: "Tags",
        },
        {
          value: "Saved views",
        },
        {
          value: "Taxonomy with required categorization",
        },
        {
          value: "Comments",
        },
      ],
      correct: ["Taxonomy with required categorization"],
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
          value: "Environments",
        },
        {
          value: "Custom roles",
        },
        {
          value: "Taxonomy",
        },
        {
          value: "Tags",
        },
      ],
      correct: ["Tags"],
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
          value: "Publish all locales",
        },
        {
          value: "Locale-based publishing: publish only en-US and es-MX",
        },
        {
          value: "Delete the German locale",
        },
        {
          value: "Use a saved view",
        },
      ],
      correct: ["Locale-based publishing: publish only en-US and es-MX"],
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
          value: "A content preview setup plus the live preview SDK (live updates and inspector mode)",
        },
        {
          value: "Only a saved view",
        },
        {
          value: "Only a custom role",
        },
        {
          value: "Only the Tasks app",
        },
      ],
      correct: ["A content preview setup plus the live preview SDK (live updates and inspector mode)"],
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
          value: "Make them all Owners",
        },
        {
          value: "Add each user to each space manually",
        },
        {
          value: "Create three organizations",
        },
        {
          value: "Create a functional team, add it to the three spaces with the Editor role",
        },
      ],
      correct: ["Create a functional team, add it to the three spaces with the Editor role"],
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
          value: "Member",
        },
        {
          value: "Owner",
        },
        {
          value: "Org Admin",
        },
        {
          value: "Developer",
        },
      ],
      correct: ["Org Admin"],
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
          value: "Copy the bio into each article",
        },
        {
          value: "Put the bio in a tag",
        },
        {
          value: "Put the bio in a comment",
        },
        {
          value: "A separate Author content type linked by a reference field",
        },
      ],
      correct: ["A separate Author content type linked by a reference field"],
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
          value: "Determine content governance",
        },
        {
          value: "QA & go live",
        },
        {
          value: "Design the content authoring experience",
        },
        {
          value: "Agree on business objectives",
        },
      ],
      correct: ["Design the content authoring experience"],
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
          value: "Tags",
        },
        {
          value: "Launch",
        },
        {
          value: "Environment alias",
        },
        {
          value: "Saved views",
        },
      ],
      correct: ["Environment alias"],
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
          value: "The entry is archived",
        },
        {
          value: "The locale is custom",
        },
        {
          value: "The linked asset is still a draft and wasn't published",
        },
        {
          value: "The tag is private",
        },
      ],
      correct: ["The linked asset is still a draft and wasn't published"],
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
          value: "Premium allows only 50 MB",
        },
        {
          value: "Videos aren't assets",
        },
        {
          value: "Videos need Launch",
        },
        {
          value: "The maximum asset file size on Lite/Premium is 1000 MB",
        },
      ],
      correct: ["The maximum asset file size on Lite/Premium is 1000 MB"],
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
          value: "Create a custom role on Lite",
        },
        {
          value: "Upgrade to Premium; Translator is Premium-only",
        },
        {
          value: "Switch to Free",
        },
        {
          value: "Nothing; Lite includes Translator",
        },
      ],
      correct: ["Upgrade to Premium; Translator is Premium-only"],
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
          value: "Only on weekends",
        },
        {
          value: "Yes; the most permissive always wins",
        },
        {
          value: "No; an explicit deny in a custom role makes the most restrictive permissions apply",
        },
        {
          value: "Only assets",
        },
      ],
      correct: ["No; an explicit deny in a custom role makes the most restrictive permissions apply"],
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
          value: "Tags",
        },
        {
          value: "Saved views",
        },
        {
          value: "Workflows",
        },
        {
          value: "Recent",
        },
      ],
      correct: ["Workflows"],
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
          value: "Workflow Start: Manual",
        },
        {
          value: "Remove the References tab",
        },
        {
          value: "Workflow Start: Automatic start",
        },
        {
          value: "Steps progress off",
        },
      ],
      correct: ["Workflow Start: Automatic start"],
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
          value: "A new space",
        },
        {
          value: "A custom role",
        },
        {
          value: "A Launch release",
        },
        {
          value: "A saved view filtered by tags Team:EU and Campaign:Summer2028",
        },
      ],
      correct: ["A saved view filtered by tags Team:EU and Campaign:Summer2028"],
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
          value: "Previews are Free plan only",
        },
        {
          value: "Previews are set up from the master environment only",
        },
        {
          value: "Previews need Launch",
        },
        {
          value: "Previews need a tag",
        },
      ],
      correct: ["Previews are set up from the master environment only"],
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
          value: "Publish the page",
        },
        {
          value: "Make them an Owner",
        },
        {
          value: "Export the entry",
        },
        {
          value: "Copy a link from live preview and share it",
        },
      ],
      correct: ["Copy a link from live preview and share it"],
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
          value: "Use more environments",
        },
        {
          value: "Delete duplicate entries daily",
        },
        {
          value: "Consistent, descriptive internal names (e.g. Hero Banner – Shoe Launch – Homepage – 2024)",
        },
        {
          value: "Use only one content type",
        },
      ],
      correct: ["Consistent, descriptive internal names (e.g. Hero Banner – Shoe Launch – Homepage – 2024)"],
      explanation: "Naming conventions with the Internal Name field improve discoverability.",
    },
  ],
};
