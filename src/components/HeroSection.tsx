import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import heroImg from "@/assets/hero-bg.jpeg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm mb-4 tracking-widest uppercase">
            $ whoami
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
            Omswarup <span className="text-primary">Nanda</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-4">
            DevOps Engineer | Cloud & Automation Specialist
          </p>

          <p className="text-muted-foreground max-w-xl mb-8">
            I build scalable cloud infrastructure, automate CI/CD pipelines,
            and design resilient Kubernetes systems for modern applications.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mb-10">
            <a
              href="#projects"
              className="px-7 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-7 py-3 rounded-lg border border-border hover:border-primary hover:text-primary transition"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6">
            <a href="https://github.com/Omswarup71">
              <Github className="hover:text-primary transition" />
            </a>

            <a href="https://www.linkedin.com/in/omswarup-nanda/">
              <Linkedin className="hover:text-primary transition" />
            </a>

            <a href="mailto:omswarupnanda@gmail.com">
              <Mail className="hover:text-primary transition" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Animated Glow */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl animate-pulse"></div>

            {/* Image */}
            <img
              src={heroImg}
              alt="Omswarup Nanda"
              className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-primary shadow-xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10"
      >
        <ArrowDown className="animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;