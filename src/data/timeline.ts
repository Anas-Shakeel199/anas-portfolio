export type TimelineItem = {
    period: string;
    title: string;
    org: string;
    location?: string;
    description?: string;
    points?: string[];
    tags?: string[];
    current?: boolean;
  };
  
  // Naya sab se upar rakho
  export const experience: TimelineItem[] = [
    {
      period: "Oct 2026 - Nov 2026",
      title: "Web Development Internship", // apna asli role likho, jaise "Full Stack Developer Intern"
      org: "NexBuild",
      location: "Gujranwala, Pakistan",
      current: true,
      // Neeche 2-3 asli kaam likho jo internship mein kiye. Jab tak na likho, yeh section khali rehne do.
      // points: ["...", "..."],
      tags: ["React.js", "Node.js", "Next.js"],
    },
    {
        period: "Aug 2026 - Sep 2026",
        title: "Web Development Intern",
        org: "Orion Vision",
        location: "Remote",
        current: false,
        points: [
          "Developed and deployed responsive, multi-page web applications based on client requirements.",
          "Successfully built and published a production-ready website for Hanif Lateef Hotel & Restaurant.",
          "Utilized React.js and Tailwind CSS to construct clean, modular UI components and flexible layouts.",
          "Optimized user interfaces across all screen sizes (mobile, tablet, desktop) for seamless cross-device performance.",
          "Worked within strict 15-day project sprints to deliver full-stack features from initial setup to deployment."
        ],
        tags: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Node.js"]
      },
    {
      period: "2024 - Present",
      title: "Freelance MERN Stack Engineer",
      org: "Freelance",
      location: "Remote",
      current: false,
      description:
        "Building web applications for clients and handling the full development cycle, from requirements to deployment and maintenance.",
      points: [
        "Delivered multiple end-to-end web applications, managing requirements, development, deployment and maintenance.",
        "Worked directly with business stakeholders to turn requirements into scalable architectures and RESTful APIs.",
        "Designed and deployed a custom factory management application that digitizes stock tracking, weight logs and daily sales ledgers.",
        "Built a real-time stock update mechanism that compares input and output material weights and updates inventory automatically.",
      ],
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
  ];
  
  export const education: TimelineItem[] = [
    {
      period: "Mar 2022 - Mar 2026",
      title: "Bachelor of Science in Computer Science (BSCS)",
      org: "Gujranwala Institute of Future Technology University (GIFT)",
      location: "Gujranwala, Pakistan",
      description:
        "Final Year Project: Drive Smart Pakistan, a driving simulation and learning platform built with React Native, Unity, React and Firebase.",
    },
    {
        period: "2020 - 2022",
        title: "Intermediate in Computer Science (ICS)", // Ya "FSc Pre-Engineering" agar pre-engineering thi
        org: "Elite College, Gujranwala",
        location: "Gujranwala, Pakistan",
        description:
          "Completed Higher Secondary School Certificate (HSSC) with a focus on Mathematics, Computer Science, and Physics.",
      }
  ];