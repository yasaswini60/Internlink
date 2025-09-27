import React from 'react';
// IMPORT FIX: Added Cpu and Cloud icons for the new roadmaps
import { Target, Code, Database, Globe, Shield, User, Users, BookOpen, Cpu, Cloud } from 'lucide-react';

export const topics = [
  {
    id: "goal",
    title: "Career Goals & Planning",
    icon: <Target className="w-5 h-5" />,
    content: [
      "Define clear short-term and long-term career objectives",
      "Research industry trends and emerging technologies",
      "Identify your strengths and areas for improvement",
      "Create a timeline with measurable milestones"
    ],
    tips: [
      "Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)",
      "Network with professionals in your target field",
      "Stay updated with industry news and developments",
      "Consider both technical and soft skill development"
    ]
  },
  {
    id: "roadmap",
    title: "Technology Roadmaps",
    icon: <Code className="w-5 h-5" />,
    subtopics: [
      {
        title: "MERN Stack Development",
        icon: <Globe className="w-4 h-4" />,
        level: "Beginner to Advanced",
        duration: "4-6 months",
        content: [
          "HTML5 semantic elements and accessibility",
          "CSS3 animations, Grid, and Flexbox",
          "Modern JavaScript (ES6+, async/await, modules)",
          "React.js with Hooks, Context API, and performance optimization",
          "Node.js and Express.js for backend development",
          "MongoDB with aggregation pipelines and indexing",
          "Authentication (JWT, OAuth) and security best practices",
          "Testing with Jest and React Testing Library",
          "Deployment on AWS, Vercel, or Heroku"
        ],
        projects: [
          "Personal Portfolio Website",
          "E-commerce Platform",
          "Real-time Chat Application",
          "Task Management System"
        ]
      },
      // NEW: Python Development Roadmap
      {
        title: "Python Development",
        icon: <Cpu className="w-4 h-4" />,
        level: "Beginner to Intermediate",
        duration: "3-5 months",
        content: [
          "Python fundamentals (data types, control flow, functions)",
          "Object-Oriented Programming (OOP) in Python",
          "Data manipulation with Pandas and NumPy (basic)",
          "Web development basics with Django or Flask",
          "REST API creation using Flask or FastAPI",
          "Database integration (e.g., SQLite, PostgreSQL)",
          "Testing with unittest/pytest",
          "Version control with Git/GitHub"
        ],
        projects: [
          "Simple To-Do List Web App",
          "File Organizer Script",
          "Basic RESTful API Service",
          "Web Scraper"
        ]
      },
      {
        title: "AI/ML Engineering",
        icon: <Database className="w-4 h-4" />,
        level: "Intermediate",
        duration: "6-8 months",
        content: [
          "Python fundamentals and data structures",
          "NumPy for numerical computing",
          "Pandas for data manipulation and analysis",
          "Matplotlib and Seaborn for visualization",
          "Scikit-learn for machine learning algorithms",
          "TensorFlow/PyTorch for deep learning",
          "Computer Vision with OpenCV",
          "Natural Language Processing",
          "MLOps and model deployment"
        ],
        projects: [
          "Predictive Analytics Dashboard",
          "Image Classification System",
          "Chatbot with NLP",
          "Recommendation Engine"
        ]
      },
      // NEW: Cloud Engineering Roadmap
      {
        title: "Cloud Engineering (AWS/Azure)",
        icon: <Cloud className="w-4 h-4" />,
        level: "Intermediate",
        duration: "5-7 months",
        content: [
          "Cloud fundamentals (IaaS, PaaS, SaaS, security)",
          "Core Networking (VPC, Subnets, Gateways)",
          "Compute Services (EC2, Lambda, Azure VMs, Functions)",
          "Storage Services (S3, EBS, Azure Blob Storage)",
          "Infrastructure as Code (IaC) with Terraform or CloudFormation",
          "Identity and Access Management (IAM/Azure AD)",
          "Containerization with Docker and Kubernetes (EKS/AKS)"
        ],
        projects: [
          "Deploying a Static Website on S3/Blob Storage",
          "Setting up a Serverless API (Lambda/API Gateway)",
          "Creating a VPC infrastructure using Terraform",
          "Deploying containers to EKS/AKS"
        ]
      },
      {
        title: "Cybersecurity Specialist",
        icon: <Shield className="w-4 h-4" />,
        level: "Intermediate to Advanced",
        duration: "8-12 months",
        content: [
          "Network security fundamentals",
          "Ethical hacking and penetration testing",
          "Web application security (OWASP Top 10)",
          "Cryptography and encryption",
          "Security frameworks and compliance",
          "Incident response and forensics",
          "Cloud security (AWS/Azure)",
          "Security automation and scripting"
        ],
        projects: [
          "Vulnerability Assessment Tool",
          "Network Security Monitor",
          "Security Awareness Platform",
          "Incident Response Automation"
        ]
      }
    ]
  },
  {
    id: "DSA",
    title: "DSA & Problem Solving",
    icon: <Code className="w-5 h-5" />,
    content: [
      "Daily practice schedule with 2-3 problems",
      "Master fundamental data structures (Arrays, Lists, Trees, Graphs)",
      "Learn algorithmic paradigms (Greedy, DP, Divide & Conquer)",
      "Practice system design for senior roles"
    ],
    platforms: [
      { name: "LeetCode", difficulty: "Beginner to Expert", focus: "Interview prep" },
      { name: "HackerRank", difficulty: "All levels", focus: "Skills certification" },
      { name: "Codeforces", difficulty: "Intermediate+", focus: "Competitive programming" },
      { name: "GeeksforGeeks", difficulty: "All levels", focus: "Conceptual learning" }
    ]
  },
  {
    id: "interview",
    title: "Interview Mastery",
    icon: <User className="w-5 h-5" />,
    subtopics: [
      {
        title: "HR & Behavioral Questions",
        content: [
          { 
            q: "Tell me about yourself", 
            a: "Structure your answer using the Present-Past-Future formula: Current role/studies → Relevant past experience → Future goals aligned with the position. Keep it concise (2-3 minutes) and highlight achievements that match the job requirements." 
          },
          { 
            q: "Why do you want to work here?", 
            a: "Research the company thoroughly. Mention specific projects, values, or technologies that align with your interests. Show genuine enthusiasm and explain how you can contribute to their goals." 
          },
          { 
            q: "Describe a challenging project", 
            a: "Use the STAR method (Situation, Task, Action, Result). Focus on your problem-solving process, technical decisions, and measurable outcomes. Highlight teamwork and learning." 
          },
          { 
            q: "Where do you see yourself in 5 years?", 
            a: "Show ambition while staying realistic. Mention skill development, leadership opportunities, and how you want to contribute to the company's growth. Avoid mentioning other companies or unrelated goals." 
          },
          { 
            q: "What's your greatest weakness?", 
            a: "Choose a real weakness that won't disqualify you, explain how you're actively working to improve it, and share concrete steps you've taken. Show self-awareness and growth mindset." 
          }
        ]
      },
      {
        title: "Technical Deep Dive",
        content: [
          { 
            q: "Explain the difference between SQL and NoSQL databases", 
            a: "SQL databases are relational, use structured schemas, support ACID properties, and are great for complex queries. NoSQL databases are non-relational, schema-flexible, horizontally scalable, and better for large-scale, distributed applications. Examples: PostgreSQL vs MongoDB." 
          },
          { 
            q: "What is REST API and its principles?", 
            a: "REST (Representational State Transfer) is an architectural style for web services. Key principles: Stateless communication, uniform interface, client-server architecture, cacheability, layered system, and code on demand (optional). Uses HTTP methods (GET, POST, PUT, DELETE) for CRUD operations." 
          },
          { 
            q: "Explain time complexity with examples", 
            a: "Time complexity measures algorithm efficiency as input size grows. O(1) - constant (array access), O(log n) - logarithmic (binary search), O(n) - linear (single loop), O(n log n) - efficient sorting, O(n²) - nested loops, O(2^n) - exponential (recursive fibonacci)." 
          },
          { 
            q: "What is the difference between authentication and authorization?", 
            a: "Authentication verifies 'who you are' (login with username/password), while authorization determines 'what you can access' (permissions and roles). Authentication comes first, then authorization. Example: Login (auth) → access admin panel (authz)." 
          },
          { 
            q: "Explain microservices architecture", 
            a: "Microservices break applications into small, independent services that communicate via APIs. Benefits: scalability, technology diversity, fault isolation. Challenges: complexity, network latency, data consistency. Key components: API gateway, service discovery, load balancing." 
          }
        ]
      }
    ],
    tips: [
      "Practice with mock interviews using platforms like Pramp or InterviewBit",
      "Prepare questions to ask the interviewer about the role and company",
      "Research the interview format (technical rounds, coding challenges, etc.)",
      "Have examples ready for behavioral questions using the STAR method"
    ]
  },
  {
    id: "socialMedia",
    title: "Professional Branding",
    icon: <Users className="w-5 h-5" />,
    content: [
      "Optimize LinkedIn profile with professional photo and compelling headline",
      "Showcase projects with detailed descriptions and technology stacks",
      "Write technical articles or share insights about your learning journey",
      "Build a GitHub portfolio with clean, documented code"
    ],
    strategies: [
      "Post regularly about your projects and learning progress",
      "Engage with industry professionals' content meaningfully",
      "Join relevant tech communities and participate in discussions",
      "Create a personal website/portfolio to showcase your work"
    ]
  },
  {
    id: "resources",
    title: "Learning Resources",
    icon: <BookOpen className="w-5 h-5" />,
    content: [
      "Free platforms: freeCodeCamp, Coursera, edX, Khan Academy",
      "Documentation: MDN Web Docs, Python.org, React.dev",
      "YouTube channels: Traversy Media, The Net Ninja, Coding Train",
      "Books: Clean Code, Designing Data-Intensive Applications, CTCI"
    ],
    categories: [
      { name: "Web Development", resources: ["freeCodeCamp", "The Odin Project", "MDN Web Docs"] },
      { name: "Data Science", resources: ["Kaggle Learn", "DataCamp", "Towards Data Science"] },
      { name: "System Design", resources: ["High Scalability", "System Design Primer", "Grokking the System Design"] }
    ]
  }
];