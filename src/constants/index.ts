import {
  FaPython,
  FaReact,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaLinux,
  FaDatabase,
} from 'react-icons/fa'
import {
  SiLangchain,
  SiPytorch,
  SiFastapi,
  SiKubernetes,
  SiOpenai,
  SiPandas,
  SiNumpy,
  SiJenkins,
  SiCplusplus,
} from 'react-icons/si'

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'skills', title: 'Skills' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'education', title: 'Education' },
  { id: 'contact', title: 'Contact' },
]

export const personalInfo = {
  name: 'Samanyu Singh',
  role: 'AI & Backend Engineer',
  taglines: [
    'Building AI Infrastructure',
    'Crafting Scalable Backends',
    'RAG Systems Architect',
    'Cloud Solutions Engineer',
  ],
  email: 'samanyu005@gmail.com',
  phone: '+91 99155 77160',
  location: 'Noida, India',
  linkedin: 'https://linkedin.com/in/samanyu-singh-065399251',
  github: 'https://github.com/samanyu',
  summary:
    'Computer Science undergraduate focused on building production-grade AI infrastructure and scalable Python backends. Experienced in developing Retrieval-Augmented Generation (RAG) systems, LangChain orchestration, and containerized microservices using Docker and Kubernetes. Proficient in optimizing data pipelines and cloud architectures on AWS to deliver reliable, high-performance engineering solutions.',
}

export const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', icon: FaPython, level: 95 },
      { name: 'SQL', icon: FaDatabase, level: 85 },
      { name: 'C++', icon: SiCplusplus, level: 75 },
    ],
  },
  {
    title: 'AI & LLM Orchestration',
    skills: [
      { name: 'LangChain', icon: SiLangchain, level: 90 },
      { name: 'OpenAI APIs', icon: SiOpenai, level: 90 },
      { name: 'RAG Systems', icon: null, level: 92 },
      { name: 'Prompt Engineering', icon: null, level: 88 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'FastAPI', icon: SiFastapi, level: 90 },
      { name: 'PyTorch', icon: SiPytorch, level: 80 },
      { name: 'Pandas', icon: SiPandas, level: 88 },
      { name: 'NumPy', icon: SiNumpy, level: 85 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: FaAws, level: 85 },
      { name: 'Docker', icon: FaDocker, level: 88 },
      { name: 'Kubernetes', icon: SiKubernetes, level: 78 },
      { name: 'Jenkins', icon: SiJenkins, level: 75 },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, level: 90 },
      { name: 'Linux', icon: FaLinux, level: 82 },
    ],
  },
]

export const experiences = [
  {
    title: 'Data Analyst',
    company: 'Edulyt',
    location: 'Noida, India',
    date: 'May 2025 - July 2025',
    points: [
      'Developed clean, modular Python scripts and optimized SQL queries to manage over 5,000 student records.',
      'Automated data cleaning and preprocessing pipelines, improving data reliability for user engagement analytics.',
      'Designed Tableau dashboards to visualize student communication patterns, contributing to a 15% increase in active user engagement.',
    ],
    color: '#915EFF',
  },
  {
    title: 'Researcher, Pathology Integration',
    company: 'Open Health Systems Laboratory (OHSL)',
    location: 'Noida, India',
    date: 'May 2025 - July 2025',
    points: [
      'Architected containerized ETL pipelines to integrate complex pathology and radiology datasets including HL7 and DICOM standards.',
      'Optimized cloud database schemas on AWS, increasing data availability by 25% for research teams.',
      'Collaborated with cross-functional teams to document system architectures and data protocols for AI-driven health solutions.',
    ],
    color: '#00CEF7',
  },
]

export const projects = [
  {
    name: 'Legal Ease',
    description: 'RAG-based Legal Analysis Chatbot',
    longDescription:
      'A modular RAG framework using LangChain and FastAPI to automate the ingestion and analysis of legal documents with advanced semantic search capabilities.',
    tags: ['LangChain', 'FastAPI', 'RAG', 'Vector DB', 'Python'],
    highlights: [
      'Architected a modular RAG framework processing 10,000+ legal documents',
      'Optimized semantic indexing increasing retrieval accuracy by 35%',
      'Engineered production-grade backend maintaining 95% user satisfaction',
    ],
    image: '/projects/legal-ease.png',
    github: '#',
    demo: '#',
    color: '#915EFF',
  },
  {
    name: 'Text Classification System',
    description: 'Large-scale Sentiment Analysis',
    longDescription:
      'A high-performance sentiment analysis system using NLP and supervised learning techniques for processing large text datasets.',
    tags: ['NLP', 'Scikit-learn', 'TF-IDF', 'Machine Learning', 'Python'],
    highlights: [
      'Designed system processing 10,000+ text samples',
      'Achieved 90.2% accuracy using TF-IDF and N-gram models',
      'Implemented robust feature engineering and model validation',
    ],
    image: '/projects/text-classification.png',
    github: '#',
    demo: '#',
    color: '#00CEF7',
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Amity University',
    location: 'Noida',
    date: '2022 - 2026',
    grade: 'CGPA: 7.82/10.0',
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'Presidium School',
    location: 'Indirapuram',
    date: '2022',
    grade: 'Percentage: 86.5%',
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'Presidium School',
    location: 'Indirapuram',
    date: '2020',
    grade: 'Percentage: 85.4%',
  },
]

export const certifications = [
  'AWS Certified Cloud Practitioner',
  'AWS Machine Learning with Cloud',
  'Software Conceptual Design',
  'Oracle Certified Cloud Foundation Associate',
]
