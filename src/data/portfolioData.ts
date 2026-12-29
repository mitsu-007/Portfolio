import { PersonalInfo, EducationItem, PersonalStrength, SkillItem, ProjectItem, CertificateItem } from '../types';
import smartcartWebsiteImg from '../assets/smartcart-website.png';

export const personalInfo: PersonalInfo = {
  name: 'NIDHI KUMARI',
  firstName: 'NIDHI',
  lastName: 'KUMARI',
  title: 'Computer Science & Data Science Student',
  college: 'GL Bajaj Institute of Technology and Management',
  location: 'Greater Noida, Uttar Pradesh, India',
  year: '3rd Year',
  course: 'CSDS',
  courseFull: 'Computer Science & Data Science',
  phone: '9955862892',
  email: 'nidhikumari62014@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nidhi-kumari1512/',
  linkedinDisplay: 'linkedin.com/in/nidhi-kumari1512',
  tagline: 'Passionate about web development, problem solving, and building practical digital experiences.',
  bio: "Hi, I'm Nidhi Kumari, a 3rd-year Computer Science & Data Science student at GL Bajaj Institute of Technology and Management, Greater Noida. I enjoy creating web experiences, solving problems, and learning new technologies.",
};

export const educationData: EducationItem[] = [
  {
    institution: 'GL Bajaj Institute of Technology and Management',
    location: 'Greater Noida',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Data Science (CSDS)',
    year: '3rd Year (Current)',
    status: 'In Progress',
    highlights: [
      'Focusing on Data Structures & Algorithms, Object-Oriented Programming in Java, Database Systems, and Web Technologies.',
      'Active participant in technical workshops, coding practice sessions, and college hackathons.',
      'Building practical full-stack and frontend web applications to solve real-world problems.',
    ],
  },
  {
    institution: 'Senior Secondary Education (Class XII)',
    location: 'India',
    degree: 'Higher Secondary School Certificate',
    field: 'Science (Physics, Chemistry, Mathematics)',
    year: 'Completed',
    status: 'Completed',
    highlights: [
      'Developed strong foundation in Mathematics, Logical Reasoning, and Analytical Thinking.',
    ],
  },
];

export const strengthsData: PersonalStrength[] = [
  {
    id: 'communication',
    title: 'Communication',
    description: 'Adept at expressing complex technical ideas clearly, collaborating with teams during project sprints, and presenting solutions effectively.',
    iconName: 'MessageSquare',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Analytical mindset with a structured approach to debugging, optimizing code logic, and breaking down complex requirements into clean modules.',
    iconName: 'Brain',
  },
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    description: 'Eager to adopt new frameworks, libraries, and tools rapidly, constantly adapting to modern software engineering practices.',
    iconName: 'Zap',
  },
];

export const skillsData: SkillItem[] = [
  // Web Development
  {
    name: 'HTML',
    level: 'Advanced',
    category: 'web',
    icon: 'Code2',
    description: 'Semantic markup, accessibility standards, structured document hierarchy.',
    popular: true,
  },
  {
    name: 'CSS',
    level: 'Advanced',
    category: 'web',
    icon: 'Palette',
    description: 'Responsive layouts, Flexbox, Grid, custom styling, animations.',
    popular: true,
  },
  {
    name: 'JavaScript',
    level: 'Intermediate',
    category: 'web',
    icon: 'FileCode2',
    description: 'ES6+ syntax, async/await, DOM manipulation, functional programming patterns.',
    popular: true,
  },
  {
    name: 'React',
    level: 'Intermediate',
    category: 'web',
    icon: 'Atom',
    description: 'Component architecture, custom hooks, state management, SPA routing.',
    popular: true,
  },
  {
    name: 'TypeScript',
    level: 'Intermediate',
    category: 'web',
    icon: 'FileCheck2',
    description: 'Static typing, interfaces, generics, type-safe React applications.',
    popular: true,
  },
  {
    name: 'Node.js',
    level: 'Intermediate',
    category: 'web',
    icon: 'Server',
    description: 'Server side fundamentals, REST APIs, middleware integration.',
  },

  // Programming Languages
  {
    name: 'C',
    level: 'Intermediate',
    category: 'programming',
    icon: 'Terminal',
    description: 'Core memory management, pointers, fundamental computer science concepts.',
  },
  {
    name: 'C++',
    level: 'Intermediate',
    category: 'programming',
    icon: 'Cpu',
    description: 'Object-oriented programming, STL containers, competitive problem solving.',
    popular: true,
  },
  {
    name: 'Python',
    level: 'Intermediate',
    category: 'programming',
    icon: 'Binary',
    description: 'Data analysis scripting, OOP, data science foundational modules.',
    popular: true,
  },
  {
    name: 'Java',
    level: 'Intermediate',
    category: 'programming',
    icon: 'Coffee',
    description: 'Object-oriented design principles, Java collections, robust application building.',
    popular: true,
  },

  // Core Concepts
  {
    name: 'Object-Oriented Programming (Java)',
    level: 'Advanced',
    category: 'core',
    icon: 'Layers',
    description: 'Encapsulation, Inheritance, Polymorphism, Abstraction, Design Patterns.',
    popular: true,
  },
  {
    name: 'Problem Solving',
    level: 'Advanced',
    category: 'core',
    icon: 'Compass',
    description: 'Algorithm design, data structures selection, step-by-step problem decomposition.',
    popular: true,
  },

  // Soft Skills
  {
    name: 'Communication',
    level: 'Advanced',
    category: 'soft',
    icon: 'MessageCircle',
    description: 'Effective team coordination, technical writing, concise documentation.',
  },
  {
    name: 'Problem Solving',
    level: 'Advanced',
    category: 'soft',
    icon: 'Lightbulb',
    description: 'Root cause analysis, creative thinking under pressure, iterative optimization.',
  },
  {
    name: 'Quick Learner',
    level: 'Advanced',
    category: 'soft',
    icon: 'TrendingUp',
    description: 'Rapid tech stack adoption, self-motivated research, enthusiasm for new tools.',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'smartcart',
    title: 'SmartCart',
    subtitle: 'Grocery Delivery Web Application',
    category: 'Web Application',
    description:
      'A full-stack grocery delivery web application with customer, rider, and admin role flows powered by Firebase Authentication and real-time Firestore data.',
    fullDescription:
      'SmartCart is a grocery delivery web application supporting the complete ordering and fulfillment lifecycle. Customers can browse products, search and filter by category, manage wishlists, carts, saved addresses, and checkout, while dedicated rider and admin role flows handle delivery zones and real-time order-status updates.',
    technologies: ['React', 'TypeScript', 'Firebase', 'Firestore', 'Express', 'Tailwind CSS'],
    keyFeatures: [
      'Product browsing, search, and categories',
      'Wishlist, cart, and checkout flow',
      'Saved addresses and order management',
      'Firebase Authentication and Firestore real-time data',
      'Customer, rider, and admin role flows with delivery-zone and order-status handling',
    ],
    image: smartcartWebsiteImg,
    imageAlt: 'SmartCart live website homepage screenshot showing the header, search bar, delivery banners, hero section, and category area',
    imagePosition: 'top',
    imageLinkUrl: 'https://smartcartgola.in',
    imageLinkAriaLabel: 'Open SmartCart live website in a new tab',
    imagePlaceholderText: 'Grocery Delivery & Role-Based Order Platform',
    bgGradient: 'from-slate-900 via-teal-950 to-slate-950',
    liveUrl: 'https://smartcartgola.in',
    githubUrl: 'https://github.com/mitsu-007/Smartcart',
  },
  {
    id: 'sama-derma',
    title: 'Sama-Derma',
    subtitle: 'DermaFair AI — Educational Research Prototype',
    category: 'AI Research Prototype',
    description:
      'A fairness-aware dermatology image-classification research prototype for Indian skin tones. This is an educational research prototype, not a diagnostic tool.',
    fullDescription:
      'Sama-Derma (DermaFair AI) explores fairness-aware dermatology image classification across Indian skin tones. It is strictly an educational research prototype and is not intended as a medical diagnostic tool. The model was evaluated on 1,051 held-out images, achieving 70.69% accuracy and 0.447 macro F1 alongside subgroup fairness analysis.',
    technologies: ['Python', 'PyTorch', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: [
      'Educational research prototype only — not a diagnostic tool',
      'Evaluated on 1,051 held-out images with 70.69% accuracy',
      '0.447 macro F1 score across dermatology classes',
      'Subgroup fairness analysis for Indian skin tones',
    ],
    image: 'https://api.microlink.io/?url=https%3A%2F%2Fsama-derma.vercel.app%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800',
    imageAlt: 'SamaDerma live website homepage screenshot showing the header and hero section',
    imagePosition: 'top',
    imageLinkUrl: 'https://sama-derma.vercel.app/',
    imageLinkAriaLabel: 'Open Sama-Derma live website in a new tab',
    imagePlaceholderText: 'Fairness-Aware Dermatology AI Research',
    bgGradient: 'from-teal-950 via-slate-900 to-slate-950',
    githubUrl: 'https://github.com/mitsu-007/Sama-Derma',
  },
  {
    id: 'smart-ai-glasses',
    title: 'Smart-Ai-Glasses',
    subtitle: 'Smart Blind Glasses — AI-Powered Assistive Device',
    category: 'Assistive AI & IoT',
    description:
      'An AI-powered assistive device for visually impaired users using an ESP32-CAM (GC2145) module, FastAPI backend with YOLO object detection and DeepFace face recognition, and audio feedback via a Flask-based speak model.',
    fullDescription:
      'Smart-Ai-Glasses (Smart Blind Glasses) is an AI-powered assistive device designed for visually impaired users. An ESP32-CAM (GC2145) camera module captures images and sends them to a FastAPI backend running YOLO object detection and DeepFace face recognition. Detected objects and recognized faces are converted to speech through a Flask-based speak model using the macOS "say" command, enabling users to navigate their surroundings and recognize people through audio feedback.',
    technologies: ['Python', 'ESP32-CAM', 'YOLO', 'DeepFace', 'FastAPI', 'Flask', 'OpenCV'],
    keyFeatures: [
      'ESP32-CAM (GC2145) captures and sends images to a FastAPI backend',
      'YOLO object detection and DeepFace face recognition',
      'Flask-based speak model converts detections to speech using the macOS "say" command',
      'Audio feedback for navigating surroundings and recognizing people',
    ],
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1798562034/Screenshot_2026-12-29_214736_sshhjy.png',
    imageAlt: 'Smart-Ai-Glasses ESP32-CAM assistive smart glasses prototype with red wiring, LED indicator, and side battery pack',
    imagePosition: 'center',
    imagePlaceholderText: 'Smart Blind Glasses • Vision-to-Audio Assistive AI',
    bgGradient: 'from-slate-950 via-teal-950 to-slate-900',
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
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788356408/5a8d8cff-edf8-4765-b1c6-3a72ef400b2c.png',
    description: 'Successfully completed the Introduction to Modern AI course from Cisco Networking Academy, mastering fundamental AI principles, LLMs, and intelligent dialogue systems.',
    topics: [
      'Basic AI and Machine Learning concepts',
      'Object classification and image segmentation',
      'Machine translation',
      'Large Language Models (LLMs)',
      'Prompting LLMs',
      'LLM-enabled chatbots',
      'Two-way chatbot dialogue',
      'Collaboration between chatbots',
      'LLM tools',
      'Multimodal prompting'
    ],
    verificationUrl: '#',
  },
  {
    id: 'cisco-intro-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'July 27, 2026',
    category: 'Cybersecurity',
    recipient: 'Nidhi Kumari',
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788762100/e0c498dd-ce1d-47c6-98fe-69cee90ed2a7.png',
    description: 'Achieved student level credential for completing the Introduction to Cybersecurity course from Cisco Networking Academy, demonstrating proficiency in online safety, threat mitigation, and organizational defense strategies.',
    topics: [
      'Basics of online safety & cybersecurity impact',
      'Common cyber threats, attacks, & vulnerabilities',
      'Personal online protection practices',
      'Organizational security & defense operations',
      'Cybersecurity career pathways & resources'
    ],
    verificationUrl: '#',
  },
  {
    id: 'cisco-data-science-essentials',
    title: 'Data Science Essentials with Python',
    issuer: 'Cisco Networking Academy',
    date: 'August 31, 2026',
    category: 'Data Science',
    recipient: 'Nidhi Kumari',
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354297/DataScienceEssentialswithPythonv120260831-20-pan745_page-0001_bt3kq8.jpg',
    description: 'Achieved course completion credential for Data Science Essentials with Python from Cisco Networking Academy, demonstrating proficiency in data analysis, visualization, statistical modeling, and data-driven problem solving.',
    topics: [
      'Python for Data Analysis & Analytics',
      'Data Cleaning, Preprocessing & Transformation',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization with Matplotlib & Seaborn',
      'Statistical Foundations & Predictive Concepts'
    ],
    verificationUrl: '#',
  },
  {
    id: 'cisco-os-basics',
    title: 'Operating System Basics',
    issuer: 'Cisco Networking Academy',
    date: 'August 27, 2026',
    category: 'Operating Systems',
    recipient: 'Nidhi Kumari',
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354434/OperatingSystemsBasicsUpdate20260827-20-79m16t_page-0001_fm08tw.jpg',
    description: 'Achieved student level credential for completing the Operating System Basics course from Cisco Networking Academy, demonstrating core knowledge of operating system architectures, process management, filesystem operations, and system security.',
    topics: [
      'Operating System Architecture & Core Functions',
      'Process & Memory Management Principles',
      'File Systems & Storage Management',
      'User Management & Access Control Security',
      'Basic Command Line Operations & Utilities'
    ],
    verificationUrl: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788354413/2677d205-6957-44cf-9737-293bf4ea582f_dnqilp.jpg',
  },
  {
    id: 'gfg-career-boost',
    title: 'Career Boost Workshop',
    issuer: 'GeeksforGeeks Classroom Program',
    date: '2026',
    category: 'Workshop',
    recipient: 'Nidhi Kumari',
    image: 'https://res.cloudinary.com/dkduejkuj/image/upload/v1788356408/5a8d8cff-edf8-4765-b1c6-3a72ef400b2c.png',
    description: 'Successfully completed the Career Boost Workshop conducted through the GeeksforGeeks Classroom Program.',
    topics: [
      'Technical Interview Preparation',
      'Data Structures Practice',
      'Resume & Portfolio Optimization',
      'Industry Development Standards'
    ],
    verificationUrl: '#',
  },
];

