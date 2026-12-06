// Everything the site displays lives in this file.
// Edit here; no component needs to change when your numbers do.

export const profile = {
  name: "Sanchit",
  handle: "sanchit0496",
  otherNames: ["Sanchit Raj"],
  positioning: "Senior Software Engineer, Full Stack and AI Engineering",
  email: "sanchit0496@gmail.com",
  siteUrl: "https://bysanchit.com",
  githubUser: "sanchit0496",
  headline: "I build software for a living and teach it for the love of it.",
  intro: "I'm a software engineer with 7+ years of experience in software development, architecture and Artificial Intelligence. Beyond building software, I share what I learn through technical writing, open-source contributions and mentorship."
};

export const links = {
  github: "https://github.com/sanchit0496",
  linkedin: "https://www.linkedin.com/in/sanchit0496/", 
  medium: "https://medium.com/@sanchit0496",
  topmate: "https://topmate.io/sanchit496",
  ebook: "https://topmate.io/sanchit496/1355781",
  unacademy: "https://unacademy.com/user/sanchit496",
  npm: "https://www.npmjs.com/package/metricboard",
};

// The four numbers under the hero. Each one jumps to its section.
export const facts = [
  { figure: "33.1K+", label: "LinkedIn followers", href: "https://www.linkedin.com/in/sanchit0496/" },
  { figure: "1.1M+", label: "Article views", href: "#writing" },
  { figure: "1,300+", label: "GitHub stars", href: "#projects" },
  { figure: "330+", label: "Mentorship sessions", href: "#mentorship" },
  { figure: "4.9/5", label: "Mentorship rating", href: "#mentorship" },
]; 
// The paragraph that opens each section. Keep these to two or three lines.
export const leads = {
  projects:
    "A collection of projects, tools and experiments across different areas of software engineering. Some explore new technologies, while others focus on solving practical problems or improving development workflows.",
  writing:
    "Technical articles and tutorials based on concepts I've explored and problems I've worked through. I mostly write about JavaScript, React, Node.js, system design and AI.",
  mentorship:
    "I work with developers at different stages of their careers on technical interviews, programming fundamentals and career decisions. My approach is practical guidance and a clear understanding of the engineering concepts underneath.",
  skills:
    "Technologies and tools I've worked with across projects and teams, covering the full application lifecycle: frontend interfaces, backend services, cloud infrastructure and AI-powered applications.",
  work:
    "My professional journey across software engineering teams, building applications and backend systems for different business domains.",
  challenges:
    "Hackathons, competitions and scholarship programmes I've taken part in, and how they went.",
  contact:
    "I'm always open to connecting with fellow engineers, discussing technical ideas, exploring opportunities and helping developers through mentorship. Feel free to reach out.",
};

/**
 * Featured work: the three projects with the most engineering in them.
 * `summary`, `flow` and `stack` show on the card. `problem`, `built`, `steps`,
 * `decisions` and `fullStack` show in the panel that opens on Details.
 */
export const featured = [
  {
    repo: "engineering-intelligence-mcp",
    name: "Engineering Intelligence MCP Server",
    kind: "Model Context Protocol",
    summary:
      "An MCP server that gives AI clients read-only access to an Express.js app's commits, logs, API contracts and source code.",
    problem:
      "An AI assistant debugging a backend needs commits, logs and API contracts, and giving it raw file system access is the wrong way to provide them.",
    built:
      "An MCP server for Express.js applications that exposes that context as structured, read-only tools. Tested with the official MCP Inspector and Claude Desktop.",
    flow: ["AI client", "MCP server", "Providers"],
    steps: [
      { name: "AI client", note: "Claude Desktop, MCP Inspector" },
      { name: "MCP server", note: "STDIO transport" },
      { name: "Tool registry", note: "dispatches tool requests" },
      { name: "Providers", note: "Git, logs, Swagger, source" },
      { name: "Express app", note: "read-only access" },
    ],
    decisions: [
      "Each source of context is its own provider behind a tool registry, so new ones are easy to add.",
      "Every tool is read-only, to avoid unintended changes.",
      "Source access is sandboxed to the project directory.",
    ],
    stack: ["Node.js", "Express.js", "MCP SDK"],
    fullStack: ["Node.js", "Express.js", "MCP SDK", "Swagger", "Winston", "MySQL"],
    // Shown as a slideshow in the details panel. The files live in public/.
    // `dark: true` marks a dark screenshot, so its frame is dark as well.
    screenshots: [
      {
        src: "/mcp1.webp",
        alt: "MCP Inspector connected to the server over STDIO, listing its tools and showing a successful run of read_winston_logs",
        caption: "MCP Inspector: the tools listed and a log read succeeding",
      },
      {
        src: "/mcp2.webp",
        alt: "Claude Desktop using the analyze_api_contract tool to describe the request and responses of the /orders route",
        caption: "Claude Desktop reading the /orders API contract through the server",
      },
    ],
  },
  {
    repo: "vectordb-rag",
    name: "Enterprise Knowledge Retrieval Engine",
    kind: "Retrieval-augmented generation",
    summary:
      "A RAG pipeline that runs entirely on one machine and answers only from your own documents, with citations.",
    problem:
      "Teams want to ask questions of their own code and documents, but can't send that material to a cloud API or trust an answer with no source.",
    built:
      "A RAG pipeline that runs entirely on one machine. It ingests code, YAML, Markdown, PDF, Word and PowerPoint files into Qdrant and answers only from what it retrieved, with citations.",
    flow: ["Ingest", "Embed", "Retrieve", "Answer"],
    steps: [
      { name: "Manifest", note: "explicit list of files" },
      { name: "Parse and chunk", note: "code, PDF, DOCX, PPTX" },
      { name: "Embed", note: "nomic-embed-text on Ollama" },
      { name: "Retrieve", note: "Qdrant, top-K cosine search" },
      { name: "Answer", note: "llama3.1, with citations" },
    ],
    decisions: [
      "Everything runs locally on Ollama, so no data leaves the machine and no API key is needed.",
      "Ingestion follows an explicit manifest, which keeps the knowledge base predictable.",
      "Retrieved context is wrapped in XML tags to resist prompt injection, and the model refuses when the answer isn't there.",
    ],
    stack: ["Node.js", "Ollama", "Qdrant", "Docker"],
    fullStack: ["Node.js", "Ollama", "Qdrant", "nomic-embed-text", "llama3.1", "Docker"],
    screenshots: [
      {
        src: "/vector1.webp",
        alt: "Terminal output of the ingest command: five files parsed into nine chunks, embedded locally and saved to Qdrant",
        caption: "Ingestion: five files parsed, chunked and embedded locally",
        dark: true,
      },
      {
        src: "/vector2.webp",
        alt: "Qdrant dashboard showing the stored chunks, each with its source file and a 768-dimension vector",
        caption: "The chunks stored in Qdrant as 768-dimension vectors",
      },
      {
        src: "/vector3.webp",
        alt: "Terminal output of the ask command: an answer listing five frameworks, followed by the files it was drawn from",
        caption: "A question answered from the documents, with its references",
        dark: true,
      },
    ],
  },
  {
    repo: "ai-multi-agent-documentation-writer",
    name: "Multi-Agent Documentation Writer",
    kind: "Agentic AI",
    summary:
      "A LangGraph workflow where specialised agents plan, write and review an article, and a supervisor decides whether it ships.",
    problem:
      "A single prompt produces a plausible technical article, but nothing checks it and nothing sends it back for another pass.",
    built:
      "A LangGraph workflow in which specialised agents plan, research, outline, write and review an article, and a supervisor decides whether it is revised or exported.",
    flow: ["Plan", "Write", "Review", "Export"],
    steps: [
      { name: "Planner and researcher", note: "goal and facts" },
      { name: "Outliner and writer", note: "the draft" },
      { name: "Reviewer", note: "scores the draft" },
      { name: "Supervisor", note: "revise or approve" },
      { name: "SEO and exporter", note: "Markdown and metadata" },
    ],
    decisions: [
      "Drafts that score below 85 go back to the writer, for at most three attempts.",
      "Each agent has one responsibility, and they share typed state.",
      "A supervisor, not the writer, decides when the article is done.",
    ],
    stack: ["Node.js", "LangGraph", "LangChain", "Gemini"],
    fullStack: ["Node.js", "LangGraph", "LangChain", "Google Gemini", "Zod"],
    screenshots: [
      {
        src: "/aiwriter1.webp",
        alt: "Terminal log of one full run: planner, researcher, outliner, writer, reviewer, supervisor, SEO and exporter phases, with a review score of 96",
        caption: "One full run: every agent's phase, a review score of 96, then export",
        dark: true,
      },
      {
        src: "/aiwriter3.webp",
        alt: "The exported article open as a Markdown file, with its title, introduction and a pipeline diagram",
        caption: "The exported article, in Markdown",
        dark: true,
      },
      {
        src: "/aiwriter2.webp",
        alt: "The exported SEO file: title, meta description, slug, keywords and tags as JSON",
        caption: "The SEO metadata exported alongside it",
        dark: true,
      },
    ],
  },
];

/**
 * More repositories. Star counts are fetched live in the browser; `stars` is
 * the fallback shown until then (or if GitHub is unreachable).
 */
export const repos = [
  {
    repo: "reactjs-machine-coding-challenges",
    name: "React JS Machine Coding Challenges",
    stars: 768,
    built: "41 React interview problems, each solved in its own folder, from nested comments to a virtualised list.",
    tags: ["React", "JavaScript"],
    extra: null,
  },
  {
    repo: "vanilla-js-machine-coding-challenges",
    name: "Vanilla JS Machine Coding Challenges",
    stars: 219,
    built: "35 problems solved without a framework: accordion, carousel, analog clock, custom dropdown and more.",
    tags: ["JavaScript", "HTML", "CSS"],
    extra: null,
  },
  {
    repo: "nodejs_jwt_authentication",
    name: "Node.js JWT Authentication",
    stars: 22,
    built: "A complete service with registration, login, access and refresh tokens, protected routes, validation, logging and Swagger docs.",
    tags: ["Node.js", "JWT", "MySQL", "Swagger"],
    extra: null,
  },
];

// MetricBoard gets a wider card with a slideshow of its reports.
export const metricboard = {
  repo: "metricboard",
  name: "MetricBoard",
  pill: "2,500+ npm downloads",
  built: "Express middleware that records response time, payload size and status for every request and generates an HTML report with charts.",
  points: [
    "One line of middleware, no dashboard service to run",
    "A report per microservice and per endpoint",
    "Slowest, fastest and median response times at a glance",
  ],
  tags: ["Node.js", "Express", "Chart.js"],
  npm: "https://www.npmjs.com/package/metricboard",
  article:
    "https://medium.com/@sanchit0496/how-to-enable-logging-and-visualize-api-metrics-in-node-js-and-express-js-metricboard-fde8f695ffcf",
  // Shown as a slideshow, in this order. The files live in public/.
  screenshots: [
    {
      src: "/metricboard-1.webp",
      alt: "MetricBoard report for one endpoint: pie charts of request methods and status codes above a table of response times",
      caption: "Endpoint report: methods, status codes and response times",
    },
    {
      src: "/metricboard-2.webp",
      alt: "MetricBoard line chart of total requests per hour over one day, with a date picker",
      caption: "Requests per hour, for any date",
    },
    {
      src: "/metricboard-3.webp",
      alt: "MetricBoard list of logged API calls with their status, response time and payload, and filters for status code and method",
      caption: "Every call logged, filterable by status or method",
    },
  ],
};

export const writing = {
  // The two that started the repositories above.
  featured: [
    {
      title: "React JS Machine Coding: 25+ Must-Do Questions with Solutions",
      topic: "React",
      href: "https://medium.com/@sanchit0496/react-js-machine-coding-25-must-do-questions-with-solutions-344f47dee15d",
    },
    {
      title: "Machine Coding Vanilla JS: 35+ Must-Do Questions with Solutions",
      topic: "JavaScript",
      href: "https://medium.com/@sanchit0496/machine-coding-interview-questions-35-vanilla-js-questions-with-solutions-88ecc2cb9a77",
    },
  ],
  topics: [
    {
      topic: "AI",
      posts: [
        {
          title: "Building Reliable RAG Systems: Evaluation, Retrieval Optimization, and Hallucination Reduction",
          href: "https://medium.com/@sanchit0496/building-reliable-rag-systems-evaluation-retrieval-optimization-and-hallucination-reduction-b451b5c0283c",
          date: "Nov 2026",
        },
        {
          title: "How to build Cost-Efficient Agentic AI Applications: 10 Engineering Strategies That Actually Matter",
          href: "https://medium.com/@sanchit0496/how-to-build-cost-efficient-agentic-ai-applications-10-engineering-strategies-that-actually-matter-0d7fa9f7a6ba",
          date: "Nov 2026",
        },
        {
          title: "Building AI Agents with JavaScript and TypeScript",
          href: "https://medium.com/@sanchit0496/building-ai-agents-with-javascript-and-typescript-349c68f2e024",
          date: "Mar 2026",
        },
      ],
    },
    {
      topic: "System design",
      posts: [
        {
          title: "Distributed Databases in Modern System Design",
          href: "https://blog.stackademic.com/distributed-databases-in-modern-system-design-221bc93728b1",
          date: "Mar 2026",
        },
        {
          title: "How Pub/Sub, Message Queues, and Kafka Work in Distributed Systems",
          href: "https://blog.stackademic.com/how-pub-sub-message-queues-and-kafka-work-in-distributed-systems-a9b29384a29d",
          date: "Mar 2026",
        },
        {
          title: "What Are the Different Caching Strategies in System Design",
          href: "https://blog.stackademic.com/what-are-the-different-caching-strategies-in-system-design-6710f235880e",
          date: "Mar 2026",
        },
      ],
    },
    {
      topic: "JavaScript, React and Node.js",
      posts: [
        {
          title: "How To Build Accessible Web Applications in React and JavaScript",
          href: "https://javascript.plainenglish.io/how-to-build-accessible-web-applications-in-react-and-javascript-ebc4d78628d9",
          date: "Mar 2026",
        },
        {
          title: "How To Get Started With DSA In JavaScript",
          href: "https://medium.com/@sanchit0496/how-to-get-started-with-dsa-in-javascript-51eebe0d9687",
          date: "Feb 2026",
        },
        {
          title: "How to enable API Versioning in Node JS application",
          href: "https://javascript.plainenglish.io/how-to-enable-api-versioning-in-node-js-application-eec2767267d2",
          date: "Jul 2025",
        },
      ],
    },
    {
      topic: "DevOps",
      posts: [
        {
          title: "What Is SonarQube and Why Is It Essential for Code Quality",
          href: "https://medium.com/@sanchit0496/what-is-sonarqube-and-why-is-it-essential-for-code-quality-f3f2fe2ef0c1",
          date: "Jul 2025",
        },
        {
          title: "What is Jenkins, and where is it used in the development workflow",
          href: "https://medium.com/@sanchit0496/what-is-jenkins-and-where-is-it-used-in-the-development-workflow-5b09c9036d31",
          date: "Jul 2025",
        },
      ],
    },
  ],
};

export const mentorship = {
  stats: [
    { figure: "330+", label: "sessions" },
    { figure: "4.9/5", label: "from 51 ratings" },
    { figure: "46", label: "written testimonials" },
  ],
  offers: [
    {
      name: "1:1 Mentorship",
      detail: "Career direction, learning plans, or whatever is blocking you.",
    },
    {
      name: "Mock Interviews",
      detail: "A machine coding or frontend round, with feedback afterwards.",
    },
    {
      name: "CV Reviews",
      detail: "Written feedback on your CV within three days.",
    },
    {
      name: "Technical Discussions",
      detail: "React, Node.js, architecture, or getting started with RAG and agents.",
    },
  ],
  // The slideshow shows every entry here, in this order.
  // These are quoted as written on Topmate; only spacing has been tidied.
  testimonials: [
    {
      quote:
        "A very fruitful session, Sanchit has very deep knowledge of programming, has clear understanding of both development and architecture, which was evident from his session. He patiently listened to my queries and guided me on how I can be a better professional developer. I highly recommend Sanchit",
      who: "Aditi Shrivastava",
      context: "March 2023",
    },
    {
      quote:
        "Sanchit actually gave me valuable insights, his feedback was to the point and sharp. He pointed out things, which I would have never checked. I was skeptical at first, but I'm glad I took this session. It was genuinely worth it.",
      who: "Mentorship review",
      context: "June 2025",
    },
    {
      quote:
        "We discussed about the different career paths that I could take currently as a mid level engineer, Sanchit gave his insights and also what helped him grow from a Frontend developer to an application architect. Now I would follow the path that we discussed and sync in couple of months.",
      who: "Varun Kumar Tiwary",
      context: "August 2025",
    },
    {
      quote:
        "The resume review by Sanchit Raj Sir was incredibly insightful. Their feedback was precise, actionable, and tailored to my goals. I appreciated their focus on enhancing my resume's technical and presentation aspects. Highly recommended for anyone looking to refine their resume for the tech industry.",
      who: "Jitesh",
      context: "CV review, September 2024",
    },
    {
      quote:
        "It was really nice talking to Sanchit. He reviewed my CV patiently and gave me many useful pointers on areas I can improve on. It was indeed an insightful session about job hunting. I highly recommend Sanchit.",
      who: "Kirti Sharma",
      context: "CV review, February 2023",
    },
    {
      quote:
        "It was a great session and experience with Sanchit. He was friendly and solved all the queries which was going in my mind since 2 months. He gave a clear picture on how to start with frontend and brush the concepts. Hope to have more session with Sanchit",
      who: "Abhiranjan",
      context: "February 2024",
    },
    {
      quote:
        "Sanchit has always been guiding me since start of my journey, his insights are good enough to be able to make your thought process more clear. He is a great mentor one could have.",
      who: "Soumya Bhandarkar",
      context: "August 2025",
    },
    {
      quote:
        "Very insightful session. If you have any questions about a JS and it's framework or library, he's the go-to person.",
      who: "Nadeem Sayyad",
      context: "September 2025",
    },
  ],
};

export const ebook = {
  title: "Bravo React JS Machine Coding",
  badge: "Best seller",
  description:
    "A practical guide to React machine coding rounds. It works through 30 scenario-based problems modelled on real interviews, each with complete code and an explanation of the decisions behind it.",
  inside: [
    "30 scenario-based questions",
    "Complete code on GitHub for every challenge",
    "Step-by-step explanations and key takeaways",
    "Notes on edge cases and optimisation",
  ],
  audience:
    "React developers preparing for frontend interviews, and anyone who wants to get faster at building complete components from a blank file.",
  // Check these against the ebook's contents page.
  topics: [
    "Kanban board with drag and drop",
    "Nested comments",
    "Virtualised list",
    "Typeahead with debounce",
    "Undo and redo",
    "File explorer tree",
    "OTP login",
    "Shopping cart",
    "Multi-step form",
    "Pagination",
    "useDebounce and useThrottle hooks",
    "Context API state",
  ],
};

// Where I've worked. Titles and dates only, by choice.
// Where I've worked, and the awards I received there. No project details, by choice.

export const work = [
  {
    company: "Optum, UnitedHealth Group",
    title: "Senior Full Stack AI Engineer",
    team: "Artificial Intelligence & Machine Learning",
    period: "2026 to present",
    current: true,
    awards: [],
  },
  {
    company: "Dassault Systèmes",
    title: "Software Engineering Specialist",
    team: null,
    period: "2022 to 2026",
    current: false,
    awards: [
      { name: "Future Catalyst", when: "Dec 2025" },
      { name: "Evangelist", when: "H2 2022" },
    ],
  },
  { 
    company: "Infostretch (Apexon)", 
    title: "Software Engineer",
    team: null,
    period: "2021 to 2022",
    current: false,
    awards: [
      { name: "Pat on Back", when: "Mar 2022" },
      { name: "Pat on Back", when: "Jun 2022" },
      { name: "Rising Star", when: "Q3 2021" },
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    title: "Programmer Analyst",
    team: null,
    period: "2019 to 2021",
    current: false,
    awards: [
      { name: "Double Cloud Star", when: "Q1 2021" },
    ],
  },
];

// Taken from the Technical Skills section of the CV, as written.
export const skills = [
  {
    group: "AI Engineering",
    items: [
      "Generative AI",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Agentic AI",
      "Model Context Protocol (MCP)",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
      "Embeddings",
      "Vector & Semantic Search",
      "Qdrant",
      "Ollama",
      "OpenAI API",
      "Google Gemini",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "GraphQL",
      "Microservices",
      "Distributed Systems",
      "JWT Authentication",
      "Swagger / OpenAPI",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "SQL", "PHP"],
  },
  {
    group: "Databases",
    items: ["MySQL", "MongoDB", "Redis", "Vector Databases"],
  },
  {
    group: "Architecture",
    items: [
      "System Design",
      "Software Architecture",
      "Design Patterns",
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "AWS",
      "Azure",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "GitLab CI",
      "Jenkins",
      "SonarQube",
    ],
  },
  {
    group: "Testing & Tools",
    items: [
      "Jest",
      "React Testing Library",
      "Postman",
      "Firebase",
      "Supabase",
      "Git",
      "Jira",
      "Figma",
    ],
  },
]; 


export const challenges = [
  {
    name: "Rajasthan Hackathon 4.0",
    year: "2018",
    date: "March 2018",
    result: "Finalist",
    category: "Government Hackathon",
    issuer: "Government of Rajasthan",
    detail:
      "Reached the final round of Rajasthan Hackathon 4.0, organized by the Government of Rajasthan. Developed a tourism website in a 36-hour innovation challenge.",
  },
  {
    name: "Google India Challenge Scholarship",
    year: "2018",
    date: "February 2018",
    result: "Top 350 of 10,000+",
    category: "Scholarship & Recognition",
    issuer: "Google",
    detail:
      "Received the Google India Challenge Scholarship to pursue Udacity's Front-End Web Developer Nanodegree. Advanced to Phase 2 among the top 350 performers from 10,000+ participants.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:6367047212165365761/",
  },
  {
    name: "India Innovation Initiative",
    year: "2017",
    date: "October 2017",
    result: "Finalist",
    category: "National Innovation Challenge",
    issuer: "CII, DST & AICTE",
    project: "Multipurpose Smart Electronic Accessory",
    detail:
      "Selected among the top 25 innovators in a national innovation challenge organized by CII, DST and AICTE. Presented a working prototype before an expert jury.",
  },
  {
    name: "3M-CII Young Innovators Challenge",
    year: "2017",
    date: "October 2017",
    result: "Semi-Finalist",
    category: "Innovation Challenge",
    issuer: "3M India & CII",
    project: "EcoAlly – The Green Irrigation System",
    detail:
      "Reached the semi-finals of the 3M-CII Young Innovators Challenge with EcoAlly, an irrigation concept focused on sustainable water management.",
  },
];

export const about = {
  label: "About",
  heading: "A bit about me",
  photo: "/sanchit.jpeg", 
  photoAlt: "Sanchit",
  paragraphs: [
    "Curiosity about technology has taken me well beyond writing code. I enjoy building things, experimenting with AI, solving challenging problems and sharing what I learn along the way.",

    "Through technical writing, open-source contributions and mentorship, I get to learn from others while helping fellow developers grow. For me, engineering is as much about sharing knowledge and growing together as it is about building software.",
  ],
};