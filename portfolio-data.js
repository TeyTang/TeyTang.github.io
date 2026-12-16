// Only public portfolio content belongs here. Keep draft résumés outside the site.
window.PORTFOLIO_DATA = {
  contact: {
    location: "Greensboro, North Carolina",
    linkedin: "https://www.linkedin.com/in/tey-tang-120a26176",
    github: "https://github.com/TeyTang",
    portfolio: "https://teytang.github.io/",
    publicResumeUrl: "Tey-Tang-Resume-Public.pdf"
  },
  intro: "I'm a software developer and Computer Science graduate with professional experience in mobile application development, REST API integration, and industrial software. I build responsive web applications, Python backend services, and AI-powered software. Currently working at Toyota Battery Manufacturing North Carolina, I combine software engineering skills with firsthand manufacturing and automation experience.",
  about: "I started out taking apart electronics and working on cars. Today I’m especially interested in building software that helps people spot a problem, understand what changed, and decide what to do next.",
  projects: [
    {
      title: "Personal portfolio",
      visibility: "public",
      category: "Web & mobile",
      status: "GitHub Pages",
      description: "A responsive portfolio that brings my software projects, manufacturing experience, and technical credentials together.",
      stack: ["HTML", "CSS", "JavaScript", "JSON", "GitHub Pages"],
      screenshot: "images/projects/portfolio.png",
      alt: "Local preview of Tey Tang’s portfolio homepage",
      links: [
        { label: "Live site", url: "https://teytang.github.io/" },
        { label: "GitHub", url: "https://github.com/TeyTang/TeyTang.github.io" }
      ],
      features: [
        "I separated the portfolio content from the rendering code so I can update projects and experience in one place.",
        "I built keyboard navigation, project filters, and a grouped credential viewer that loads a PDF only when someone selects it."
      ]
    },
    {
      title: "Pine Ridge Hardware",
      visibility: "public",
      category: "Web & mobile",
      status: "Live front-end demo",
      description: "A responsive hardware storefront where shoppers can find tools, compare prices, and save a cart between visits.",
      stack: ["JavaScript", "HTML", "CSS Grid", "localStorage", "GitHub Pages"],
      screenshot: "images/projects/pine-ridge.png",
      alt: "Pine Ridge Hardware homepage with the product catalog and shopping cart",
      links: [
        { label: "Live demo", url: "https://teytang.github.io/pine-ridge-hardware/" },
        { label: "GitHub", url: "https://github.com/TeyTang/pine-ridge-hardware" }
      ],
      features: [
        "I built a responsive grid that renders product cards from JavaScript data. Live search, category filters, and sorting by name or price update the results as shoppers browse.",
        "I built an interactive cart with quantity controls, item removal, and automatic subtotals and totals. I used localStorage to restore the cart across visits and GitHub Pages to host the front-end demo."
      ]
    },
    {
      title: "AI Mate",
      category: "AI & data",
      status: "Independent desktop app",
      description: "A desktop app for chatting with local models and creating narrated, captioned videos from AI-generated images.",
      stack: ["Flutter", "Python", "FastAPI", "ComfyUI", "Kokoro", "FFmpeg"],
      artwork: "wave",
      features: [
        "I connected Flutter to a Python FastAPI backend, integrated Ollama for local chat, and stored profiles and conversation history in SQLite.",
        "I automated image generation with ComfyUI, local text-to-speech narration with Kokoro, and video processing with FFmpeg. I generated MP4 videos with narration and captions and added project management and playback controls."
      ]
    },
    {
      title: "AI-managed trading system",
      category: "AI & data",
      status: "Independent software project",
      description: "A Python application that processes stock and cryptocurrency data, runs automated trading strategies, and monitors activity.",
      stack: ["Python", "Financial APIs", "AI-assisted analysis"],
      artwork: "data",
      features: [
        "I integrated financial APIs, processed market data, and implemented automated trading strategies with risk controls.",
        "I built a dashboard for monitoring the application, logged events, and integrated AI-assisted analysis."
      ]
    },
    {
      title: "Flutter prediction game",
      category: "Web & mobile",
      status: "Independent local prototype",
      description: "Players answer a daily question, predict the majority response, then see how their guess compares with the crowd.",
      stack: ["Dart", "Flutter", "Riverpod", "Firebase"],
      artwork: "poll",
      features: [
        "I separated game state from the interface with Riverpod and built shared screens for mobile and web. The default demo uses simulated votes.",
        "I connected the web prototype to local Firebase Authentication, Firestore, and Functions emulators for anonymous sign-in and vote submission. Live multiplayer is outside the demo."
      ]
    },
    {
      title: "PLC manufacturing capstone",
      category: "Automation",
      status: "Independent simulation",
      description: "An educational conveyor simulation in CODESYS that coordinates motor commands, part detection, and timed processing.",
      stack: ["CODESYS", "PLC ladder logic"],
      artwork: "conveyor",
      features: [
        "I used the end sensor and process state as interlocks for the conveyor motor, then added an on-delay timer and an indicator.",
        "I implemented and tested batch tracking with rising-edge detection and a part counter. Fault recovery is planned. I built this educational simulation independently, outside Toyota’s production systems."
      ]
    },
    {
      title: "Raspberry Pi hexapod",
      category: "Automation",
      status: "Independent robotics prototype",
      description: "A Python control system for a six-legged robot that translates desired foot positions into servo movements.",
      stack: ["Python", "Raspberry Pi 5", "OpenCV"],
      artwork: "robot",
      features: [
        "I implemented inverse kinematics, gait generation, and serial commands for an SSC-32U servo controller.",
        "I added a camera input and pan-and-tilt tracking, plus tests for leg calculations and servo command formatting."
      ]
    }
  ],
  experience: [
    {
      title: "Expert Machine Operator",
      company: "Toyota Battery Manufacturing North Carolina (TBMNC)",
      location: "Liberty, NC",
      duration: "Sep 2023 – Present",
      responsibilities: [
        "Operate automated equipment to inspect, charge, and test electric vehicle batteries under documented safety and quality standards.",
        "Review production data in read-only applications, trace equipment issues with maintenance, and communicate findings to the team.",
        "Train operators on machine workflows and process standards. Share recurring issues and improvement ideas with the team."
      ]
    },
    {
      title: "Contract Technician",
      company: "ATM Works",
      location: "Field service",
      duration: "Dec 2022 – Mar 2023",
      responsibilities: [
        "Installed and configured Genmega and Hyosung ATMs at customer sites across multiple states.",
        "Ran diagnostics and tested electrical components to isolate equipment and setup faults."
      ]
    },
    {
      title: "App Developer",
      company: "American Exchange Group",
      location: "Remote",
      duration: "Sep 2021 – Sep 2022",
      responsibilities: [
        "Built and maintained mobile features in Flutter and Dart, translating design requirements into screens and managing state with BLoC.",
        "Integrated REST APIs and third-party SDKs, parsed JSON responses, and worked with backend developers to resolve integration issues.",
        "Debugged and tested fixes with QA, tracked issues through completion, and shared code changes through GitHub."
      ]
    },
    {
      title: "Technician / Software Developer",
      company: "Standard Tools and Equipment Co.",
      location: "Greensboro, NC",
      duration: "Feb 2020 – Sep 2021",
      responsibilities: [
        "Developed software to generate CNC code for TRUMPF machines used to cut panels for industrial air make-up units.",
        "Read schematics and specifications to assemble, wire, and troubleshoot control boxes and air make-up units for paint booths."
      ]
    }
  ],
  skills: [
    { title: "Programming languages", items: ["Python", "JavaScript", "Dart", "SQL", "HTML", "CSS", "Java", "C", "C++", "Swift", "PHP"] },
    { title: "Front-end development", items: ["Flutter", "Responsive web design", "UI implementation", "BLoC", "Riverpod"] },
    { title: "Back-end development", items: ["Python", "FastAPI", "REST API integration", "JSON", "Application architecture"] },
    { title: "Databases", items: ["MySQL", "SQLite", "Cloud Firestore (emulator)"] },
    { title: "Development tools", items: ["Git", "GitHub", "Visual Studio Code", "Android Studio", "Xcode", "Visual Studio"] },
    { title: "AI and automation", items: ["Local model integration", "Ollama", "Stable Diffusion", "ComfyUI", "Kokoro", "FFmpeg", "Python workflows", "AI-assisted development"] },
    { title: "Industrial technology", items: ["Automated manufacturing", "Electrical troubleshooting", "CNC programming", "Arduino", "Raspberry Pi"] },
    { title: "Current study", items: ["C# and .NET", "Full-stack web development", "CODESYS", "PLC ladder logic"] }
  ],
  education: [
    { school: "University of North Carolina at Greensboro", degree: "Bachelor of Science in Computer Science", duration: "2015 – 2019", note: "Graduated in 2019" }
  ],
  certifications: {
    program: "Microsoft Full-Stack Developer Professional Certificate",
    programUrl: "https://www.coursera.org/professional-certificates/microsoft-full-stack-developer",
    categories: {
      software: "Software & Cybersecurity",
      mobile: "Mobile Development Coursework",
      automation: "Industrial Automation",
      trades: "Trades & Safety"
    }
  }
};
