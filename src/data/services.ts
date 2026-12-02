export type Service = {
  key: string; // icon isi se milta hai: fullstack, ai, api, database
  title: string;
  short: string;
  description: string;
  points: string[];
  tags: string[];
};

export const services: Service[] = [
  {
    key: "fullstack",
    title: "Full Stack Web Development",
    short: "From idea to a live product",
    description:
      "I build complete web applications, from the interface people see to the server and database behind it, and take them all the way to deployment.",
    points: [
      "Responsive interfaces with React.js, Next.js and Tailwind CSS",
      "Node.js and Express.js backends with clean structure",
      "Authentication and role-based access for different user types",
      "Deployment and ongoing maintenance after launch",
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    key: "ai",
    title: "AI Automation & Integration",
    short: "Smarter features, less manual work",
    description:
      "I add AI features to web products and automate repetitive work, so the app does more of the heavy lifting for its users.",
    points: [
      "AI-powered features inside your web application",
      "Dynamically generated content, questions and feedback",
      "Automating repetitive steps in a workflow",
      "Built to fit into your existing product",
    ],
    tags: ["AI Integration", "Automation", "Next.js", "Node.js"],
  },
  {
    key: "api",
    title: "REST API Development",
    short: "Secure, well-structured backends",
    description:
      "I design and build REST APIs that are easy to understand, secure and ready to be used by web or mobile apps.",
    points: [
      "Clear REST endpoints with MVC structure",
      "JWT authentication and protected routes",
      "Payments with Stripe and media handling with Cloudinary",
      "Integration with third-party services",
    ],
    tags: ["REST APIs", "JWT", "Stripe", "Cloudinary", "Express.js"],
  },
  {
    key: "database",
    title: "Database Design",
    short: "Data models that fit your product",
    description:
      "I plan how your data is stored and connected, so the app stays fast, organized and easy to extend later.",
    points: [
      "MongoDB schema design for real application data",
      "Firebase and Supabase when they suit the project",
      "Data models for tracking, inventory and orders",
      "Keeping data accurate as the app grows",
    ],
    tags: ["MongoDB", "Firebase", "Supabase"],
  },
];