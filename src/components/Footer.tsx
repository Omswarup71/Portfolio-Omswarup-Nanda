import { Github, Linkedin, Mail, Terminal, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8 px-4">

      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side */}
        <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
          <Terminal size={16} className="text-primary" />
          <span>© {year} Omswarup Nanda. All rights reserved.</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">

          <a
            href="mailto:omswarupnanda@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={18} />
          </a>

          <a
            href="https://github.com/Omswarup71"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/omswarup-nanda/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin size={18} />
          </a>

        </div>

        {/* Back to Top */}
        <motion.a
          href="#hero"
          whileHover={{ y: -3 }}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
        >
          <ArrowUp size={16} />
          Back to Top
        </motion.a>

      </div>

    </footer>
  );
};

export default Footer;