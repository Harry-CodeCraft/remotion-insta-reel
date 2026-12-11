export type ReelCardConfig = {
  id: string | number;
  category: string;
  title: string;
  description: string;
  icon?: string;
  tags?: string[];
  /** How long the card stays on screen, in frames (30 fps = 30 frames per second). */
  duration: number;
  footer?: string;
  /**
   * Optional absolute start time for this card. If set, this overrides sequential placement.
   * Use frames or seconds (seconds are converted using 30 fps).
   */
  startFrame?: number;
  startSec?: number;
  /**
   * Overlap/gap before the next card (in frames). Defaults to 12 for smooth crossfade.
   * Use 0 if this card should fully finish/disappear before the next card starts.
   */
  overlapAfter?: number;
  /**
   * When true, this card is rendered but excluded from the progress stepper.
   * Useful for a standalone intro/outro card without adding an extra step.
   */
  excludeFromProgress?: boolean;
};

export const reelCards: ReelCardConfig[] = [
  // {
  //   id: "intro",
  //   category: "INTRO",
  //   title: "7 AI Engineering Concepts",
  //   description:
  //     "1. RAG\n2. Fine-tuning\n3. Guardrails\n4. Caching\n5. User Feedback\n6. Agentic Evaluations\n7. Observability",
  //   icon: "sparkles",
  //   tags: ["AI", "Guide"],
  //   startSec: 3, // when to show (seconds). 0 = beginning of video; e.g. 2 for 2s in
  //   duration: 150, // how long to stay (frames). 60 frames = 3s at 30fps
  //   overlapAfter: 11, // 0 = disappear before next card; 12 = smooth crossfade into next
  // },
  {
    id: 1,
    category: "Python for AI 01 / 07",
    title: "Python for AI",
    description:
      "Python fundamentals, NumPy, Pandas, APIs and async programming.",
    icon: "code",
    tags: ["Python", "NumPy", "Pandas", "APIs", "Async"],
    duration: 60,
    startSec: 3,
  },
  {
    id: 2,
    category: "Machine Learning 02 / 07",
    title: "Machine Learning Fundamentals",
    description:
      "Understand how machines learn from data and make predictions.",
    icon: "brain",
    tags: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Regression",
      "Classification",
      "Model Evaluation",
    ],
    duration: 60,
  },
  {
    id: 3,
    category: "Deep Learning 03 / 07",
    title: "Deep Learning & NLP",
    description:
      "Learn neural networks, deep learning architectures and natural language processing.",
    icon: "network",
    tags: ["Neural Networks", "PyTorch", "Deep Learning", "NLP", "Embeddings"],
    duration: 60,
  },
  {
    id: 4,
    category: "LLM Fundamentals 04 / 07",
    title: "LLMs & Transformers",
    description:
      "Understand how modern Large Language Models work under the hood.",
    icon: "brain-circuit",
    tags: [
      "Transformers",
      "Attention",
      "Tokenization",
      "LLMs",
      "Prompt Engineering",
    ],
    duration: 60,
  },
  {
    id: 5,
    category: "AI Application Development 05 / 07",
    title: "RAG & Fine-Tuning",
    description:
      "Build context-aware AI applications using retrieval and model customization.",
    icon: "database",
    tags: ["RAG", "Vector Databases", "Embeddings", "LoRA", "QLoRA"],
    duration: 60,
  },
  {
    id: 6,
    category: "Agentic AI 06 / 07",
    title: "AI Agents & Frameworks",
    description:
      "Build autonomous AI workflows that reason, use tools and execute tasks.",
    icon: "workflow",
    tags: [
      "AI Agents",
      "Tool Calling",
      "LangChain",
      "LangGraph",
      "Agentic Workflows",
    ],
    duration: 60,
  },
  {
    id: 7,
    category: "Production AI 07 / 07",
    title: "Production AI Engineering",
    description:
      "Deploy, evaluate, monitor and scale reliable AI applications in production.",
    icon: "cloud",
    tags: ["AI Evaluation", "Guardrails", "Observability", "Docker", "AWS"],
    duration: 45,
  },
  // {
  //   id: "outro",
  //   category: "YOUR NEXT STEP",
  //   title: "Want the Complete AI Engineer Roadmap?",
  //   description:
  //     "Want to become an AI Engineer but don't know where to start?\n\n• Comment \"AI\" and I'll send you the complete AI Engineer roadmap directly to your DMs.\n• Follow for more AI engineering concepts, tutorials, and interview preparation.\n• Save this reel so you don't forget these 7 concepts.",
  //   icon: "sparkles",
  //   tags: ["❤️ Like", "🔁 Share", "💬 Comment AI", "🚀 Follow"],
  //   startSec: 25,
  //   duration: 210,
  //   overlapAfter: 0,
  //   excludeFromProgress: true,
  // },
];
