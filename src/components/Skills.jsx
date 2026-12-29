import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Engineering",
    skills: [
      "React",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
      "Responsive Design",
      "React Context API",
      "Component Architecture",
      "Accessibility",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "NestJS",
      "Python",
      "Flask",
      "REST API Development",
      "API Integration",
      "Swagger / OpenAPI",
      "JWT Authentication",
      "JWKS Verification",
      "Zod Validation",
      "Multer / File Uploads",
      "Role-Based Access Control",
    ],
  },
  {
    title: "Databases & Application Design",
    skills: [
      "PostgreSQL",
      "SQL",
      "Drizzle ORM",
      "Relational Data Modelling",
      "Database Migrations",
      "Transactions",
      "Row-Level Security",
      "Multi-Tenant Design",
      "Data Validation",
      "CSV Imports",
      "Audit Logging",
    ],
  },
  {
    title: "Testing & Code Quality",
    skills: [
      "Jest",
      "React Testing Library",
      "Playwright",
      "API Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Browser Testing",
      "Debugging",
      "ESLint",
      "Prettier",
      "Type Checking",
    ],
  },
  {
    title: "Tools & Development Workflow",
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
      "Bash / Shell",
      "curl",
      "psql",
    ],
  },
  {
    title: "Platforms & Engineering Practices",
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
      "Software Architecture",
      "API Security",
      "Performance & Error Handling",
      "Technical Documentation",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen py-32 relative bg-background text-foreground"
    >
      {/* Match the heading alignment used by Selected Work. */}
      <div className="px-6 mb-16">
        <motion.h2
          className="text-6xl md:text-8xl font-display font-black tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Skills
        </motion.h2>

        <motion.p
          className="text-muted-foreground max-w-xl mt-5 text-base md:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          A practical toolkit built through projects and hands-on development.
        </motion.p>
      </div>

      {/* Keep the skill groups centred and constrained independently of the heading. */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.55 }}
              className="min-w-0"
            >
              <h3 className="text-lg font-display font-bold mb-5 text-primary tracking-wide">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: (i % 2) * 0.06 + j * 0.012,
                      duration: 0.3,
                    }}
                    className="
                      px-3 py-1.5
                      bg-secondary/60
                      border border-border
                      text-xs md:text-sm
                      rounded-full
                      text-muted-foreground
                      hover:text-foreground
                      hover:border-primary
                      hover:bg-primary/10
                      transition-all duration-300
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
