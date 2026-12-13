import profilePhoto from '../assets/profile.jpg';

export const PROFILE = {
  name: 'Dhanush P.',
  initials: 'DP',
  title: 'AI/ML Engineer',
  identityLine: 'AI/ML Engineer | Machine Learning Developer',
  animatedRoles: [
    'Machine Learning Developer',
    'Deep Learning Enthusiast',
    'AI Engineer',
    'Computer Vision Developer',
  ],
  heroIntro:
    'Building intelligent solutions through Machine Learning, Deep Learning and Artificial Intelligence.',
  summary:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about developing intelligent systems and solving real-world problems through Machine Learning, Deep Learning, Computer Vision and emerging AI technologies. I enjoy transforming technical concepts into practical applications and continuously developing my engineering skills.',
  careerInterests: [
    'Machine Learning Engineering',
    'Deep Learning',
    'Artificial Intelligence',
    'Computer Vision',
    'Generative AI',
    'Data Science',
    'AI-powered Software Development',
  ],
  education: [
    {
      degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
      institution: 'VSB College of Engineering Technical Campus, Coimbatore',
      period: '2024–2028',
      status: 'Currently pursuing undergraduate studies',
      highlights: [
        'Specialization in Artificial Intelligence & Machine Learning',
        'Focused on practical ML systems, data pipelines, and applied software engineering',
      ],
    },
  ],
  experiences: [
    {
      organization: 'Zequin Technology',
      role: 'Machine Learning Intern',
      type: 'Internship',
      period: 'Verified Internship (Dates pending update)',
      summary:
        'Completed a Machine Learning Internship applying foundational machine learning workflows and Python-based problem solving in an industry training setting.',
      verifiedHighlights: [
        'Applied Python and machine learning fundamentals to practical engineering exercises',
        'Earned the Zequin Technology Machine Learning Internship Certificate upon completion',
      ],
      technologies: ['Python', 'Machine Learning', 'Scikit-learn'],
    },
    {
      organization: 'Cognifys Technology',
      role: 'Data Engineering Experience / Project',
      type: 'Project Experience',
      period: 'Verified Experience (Dates pending update)',
      summary:
        'Gained hands-on exposure to data engineering concepts, structured dataset handling, and foundational data preparation workflows.',
      verifiedHighlights: [
        'Worked on structured data engineering tasks and dataset organization workflows',
        'Reinforced SQL and Python data handling skills for downstream analytics and ML readiness',
      ],
      technologies: ['Data Engineering', 'Python', 'SQL'],
    },
  ],
  certifications: [
    {
      title: '5-Day AI Agents Intensive Course',
      issuer: 'Google & Kaggle',
      status: 'Completed',
      dateLabel: 'Completion date not specified',
      credentialNote: 'Certificate link / image pending upload',
      description:
        'Intensive program covering AI agent architectures, tool-augmented reasoning, and practical agentic system concepts.',
    },
    {
      title: 'Machine Learning Internship Certificate',
      issuer: 'Zequin Technology',
      status: 'Completed',
      dateLabel: 'Completion date not specified',
      credentialNote: 'Certificate link / image pending upload',
      description:
        'Awarded upon completing the Machine Learning Internship program at Zequin Technology.',
    },
  ],
  links: {
    github: 'https://github.com/dhanush161206',
    githubHandle: 'dhanush161206',
    linkedinUrl: 'https://www.linkedin.com/in/dhanush-p16',
    linkedinPlaceholder: 'https://www.linkedin.com/in/dhanush-p16',
    email: 'dhanushparamesh16@gmail.com',
    emailPlaceholder: 'dhanushparamesh16@gmail.com',
    // Drop your PDF into public/Dhanush_P_Resume.pdf to enable direct file download
    resumePdfPath: null,
  },
  profileImageUrl: profilePhoto,
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
