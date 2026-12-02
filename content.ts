// All text on the site lives here. Edit this file to update the portfolio.

export type DiagramName =
  | "rag"
  | "hybrid"
  | "agent"
  | "vlm"
  | "anpr"
  | "face"
  | "segment"
  | "pipeline"
  | "lora";

export type Project = {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  diagram: DiagramName;
  steps: [string, string, string];
  facts: { label: string; text: string }[];
  tech: string[];
};

export type Chapter = {
  id: string;
  nav: string;
  /** Wrap a word in *asterisks* to set it in italic serif. */
  title: string;
  blurb: string;
  projects: Project[];
};

export const contact = {
  title: "Let's build *something*.",
  text: "Email is the fastest way to reach me. I am based in Dhaka, Bangladesh.",
};

export const background = {
  title: "Path so *far*",
  blurb: "Where I have worked, what I have published, and what I work with.",
};

export const profile = {
  name: "Fahim Shahriar",
  role: "Software & AI Engineer",
  place: "Dhaka, Bangladesh",
  headline: "I build *software* and *AI* that hold up in the real world.",
  intro:
    "For more than five years I have designed and shipped production software: backend services and distributed systems, generative AI and agents, and real-time computer vision tuned to run fast on GPUs. I care about clean architecture, measurable results and systems that keep working after launch.",
  now: "Research Engineer · BRAC University",
  email: "imnirobs15@gmail.com",
  github: "https://github.com/qwertyz15",
  linkedin: "https://linkedin.com/in/qwertyz15",
  cv: "/FAHIM_SHAHRIAR_CV.pdf",
  // `to` / `dec` / `suffix` drive the count-up; `value` is what renders without JavaScript.
  numbers: [
    { value: "5+", to: 5, dec: 0, suffix: "+", label: "years shipping AI to production" },
    { value: "3.65×", to: 3.65, dec: 2, suffix: "×", label: "faster video inpainting, same quality" },
    { value: "1.54×", to: 1.54, dec: 2, suffix: "×", label: "faster video segmentation" },
    { value: "4", to: 4, dec: 0, suffix: "", label: "teams: Sigmind, Lynkeus, TigerIT, BRAC University" },
  ],
};

export const chapters: Chapter[] = [
  {
    id: "genai",
    nav: "Generative AI",
    title: "Generative *AI*",
    blurb: "Assistants that answer from real data, and agents that act on it.",
    projects: [
      {
        id: "support-agent",
        kicker: "AI Support Agent Platform",
        title: "A support agent that answers from your own data.",
        lede:
          "A platform for building support assistants grounded in a business's documents, websites and data. I designed the retrieval architecture and the agent runtime behind it. Each answer is checked against what was retrieved before it goes out, to cut down on made-up answers.",
        diagram: "rag",
        steps: [
          "Documents, websites and business data are parsed, chunked, embedded and indexed.",
          "A question retrieves the most relevant passages. The agent can also call external APIs as tools.",
          "The answer is checked against the retrieved sources, then delivered on a website, in Slack or in Discord.",
        ],
        facts: [
          { label: "What I built", text: "The ingestion and RAG pipeline, the agent runtime with tool selection and fallbacks, and response validation." },
          { label: "Where it runs", text: "An embeddable chat widget, plus Slack and Discord integrations." },
        ],
        tech: ["Python", "FastAPI", "RAG", "Embeddings", "Vector search", "Tool calling", "PostgreSQL", "Redis", "Docker"],
      },
      {
        id: "knowledge",
        kicker: "Enterprise Knowledge Intelligence System",
        title: "Search that finds both the exact term and the meaning.",
        lede:
          "Document question answering that combines keyword search with vector search, reranks the results, and measures whether each change actually helped.",
        diagram: "hybrid",
        steps: [
          "BM25 finds exact terms. Dense vectors in Qdrant find passages with the same meaning.",
          "Reciprocal rank fusion merges both lists, and a cross-encoder reranks the top passages.",
          "The LLM answers with source citations. RAGAS scores compare vector-only, hybrid, and hybrid with reranking.",
        ],
        facts: [
          { label: "Ingestion", text: "PDF and HTML parsing, overlapping chunks, Sentence Transformers embeddings, Qdrant indexing." },
          { label: "Measured with", text: "RAGAS: faithfulness, answer relevancy and context precision." },
        ],
        tech: ["Python", "FastAPI", "Sentence Transformers", "Qdrant", "BM25", "RAGAS", "Docker"],
      },
      {
        id: "hrms",
        kicker: "LLM-Powered HRMS Agent",
        title: "An HR assistant that does the task, not just answers.",
        lede:
          "A conversational agent for leave requests, employee lookup and HR policy questions. It plans the steps, calls the right tool, and remembers the conversation.",
        diagram: "agent",
        steps: [
          "The request becomes a plan inside a stateful LangGraph agent.",
          "Each step calls a FastAPI tool: process leave, look up an employee, or search policy with RAG.",
          "Results and memory carry through the conversation until the task is done.",
        ],
        facts: [
          { label: "Design", text: "Planning, tool calling and controlled task execution, traced with LangSmith." },
        ],
        tech: ["LangChain", "LangGraph", "LangSmith", "RAG", "Vector search", "Python", "FastAPI"],
      },
      {
        id: "vlm",
        kicker: "Vision-Language Assistant · TigerIT",
        title: "Ask a video what happened, in plain language.",
        lede:
          "An agentic assistant that combines a vision-language model, retrieval and tool orchestration to answer questions about events, objects and patterns over time in video.",
        diagram: "vlm",
        steps: [
          "A vision-language model describes what the video shows. Descriptions are indexed with their time.",
          "A plain-language question retrieves the matching moments.",
          "The agent answers, and can call external services and run multi-step workflows.",
        ],
        facts: [
          { label: "My role", text: "I architected the assistant: VLM understanding, RAG context and tool orchestration." },
        ],
        tech: ["Vision-language models", "RAG", "LLMs", "AI agents", "Python", "FastAPI", "Vector search"],
      },
    ],
  },
  {
    id: "vision",
    nav: "Vision",
    title: "Real-time *vision*",
    blurb: "Cameras that detect, track and read, on GPUs, as it happens.",
    projects: [
      {
        id: "analytics",
        kicker: "Video analytics · Lynkeus.ai and TigerIT · 2022–2026",
        title: "Read a number plate from a moving car.",
        lede:
          "Real-time pipelines for detection, tracking, classification and number plate recognition (ANPR), served through NVIDIA Triton. The same platform covered traffic analytics, parking detection, pedestrian tracking and action recognition.",
        diagram: "anpr",
        steps: [
          "A YOLO model finds every vehicle in the frame.",
          "A tracker follows each one across frames, so it is counted once.",
          "The plate is located and read, and the event is stored with its time and camera.",
        ],
        facts: [
          { label: "My role", text: "Designed and deployed the vision systems at Lynkeus.ai. At TigerIT, built the analytics pipelines and the async FastAPI, Redis and Celery backend." },
          { label: "Used for", text: "Smart parking with ANPR, traffic flow, multi-camera pedestrian tracking, and fight detection for public safety." },
        ],
        tech: ["PyTorch", "YOLOv5/v7/v8", "YOLO-NAS", "ONNX", "TensorRT", "NVIDIA Triton", "FastAPI", "Celery", "Redis", "OpenCV"],
      },
      {
        id: "identity",
        kicker: "Identity · Sigmind.ai and TigerIT · 2021–2026",
        title: "Check that a face is real, and that it matches.",
        lede:
          "API services for face recognition, face verification and national ID (NID) OCR used in identity checks, followed by work on facial recognition with anti-spoofing.",
        diagram: "face",
        steps: [
          "The face is detected and compared with the photo on record.",
          "Anti-spoofing checks that a live person is in front of the camera, not a photo.",
          "The national ID card is read with OCR to complete the check.",
        ],
        facts: [
          { label: "My role", text: "Built the APIs at Sigmind.ai, including embedded versions in Qt/C++. At TigerIT, refined model pipelines, datasets and API integrations." },
        ],
        tech: ["Face recognition", "Anti-spoofing", "OCR", "TensorFlow", "OpenCV", "Qt/C++", "Flask"],
      },
    ],
  },
  {
    id: "speed",
    nav: "Speed",
    title: "Making models *fast*",
    blurb: "The same answer, sooner, on less hardware.",
    projects: [
      {
        id: "video-removal",
        kicker: "Research Engineer · BRAC University · 2026–present",
        title: "Remove an object from a video, then make it fast.",
        lede:
          "An end-to-end pipeline that follows an object through every frame with SAM 2.1, SAM3 and SAM3.1, removes it, and rebuilds the background with ProPainter. Then I worked on speed.",
        diagram: "segment",
        steps: [
          "SAM segments the object and tracks its mask from frame to frame.",
          "ProPainter removes it and reconstructs the background behind it.",
          "Custom Triton kernels, BF16 and TensorRT made segmentation 1.54× faster and inpainting 3.65× faster, with the same output quality.",
        ],
        facts: [
          { label: "Next", text: "Lightweight models (EdgeTAM, SAM 2.1 Tiny), distillation, ONNX and FP16/INT8 quantization for edge and mobile devices." },
        ],
        tech: ["PyTorch", "SAM 2.1", "SAM3", "ProPainter", "Triton kernels", "BF16", "TensorRT", "ONNX"],
      },
      {
        id: "inference",
        kicker: "GPU inference · 2022–present",
        title: "From a research model to a real-time service.",
        lede:
          "Converting models to ONNX and TensorRT, running them in FP16, and serving them through NVIDIA Triton, so detection keeps up with live cameras.",
        diagram: "pipeline",
        steps: [
          "Train in PyTorch, then export to ONNX.",
          "Build a TensorRT engine in FP16 and benchmark it on the GPU.",
          "Serve it through Triton, next to the other models, for many live streams.",
        ],
        facts: [
          { label: "Where", text: "YOLO detectors and recognition models at Lynkeus.ai and TigerIT." },
        ],
        tech: ["ONNX", "TensorRT", "FP16", "NVIDIA Triton", "CUDA", "cuDNN", "Docker"],
      },
      {
        id: "lora",
        kicker: "Fine-tuning experiment",
        title: "Teach a small model a narrow job, on one GPU.",
        lede:
          "Fine-tuned a small open-source LLM on a domain-specific instruction dataset with LoRA, and with QLoRA so it fits on a single GPU, then measured what changed.",
        diagram: "lora",
        steps: [
          "The base weights stay frozen. Small LoRA adapters learn the task.",
          "QLoRA loads the base model in 4-bit, so training fits on one GPU.",
          "Base and fine-tuned models are compared on a held-out set, along with FP16 vs. 4-bit latency and memory.",
        ],
        facts: [
          { label: "Tools", text: "HuggingFace PEFT and TRL, with bitsandbytes for 4-bit quantization." },
        ],
        tech: ["PyTorch", "Transformers", "PEFT (LoRA)", "bitsandbytes", "TRL"],
      },
    ],
  },
];

export const timeline = [
  { year: "2016", place: "Comilla University", text: "BEng in Computer Science and Engineering, 2016–2021. Competitive programming with university teams." },
  { year: "2021", place: "Sigmind.ai", text: "Software Engineer. APIs for face recognition, verification and NID OCR, and embedded vision in Qt/C++." },
  { year: "2022", place: "Lynkeus.ai", text: "Machine Learning Engineer. Real-time ANPR, traffic, parking and pedestrian tracking, optimized with TensorRT and served on Triton." },
  { year: "2024", place: "TigerIT Bangladesh", text: "Senior Software Engineer. An agentic vision-language assistant, AI backends and video analytics, and technical guidance across AI projects." },
  { year: "2026", place: "BRAC University", text: "Research Engineer. Video object removal with SAM and ProPainter, and making it fast." },
];

export const publications = [
  {
    title: "Medication Correlation Analysis for Outbreak Prediction",
    text: "Machine learning on medication-related patterns to predict disease outbreaks.",
    link: "https://cutt.ly/DwMdATs0",
  },
  {
    title: "Automatic Monitoring Social Dynamics During Big Incidences",
    text: "An NLP framework that tracks COVID-19 news trends, topic evolution and sentiment over time.",
    link: "https://cutt.ly/fwMdSLu7",
  },
];

export const skills = [
  { group: "Generative AI", items: "RAG, hybrid retrieval, reranking, embeddings, LLM evaluation, agents and tool calling, MCP, VLMs, LoRA/PEFT" },
  { group: "LLM tooling", items: "LangChain, LangGraph, LangSmith, HuggingFace Transformers, Qdrant, ChromaDB" },
  { group: "Computer vision", items: "Detection, segmentation, tracking, re-ID, ANPR, action recognition. PyTorch, TensorFlow, OpenCV, YOLO" },
  { group: "Inference", items: "ONNX, TensorRT, FP16/INT8, NVIDIA Triton, CUDA, Docker, GitHub Actions" },
  { group: "Backend", items: "Python, FastAPI, Flask, SQLAlchemy, PostgreSQL, MySQL, Redis, Celery, NGINX" },
];
