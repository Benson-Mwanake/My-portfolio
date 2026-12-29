import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages & Web Foundations",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "SQL",
      "HTML5",
      "CSS3",
      "Bash / Shell",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "React",
      "Vite",
      "TanStack Start",
      "Tailwind CSS",
      "Responsive Web Design",
      "React Context API",
      "Framer Motion",
      "Component-Based Architecture",
      "UI Implementation",
      "Accessibility Fundamentals",
    ],
  },
  {
    title: "Backend & API Development",
    skills: [
      "Node.js",
      "NestJS",
      "Flask",
      "REST API Development",
      "API Integration",
      "JWT Authentication",
      "JWKS Verification",
      "Role-Based Access Control",
      "Zod Validation",
      "Multer / File Uploads",
      "Swagger / OpenAPI",
    ],
  },
  {
    title: "Databases & Data",
    skills: [
      "PostgreSQL",
      "Relational Database Design",
      "Drizzle ORM",
      "SQL Queries",
      "Database Migrations",
      "Transactions",
      "Row-Level Security (RLS)",
      "Data Validation",
      "CSV Data Import",
    ],
  },
  {
    title: "Testing & Code Quality",
    skills: [
      "Jest",
      "React Testing Library",
      "Playwright",
      "End-to-End Testing",
      "API Testing",
      "Integration Testing",
      "Browser Testing",
      "Debugging",
      "ESLint",
      "Prettier",
      "Type Checking",
    ],
  },
  {
    title: "Developer Tools & Workflow",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "Postman",
      "Docker",
      "Docker Compose",
      "npm",
      "Bun",
      "Chrome DevTools",
      "Linux Terminal",
      "curl",
      "psql",
    ],
  },
  {
    title: "Platforms & Services",
    skills: [
      "Supabase",
      "Supabase Auth",
      "Netlify",
      "Render",
      "Resend",
      "GitHub API",
      "OpenAI API",
      "DNS Configuration",
      "Environment Configuration",
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      "Full-Stack Development",
      "Frontend Engineering",
      "Backend Engineering",
      "Software Architecture",
      "Database Design",
      "Authentication & Authorization",
      "Multi-Tenant Application Design",
      "Audit Logging",
      "API Security",
      "Responsive UI Development",
      "Performance & Error Handling",
      "Technical Documentation",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen py-32 px-6 relative bg-background text-foreground"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-6xl md:text-8xl font-black tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Skills & Toolkit
        </motion.h2>

        <motion.p
          className="text-muted-foreground max-w-2xl mt-6 mb-16 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Languages, frameworks, tools, platforms, and engineering practices
          I've used across my projects and development work. This is a broad
          inventory, not a claim that I have equal depth in every technology.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1 }}
              className="group"
            >
              <h3 className="text-xl font-display font-bold mb-6 text-primary tracking-wide">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: (i % 2) * 0.08 + j * 0.015,
                      duration: 0.35,
                    }}
                    className="
                      px-4 py-2
                      bg-secondary/60
                      border border-border
                      text-sm
                      rounded-full
                      text-muted-foreground
                      hover:text-foreground
                      hover:border-primary
                      hover:bg-primary/10
                      transition-all duration-300
                      backdrop-blur-sm
                    "
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
