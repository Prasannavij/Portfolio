export interface Project {
  slug: string;
  title: string;
  /** A shorter name for the search map. */
  shortTitle?: string;
  kind: string;
  tagline: string;
  tech: string[];
  links: { label: string; href: string }[];
  /** Shown beside the links, for example when there is nothing public to link to. */
  note?: string;
  /** Shown as a large card on the home page. */
  featured?: boolean;
  /** Adds a page at /projects/<slug>. */
  details?: {
    problem: string;
    /** How it works, step by step. Leave out for company projects and use `features`. */
    steps?: { title: string; text: string }[];
    /** What it can do. */
    features?: string[];
    contributions: string[];
    results: string[];
  };
  /** For a category: the small projects inside it. Also adds a page. */
  items?: { title: string; text: string; href: string }[];
}

const GITHUB = "https://github.com/Prasannavij";
const ML_PROJECTS = `${GITHUB}/Machine-Learning-Projects/tree/main`;

export const projects: Project[] = [
  {
    slug: "nexadev",
    title: "NexaDev",
    kind: "Personal project",
    tagline:
      "A local AI coding agent that plans, writes and tests code with small models, then shows a diff for approval before touching your files.",
    tech: ["Python", "LangGraph", "Ollama", "MCP", "FastAPI", "ChromaDB", "React"],
    links: [{ label: "Source code", href: "https://github.com/Prasannavij/ai-software-engineer-agent" }],
    featured: true,
    details: {
      problem:
        "Small local models keep code private and cost nothing to run, but they break easily on large, open-ended coding tasks. NexaDev trades speed for reliability: many small, verified steps instead of one big answer.",
      steps: [
        { title: "Plan", text: "Splits the request into small tasks" },
        { title: "Execute", text: "One tool action at a time, in a private copy" },
        { title: "Verify", text: "Runs syntax checks, tests and the program" },
        { title: "Fix", text: "Feeds real failures back to the model" },
        { title: "Approve", text: "You apply or reject each file's diff" },
      ],
      contributions: [
        "Constrained every model action to a JSON schema, so small models always return something that parses",
        "Added guardrails: a file must be read before it is edited, and edits that break syntax are never written",
        "Limited the agent to an allowlist of commands, run without a shell and with timeouts",
        "Connected outside tools through MCP, including GitHub, Playwright and documentation search",
        "Built the chat interface with live activity streaming and per-file approval",
      ],
      results: [
        "Runs on a 3B-parameter model (qwen2.5:3b) by default",
        "A run counts as passing only when real commands pass, and failures are reported rather than hidden",
        "Your project folder changes only after approval, and replaced files are backed up",
      ],
    },
  },
  {
    slug: "ragforge",
    title: "RAGForge",
    kind: "Personal project",
    tagline:
      "A local RAG platform to chat with documents, trace every answer to its source, and measure which setup retrieves best.",
    tech: ["Python", "FastAPI", "Ollama", "ChromaDB", "FAISS", "Qdrant", "Reranking", "React"],
    links: [{ label: "Source code", href: "https://github.com/Prasannavij/RAG" }],
    featured: true,
    details: {
      problem:
        "Chunk size, embedding model, vector database and reranking all change how well a RAG system answers, and it is hard to tell which choice helped. RAGForge makes each one configurable per document and measures the difference.",
      steps: [
        { title: "Load", text: "PDF, DOCX, TXT, Markdown and HTML" },
        { title: "Chunk", text: "Adjustable size and overlap, with a live preview" },
        { title: "Index", text: "Embeddings in one of five vector databases" },
        { title: "Retrieve", text: "Top-k search with optional reranking" },
        { title: "Answer", text: "Streamed, with citations to the source" },
      ],
      contributions: [
        "Built adapters for ChromaDB, FAISS, LanceDB, sqlite-vec and Qdrant behind one interface",
        "Added cross-encoder reranking and a similarity threshold to filter weak matches",
        "Created an evaluation suite with generated test questions and A/B comparison of two setups",
        "Added monitoring for latency, first-token time and unanswered questions",
      ],
      results: [
        "Reports retrieval hit rate, MRR, answer F1, latency and an optional LLM judge score",
        "In a 10-question A/B test, both setups found the answer 70% of the time; one ranked it higher (MRR 0.63 vs 0.57) and the other answered faster (4.1 s vs 6.1 s)",
        "Documents, indexes and models all stay on the user's machine",
      ],
    },
  },
  {
    slug: "idocx",
    title: "iDocX",
    kind: "Zlendo Technologies",
    tagline:
      "Document intelligence for PDFs: summaries, question answering and structured data from invoices. I led the team that built it.",
    tech: ["Python", "FastAPI", "LLMs", "Prompt engineering", "PDF processing"],
    links: [],
    featured: true,
    details: {
      problem:
        "Reading long PDFs and copying invoice fields by hand is slow. iDocX lets people upload a document, ask about it, and export the data they need in a usable format.",
      features: [
        "Summarizes and explains long PDFs",
        "Answers questions about a document",
        "Reads invoices into structured data",
        "Exports to JSON, PDF or TXT",
      ],
      contributions: [
        "Led the development team",
        "Worked on summarization and question answering",
        "Built the invoice reading feature",
      ],
      results: ["One tool for summarizing, explaining, questioning and exporting a document"],
    },
  },
  {
    slug: "zlendorealty",
    title: "ZlendoRealty",
    kind: "Zlendo Technologies",
    tagline:
      "AI-driven architectural visualization, combining room analysis and object detection with automated 4K rendering.",
    tech: ["YOLOv8", "OpenCV", "Stable Diffusion", "Blender", "Unreal Engine", "Godot", "FastAPI"],
    links: [{ label: "Live app (sign-in required)", href: "https://app.zlendorealty.com/signin" }],
    featured: true,
    details: {
      problem:
        "Turning an architectural design into realistic images and video normally takes manual 3D work for every scene. ZlendoRealty automates scene generation and rendering, and adds AI-based product search.",
      features: [
        "Recognises rooms and the objects in them",
        "Creates 3D scenes automatically",
        "Produces 4K images and video",
        "Finds products with AI search",
      ],
      contributions: [
        "Worked on the computer vision features",
        "Automated 3D scene creation",
        "Improved rendering quality and speed",
      ],
      results: ["Realistic 4K images and video without manual 3D work for every scene"],
    },
  },
  {
    slug: "ticketing-system",
    title: "Ticket Raising System",
    shortTitle: "Ticketing",
    kind: "Zlendo Technologies",
    tagline: "An internal system I built for raising tickets at the company.",
    tech: [],
    links: [],
    note: "Private code",
  },
  {
    slug: "fitvision",
    title: "FitVision",
    kind: "Exercise monitoring",
    tagline: "Watches your workout through the camera, counts your reps, scores your form and tells you what to improve.",
    tech: ["Python", "MediaPipe", "FastAPI", "Scikit-learn", "SQLite", "JavaScript"],
    links: [{ label: "Source code", href: `${GITHUB}/FitVision` }],
    details: {
      problem:
        "People exercising or doing physiotherapy at home have no one to check their form. FitVision tracks body pose through an ordinary camera and gives feedback on every rep. The video never leaves the browser.",
      steps: [
        { title: "Track", text: "33 body points with MediaPipe" },
        { title: "Measure", text: "Joint angles, such as the knee in a squat" },
        { title: "Count", text: "Full reps only, not shallow or rushed ones" },
        { title: "Score", text: "Range of motion, posture and tempo" },
        { title: "Guide", text: "Live cues, set summary and history" },
      ],
      contributions: [
        "Rebuilt my 2024 exercise monitor as a web app, with scores calculated from measured joint angles",
        "Covered squats, push-ups, lunges, bicep curls and shoulder press",
        "Added exercise recognition with a random forest that users train on their own recordings",
        "Designed the evaluation to test each model on people it was not trained on",
      ],
      results: [
        "Every rep scored out of 100, with the reason when a rep is rejected",
        "133 automated tests",
        "Only body points are sent for scoring, never video",
      ],
    },
  },
  {
    slug: "browser-agent",
    title: "Browser Automation Agent",
    shortTitle: "Browser Agent",
    kind: "Personal project",
    tagline: "An LLM agent that automates tasks in a real browser, inside a control layer that validates every action.",
    tech: ["Python", "Playwright", "LLMs", "Automation"],
    links: [],
    details: {
      problem:
        "Scripted browser automation breaks when a page changes, while an LLM left to itself can loop forever or do something unsafe. This project puts the agent inside a strict harness, so it can adapt to the page but cannot break the rules.",
      steps: [
        { title: "Observe", text: "Read the current page" },
        { title: "Decide", text: "The LLM picks the next action" },
        { title: "Validate", text: "Check the arguments and safety policy" },
        { title: "Act", text: "Playwright runs it in the browser" },
        { title: "Repeat", text: "Until the goal or a limit is reached" },
      ],
      contributions: [
        "Built the control layer from scratch, without an agent framework",
        "Checked every requested action against validation and safety rules before it runs",
        "Used Playwright to give the agent a real browser to work in",
      ],
      results: ["Runs on a small local LLM, with step limits, retries and blocked domains enforced in code"],
    },
  },
  {
    slug: "computer-vision-projects",
    title: "Computer Vision Projects",
    shortTitle: "Computer Vision",
    kind: "Collection",
    tagline: "Small webcam projects: hand tracking, object detection and face detection.",
    tech: ["OpenCV", "MediaPipe", "YOLOv8", "Gemini"],
    links: [{ label: "Source code", href: `${GITHUB}/Machine-Learning-Projects` }],
    items: [
      { title: "Virtual Calculator", text: "Draw a maths problem in the air with a finger, and a multimodal model solves it.", href: `${ML_PROJECTS}/Virtual_Calculator` },
      { title: "Phone Detection", text: "Trains an object detection model to find phones, then runs it on a live webcam.", href: `${ML_PROJECTS}/Finding_phone` },
      { title: "Face Blur", text: "Detects and blurs faces in a live video feed for privacy.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Face%20Blur.ipynb` },
      { title: "Face Attendance", text: "Captures and prepares face images for a recognition model. Started from an open-source project.", href: `${ML_PROJECTS}/Face-recognition-Attendance-System-Project` },
    ],
  },
  {
    slug: "language-projects",
    title: "NLP Projects",
    shortTitle: "NLP",
    kind: "Collection",
    tagline: "Natural language processing on real text: resumes, emails and messages.",
    tech: ["NLTK", "Scikit-learn", "Ollama", "Streamlit", "PyMuPDF"],
    links: [{ label: "Source code", href: `${GITHUB}/Machine-Learning-Projects` }],
    items: [
      { title: "Resume Extractor", text: "Pulls structured details from resume PDFs with a local LLM and saves them to CSV.", href: `${ML_PROJECTS}/resume_summarizer` },
      { title: "ATS Resume Checker", text: "Scores a resume and highlights spelling errors.", href: `${ML_PROJECTS}/ATS_checker` },
      { title: "Email Spam Detection", text: "Classifies emails as spam or not with Naive Bayes.", href: `${ML_PROJECTS}/Mail%20Spam%20Detection` },
      { title: "SMS Spam Detection", text: "Cleans text messages and classifies them as spam or not.", href: `${ML_PROJECTS}/SMS_Spam(NB)` },
      { title: "Sentiment Analysis", text: "Labels short sentences as positive or negative.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Sentimental%20Analysis%20(Linear%20discriminant%20Analysis).ipynb` },
    ],
  },
  {
    slug: "machine-learning-models",
    title: "Machine Learning Models",
    shortTitle: "ML Models",
    kind: "Collection",
    tagline: "Prediction notebooks that go from exploring a dataset to training, tuning and evaluation.",
    tech: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
    links: [
      { label: "ML Algorithms", href: `${GITHUB}/ML_Algorithms` },
      { label: "ML Projects", href: `${GITHUB}/Machine-Learning-Projects` },
    ],
    items: [
      { title: "House Prices", text: "Linear regression on housing data, with the theory explained step by step.", href: `${GITHUB}/ML_Algorithms/blob/main/1_supervised/regression/Linear_Regression.ipynb` },
      { title: "Car Prices", text: "Polynomial regression to predict what a car sells for.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Car%20Price%20Detection%20(polynomial%20Regression).ipynb` },
      { title: "Wine Quality", text: "Ridge and lasso regression to control overfitting.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Predicting%20Wine%20Quality%20(Ridge%20and%20Lasso%20Regression).ipynb` },
      { title: "Diabetes Prediction", text: "Logistic regression to predict whether a patient has diabetes.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Diabetes%20Prediction%20(Logistic%20Regression).ipynb` },
      { title: "Disease Prediction", text: "Elastic net regression on symptom data.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Predicting%20Disease%20(Elastic%20Net%20Regression).ipynb` },
    ],
  },
  {
    slug: "data-analytics-projects",
    title: "Data Analytics Projects",
    shortTitle: "Data Analytics",
    kind: "Collection",
    tagline: "Data cleaning in SQL, and dashboards in Power BI, Tableau and Excel.",
    tech: ["SQL", "Power BI", "Tableau", "Excel"],
    links: [],
    items: [
      { title: "Housing Data Cleaning", text: "SQL that cleans Nashville housing records: dates, missing addresses and duplicates.", href: `${GITHUB}/SQL-Projects` },
      { title: "COVID-19 Analysis", text: "SQL queries comparing deaths, infections and vaccination.", href: `${GITHUB}/SQL-Projects` },
      { title: "Data Professionals Survey", text: "Power BI dashboard of salaries, job satisfaction and favourite programming languages.", href: `${GITHUB}/PowerBi-Projects` },
      { title: "Airbnb Listings", text: "Tableau dashboard of prices by bedroom count and area, and revenue across the year.", href: `${GITHUB}/Tableau-Projects` },
      { title: "Bike Sales", text: "Excel dashboard with pivot tables showing who buys bikes.", href: `${GITHUB}/Excel-Projects` },
    ],
  },
  {
    slug: "apps",
    title: "Web and Desktop Apps",
    shortTitle: "Apps",
    kind: "Collection",
    tagline: "Small apps with a full interface, from a 3D website to desktop tools.",
    tech: ["React", "Flask", "Tkinter", "Spline"],
    links: [{ label: "Source code", href: `${GITHUB}/Machine-Learning-Projects` }],
    items: [
      { title: "Floor Plan Generator", text: "Desktop app that draws room floor plans with doors and windows.", href: `${ML_PROJECTS}/draw_floorplan` },
      { title: "Loan Eligibility Checker", text: "Web app that checks five types of loan against fixed rules.", href: `${ML_PROJECTS}/loan_eligibility_checker` },
      { title: "3D Portfolio", text: "My earlier personal website, with an interactive 3D scene.", href: `${GITHUB}/3D_Portfolio` },
      { title: "BMI Calculator", text: "Console and desktop versions.", href: `${ML_PROJECTS}/BMI_Calculator` },
      { title: "Riddler Chatbot", text: "A simple question-and-answer chatbot with a desktop window.", href: `${GITHUB}/Machine-Learning-Projects/blob/main/Riddler_Chatbot.py` },
    ],
  },
];
