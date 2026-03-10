import { motion } from "framer-motion";
import { Server, Cloud, GitBranch, Settings } from "lucide-react";

const highlights = [
  { icon: Cloud, label: "Cloud Infrastructure", desc: "Designing & managing scalable cloud architectures on AWS" },
  { icon: Settings, label: "Automation", desc: "Automating repetitive tasks and infrastructure provisioning" },
  { icon: GitBranch, label: "CI/CD Pipelines", desc: "Building robust continuous integration and delivery pipelines" },
  { icon: Server, label: "Containerization", desc: "Deploying and orchestrating containers with Docker & Kubernetes" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="mono text-primary text-sm mb-2"></p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          About  <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-3xl">
         
          I'm DevOps Engineer dedicated to automating the software development lifecycle. With hands-on experience in the MERN stack, I bring a developer-centric approach to operations.
          I have a deep understanding of containerization with Docker, orchestration with Kubernetes, and managing cloud resources via Terraform. From setting up Ingress controllers and Auto-scaling groups on AWS to building robust CI/CD pipelines in Jenkins and GitHub Actions, My focus is on creating systems that are self-healing, observable, and easy to maintain.

          i am currently looking for opportunities where I can apply my automation skills to solve real-world infrastructure challenges.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {highlights.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 rounded-xl border border-border bg-card card-hover"
          >
            <item.icon className="text-primary mb-3" size={28} />
            <h3 className="font-semibold text-lg mb-1">{item.label}</h3>
            <p className="text-muted-foreground text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
