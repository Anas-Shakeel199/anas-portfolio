export type Project = {
  title: string;
  category: string; // filter tabs isi se banti hain, jaise "Full Stack", "AI"
  badge?: string; // chhota label, jaise "Final Year Project"
  description: string;
  tags: string[];
  image?: string; // jaise "/projects/edemy.png" (public/projects/ mein rakho)
  liveUrl: string; // abhi link nahi hai to "#" likho
  githubUrl: string;
  featured?: boolean; // featured wala card poori chaurai mein aata hai
};

export const projects: Project[] = [

  {
    title: "AceInterview-AI",
    category: "AI",
    description:
      "An AI-powered interview preparation platform that helps users improve their interview skills through realistic mock interviews, dynamically generated questions, and personalized AI feedback. It evaluates confidence, communication, and technical skills, then generates a comprehensive performance report with actionable insights.",
    tags: ["React", "Next.js", "JavaScript", "MongoDB", "Node.js", "Express.js", "Gemini AI", "Groq"],
    image: "/projects/AI-Powered.png",
    liveUrl: "https://ace-interview-ai-client.vercel.app/",
    githubUrl: "https://github.com/Anas-Shakeel199/AceInterview-AI",
    featured: true,
  },

  {
    title: "CravingLoops",
    category: "Full Stack",
    description:
      "A multi-vendor food delivery platform with role-based portals for customers, restaurant owners and delivery riders. It uses JWT authentication, Stripe for secure payments and Cloudinary for media management, with complete order and delivery workflows.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Stripe", "Cloudinary"],
    image: "/projects/cravingloops.jpg",
    liveUrl: "https://craving-loop-frontend.vercel.app/",
    githubUrl: "https://github.com/Anas-Shakeel199/CravingLoop",
  },
  {
    title: "Drive Smart Pakistan",
    category: "Mobile & Simulation",
    badge: "Final Year Project",
    description:
      "A driving simulation and learning platform that teaches traffic rules, road safety and driving skills. It combines a React Native mobile app, a Unity-based PC driving simulator and a React admin panel powered by Firebase.",
    tags: ["React Native", "Unity", "React", "Firebase"],
    image: "/projects/DriveSmartPakistan.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "SecureAuth",
    category: "Full Stack",
    description:
      "A full-stack authentication and authorization system with registration, login, logout, protected routes and JWT-based authorization. Sessions use HTTP-only cookies and passwords are hashed with bcrypt.js.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    image: "/projects/sceureAuth.jpg",
    liveUrl: "https://mern-auth-frontend-virid.vercel.app/",
    githubUrl: "https://github.com/Anas-Shakeel199/mern-auth-frontend",
  },
  {
    title: "Edemy",
    category: "Full Stack",
    description:
      "A responsive Learning Management System where users can browse and access online courses. It uses Clerk for secure sign-up and login, and reusable React components for a consistent learning experience.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Clerk"],
    image: "/projects/Edemy LMS Learning Journey Showcase.jpg",
    liveUrl: "https://lms-by-anas.netlify.app/",
    githubUrl: "#",
  },
];