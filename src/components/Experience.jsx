import { motion } from "framer-motion";

const experience = [
  {
    role: "Engineer & Founder",
    organisation: "MobiBridge",
    period: "July 2026 — Present",
    description:
      "Leading the technical development of an early-stage HealthTech platform focused on healthcare supply-chain coordination and access to mobility aids.",
    points: [
      "Building the product across the React and TypeScript frontend and a NestJS backend.",
      "Developing workflows for inventory visibility, requests, reservations, allocations, and delivery coordination.",
      "Working on authentication, organisation-level access control, and reliable data flows as the MVP is prepared for pilot validation.",
    ],
  },
  {
    role: "Frontend Developer",
    organisation: "StudyBuddy Africa",
    period: "August 2026 — Present",
    description:
      "Contributing to the development of an education platform, with a focus on frontend experiences and application workflows.",
    points: [
      "Building and refining dashboard interfaces using React and TypeScript.",
      "Integrating frontend features with backend APIs and authentication flows.",
      "Improving usability, application reliability, and consistency across user-facing workflows.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-6xl md:text-8xl font-display font-black tracking-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Experience
          <span className="text-primary"> ✦</span>
        </motion.h2>

        <motion.p
          className="text-muted-foreground max-w-xl mt-5 mb-16 text-base md:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          The roles and product work shaping my experience as a software engineer.
        </motion.p>

        <div className="space-y-14">
          {experience.map((item, index) => (
            <motion.article
              key={item.organisation}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_2fr] gap-6 lg:gap-16 border-t border-border pt-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
            >
              <div>
                <p className="text-sm text-primary tracking-wide mb-3">
                  {item.period}
                </p>
                <h3 className="text-2xl md:text-3xl font-display font-bold">
                  {item.role}
                </h3>
                <p className="text-muted-foreground mt-2">{item.organisation}</p>
              </div>

              <div className="max-w-3xl">
                <p className="text-muted-foreground leading-relaxed mb-5">
                  {item.description}
                </p>
                <ul className="space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm md:text-base text-muted-foreground leading-relaxed"
                    >
                      <span className="text-primary mt-1.5">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
