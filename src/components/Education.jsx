import { motion } from "framer-motion";

const education = [
  {
    institution: "KCA University",
    qualification: "Diploma in Information Technology",
    period: "2026 — Present",
    detail: "Currently pursuing full-time studies in Information Technology.",
  },
  {
    institution: "Moringa School",
    qualification: "Software Engineering",
    period: "May 2025 — October 2025",
    detail: "Software engineering training covering frontend and backend development.",
  },
];

const learning = [
  {
    name: "Generative AI Essentials",
    period: "November 2025",
  },
  {
    name: "Dimewise Africa Catalyst Program — Afya-Sprint Track",
    period: "Certificate / program completion",
  },
];

const Education = () => (
  <section id="education" className="scroll-mt-24 py-28">
    <div className="mx-auto max-w-7xl px-6">
      <motion.h2
        className="mb-6 font-display text-5xl font-black tracking-tight md:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Education <span className="text-primary">&</span> Learning
      </motion.h2>
      <p className="mb-14 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
        Formal study and continued learning supporting my software engineering practice.
      </p>

      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Education
          </h3>
          <div className="space-y-8">
            {education.map((item) => (
              <article key={item.institution} className="border-t border-border pt-5">
                <p className="mb-2 text-sm text-muted-foreground">{item.period}</p>
                <h4 className="font-display text-2xl font-bold">{item.qualification}</h4>
                <p className="mt-1 text-primary">{item.institution}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Certifications & Programs
          </h3>
          <div className="space-y-8">
            {learning.map((item) => (
              <article key={item.name} className="border-t border-border pt-5">
                <h4 className="font-display text-xl font-bold">{item.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{item.period}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Additional certificate details and credential links can be added when the original certificates are available.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Education;
