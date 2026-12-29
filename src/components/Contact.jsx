import { motion } from "framer-motion";
import { useState } from "react";
import { Computer, Link, Mail, Phone } from "lucide-react";
import { sendEmail } from "../services/emailService";

const socials = [
  { icon: Computer, label: "GitHub", href: "https://github.com/Benson-Mwanake", handle: "Benson-Mwanake" },
  { icon: Link, label: "LinkedIn", href: "https://www.linkedin.com/in/benson-mwanake/", handle: "benson-mwanake" },
  { icon: Mail, label: "Email", href: "mailto:bensonmwanake79@gmail.com", handle: "bensonmwanake79@gmail.com" },
  { icon: Phone, label: "Phone", href: "tel:+254706444363", handle: "+254 706 444 363" },
];

const inputClass =
  "w-full border border-zinc-800 bg-zinc-900 px-4 py-4 text-white placeholder:text-zinc-500 outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40";

const Contact = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const updateField = (field) => (event) => {
    setFormState((current) => ({ ...current, [field]: event.target.value }));
    if (status.type !== "idle") setStatus({ type: "idle", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus({ type: "loading", message: "Sending your message…" });

    try {
      await sendEmail(formState);
      setStatus({ type: "success", message: "Your message was sent successfully. I'll get back to you soon." });
      setFormState({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or contact me directly by email.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 flex min-h-screen items-center bg-black px-6 py-28 text-white">
      <div className="mx-auto w-full max-w-6xl">
        <motion.h2
          className="mb-6 text-5xl font-black md:text-7xl"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Build <br /><span className="text-primary">Together</span>
        </motion.h2>

        <p className="mb-16 max-w-2xl text-lg text-gray-400">
          Have a project, product idea, or engineering opportunity in mind? Let's talk.
        </p>

        <div className="grid gap-16 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-6" aria-describedby="contact-status">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={formState.name}
                onChange={updateField("name")}
                className={inputClass}
                minLength={2}
                maxLength={100}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formState.email}
                onChange={updateField("email")}
                className={inputClass}
                maxLength={254}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me a little about what you have in mind"
                value={formState.message}
                onChange={updateField("message")}
                className={inputClass + " resize-y"}
                minLength={10}
                maxLength={5000}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="min-h-12 bg-primary px-10 py-4 font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send Message"}
            </button>

            <p
              id="contact-status"
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={`min-h-6 text-sm ${
                status.type === "error" ? "text-red-400" :
                status.type === "success" ? "text-primary" : "text-gray-400"
              }`}
            >
              {status.message}
            </p>
          </form>

          <div className="space-y-6">
            <p className="text-sm uppercase tracking-widest text-gray-500">Direct Links</p>
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") || social.href.startsWith("tel:") ? undefined : "_blank"}
                rel={social.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                className="flex items-center gap-4 border-b border-zinc-800 py-4 transition hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                whileHover={{ x: 6 }}
              >
                <social.icon aria-hidden="true" className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-gray-500">{social.label}</p>
                  <p className="font-medium">{social.handle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
