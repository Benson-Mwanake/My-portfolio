import { motion } from "framer-motion";
import { Code2, Layers, Zap, TestTube } from "lucide-react";

const approaches = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "I build responsive React interfaces with reusable components, thoughtful interaction patterns, and maintainable UI structure.",
  },
  {
    icon: Layers,
    title: "Backend Development",
    description:
      "I work with Node.js and NestJS to build REST APIs, organize application logic, and support role-aware product workflows.",
  },
  {
    icon: Zap,
    title: "Data & Integration",
    description:
      "I connect applications to APIs and relational databases, with attention to validation, loading states, error handling, and data consistency.",
  },
  {
    icon: TestTube,
    title: "Quality & Reliability",
    description:
      "I use testing, debugging, and clear development workflows to make applications easier to maintain and more dependable.",
  },
];

const About = () => {
  return (
    <section id="about" className="min-h-screen py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-6xl md:text-8xl font-display font-black mb-6 tracking-tight text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          About Me
          <span className="text-primary"> ✦</span>
        </motion.h2>

        <motion.div
          className="max-w-3xl mx-auto mb-20 space-y-5 text-lg text-muted-foreground leading-relaxed text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <p>
            I'm a software engineer focused on building useful digital products
            and clear, reliable user experiences. My strongest focus is frontend
            engineering with React, JavaScript, and TypeScript, and I also work
            across backend services, APIs, and relational databases.
          </p>
          <p>
            I enjoy taking a problem from its requirements through interface
            design, implementation, integration, and testing. My project work
            includes healthcare applications and workflow-driven products, where
            usability, access control, and dependable data flows matter.
          </p>
          <p>
            I'm continuing to deepen my engineering practice through hands-on
            product development and my Diploma in Information Technology studies
            at KCA University.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {approaches.map((item, index) => (
            <motion.div
              key={item.title}
              className="group relative p-8 bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ y: -4 }}
            >
              <item.icon className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-xl font-display font-bold mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {item.description}
              </p>
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-primary"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
