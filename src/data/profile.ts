// The photo and resume load from the main branch on GitHub, so replacing either
// file there, with the same name, updates the live site without a new deploy.
const GITHUB_FILES = "https://raw.githubusercontent.com/Prasannavij/Portfolio/main/public";

export const profile = {
  name: "Prasanna Vijayakumar",
  role: "AI Engineer",
  company: "Zlendo Technologies",
  location: "Madurai, Tamil Nadu, India",
  email: "prasannavijayakumar08@gmail.com",
  phone: "+91 9092425003",
  github: "https://github.com/Prasannavij",
  website: "https://prasanna-ai-portfolio.firebaseapp.com/",
  linkedin: "https://www.linkedin.com/in/PrasannaV08/",
  resume: "/resume",
  resumeFile: `${GITHUB_FILES}/Resume/Prasanna_vijayakumar.pdf`,
  photo: `${GITHUB_FILES}/Photo/my_pic.png`,
  /** The same person without a background, for the top of the home page. */
  cutout: `${GITHUB_FILES}/Photo/my_pic_cutout.webp`,
  // The copies deployed with the site, used when GitHub can't be reached.
  resumeFallback: "/Resume/Prasanna_vijayakumar.pdf",
  photoFallback: "/Photo/my_pic.png",
  cutoutFallback: "/Photo/my_pic_cutout.webp",
  focus: ["LLMs", "RAG", "Agents", "Automation", "Computer Vision"],
  summary:
    "AI Engineer with almost 2 years of experience building AI systems end to end: fine-tuning models, designing RAG and agent pipelines, and shipping them with a real backend and interface.",
  specialties: [
    "LLM Fine-Tuning & RAG",
    "AI Agents & Automation",
    "Computer Vision & 3D Pipelines",
    "Full-Stack AI Deployment",
  ],
};

export const process = [
  { title: "Understand", text: "The problem, the users and what a good result looks like" },
  { title: "Prepare", text: "Collect, clean and structure the data or documents" },
  { title: "Build", text: "Fine-tune the model, or design the RAG or agent pipeline" },
  { title: "Evaluate", text: "Measure quality and speed, then fix what fails" },
  { title: "Deploy", text: "Ship it with an API, an interface and a database" },
];

export const about = [
  "I'm an AI Engineer with almost 2 years of experience. At Zlendo Technologies, I fine-tune LLMs and Stable Diffusion models and build the pipelines around them, from data processing and training to deployment.",
  "I led the team behind iDocX, a document intelligence system. In my own time I build local-first AI tools: a coding agent that checks its work by running real tests, and a RAG platform that measures its own retrieval quality.",
];

export const skills = [
  {
    title: "LLMs & Generative AI",
    items: ["LLM fine-tuning", "RAG", "Prompt engineering", "Local LLMs", "Image generation"],
  },
  {
    title: "Agents & Automation",
    items: ["AI agents", "Workflow automation", "Browser automation", "Tool calling", "MCP", "LangGraph", "LangChain"],
  },
  {
    title: "Vector Search",
    items: ["Vector databases", "Vector search", "Embeddings", "Reranking", "Retrieval evaluation"],
  },
  {
    title: "Computer Vision & ML",
    items: ["Object detection", "Pose estimation", "OpenCV", "MediaPipe", "PyTorch", "TensorFlow", "Scikit-learn", "NLP"],
  },
  {
    title: "Backend & Cloud",
    items: ["Python", "FastAPI", "Flask", "REST APIs", "React", "Azure", "Git"],
  },
  {
    title: "Data & Analytics",
    items: ["SQL", "PostgreSQL", "Power BI", "Tableau", "Excel"],
  },
];

export const experiences = [
  {
    title: "AI Engineer",
    company: "Zlendo Technologies Private Limited",
    period: "March 2025 - Present",
    points: [
      "Fine-tuned LLMs and Stable Diffusion models to improve output quality and performance",
      "Built end-to-end AI pipelines with backend, frontend and database integration",
      "Led the team that built iDocX, an AI document summarization and question-answering system",
      "Improved model performance, response accuracy and scalability in production environments",
    ],
  },
  {
    title: "Project Intern",
    company: "C-DAC Delhi, Neuro Cognitive AI & XR Group",
    period: "July 2023 - September 2023",
    points: [
      "Improved EOG signal processing efficiency by 25% using machine learning",
      "Increased stress detection precision by 20% with the research group",
      "Cut research report preparation time by 30% by streamlining documentation",
    ],
  },
];

export const education = {
  degree: "B.Tech, Artificial Intelligence and Data Science",
  school: "Erode Sengunthar Engineering College",
  detail: "Graduated 2025, CGPA 8.15",
};

export const certifications = [
  { name: "Azure AI Fundamentals (AI-900)", issuer: "Microsoft" },
  { name: "Google Analytics, Data Studio", issuer: "Google" },
  { name: "C and Python basics, Software Engineering", issuer: "Infosys Springboard" },
];

export const achievements = [
  {
    title: "Second prize, Cyber Security paper presentation",
    detail: "Sona College of Technology",
  },
  {
    title: "Student Coordinator, G20 Startup 20",
    detail: "SU.X.SS Conclave",
  },
  {
    title: "Student Organizer, Smart Minds Hackathon",
    detail: "AIC RAISE",
  },
];
