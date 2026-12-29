import {
  PersonalInfo,
  EducationItem,
  SkillGroup,
  ProjectItem,
  CertificateItem,
} from '../types';
import smartcartWebsiteImg from '../assets/smartcart-website.png';

export const RESUME_URL =
  'https://drive.google.com/file/d/1laLcEl6Ah3eoiEouUYpwxdnXwejswJjQ/view?usp=sharing';

export const personalInfo: PersonalInfo = {
  name: 'Nidhi Kumari',
  firstName: 'Nidhi',
  lastName: 'Kumari',
  title: 'B.Tech Computer Science & Data Science Student',
  college: 'GL Bajaj Institute of Technology and Management',
  location: 'Greater Noida, Uttar Pradesh, India',
  year: '3rd Year',
  course: 'CSDS',
  courseFull: 'Computer Science & Data Science',
  expectedGraduation: 'Expected 2028',
  phoneDisplay: '+91 99558 62892',
  phoneHref: 'tel:+919955862892',
  email: 'nidhikumari62014@gmail.com',
  githubUrl: 'https://github.com/mitsu-007',
  githubDisplay: 'github.com/mitsu-007',
  linkedinUrl: 'https://www.linkedin.com/in/nidhi-kumari1512/',
  linkedinDisplay: 'linkedin.com/in/nidhi-kumari1512',
  resumeUrl: RESUME_URL,
  portraitUrl:
    'https://res.cloudinary.com/dkduejkuj/image/upload/v1798573669/Peachy_Portrait_with_Doodle_Accents_sirxwu.png',
  summary:
    "I build responsive web applications and practical AI/IoT projects using React, TypeScript, Python, and Firebase — focusing on clean interfaces, clear structure, and real-world usefulness.",
};

export const educationData: EducationItem[] = [
  {
    institution: 'GL Bajaj Institute of Technology and Management',
    location: 'Greater Noida',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Data Science',
    period: '3rd Year · Expected 2028',
    detail:
      'SGPA: 8.03 · Coursework includes Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and Operating Systems.',
  },
  {
    institution: 'Parwati Lakshmi Kanya H/S',
    location: 'Jhanjharpur',
    degree: 'Class XII (Senior Secondary)',
    field: 'Science',
    period: 'Class XII',
    detail: 'Score: 80%',
  },
  {
    institution: 'BYJHS Paharaj Asthan Khaira',
    location: 'India',
    degree: 'Class X (Secondary)',
    field: 'General Studies',
    period: 'Class X',
    detail: 'Score: 73.8%',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Used across coursework, problem solving, backend scripts, and frontend code.',
    items: ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'C'],
  },
  {
    id: 'web',
    label: 'Web Development',
    description: 'Tools for building responsive interfaces, client state, and API-backed web apps.',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    description: 'Day-to-day infrastructure, version control, and build tooling.',
    items: ['Firebase', 'Firestore', 'Git', 'GitHub', 'Vite'],
  },
  {
    id: 'core',
    label: 'Core Concepts',
    description: 'Computer science fundamentals studied in my B.Tech curriculum.',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Systems',
      'Operating Systems',
    ],
  },
  {
    id: 'working-style',
    label: 'Working Style',
    description: 'How I approach collaborative software and research projects.',
    items: ['Problem Solving', 'Communication', 'Quick Learner'],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'smartcart',
    title: 'SmartCart',
    subtitle: 'Grocery delivery web application',
    category: 'Web Application',
    description:
      'A grocery delivery web app covering product browsing, cart and checkout, saved addresses, and role-based workflows for customers, riders, and admins.',
    fullDescription:
      'I built SmartCart as a responsive grocery delivery web application backed by Firebase Authentication and real-time Firestore data. Customers can browse, search, filter by category, save items to a wishlist, manage addresses, and place orders, while rider and admin views handle delivery-zone checks and live order-status updates.',
    technologies: ['React', 'TypeScript', 'Firebase', 'Firestore', 'Express', 'Tailwind CSS'],
    keyFeatures: [
      'Product browsing, search, and category navigation',
      'Wishlist, cart, saved addresses, and checkout flow',
      'Firebase Authentication with real-time Firestore data sync',
      'Customer, rider, and admin role flows with delivery-zone and order-status handling',
    ],
    image: smartcartWebsiteImg,
    imageAlt:
      'SmartCart live website homepage screenshot showing the header, search bar, delivery availability notices, hero banner, and category section',
    imagePosition: 'top',
    imageLinkUrl: 'https://smartcartgola.in',
    imageLinkAriaLabel: 'Open SmartCart live website in a new tab',
    liveUrl: 'https://smartcartgola.in',
    githubUrl: 'https://github.com/mitsu-007/Smartcart',
  },
  {
    id: 'sama-derma',
    title: 'Sama-Derma',
    subtitle: 'DermaFair AI — Fairness-aware dermatology research prototype',
    category: 'AI Research Prototype',
    description:
      'An educational dermatology image-classification prototype examining fairness across Indian skin tones. Not a medical diagnostic tool.',
    fullDescription:
      'Sama-Derma (DermaFair AI) explores an 8-class dermatological image-classification model tailored for Indian skin tones, paired with a React frontend and FastAPI backend. Evaluated on 1,051 held-out test images, it reached 70.69% accuracy and 0.447 macro F1 with subgroup fairness analysis by skin-tone category.',
    note: 'Educational research prototype only — not intended for clinical diagnosis or medical decisions.',
    technologies: ['Python', 'PyTorch', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: [
      'Educational research prototype — not a diagnostic tool',
      'Evaluated on 1,051 held-out images (70.69% accuracy, 0.447 macro F1)',
      'Subgroup fairness analysis across skin-tone categories',
      'React and TypeScript frontend served with a FastAPI inference backend',
    ],
    image:
      'https://api.microlink.io/?url=https%3A%2F%2Fsama-derma.vercel.app%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800',
    imageAlt: 'Sama-Derma live website homepage screenshot showing the header and hero section',
    imagePosition: 'top',
    imageLinkUrl: 'https://sama-derma.vercel.app/',
    imageLinkAriaLabel: 'Open Sama-Derma live website in a new tab',
    liveUrl: 'https://sama-derma.vercel.app/',
    githubUrl: 'https://github.com/mitsu-007/Sama-Derma',
  },
  {
    id: 'smart-ai-glasses',
    title: 'Smart-AI-Glasses',
    subtitle: 'AI-powered assistive device for visually impaired users',
    category: 'Assistive AI & IoT',
    description:
      'Wearable glasses built around an ESP32-CAM module that stream frames to a FastAPI backend for object detection, face recognition, and spoken audio feedback.',
    fullDescription:
      'Smart-AI-Glasses pairs an ESP32-CAM (GC2145) camera module with a FastAPI backend running YOLO object detection and DeepFace face recognition. Detected objects and recognized faces are passed to a Flask-based speak service using the macOS "say" command so users receive audio descriptions of their surroundings and familiar faces.',
    technologies: ['Python', 'ESP32-CAM', 'YOLO', 'DeepFace', 'FastAPI', 'Flask', 'OpenCV'],
    keyFeatures: [
      'ESP32-CAM (GC2145) captures frames and sends them to a FastAPI backend',
      'YOLO object detection and DeepFace face recognition pipeline',
      'Flask-based speak service converting results to speech via the macOS "say" command',
      'Audio feedback designed to assist with surroundings awareness and person recognition',
    ],
    image:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1798562034/Screenshot_2026-12-29_214736_sshhjy.png',
    imageAlt:
      'Smart-AI-Glasses prototype with a mounted ESP32-CAM module, red wiring and LED indicator, and side battery pack',
    imagePosition: 'center',
    githubUrl: 'https://github.com/mitsu-007/Smart-Ai-Glasses',
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'cisco-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: 'July 14, 2026',
    category: 'AI / Technology',
    recipient: 'Nidhi Kumari',
    image:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1788356408/5a8d8cff-edf8-4765-b1c6-3a72ef400b2c.png',
    description:
      'Completed the Introduction to Modern AI course covering foundational AI concepts, image classification, machine translation, and large language models.',
    topics: [
      'Basic AI and machine learning concepts',
      'Object classification and image segmentation',
      'Machine translation',
      'Large Language Models (LLMs) and prompting',
      'LLM-enabled chatbots and multimodal prompting',
    ],
  },
  {
    id: 'cisco-intro-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'July 27, 2026',
    category: 'Cybersecurity',
    recipient: 'Nidhi Kumari',
    image:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1788762100/e0c498dd-ce1d-47c6-98fe-69cee90ed2a7.png',
    description:
      'Earned the student-level credential covering online safety, common cyber threats, personal protection practices, and organizational defense basics.',
    topics: [
      'Basics of online safety and cybersecurity impact',
      'Common cyber threats, attacks, and vulnerabilities',
      'Personal online protection practices',
      'Organizational security and defense operations',
    ],
  },
  {
    id: 'cisco-data-science-essentials',
    title: 'Data Science Essentials with Python',
    issuer: 'Cisco Networking Academy',
    date: 'August 31, 2026',
    category: 'Data Science',
    recipient: 'Nidhi Kumari',
    image:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354297/DataScienceEssentialswithPythonv120260831-20-pan745_page-0001_bt3kq8.jpg',
    description:
      'Completed hands-on coursework in Python data analysis, cleaning, exploratory data analysis, visualization, and statistical foundations.',
    topics: [
      'Python for data analysis',
      'Data cleaning, preprocessing, and transformation',
      'Exploratory Data Analysis (EDA)',
      'Data visualization with Matplotlib and Seaborn',
      'Statistical foundations and predictive concepts',
    ],
  },
  {
    id: 'cisco-os-basics',
    title: 'Operating System Basics',
    issuer: 'Cisco Networking Academy',
    date: 'August 27, 2026',
    category: 'Operating Systems',
    recipient: 'Nidhi Kumari',
    image:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354434/OperatingSystemsBasicsUpdate20260827-20-79m16t_page-0001_fm08tw.jpg',
    description:
      'Completed foundational study of operating system architecture, process and memory management, file systems, access control, and command-line utilities.',
    topics: [
      'Operating system architecture and core functions',
      'Process and memory management principles',
      'File systems and storage management',
      'User management and access control security',
      'Basic command-line operations and utilities',
    ],
    verificationUrl:
      'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354413/2677d205-6957-44cf-9737-293bf4ea582f_dnqilp.jpg',
  },
];
