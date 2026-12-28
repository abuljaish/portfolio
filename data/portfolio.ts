export const profile = {
  name: "Abul Jaish",
  headline: "Aspiring AI Engineer | AI Application Developer",
  introduction:
    "Hey, I'm Abul Jaish, an aspiring AI Engineer with an engineering background from NSUT. I'm passionate about Artificial Intelligence and building intelligent applications that solve real-world problems.\n\nMy interests revolve around AI engineering, Generative AI, and software development. I enjoy exploring emerging technologies, understanding how AI systems work, and turning ideas into practical applications. I'm always open to new opportunities, collaborations, and challenges that help me grow as an engineer.",
  education: "B.Tech in Instrumentation and Control Engineering",
  university: "Netaji Subhas University of Technology (NSUT), Delhi",
  duration: "2023–2027",
  github: "https://github.com/abuljaish",
  linkedin: "https://www.linkedin.com/in/abul-jaish-a57934286/",
  email: "abuljaisha3@gmail.com",
  leetcode: "https://leetcode.com/u/abuljaish/",
  codeforces: "https://codeforces.com/profile/abuljaisha3",
  resume: "/resume.pdf",
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  screenshot: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  source?: string;
  live?: string;
  deployment?: string;
};

export const projects: Project[] = [
  {
    id: "datapilot-ai",
    title: "DATAPILOT AI",
    subtitle: "AI-Powered CSV Analyst",
    category: "AI Application / Data Analytics",
    description:
      "Developed an AI-powered data analytics web application that simplifies dataset exploration and analysis. Users can upload CSV files to view dataset summaries, descriptive statistics, missing values, data distributions, and feature correlations. The application generates interactive charts using Chart.js and provides AI-generated insights through the Gemini API. It also features an Ask Your Data functionality that allows users to ask questions about their datasets in natural language.",
    technologies: ["Python", "Flask", "Pandas", "NumPy", "HTML", "CSS", "JavaScript", "Chart.js", "Gemini API"],
    screenshot: {
      src: "/datapilot-preview.png",
      width: 1530,
      height: 768,
      alt: "DataPilot AI CSV upload and analysis interface",
    },
    source: "https://lnkd.in/gUPmBZdA",
    live: "https://datapilotai-1.onrender.com/",
    deployment: "Render",
  },
  {
    id: "aspectly",
    title: "ASPECTLY",
    subtitle: "Aspect-Based Sentiment Analysis",
    category: "Aspect-Level Sentiment",
    description:
      "Co-developed an NLP-powered application as part of a college group project to analyse customer feedback at the aspect level. The system uses two fine-tuned DistilBERT models for aspect extraction and sentiment classification, integrated with a FastAPI backend and an interactive Next.js dashboard that displays sentiment predictions and confidence scores.",
    technologies: ["Python", "PyTorch", "DistilBERT", "Hugging Face", "FastAPI", "Next.js"],
    screenshot: {
      src: "/aspectly-preview.png",
      width: 562,
      height: 298,
      alt: "Aspectly dashboard showing customer feedback analysis and aspect-level sentiment results",
    },
  },
  {
    id: "emel",
    title: "EMEL",
    subtitle: "Learning & Progress Tracker",
    category: "Web Development",
    description:
      "Developed a web-based learning tracker designed to help users organise study resources, create personalised learning sheets, and track their progress across different subjects. Users can manage topics, mark completed tasks, add individual notes, and monitor their learning progress through a minimal, intuitive interface. It also includes progress visualisation, JSON data backup and restore, dark mode, and responsive design.",
    technologies: ["TypeScript", "Vite", "CSS", "LocalStorage"],
    screenshot: {
      src: "/emel-preview.png",
      width: 1540,
      height: 768,
      alt: "Emel learning tracker dashboard showing study sheets and progress",
    },
    source: "https://github.com/abuljaish/emel",
    live: "https://emelweb.vercel.app",
    deployment: "Vercel",
  },
  {
    id: "typing-speed-tester",
    title: "TYPERUSH",
    subtitle: "Typing Speed Tester",
    category: "JavaScript / Web Development",
    description:
      "Developed an interactive web application designed to help users practise and improve their typing speed and accuracy. It features timed typing exercises, real-time performance tracking, and calculates words per minute (WPM) and typing accuracy. The app provides instant feedback through a clean, responsive, and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    screenshot: {
      src: "/typerush-preview.png",
      width: 1541,
      height: 768,
      alt: "TypeRush timed typing test showing live speed and accuracy statistics",
    },
    source: "https://github.com/abuljaish/typerush",
    live: "https://abuljaish.github.io/typerush/",
  },
  {
    id: "quick-cart",
    title: "QUICK CART",
    subtitle: "E-Commerce Web Application",
    category: "Web Development",
    description:
      "Developed a modern and responsive e-commerce application that provides a seamless shopping experience through product browsing, cart management, and dynamic bill calculation. It uses React Context API for centralised state management, React Hooks for dynamic cart updates, and React Router for smooth page navigation. Built with a reusable component-based architecture and Tailwind CSS, the project also includes SEO and social-sharing metadata for improved link previews.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Context API", "React Router"],
    screenshot: {
      src: "/quick-cart-preview.png",
      width: 1689,
      height: 768,
      alt: "Quick Cart e-commerce storefront with product listings and shopping cart",
    },
  },
];

export const experiences = [
  {
    id: "smpyi",
    role: "AI Application Developer Intern",
    organisation: "SMPYI",
    location: "Remote",
    period: "June 2024 – July 2025",
    duration: "2 months",
    description:
      "Collaborated with a team to develop a RAG-based AI chatbot designed to provide relevant and context-aware responses. Contributed to frontend development, chatbot functionality, and AI-powered features while gaining practical exposure to AI application development.",
    contributions: [
      {
        title: "AI & Chatbot Functionality",
        description: "Assisted with chatbot interactions, API integration and the presentation of AI-generated responses.",
      },
      {
        title: "Frontend Development",
        description: "Developed and improved the chatbot interface using React, HTML and CSS, building interactive and reusable components.",
      },
      {
        title: "RAG Workflow",
        description: "Gained exposure to document processing, text embeddings, vector-based retrieval and contextual response generation.",
      },
      {
        title: "User Experience",
        description: "Improved chatbot usability, responsiveness and overall interface design.",
      },
    ],
    technologies: ["RAG", "React.js", "HTML", "CSS", "JavaScript", "REST API", "ChromaDB", "Hugging Face", "LangChain"],
  },
];

export const skillGroups = [
  { title: "Programming", items: ["C++", "Python", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["HTML", "CSS", "React.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Flask", "REST APIs"] },
  {
    title: "AI & Data",
    items: [
      "Machine Learning fundamentals",
      "Pandas",
      "NumPy",
      "EDA",
      "NLP fundamentals",
      "Generative AI",
      "RAG fundamentals",
      "LangChain fundamentals",
    ],
  },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"] },
];
