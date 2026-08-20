// lib/data.js

export const personalInfo = {
  name: "Manikandan R",
  role: "Computer Science Student & Aspiring Software Developer",
  tagline: "Building Ideas. Learning Technologies. Creating Solutions.",
  shortIntro: "I am a Computer Science student passionate about software development, modern web technologies, artificial intelligence, and building practical solutions to real-world problems. I enjoy transforming ideas into functional applications and continuously exploring new technologies through projects, internships, certifications, and technical experimentation.",
  about: "I am a Computer Science student with a strong interest in software development and emerging technologies. My learning journey has taken me across Java application development, web development, mobile application development, databases, cloud computing, artificial intelligence, and UI/UX design.\n\nI enjoy building projects that solve practical problems and allow me to combine programming, design, and problem-solving. My projects range from Java-based management applications and modern web platforms to intelligent systems using artificial intelligence and computer vision.\n\nThrough academic projects, internships, hackathons, certifications, and personal experimentation, I continuously work on improving my technical and problem-solving abilities.\n\nMy current goal is to strengthen my software engineering skills, gain professional experience, and build impactful technology solutions.",
  careerObjective: "My goal is to begin my professional career as a software developer, strengthen my expertise in modern software technologies, and contribute to meaningful technology-driven projects.\n\nI want to continuously learn, experiment with emerging technologies, and eventually build scalable products that solve real-world problems.",
  email: "manikandanramachandran235@gmail.com",
  github: "https://github.com/Manikandan235", // placeholder
  linkedin: "https://linkedin.com/in/manikandan-r-l", // placeholder
  location: "Tamil Nadu, India",
  resumeLink: "#" // placeholder
};

export const skills = {
  "Programming Languages": ["Java", "Python", "JavaScript", "Kotlin", "SQL"],
  "Frontend Development": ["React.js", "Next.js", "Tailwind CSS", "JavaFX"],
  "Backend & Databases": ["Node.js", "Firebase", "MongoDB", "MySQL"],
  "Mobile Development": ["Kotlin", "Android", "Flutter"],
  "AI & Computer Vision": ["Artificial Intelligence", "Computer Vision", "YOLO"],
  "Tools & Platforms": ["Git", "GitHub", "VS Code", "Figma"]
};

export const whatIDo = [
  {
    title: "Web Development",
    description: "Building responsive and modern websites and web applications using contemporary frontend and backend technologies.",
    icon: "Globe"
  },
  {
    title: "Full-Stack Development",
    description: "Developing complete applications with frontend interfaces, backend services, APIs, and databases.",
    icon: "Layers"
  },
  {
    title: "Application Development",
    description: "Building desktop and application-based solutions using Java, JavaFX, Kotlin, and related technologies.",
    icon: "Smartphone"
  },
  {
    title: "Artificial Intelligence",
    description: "Exploring AI, machine learning, computer vision, and object detection to develop intelligent solutions for real-world problems.",
    icon: "Brain"
  },
  {
    title: "UI/UX Design",
    description: "Creating clean, intuitive interfaces and converting ideas into practical digital experiences.",
    icon: "PenTool"
  }
];

export const projects = [
  {
    id: "01",
    title: "Smart Traffic Management System",
    technologies: ["React.js", "Vite", "Firebase", "Python", "YOLOv8", "React Leaflet"],
    description: "An intelligent traffic monitoring and visualization system designed to analyze traffic conditions and provide real-time information through an interactive dashboard.\n\nThe system combines computer vision and web technologies to detect vehicles, analyze traffic density, and display traffic information through a centralized dashboard.",
    features: [
      "Real-time traffic monitoring",
      "Vehicle detection using YOLOv8",
      "Traffic density analysis",
      "Firebase real-time database integration",
      "Interactive map visualization",
      "Traffic dashboard",
      "Responsive interface"
    ],
    focus: "Artificial Intelligence + Computer Vision + Web Development + Real-Time Data",
    githubLink: "#",
    liveLink: "#"
  },
  {
    id: "02",
    title: "Animal Detection System",
    technologies: ["Python", "YOLO", "Computer Vision", "AI"],
    description: "An AI-powered animal detection system designed to identify and detect animals from images or video using computer vision and object detection technology.\n\nThe system uses an object detection model to recognize animals and provide visual detection results, demonstrating the practical application of artificial intelligence and computer vision.",
    features: [
      "AI-based animal detection",
      "Real-time or image-based detection",
      "Object recognition",
      "Bounding-box visualization",
      "Computer vision processing",
      "Automated detection"
    ],
    focus: "Artificial Intelligence + Computer Vision + Object Detection",
    githubLink: "#",
    liveLink: null
  },
  {
    id: "03",
    title: "CertiSafe – Certification Management System",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    description: "A web-based certification management system designed to organize, manage, and track certification information through a centralized digital platform.\n\nThe project focuses on creating an efficient system for handling certification-related data through a modern web interface and database-backed backend.",
    features: [
      "Certification management",
      "User-friendly dashboard",
      "Database integration",
      "Data management",
      "Responsive web interface",
      "Backend API integration"
    ],
    focus: "Full-Stack Development + Database Management",
    githubLink: "#",
    liveLink: "#"
  },
  {
    id: "04",
    title: "Student Management Application",
    technologies: ["Java", "Java Swing", "JavaFX", "Spring Boot", "SQL"],
    description: "A student management application developed through multiple Java technologies to understand how the same application can evolve across different application architectures.\n\nThe project includes implementations ranging from a simple console application to GUI-based applications and a Spring Boot-based application.",
    features: [
      "Java Console Application",
      "Java Swing Application",
      "JavaFX Application",
      "Spring Boot Application",
      "Database Integration"
    ],
    focus: "Application architecture, layered architecture, GUI development, backend development, database integration, and software design.",
    githubLink: "#",
    liveLink: null
  },
  {
    id: "05",
    title: "AI-Assisted Portfolio",
    technologies: ["HTML", "CSS", "JavaScript", "AI Tools"],
    description: "A modern personal portfolio website developed with the assistance of AI technologies to showcase my skills, projects, achievements, experience, and professional profile.\n\nThe project demonstrates how AI-assisted development can be integrated into the modern web development workflow.",
    features: [],
    focus: "AI Integration in Web Development",
    githubLink: "#",
    liveLink: "#"
  },
  {
    id: "06",
    title: "WeatherX",
    technologies: ["HTML", "CSS", "JavaScript", "Weather API"],
    description: "An interactive weather application that retrieves weather information through an API and presents it through a visually engaging and responsive interface.",
    features: [
      "Weather search",
      "API integration",
      "Dynamic weather information",
      "Responsive design",
      "Animated interface",
      "Location-based weather information"
    ],
    focus: "API Integration and Frontend Development",
    githubLink: "#",
    liveLink: "#"
  }
];

export const experience = [
  {
    title: "Web Development & Design Internship",
    company: "NGO / Foundation", // Update with actual name if available
    period: "Recent", // Update with actual period
    description: "During my internship experience, I worked on multiple tasks involving website development, website analysis, UI/UX design, and AI-assisted web development.",
    contributions: [
      "Developed an HTML-based website for a foundation.",
      "Analyzed an existing foundation website and identified areas for improvement.",
      "Prepared recommendations for improving website usability and design.",
      "Created an AI-assisted portfolio website.",
      "Worked on Figma-based NGO website design and presentation tasks."
    ],
    skills: ["Web Development", "UI/UX Design", "Website Analysis", "Research", "Figma", "AI-Assisted Development", "Digital Design"]
  }
];

export const achievements = [
  {
    title: "National-Level Hackathon Winner",
    organization: "Hackathon Organizer",
    description: "Won a national-level hackathon by developing an innovative technology-based solution."
  },
  {
    title: "Google Cloud Computing Foundations",
    organization: "NPTEL",
    description: "Successfully completed the Google Cloud Computing Foundations course through NPTEL and earned an Elite + Silver certification."
  }
];

export const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: "University/College Name", // Update with actual name
    status: "Currently pursuing",
    learnings: [
      "Programming",
      "Data Structures",
      "Database Management Systems",
      "Computer Networks",
      "Software Engineering",
      "Artificial Intelligence",
      "Cloud Computing",
      "Application Development"
    ]
  }
];
