export const PROJECTS = [
  {
    id: 'ai-rail',
    title: 'AI-RAIL – AI-Powered Railway Traffic Optimization System',
    shortTitle: 'AI-RAIL',
    status: 'Completed',
    statusTone: 'completed',
    category: 'Optimization & Interactive Analytics',
    description:
      'An intelligent railway traffic conflict detection and schedule optimization system designed to identify platform conflicts and improve railway scheduling efficiency.',
    problemStatement:
      'High-density railway corridors face overlapping platform occupancy windows that create cascading delays and operational bottlenecks across train schedules.',
    technologies: ['Python', 'Streamlit', 'Schedule Analysis', 'Rule-Based Optimization'],
    keyFeatures: [
      'Railway network and train schedule analysis',
      'Automated platform conflict detection',
      'Rule-based scheduling optimization engine',
      'Dynamic platform reassignment across stations',
      'Departure schedule adjustments to resolve overlaps',
      'Interactive railway analytics dashboard built with Streamlit',
    ],
    architecture: [
      'Schedule Dataset Ingestion (11,113 trains)',
      'Platform Overlap & Conflict Detection Engine',
      'Rule-Based Reassignment & Departure Optimizer',
      'Streamlit Interactive Analytics Dashboard',
    ],
    verifiedMetrics: [
      { label: 'Trains Analyzed', value: '11,113' },
      { label: 'Initial Conflicts', value: '11,189' },
      { label: 'Post-Optimization Conflicts', value: '7,933' },
      { label: 'Conflict Reduction', value: '~29.1%' },
      { label: 'Departures Adjusted', value: '1,146' },
      { label: 'Platform Reassignments', value: '7,405' },
    ],
    githubUrl: 'https://github.com/dhanush161206/AI-RAIL-2026',
    demoNote: 'Runs locally via Streamlit (`streamlit run app.py`)',
    demoUrl: null,
  },
  {
    id: 'cybersentinel-ai',
    title: 'CyberSentinel-AI – Adaptive Multimodal Cyber Intelligence',
    shortTitle: 'CyberSentinel-AI',
    status: 'In Progress',
    statusTone: 'in-progress',
    category: 'Cybersecurity & Machine Learning (Active Development)',
    description:
      'An intelligent cybersecurity framework under development for cyber threat identification using machine learning, deep learning, and computer vision concepts.',
    problemStatement:
      'Modern network intrusion traffic requires structured preprocessing and adaptive modeling pipelines capable of handling multi-class flow records at scale.',
    technologies: ['Python', 'CIC-IDS2017', 'Parquet', 'VS Code', 'Google Colab'],
    keyFeatures: [
      'Structured ingestion of the CIC-IDS2017 cybersecurity benchmark dataset',
      'Eight Parquet dataset files currently organized for experimentation',
      'Python-based modular development across VS Code and Google Colab',
      'Machine learning and deep learning model pipelines currently under development',
    ],
    architecture: [
      'CIC-IDS2017 Raw Dataset',
      '8 Organized Parquet Files',
      'Python Preprocessing Pipeline (VS Code / Colab)',
      'ML / DL Threat Modeling (Under Development)',
    ],
    verifiedMetrics: null,
    scopeNotice:
      'Active development: Model training, evaluation metrics, explainable AI, visual classification, and monitoring dashboard features are not yet completed.',
    githubUrl: null,
    githubFallbackUrl: 'https://github.com/dhanush161206',
    demoNote: 'Repository & live demo pending completion',
    demoUrl: null,
  },
  {
    id: 'image-tagging-ai',
    title: 'Image Tagging Using AI Classification',
    shortTitle: 'Image Tagging AI',
    status: 'Exploratory / In Progress',
    statusTone: 'exploratory',
    category: 'Computer Vision & Image Classification',
    description:
      'An AI-powered image classification and automated tagging exploration aimed at assigning semantic category labels to visual inputs.',
    problemStatement:
      'Organizing and indexing visual media manually does not scale; automated classification provides consistent metadata tagging for downstream search and retrieval.',
    technologies: ['Python', 'Image Classification', 'Image Processing', 'Computer Vision'],
    keyFeatures: [
      'Explores image preprocessing and feature extraction workflows',
      'Focuses on multi-label / category prediction for automated tagging',
      'Designed as an applied computer vision learning and prototyping initiative',
    ],
    architecture: [
      'Input Image Preprocessing',
      'Classification Model Inference',
      'Predicted Category & Tag Output',
    ],
    verifiedMetrics: null,
    scopeNotice:
      'Implementation details, dataset benchmarks, and repository links are currently pending documentation and not fabricated here.',
    githubUrl: null,
    githubFallbackUrl: 'https://github.com/dhanush161206',
    demoNote: 'Details & repository pending publication',
    demoUrl: null,
  },
];

export const GITHUB_REPOS = [
  {
    name: 'AI-RAIL-2026',
    description:
      'AI-powered railway traffic conflict detection and rule-based schedule optimization dashboard built with Python and Streamlit (11,113 trains analyzed, ~29.1% conflict reduction).',
    technologies: ['Python', 'Streamlit', 'Optimization'],
    url: 'https://github.com/dhanush161206/AI-RAIL-2026',
    status: 'Public Repository',
  },
  {
    name: 'CyberSentinel-AI',
    description:
      'Adaptive multimodal cyber intelligence framework using the CIC-IDS2017 dataset (8 Parquet files organized; ML/DL modeling currently in development).',
    technologies: ['Python', 'Parquet', 'CIC-IDS2017'],
    url: null,
    status: 'In Progress — Repo Link Pending',
  },
  {
    name: 'Image-Tagging-AI-Classification',
    description:
      'AI-powered image classification and tagging exploration applying computer vision and image processing fundamentals.',
    technologies: ['Python', 'Computer Vision', 'Image Classification'],
    url: null,
    status: 'Exploratory — Repo Link Pending',
  },
];
