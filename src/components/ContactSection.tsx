import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, Phone } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert("Thank you for your message! I'll get back to you soon.");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="section-padding">

      <div className="container mx-auto max-w-4xl">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="mono text-primary text-sm mb-2">
            
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Get In <span className="text-gradient">Touch</span>
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* LEFT CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >

            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'm always open to discussing DevOps opportunities,
              cloud architecture, or collaboration on interesting
              projects. Feel free to reach out!
            </p>

            {/* Contact Links */}
            <div className="space-y-4">

              <a
                href="mailto:omswarupnanda@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={18} className="text-primary" />
                <span className="text-sm">
                  omswarupnanda@gmail.com
                </span>
              </a>

              <a
                href="tel:8984658396"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone size={18} className="text-primary" />
                <span className="text-sm">
                  8984658396
                </span>
              </a>

              <a
                href="https://github.com/Omswarup71"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={18} className="text-primary" />
                <span className="text-sm">
                  github.com/Omswarup71
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/omswarup-nanda/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={18} className="text-primary" />
                <span className="text-sm">
                  linkedin.com/in/omswarup-nanda
                </span>
              </a>

            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="mailto:omswarupnanda@gmail.com"
                className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition"
              >
                Email Me
              </a>

              <a
                href="tel:8984658396"
                className="px-6 py-3 rounded-lg border border-border hover:border-primary hover:text-primary transition"
              >
                Schedule Call
              </a>

              <a
                href="https://www.linkedin.com/in/omswarup-nanda/"
                target="_blank"
                className="px-6 py-3 rounded-lg border border-border hover:border-primary hover:text-primary transition"
              >
                Connect LinkedIn
              </a>

            </div>

          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Your Name"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition text-sm"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              maxLength={255}
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition text-sm"
            />

            <textarea
              placeholder="Your Message"
              required
              maxLength={1000}
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition text-sm resize-none"
            />

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
            >
              <Send size={16} />
              Send Message
            </button>

          </motion.form>

        </div>
      </div>

    </section>
  );
};

export default ContactSection;