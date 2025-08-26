
import type { Project, Bio } from '@/lib/types';

export const bioContent: Bio = {
  name: "Likhith Reddy Avileli",
  tagline: "Undergraduate Student in Information Systems",
  paragraph: "I am an undergraduate student pursuing Information Systems with a keen interest in SAP modules, networking concepts, and software development. I enjoy exploring full-stack development, database management, and systems design. Recently, I've been diving deep into the world of AI, particularly working with Large Language Models, custom model creation, and data manipulation in Python. I'm passionate about leveraging technology to solve real-world problems and continuously expanding my skillset.",
  skills: [
    "SAP Material Management",
    "SAP Sales and Distribution",
    "SAP Production Planning",
    "SAP Financial Accounting",
    "Wireshark",
    "Email Tracing",
    "Computer Networking",
    "Python",
    "Java",
    "JavaFX",
    "Full-Stack Development (Vanilla JS)",
    "Node.js",
    "React",
    "DBMS (SQLite)",
    "Systems Analysis and Design",
    "Artificial Intelligence",
    "Data Manipulation (Python)",
    "Local LLMs (Ollama, Hugging Face)",
    "Custom LLM Model Creation",
    "Retrieval Augmented Generation (RAG)"
  ],
  avatarUrl: "https://placehold.co/128x128.png",
  dataAiHintAvatar: "professional student",
  linkedinUrl: "https://www.linkedin.com/in/likhithavileli/",
  githubUrl: "https://github.com/Likhith083", 
};

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'Bookstore Management System',
    description: 'A comprehensive JavaFX application for managing bookstore inventory, sales, and customer data. Features include real-time inventory tracking, sales reporting, customer management, and automated reorder notifications. Built with robust database interactions using SQLite and a user-friendly interface.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'bookstore software',
    tags: ['Systems Analysis and Design', 'JavaFX', 'SQLite', 'DBMS', 'Java'],
    link: 'https://github.com/Likhith083/bookstore-management', // Update with actual link
  },
  {
    id: '2',
    title: 'Wedding Event Management System',
    description: 'A Python-based application to streamline wedding planning, managing guest lists, vendors, and schedules. Includes features like budget tracking, vendor management, guest RSVP system, and timeline management. Designed for efficient event organization and coordination.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'event planning',
    tags: ['Systems Analysis and Design', 'Python', 'SQLite', 'DBMS', 'Event Management'],
    link: 'https://github.com/Likhith083/wedding-management', // Update with actual link
  },
  {
    id: '3',
    title: 'AI & LLM Exploration Project',
    description: 'Comprehensive exploration of Large Language Models, including local deployment with Ollama/Hugging Face, custom model creation, and foundational work with Retrieval Augmented Generation (RAG). Developed custom prompts, fine-tuned models, and implemented RAG systems for enhanced AI interactions.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'artificial intelligence',
    tags: ['AI', 'LLM', 'Python', 'Ollama', 'Hugging Face', 'RAG', 'Machine Learning'],
    link: 'https://github.com/Likhith083/ai-llm-exploration', // Update with actual link
  },
  {
    id: '4',
    title: 'Personal Portfolio Website',
    description: 'This modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features include dynamic animations, parallax effects, AI-driven animation adjustments, and optimized for performance and SEO. Deployed on GitHub Pages with automatic CI/CD.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'personal website',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'GitHub Pages', 'CI/CD'],
    link: 'https://github.com/Likhith083/portfolio',
  },
  {
    id: '5',
    title: 'Network Analysis with Wireshark',
    description: 'Comprehensive network analysis project using Wireshark for packet capture and analysis. Includes email tracing, network protocol analysis, security assessment, and performance monitoring. Developed custom filters and analysis scripts for network troubleshooting.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'network analysis',
    tags: ['Wireshark', 'Network Analysis', 'Email Tracing', 'Network Security', 'Protocol Analysis'],
    link: 'https://github.com/Likhith083/network-analysis', // Update with actual link
  },
  {
    id: '6',
    title: 'SAP Module Integration Study',
    description: 'In-depth study and practical implementation of SAP modules including Material Management, Sales and Distribution, Production Planning, and Financial Accounting. Developed custom reports, workflow automation, and integration solutions for enterprise resource planning.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'SAP modules',
    tags: ['SAP MM', 'SAP SD', 'SAP PP', 'SAP FI', 'ERP', 'Business Process'],
    link: 'https://github.com/Likhith083/sap-modules', // Update with actual link
  },
];

