import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Computer,
} from "lucide-react";

const projects = [
  {
    title: "MobiBridge",
    category: "HealthTech · Healthcare Coordination",
    image: "/images/mobibridge.png",
    description:
      "I'm building MobiBridge, an early-stage healthcare coordination platform for clinics, NGOs, and field teams. Its product workflows bring together mobility-aid requests, inventory visibility, reservations, allocations, and delivery coordination. The MVP is in development and being prepared for validation with potential pilot organisations.",
    tech: [
      "React",
      "TypeScript",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "Drizzle ORM",
      "REST APIs",
    ],
    color: "from-emerald-500/35 via-teal-500/20 to-cyan-500/10",
    github: "https://github.com/Benson-Mwanake/MobiBridge",
    live: "https://mobibridge.co.ke",
  },
  {
    title: "AfyaLink KE",
    category: "Healthcare Application",
    image: "/images/afyalink.png",
    description:
      "Developed a healthcare application with patient, provider, and administrator experiences. The project focuses on responsive dashboards, API-connected workflows, and clear interfaces for different user roles.",
    tech: [
      "React",
      "JavaScript",
      "CSS",
      "Context API",
      "REST APIs",
      "Jest",
      "Tailwind CSS",
    ],
    color: "from-orange-500/40 via-amber-500/20 to-red-500/10",
    github: "https://github.com/Benson-Mwanake/Afya-ke",
    live: "https://afya-ke.netlify.app/",
  },
  {
    title: "GadgetReview",
    category: "Technology Review Application",
    image: "/images/afyalink.png",
    description:
      "Built a product-review application with CRUD workflows, authentication, protected routes, and dynamic filtering, bringing together frontend interactions and backend API functionality.",
    tech: ["React", "JavaScript", "JWT Authentication", "REST APIs", "Python"],
    color: "from-cyan-400/35 via-blue-500/20 to-indigo-500/10",
    github: "https://github.com/Benson-Mwanake/GadgetReview",
    live: "https://gadgetreviewsite.netlify.app/",
  },
  {
    title: "GitHub Search App",
    category: "GitHub API Integration",
    image: "/images/afyalink.png",
    description:
      "Built a lightweight search interface that uses the GitHub API to find profiles and repositories, with debounced queries and dynamically rendered results.",
    tech: ["JavaScript", "GitHub API", "HTML5", "CSS3"],
    color: "from-fuchsia-500/35 via-violet-500/20 to-purple-500/10",
    github: "https://github.com/Benson-Mwanake/github-search-app",
    live: "https://benson-mwanake.github.io/github-search-app/",
  },
];

const Projects = () => {
  const scrollRef = useRef(null);
  const isAutoScrolling = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const child = container.children[index];
    if (!child) return;

    isAutoScrolling.current = true;
    setCurrentIndex(index);
    child.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setTimeout(() => {
      isAutoScrolling.current = false;
    }, 500);
  };

  const handleScroll = () => {
    if (isAutoScrolling.current) return;
    const container = scrollRef.current;
    if (!container) return;

    const children = Array.from(container.children);
    let closestIndex = 0;
    let closestDistance = Infinity;

    children.forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const screenCenter = window.innerWidth / 2;
      const childCenter = rect.left + rect.width / 2;
      const distance = Math.abs(screenCenter - childCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentIndex(closestIndex);
  };

  const next = () => scrollToIndex((currentIndex + 1) % projects.length);
  const prev = () =>
    scrollToIndex((currentIndex - 1 + projects.length) % projects.length);

  return (
    <section className="relative py-32 overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-6xl md:text-8xl font-black tracking-tight">
          Selected Work
        </h2>
        <p className="text-muted-foreground text-lg mt-5 max-w-xl">
          A selection of applications and product work, from responsive
          interfaces to full-stack workflows.
        </p>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="max-w-7xl mx-auto px-6 flex items-center gap-10 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {projects.map((project, index) => {
          const isActive = currentIndex === index;

          return (
            <div
              key={project.title}
              onClick={() => scrollToIndex(index)}
              className={`flex-shrink-0 cursor-pointer w-[85vw] sm:w-[70vw] lg:w-[38rem] transition-all duration-700 ease-out ${
                isActive ? "scale-100 opacity-100" : "scale-[0.88] opacity-30"
              }`}
            >
              <motion.div
                whileHover={{ y: isActive ? -8 : -2 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden border border-border bg-secondary h-[36rem]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_45%)]" />
                <div className={`absolute -inset-10 blur-3xl opacity-40 bg-gradient-to-br ${project.color}`} />

                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                  <div className="flex justify-end gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="w-11 h-11 border border-white/10 bg-black/30 backdrop-blur-md flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
                    >
                      <Computer className="w-4 h-4" />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} website`}
                      className="w-11 h-11 border border-white/10 bg-black/30 backdrop-blur-md flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div>
                    <p className="text-primary text-xs uppercase tracking-[0.25em] mb-3">
                      {project.category}
                    </p>
                    <h3 className="text-4xl font-black mb-5 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 text-sm border border-white/10 bg-black/20 backdrop-blur-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {isActive && (
                  <div className="absolute inset-0 ring-1 ring-white/10" />
                )}
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center items-center gap-6 mt-14">
        <button
          onClick={prev}
          aria-label="Previous project"
          className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
        >
          <ChevronLeft />
        </button>
        <p className="text-muted-foreground text-sm tracking-widest">
          {currentIndex + 1} / {projects.length}
        </p>
        <button
          onClick={next}
          aria-label="Next project"
          className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300"
        >
          <ChevronRight />
        </button>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Projects;
