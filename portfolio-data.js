// Edit this file to update the portfolio site content and resume downloads in one place.
window.PORTFOLIO_DATA = {
  site: {
    name: "Tey Tang",
    pageTitle: "Tey Tang | Software Developer Portfolio",
    pageDescription:
      "Software developer portfolio for Tey Tang featuring web, mobile, automation, certifications, and technical project work.",
    heroEyebrow: "Software Developer Portfolio",
    roleStatement:
      "Software Developer focused on web apps, mobile apps, automation, and technical problem-solving.",
    heroIntro:
      "Computer Science graduate with hands-on experience in Flutter app development, technical troubleshooting, and building practical solutions across software and hardware environments.",
    aboutEyebrow: "About Me",
    aboutHeading: "Developer with a builder mindset and a strong technical foundation.",
    aboutIntro:
      "I enjoy working on software that solves practical problems, especially when it involves learning new systems and making complex things easier to use."
  },
  contact: {
    linkedin: "https://www.linkedin.com/in/tey-tang-120a26176",
    github: "https://github.com/TeyTang",
    portfolio: "https://teytang.github.io/",
    email: "",
    phone: "",
    location: "",
    resumeFileName: "Tey-Tang-Resume.pdf",
    resumeTextFileName: "Tey-Tang-Resume.txt"
  },
  resume: {
    title: "Tey Tang",
    role: "Software Developer",
    summary:
      "Software developer with experience in Flutter mobile development, API integration, web technologies, automation, and technical troubleshooting across software and hardware environments.",
    projectTitles: [
      "Personal Portfolio Website",
      "Flutter Mobile App Work",
      "Arduino / CNC / Technical Automation Projects"
    ],
    projectFeatureLimit: 2
  },
  sectionCopy: {
    skillsIntro:
      "Current skills grouped into cleaner categories while keeping the original breadth across software, tools, and technical systems.",
    projectsIntro:
      "Selected work and representative project areas across web, mobile, and technical automation. Public links are included where they are available.",
    experienceIntro:
      "Software-related work is emphasized here without overstating scope, with stronger wording around Flutter development, API work, and technical collaboration.",
    educationIntro:
      "Academic background supporting software development and technical problem-solving.",
    certificationsEyebrow: "Certifications",
    certificationsHeading: "Technical certifications, coursework, and trade training.",
    certificationsIntro:
      "Choose a certification or diploma from the list to review it directly on the site.",
    galleryIntro:
      "A quick look at hands-on work, projects, and technical interests outside the written sections."
  },
  heroHighlights: [
    {
      title: "Mobile App Development",
      detail:
        "Built Flutter applications, integrated APIs, and collaborated with backend teams on delivery and debugging."
    },
    {
      title: "Technical Systems",
      detail:
        "Background in Arduino, CNC programming, electrical troubleshooting, and real-world automation workflows."
    },
    {
      title: "Portfolio Focus",
      detail:
        "Combining software development with practical problem-solving across web, mobile, and technical production environments."
    }
  ],
  about: [
    "I am a first-generation Montagnard American with a lifelong curiosity about how systems work, from electronics and vehicles to computers and software.",
    "That curiosity led me to study Computer Science and build a career around learning quickly, solving technical problems, and turning ideas into working products.",
    "My experience spans Flutter mobile development, web technologies, backend API collaboration, CNC and automation work, and hands-on troubleshooting in production environments.",
    "I also created and shared game projects through Mobile Games by Tey. While some older releases are no longer live, game development, mobile apps, and technical experimentation remain a core part of how I learn and build."
  ],
  skills: [
    {
      title: "Languages",
      items: ["Swift", "Dart", "Python", "Java", "C", "C++", "MATLAB", "Assembly", "PHP", "JavaScript", "Visual Basic", "LaTeX"]
    },
    {
      title: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "Responsive web UI", "Single-page interface development"]
    },
    {
      title: "Mobile Development",
      items: ["Flutter", "Xcode", "Android Studio", "Mobile UI development", "2D & 3D game development", "Animations", "Sound effects"]
    },
    {
      title: "Backend / Databases",
      items: ["PHP", "MySQL", "SQL", "REST API integration", "State management", "Data structures"]
    },
    {
      title: "Tools",
      items: ["GitHub", "XAMPP", "Visual Studio", "CNC programming", "Computer repairs"]
    },
    {
      title: "Technical Systems",
      items: [
        "Arduino",
        "Basic robotics",
        "Electrical troubleshooting",
        "HVAC for residential and commercial systems",
        "Networking basics",
        "Mechanic work",
        "Classic car restoration"
      ]
    }
  ],
  projects: [
    {
      title: "Pine Ridge Hardware",
      description:
        "A responsive storefront demo where homeowners and contractors can browse tools, compare prices, and save a shopping cart between visits.",
      stack: ["HTML", "CSS Grid", "JavaScript", "localStorage", "GitHub Pages"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/TeyTang/pine-ridge-hardware", fallback: "Repository unavailable" },
        { label: "Live Demo", url: "https://teytang.github.io/pine-ridge-hardware/", fallback: "Demo unavailable" }
      ],
      features: [
        "Combined live search, category filters, and sorting by price or name in one catalog.",
        "Made result counts and cart updates available to screen readers.",
        "Recalculated totals as shoppers changed quantities or removed items, and restored saved carts on return visits."
      ]
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive GitHub Pages portfolio designed to present software experience, certifications, technical background, and selected project work in a clear developer-focused format.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/TeyTang/TeyTang.github.io", fallback: "Repository unavailable" },
        { label: "Live Demo", url: "https://teytang.github.io/", fallback: "Demo unavailable" }
      ],
      features: [
        "Built as a lightweight static site with dynamic section rendering and no framework dependency.",
        "Preserved the certification viewer and swipe-enabled gallery while improving maintainability.",
        "Refactored portfolio content into clearer data objects so future updates are lower-risk."
      ]
    },
    {
      title: "Mobile Games by Tey",
      description:
        "Independent mobile game projects and prototypes focused on gameplay experimentation, creative iteration, and learning through hands-on release work.",
      stack: ["Mobile game prototyping", "Gameplay design", "Animation", "Sound integration", "App release workflows"],
      links: [
        { label: "GitHub Repo", url: "", fallback: "Repositories are not currently public" },
        { label: "Live Demo", url: "", fallback: "Legacy store releases are currently inactive" }
      ],
      features: [
        "Built and iterated on mobile game concepts with attention to player flow, polish, and presentation.",
        "Worked through the challenges of asset integration, animation, and sound in mobile experiences.",
        "Used independent project work to strengthen product thinking, iteration speed, and creative problem-solving."
      ]
    },
    {
      title: "Flutter Mobile App Work",
      description:
        "Professional mobile app development experience delivering Flutter features, API integrations, and production fixes in collaboration with backend teams.",
      stack: ["Flutter", "Dart", "REST APIs", "App state management", "Backend collaboration"],
      links: [
        { label: "GitHub Repo", url: "", fallback: "Client work is not publicly available" },
        { label: "Live Demo", url: "", fallback: "Production apps were maintained as private work" }
      ],
      features: [
        "Implemented app features and UI updates in Flutter across multiple screens and user flows.",
        "Integrated APIs, worked through technical issues with backend teams, and improved data handling reliability.",
        "Adjusted state management patterns and resolved bugs to support smoother app performance."
      ]
    },
    {
      title: "Arduino / CNC / Technical Automation Projects",
      description:
        "Hands-on technical projects spanning Arduino, CNC programming, industrial equipment support, and real-world troubleshooting where software and hardware meet.",
      stack: ["Arduino", "CNC programming", "Electrical systems", "Basic robotics", "Technical troubleshooting"],
      links: [
        { label: "GitHub Repo", url: "", fallback: "Code varies by build and is not packaged as a public repo" },
        { label: "Live Demo", url: "", fallback: "Projects are physical or on-site implementations" }
      ],
      features: [
        "Connected software logic and machine behavior in practical production and technical environments.",
        "Supported troubleshooting across electrical, mechanical, and process-related issues.",
        "Applied a builder mindset to automation work where reliability and hands-on debugging matter."
      ]
    }
  ],
  experience: [
    {
      title: "Machine Operator - TBMNC",
      duration: "September 2023 - Present",
      responsibilities: [
        "Train team members on machine workflows, process standards, and production routines.",
        "Partner with maintenance teams to troubleshoot line issues and support equipment uptime.",
        "Inspect, charge, and test electric-vehicle batteries while maintaining process accuracy.",
        "Track battery cell status in PLaPLaGo and communicate issues clearly across the line.",
        "Lead training sessions and technical communication in fast-paced manufacturing environments."
      ]
    },
    {
      title: "Technician Contractor - ATM Works",
      duration: "December 2022 - March 2023",
      responsibilities: [
        "Installed, configured, and programmed Genmega and Hyosung ATM machines at client sites.",
        "Diagnosed hardware, setup, and service issues in the field across multiple states."
      ]
    },
    {
      title: "App Developer - Axny Group",
      duration: "September 2021 - September 2022",
      responsibilities: [
        "Built and maintained Flutter mobile application features in a collaborative development environment.",
        "Integrated APIs and worked with backend teams to troubleshoot technical issues and improve reliability.",
        "Refined app state management patterns, resolved bugs, and supported overall app performance."
      ]
    },
    {
      title: "Technician - Standard Tools and Equipment Co",
      duration: "February 2020 - September 2021",
      responsibilities: [
        "Wired and assembled air make-up units for paint booth systems using technical specifications and diagrams.",
        "Developed CNC machine software and programming updates to improve production efficiency."
      ]
    }
  ],
  education: [
    {
      school: "University of North Carolina at Greensboro",
      degree: "Bachelor in Computer Science",
      duration: "2015 - 2019"
    },
    {
      school: "Guilford College",
      degree: "Computer Science",
      duration: "2013 - 2015"
    },
    {
      school: "Walter Hines Page High School",
      degree: "High School Diploma",
      duration: "2009 - 2013"
    }
  ],
  certifications: {
    defaultId: "sqlcert",
    categories: {
      software: "Software & Cybersecurity",
      mobile: "Mobile Development Coursework",
      automation: "Industrial Automation",
      trades: "Trades & Safety"
    }
  },
  galleryImages: [
    "gallery/image1.jpeg",
    "gallery/image2.jpeg",
    "gallery/image3.jpeg",
    "gallery/image4.jpeg",
    "gallery/image5.jpeg",
    "gallery/image6.jpeg",
    "gallery/image7.jpeg",
    "gallery/image8.jpeg",
    "gallery/image9.jpeg",
    "gallery/image10.jpeg",
    "gallery/image11.jpeg",
    "gallery/image12.jpeg",
    "gallery/image13.jpeg",
    "gallery/image14.jpeg",
    "gallery/image15.jpeg"
  ]
};
