import { Education, Experience, PageInfo, Project, Skill, Social } from "../typings";

const blankMeta = {
  _createdAt: "",
  _rev: "",
  _updatedAt: "",
};

export const pageInfo: PageInfo = {
  ...blankMeta,
  _id: "page-info",
  _type: "pageInfo",
  address: "New York, USA",
  backgroundInformation:
    "I'm finishing an MS in Computer Engineering at NYU in May 2027. Before that I spent a year at C-TEL building backend services and a vision system that reads roughly 6.5M codes per day, and returned as an intern in summer 2026. Most of my work is backend services, performance debugging and machine learning systems.",
  email: "chetankodeboyina@gmail.com",
  role: "Software Engineer / Student",
  heroImage: null,
  name: "Chetan Kodeboyina",
  profilePic: null,
};

export const socials: Social[] = [
  {
    ...blankMeta,
    _id: "social-linkedin",
    _type: "social",
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/chetankodeboyina/",
  },
  {
    ...blankMeta,
    _id: "social-github",
    _type: "social",
    title: "GitHub",
    url: "https://github.com/chetank03",
  },
  {
    ...blankMeta,
    _id: "social-email",
    _type: "social",
    title: "Email",
    url: "mailto:chetankodeboyina@gmail.com",
  },
];

export const skills: Skill[] = [
  { ...blankMeta, _id: "skill-python", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/python", title: "Python" },
  { ...blankMeta, _id: "skill-cpp", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/cplusplus", title: "C++" },
  { ...blankMeta, _id: "skill-typescript", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/typescript", title: "TypeScript" },
  { ...blankMeta, _id: "skill-react", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/react", title: "React" },
  { ...blankMeta, _id: "skill-next", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/nextdotjs", title: "Next.js" },
  { ...blankMeta, _id: "skill-fastapi", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/fastapi", title: "FastAPI" },
  { ...blankMeta, _id: "skill-django", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/django", title: "Django" },
  { ...blankMeta, _id: "skill-docker", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/docker", title: "Docker" },
  { ...blankMeta, _id: "skill-kubernetes", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/kubernetes", title: "Kubernetes" },
  { ...blankMeta, _id: "skill-pytorch", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/pytorch", title: "PyTorch" },
  { ...blankMeta, _id: "skill-mlflow", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/mlflow", title: "MLflow" },
  { ...blankMeta, _id: "skill-onnx", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/onnx", title: "ONNX" },
  { ...blankMeta, _id: "skill-platformio", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/platformio", title: "PlatformIO" },
  { ...blankMeta, _id: "skill-ble", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/bluetooth", title: "BLE" },
  { ...blankMeta, _id: "skill-postgres", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/postgresql", title: "PostgreSQL" },
  { ...blankMeta, _id: "skill-linux", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/linux", title: "Linux" },
  { ...blankMeta, _id: "skill-scala", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/scala", title: "Scala" },
  { ...blankMeta, _id: "skill-c", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/c", title: "C" },
  { ...blankMeta, _id: "skill-actions", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/githubactions", title: "GitHub Actions" },
  { ...blankMeta, _id: "skill-tailwind", _type: "skill", image: null, iconUrl: "https://cdn.simpleicons.org/tailwindcss", title: "Tailwind CSS" },
];

/**
 * Domains and practices rather than tools. They have no logo and no meaningful
 * proficiency score, so they are listed as plain labels beneath the skill icons.
 */
export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Machine Learning",
    items: [
      "Deep Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Large Language Models",
      "LLM post-training (SFT, GRPO, LoRA)",
      "Hugging Face TRL",
      "Ray Train",
      "XGBoost",
    ],
  },
  {
    label: "Data and backend",
    items: ["SQL", "Oracle", "Redis", "Celery", "WebSocket"],
  },
  {
    label: "Systems and practices",
    items: [
      "REST API design",
      "Microservices",
      "Role-based access control",
      "Test-driven development",
      "Profiling and index tuning",
      "WCAG 2.1 accessibility",
    ],
  },
];

export const experiences: Experience[] = [
  {
    ...blankMeta,
    _id: "exp-ctel-intern-2026",
    _type: "experience",
    company: "C-TEL InfoSystems Pvt Ltd",
    companyImage: null,
    companyLogoUrl: "/ctel-logo.webp",
    dateStarted: "2026-05-01",
    dateEnded: "2026-08-01",
    isCurrentlyWorkingHere: false,
    jobTitle: "Software Engineer Intern",
    location: "Hyderabad, India",
    points: [
      "Traced an 80-second production report to an unindexed join between a 4.3M-row and an 88M-row Oracle table. One index brings it to an estimated 2 to 3 seconds and unblocks 3 more reports.",
      "Built role-based access across three visibility tiers in a Django and React ERP portal, and closed a cross-supplier document exposure, backed by 346 backend and 1,743 frontend tests.",
      "Removed 2 seconds from every request to a vision service by finding that the client tried IPv6 first against an IPv4-only host.",
      "Migrated 6 of 9 legacy Oracle reports to Apache Superset with matching row counts and row-level security.",
    ],
    technologies: [
      { ...blankMeta, _id: "tech-django-intern-2026", _type: "technology", image: null, title: "Django" },
      { ...blankMeta, _id: "tech-react-intern-2026", _type: "technology", image: null, title: "React" },
      { ...blankMeta, _id: "tech-oracle-intern-2026", _type: "technology", image: null, title: "Oracle" },
      { ...blankMeta, _id: "tech-superset-intern-2026", _type: "technology", image: null, title: "Apache Superset" },
    ],
  },
  {
    ...blankMeta,
    _id: "exp-ctel-fulltime",
    _type: "experience",
    company: "C-TEL InfoSystems Pvt Ltd",
    companyImage: null,
    companyLogoUrl: "/ctel-logo.webp",
    dateStarted: "2024-08-01",
    dateEnded: "2025-08-01",
    isCurrentlyWorkingHere: false,
    jobTitle: "Software Engineer",
    location: "Hyderabad, India",
    points: [
      "Migrated a legacy PHP monolith into 4 Django and FastAPI services, cutting client workflow response times 50% and median API latency from 800ms to 200ms.",
      "Cut 2D code recognition time 40% by serving a PyTorch detector through ONNX Runtime. It reads roughly 6.5M codes per day at 97% success on more than 15 production lines at multiple sites.",
      "Built a PyQt5 and OpenCV operator application driving industrial cameras at 75 items per minute, cutting manual tracking errors 30%.",
    ],
    technologies: [
      { ...blankMeta, _id: "tech-django-fulltime", _type: "technology", image: null, title: "Django" },
      { ...blankMeta, _id: "tech-fastapi-fulltime", _type: "technology", image: null, title: "FastAPI" },
      { ...blankMeta, _id: "tech-onnx-fulltime", _type: "technology", image: null, title: "ONNX Runtime" },
      { ...blankMeta, _id: "tech-pyqt5-fulltime", _type: "technology", image: null, title: "PyQt5" },
    ],
  },
];

/** The first six are featured in the grid; the rest sit under "More projects". */
export const projects: Project[] = [
  {
    ...blankMeta,
    _id: "project-lora-grpo",
    _type: "project",
    title: "LoRA + GRPO Arithmetic Reasoning",
    linkToBuild: "https://github.com/chetank03/lora-grpo-reasoning",
    image: null,
    preview: {
      src: "/projects/lora-grpo.svg",
      alt: "Bar chart of validation accuracy, starter baseline against final model: easy 97% to 100%, medium 45% to 100%, hard 3% to 100%.",
    },
    summary:
      "Post-trains a 0.5B parameter language model to do multi-step arithmetic, using GRPO under a 1M trainable parameter budget.",
    details:
      "One training run collapsed and answered 903 to every question.",
    story: [
      {
        heading: "The problem",
        text: "A 0.5B parameter language model is bad at arithmetic. On the harder questions, written as A * BC - D, it got 3% right. This was a course project at NYU with a strict limit: I could train at most one million parameters.",
      },
      {
        heading: "How it works",
        text: "The model solves each question in small steps, and I keep only the solutions that end on the right answer. It trains on those first, then with GRPO, which rewards correct answers. The improved model then writes better solutions for the next round. The final adapter has 946,176 trainable parameters.",
      },
      {
        heading: "What went wrong",
        text: "One run fell apart and answered 903 to everything. That number came from the example in its own prompt. I also tried other ways of writing out the steps, like working through the digits from right to left, and that scored worse. Most of the mistakes that remain are in the last subtraction, where the numbers have four digits.",
      },
    ],
    result:
      "Validation accuracy from 48% to 100%, and 0.998 on the private Kaggle leaderboard.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-pytorch-lora-grpo", _type: "technology", image: null, title: "PyTorch" },
      { ...blankMeta, _id: "proj-tech-hugging-face-trl-lora-grpo", _type: "technology", image: null, title: "Hugging Face TRL" },
      { ...blankMeta, _id: "proj-tech-lora-lora-grpo", _type: "technology", image: null, title: "LoRA" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-option-engine",
    _type: "project",
    title: "American Option Lattice Engine",
    linkToBuild: "https://github.com/chetank03/american-option-lattice-engine",
    image: null,
    preview: {
      src: "/projects/option-engine.svg",
      alt: "Bar chart of a 50,000-step run before and after: run time 173 seconds to 1.6 seconds, memory 9.7 GB to 0.4 MB.",
    },
    summary:
      "C++17 pricing engine for American and European options, checked against Black-Scholes.",
    details:
      "Cutting the memory about 25,000 times over didn't make it any faster. Removing two pow calls did.",
    story: [
      {
        heading: "Where it started",
        text: "This began as financial computing coursework at NYU, and the pricing structure comes from that assignment. I added the tests, the benchmark, the low-memory version and the automated checks afterwards.",
      },
      {
        heading: "Making it fast",
        text: "The original kept the whole price tree in memory, which took 9.7 GB at 50,000 steps. Keeping one level at a time brought that down to 0.4 MB, but the run time didn't move. Both versions still visited every node, and every node called pow twice. Taking those calls out made it 109 times faster.",
      },
      {
        heading: "The bug that hid",
        text: "The check for impossible markets only tested one side. Some inputs produced a probability of -0.5, and the engine priced the option anyway without an error. The test suite now covers that, and compares prices with Black-Scholes.",
      },
    ],
    result:
      "A 50,000-step run went from 173 to 1.6 seconds, and from 9.7 GB to 0.4 MB of memory.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-cpp-lattice", _type: "technology", image: null, title: "C++17" },
      { ...blankMeta, _id: "proj-tech-crr", _type: "technology", image: null, title: "CRR Lattice" },
      { ...blankMeta, _id: "proj-tech-quant", _type: "technology", image: null, title: "Quant Finance" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-mortgage",
    _type: "project",
    title: "Mortgage Credit Risk at Scale",
    linkToBuild: "https://github.com/chetank03/mortgage-credit-risk-analytics",
    image: null,
    preview: {
      src: "/projects/mortgage-risk.svg",
      alt: "Bar chart of 12-month default rate by house price change: fell 20% or more 11.5%, fell 10 to 20% 7.0%, fell up to 10% 3.6%, rose up to 20% 1.6%, rose 20% or more 0.6%.",
    },
    summary:
      "Predicts which US mortgages will fall seriously behind in the next 12 months, from 36 quarters of Freddie Mac loan data. Built in a team of three.",
    details:
      "Trained on years that included Hurricane Katrina, the models flagged Louisiana and missed Florida.",
    story: [
      {
        heading: "The problem",
        text: "Which US mortgages will fall 90 days behind, or default, in the next 12 months? We used Freddie Mac loans from 2005 to 2008 and 2018 to 2022, so the models had to face both the housing crash and the pandemic. It was a Big Data course project in a team of three.",
      },
      {
        heading: "How it was built",
        text: "Hadoop, Spark and Hive ran on a university cluster with a 20 GB storage limit. The data went in one quarter at a time: load it, check the row counts, delete the raw text, start the next. That became 72.1 million rows, one per loan per year.",
      },
      {
        heading: "What the models got wrong",
        text: "Models trained on outcomes up to 2006 ranked the risky 2007 loans well, but predicted that 1.7% would default when 4.3% did. They also pointed at the wrong states. Katrina was in the training years, so they flagged Louisiana, Mississippi and Alabama and missed Nevada, Florida, Arizona and California.",
      },
    ],
    result:
      "72.1M row panel, and 0.87 ROC-AUC on the 2020-21 pandemic slice.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-pyspark-mortgage", _type: "technology", image: null, title: "PySpark" },
      { ...blankMeta, _id: "proj-tech-hadoop-mapreduce-mortgage", _type: "technology", image: null, title: "Hadoop MapReduce" },
      { ...blankMeta, _id: "proj-tech-hive-mortgage", _type: "technology", image: null, title: "Hive" },
      { ...blankMeta, _id: "proj-tech-xgboost-mortgage", _type: "technology", image: null, title: "XGBoost" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-bigsmiles",
    _type: "project",
    title: "BigSMILES Viewer",
    linkToBuild: "https://github.com/chetank03/bigsmiles-viewer",
    liveUrl: "https://bigsmiles-viewer.up.railway.app",
    image: null,
    preview: {
      src: "/projects/bigsmiles-viewer.png",
      alt: "BigSMILES Viewer showing polystyrene drawn as an interactive graph.",
    },
    summary:
      "Web app that turns a subset of BigSMILES polymer notation into an interactive graph, with formula and weight for each unit.",
    details:
      "An early version quietly drew the bond around the polymer and skipped it.",
    story: [
      {
        heading: "The problem",
        text: "A polymer isn't one molecule. It's a family of chains built from repeating units, and BigSMILES is a way to write that down as text. An ordinary molecule viewer flattens it and loses the polymer. This one draws the repeating units as nested boxes. It covers a documented part of the notation.",
      },
      {
        heading: "How it works",
        text: "A Python parser turns the text into a graph, and if there's a typo it points at the exact character. RDKit works out the formula and weight of each unit. The graph library was most of the JavaScript, so it now loads only when it's needed. That cut the first download from 632 KB to 197 KB, and a test fails if the split is ever undone.",
      },
      {
        heading: "The bug that hid",
        text: "An early version joined the atom before the polymer straight to the atom after it, with no error. That case has its own test now. The accessibility audit also caught text that was too faint to read, which I fixed.",
      },
    ],
    result:
      "Cut the initial JavaScript bundle 69%, from 632 KB to 197 KB.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-fastapi-bigsmiles", _type: "technology", image: null, title: "FastAPI" },
      { ...blankMeta, _id: "proj-tech-cytoscape-bigsmiles", _type: "technology", image: null, title: "Cytoscape.js" },
      { ...blankMeta, _id: "proj-tech-rdkit-bigsmiles", _type: "technology", image: null, title: "RDKit" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-orbital",
    _type: "project",
    title: "Orbital Transformer, World Model Probes",
    linkToBuild: "https://github.com/chetank03/newton-kepler-probes",
    image: null,
    preview: {
      src: "/projects/orbital-probes.svg",
      alt: "Bar chart of probe accuracy before and after training: orbit shape 0.995 to 0.998, force 0.85 to 0.96.",
    },
    summary:
      "Tests whether a small transformer trained to predict planetary orbits really learns physics, by reproducing and extending an ICML 2026 paper.",
    details:
      "The shape of the orbit was readable before I trained anything.",
    story: [
      {
        heading: "The question",
        text: "A 2026 paper trained a small transformer to predict planetary orbits, and found physics inside it: the force of gravity when it sees two past positions, and the shape of the orbit when it sees a hundred. I asked how much of that is there before any training.",
      },
      {
        heading: "What I found",
        text: "I ran the same tests on trained and untrained networks, across 151 training runs. Orbit shape scored 0.995 before training and 0.998 after, so training added very little. Force was different: the error fell from 24 to 53% before training to 5 to 13% after. Changing the network's force reading also moved its predictions the way physics says, so it does use something like force. How it computes that is still open.",
      },
      {
        heading: "What went wrong",
        text: "The same analysis gave different scores on different machines. The cause was rounding: 32-bit numbers weren't precise enough for the untrained network. Switching the analysis to 64-bit fixed it.",
      },
    ],
    result:
      "Editing the network's force reading moved its predictions the way physics says; random edits of the same size did not.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-pytorch-orbital", _type: "technology", image: null, title: "PyTorch" },
      { ...blankMeta, _id: "proj-tech-numpy-orbital", _type: "technology", image: null, title: "NumPy" },
      { ...blankMeta, _id: "proj-tech-scikit-learn-orbital", _type: "technology", image: null, title: "scikit-learn" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-neuralbudget",
    _type: "project",
    title: "NeuralBudget, ML Platform",
    linkToBuild: "https://github.com/yudianke/Neural-Budget",
    image: null,
    summary:
      "ML platform for transaction categorisation, anomaly detection and forecasting in a finance app. I owned training in a team of three.",
    details:
      "If a retrained model gets noticeably worse at any one category, the old one stays.",
    story: [
      {
        heading: "The problem",
        text: "Actual Budget is an open source personal finance app. Three of us added machine learning to it: sorting transactions into categories, flagging unusual ones and forecasting monthly spending. I owned training.",
      },
      {
        heading: "How it works",
        text: "The model that sorts transactions retrains every week, or sooner once users have made 50 corrections. A new version has to reach a minimum score, beat the current one and hold up in every category. If it fails, nothing changes for the user. That check stopped two weak models.",
      },
      {
        heading: "The messy part",
        text: "Bank exports spell shop names in all sorts of ways, so the training data includes altered versions of each name, with abbreviations and missing vowels. That data was synthetic, so the check also scores each model on real corrections once there are enough of them.",
      },
    ],
    result:
      "The MLflow quality gate caught 2 weak retrained models before deploy.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-mlflow-neuralbudget", _type: "technology", image: null, title: "MLflow" },
      { ...blankMeta, _id: "proj-tech-ray-train-neuralbudget", _type: "technology", image: null, title: "Ray Train" },
      { ...blankMeta, _id: "proj-tech-xgboost-neuralbudget", _type: "technology", image: null, title: "XGBoost" },
      { ...blankMeta, _id: "proj-tech-grafana-neuralbudget", _type: "technology", image: null, title: "Grafana" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-quant-pipeline",
    _type: "project",
    title: "Quant Research Pipeline",
    linkToBuild: "https://github.com/chetank03/quant-research-pipeline",
    image: null,
    summary:
      "Trading research pipeline from data ingestion to a daily paper trade, with the execution simulator in C++.",
    details:
      "It chooses between Ridge and gradient boosted models for each ticker using walk-forward validation. The simulator compares immediate, TWAP and VWAP fills under a cap on daily volume.",
    result:
      "Reports results only on held-out data, with 27 tests in CI.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-python-quant-pipeline", _type: "technology", image: null, title: "Python" },
      { ...blankMeta, _id: "proj-tech-cpp-quant-pipeline", _type: "technology", image: null, title: "C++" },
      { ...blankMeta, _id: "proj-tech-pybind11-quant-pipeline", _type: "technology", image: null, title: "pybind11" },
      { ...blankMeta, _id: "proj-tech-scikit-learn-quant-pipeline", _type: "technology", image: null, title: "scikit-learn" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-gla-dpo",
    _type: "project",
    title: "GLA-DPO Transformer",
    linkToBuild: "https://github.com/chetank03/gla-dpo-transformer",
    image: null,
    summary:
      "A 159M parameter language model written from scratch in PyTorch with a teammate. I built the architecture, pretraining and generation interface.",
    details:
      "The attention, RMSNorm and SwiGLU layers are written by hand, not taken from a library. The model is then aligned on preference data with a hand-written DPO objective.",
    result:
      "Memory stays constant during generation, where a standard transformer's cache keeps growing.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-pytorch-gla", _type: "technology", image: null, title: "PyTorch" },
      { ...blankMeta, _id: "proj-tech-gla", _type: "technology", image: null, title: "Gated Linear Attention" },
      { ...blankMeta, _id: "proj-tech-dpo", _type: "technology", image: null, title: "DPO" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-resnet",
    _type: "project",
    title: "ResNet on CIFAR-10 Under 5M Parameters",
    linkToBuild: "https://github.com/chetank03/resnet-cifar10-5m",
    image: null,
    summary:
      "Image classifiers tuned under a strict 5M parameter cap, across 33 experiments and 5 architectures.",
    details:
      "I tested ResNet, Wide ResNet and Shake-Shake models with distillation and more than ten augmentation schemes. Blur and zoom-out augmentation raised held-out accuracy by 3.2 and 2.8 points without hurting clean images.",
    result:
      "0.911 leaderboard accuracy, 3.7 points over baseline.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-pytorch-resnet", _type: "technology", image: null, title: "PyTorch" },
      { ...blankMeta, _id: "proj-tech-resnet-resnet", _type: "technology", image: null, title: "ResNet" },
      { ...blankMeta, _id: "proj-tech-distillation-resnet", _type: "technology", image: null, title: "Distillation" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-downshift",
    _type: "project",
    title: "DownShift",
    linkToBuild: "https://github.com/chaudharivaibhav12/DownShift",
    liveUrl: "https://down-shift-one.vercel.app",
    image: null,
    summary:
      "Turns a frontier model's answer into a tested skill that a cheaper model can reuse. In a team of two, I built the Svelte console.",
    details:
      "When the database schema changes, the system repairs its own skills. My console shows how each answer was produced, along with skill history, past runs and repairs.",
    result:
      "As a team, 30 of 30 held-out questions correct at $0.0031 each, against $0.00408 for the frontier model alone.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-svelte-downshift", _type: "technology", image: null, title: "Svelte" },
      { ...blankMeta, _id: "proj-tech-fastapi-downshift", _type: "technology", image: null, title: "FastAPI" },
      { ...blankMeta, _id: "proj-tech-mongodb-atlas-downshift", _type: "technology", image: null, title: "MongoDB Atlas" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-compilers",
    _type: "project",
    title: "Two Compilers: LLVM-IR and JVM Bytecode",
    linkToBuild: "https://github.com/chetank03/functional-language-compiler-llvm",
    image: null,
    summary:
      "Two Scala compilers: a functional language to LLVM-IR, and an imperative language to JVM bytecode.",
    details:
      "Each goes all the way from lexer to generated code. The lexing is based on regular expression derivatives, and the functional compiler goes through a continuation-passing step before LLVM-IR.",
    result:
      "Compiled programs include Mandelbrot and Towers of Hanoi.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-scala-compilers", _type: "technology", image: null, title: "Scala" },
      { ...blankMeta, _id: "proj-tech-llvm-compilers", _type: "technology", image: null, title: "LLVM-IR" },
      { ...blankMeta, _id: "proj-tech-jvm-compilers", _type: "technology", image: null, title: "JVM Bytecode" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-2d-code",
    _type: "project",
    title: "2D Code Detection and Decoding",
    linkToBuild: "",
    image: null,
    summary:
      "The YOLOv8 detection and decoding pipeline for QR and Data Matrix codes behind my C-TEL work.",
    details:
      "It handles harsh plant lighting and can resolve up to 100 codes in a single frame. I moved the model to ONNX Runtime and later put the pipeline behind an HTTP API.",
    result:
      "97% decode success across roughly 6.5M codes per day.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-cnn", _type: "technology", image: null, title: "YOLOv8" },
      { ...blankMeta, _id: "proj-tech-pytorch-cv", _type: "technology", image: null, title: "PyTorch" },
      { ...blankMeta, _id: "proj-tech-onnx-cv", _type: "technology", image: null, title: "ONNX Runtime" },
      { ...blankMeta, _id: "proj-tech-opencv", _type: "technology", image: null, title: "OpenCV" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-parkinsons",
    _type: "project",
    title: "Parkinson's Motion Monitor",
    linkToBuild: "https://github.com/chetank03/parkinsons-motion-monitor",
    image: null,
    summary:
      "Wrist-worn prototype in embedded C++ that detects tremor, dyskinesia and freezing of gait from motion data.",
    details:
      "It samples a motion sensor at 52 Hz and streams status to a companion device over Bluetooth. If the sensor has trouble, it samples more slowly instead of stalling. This is a prototype, not a clinical device.",
    result:
      "Runs a 256-point FFT on the device, and confirms over 3 windows to suppress false alerts.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-stm32-parkinsons", _type: "technology", image: null, title: "STM32 / mbed" },
      { ...blankMeta, _id: "proj-tech-cmsis-parkinsons", _type: "technology", image: null, title: "CMSIS-DSP FFT" },
      { ...blankMeta, _id: "proj-tech-ble-parkinsons", _type: "technology", image: null, title: "BLE GATT" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-iicci",
    _type: "project",
    title: "IICCI Trade Analytics",
    linkToBuild: "",
    liveUrl: "https://iicci.up.railway.app",
    image: null,
    summary:
      "India-Italy trade analytics platform with a Django REST backend and React dashboard.",
    details:
      "It breaks trade down by year, sector and product, imports spreadsheets, and has an admin approval workflow. The tests also guard against counting product rows and their totals twice.",
    result:
      "21 endpoints, with 24 tests covering the aggregation rules and admin access.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-django-iicci", _type: "technology", image: null, title: "Django REST" },
      { ...blankMeta, _id: "proj-tech-postgres-iicci", _type: "technology", image: null, title: "PostgreSQL" },
      { ...blankMeta, _id: "proj-tech-recharts-iicci", _type: "technology", image: null, title: "React + Recharts" },
    ],
  },
  {
    ...blankMeta,
    _id: "project-studio",
    _type: "project",
    title: "Studio (client site)",
    linkToBuild: "",
    liveUrl: "https://minnalgala.com",
    image: null,
    summary:
      "Client site for an art-installation studio, built in Next.js from a Figma design.",
    details:
      "I built the admin area behind it, covering the portfolio, listings, journal and enquiries, with a rich text editor for journal posts.",
    result:
      "The owner runs the portfolio, journal and enquiries without a developer.",
    technologies: [
      { ...blankMeta, _id: "proj-tech-next-studio", _type: "technology", image: null, title: "Next.js" },
      { ...blankMeta, _id: "proj-tech-supabase-studio", _type: "technology", image: null, title: "Supabase" },
      { ...blankMeta, _id: "proj-tech-framer-studio", _type: "technology", image: null, title: "Framer Motion" },
    ],
  },
];

export const education: Education[] = [
  {
    ...blankMeta,
    _id: "edu-nyu",
    _type: "education",
    school: "New York University",
    logoUrl: "/nyu-logo.png",
    degree: "Master of Science in Computer Engineering",
    location: "New York, USA",
    dateStarted: "2025-09-01",
    dateEnded: "2027-05-01",
    gpa: "3.815",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "MLOps",
      "Financial Computing in C++",
      "Real Time Embedded Systems",
    ],
  },
  {
    ...blankMeta,
    _id: "edu-kcl",
    _type: "education",
    school: "King's College London",
    logoUrl: "/kcl-logo.png",
    degree: "Bachelor of Science in Computer Science (Artificial Intelligence)",
    location: "London, UK",
    dateStarted: "2021-09-01",
    dateEnded: "2024-08-01",
    coursework: [
      "Data Structures",
      "Algorithms",
      "Operating Systems",
      "Databases",
      "Compilers",
      "Machine Learning",
    ],
  },
];
