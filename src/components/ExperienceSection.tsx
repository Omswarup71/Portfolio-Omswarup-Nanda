import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "DevOps Engineer Intern",
    company: "Boostr Netwave Solutions Pvt. Ltd.",
    location: "Bhubaneshwar",
    period: "2025 – 2026",
    achievements: [
      "Deployed TalentSprout, a Django-based platform connecting university talent with freelance opportunities on AWS cloud infrastructure.",
      "Built Jenkins CI/CD pipelines using Groovy to automate build, testing, and deployment workflows.",
      "Containerized the application using Docker and deployed it on an AWS EKS Kubernetes cluster using YAML manifests.",
      "Implemented Blue-Green deployment strategy enabling zero-downtime production releases.",
      "Configured Kubernetes pods, services, and scaling policies to support a resilient microservice architecture.",
      "Achieved 99% application uptime and reduced deployment time by 80% through automation and optimized delivery pipelines."
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="container mx-auto max-w-3xl">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="mono text-primary text-sm mb-2">CAREER JOURNEY</p>

        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Work <span className="text-gradient">Experience</span>
        </h2>
      </motion.div>

      <div className="relative border-l-2 border-border pl-8 space-y-10">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -left-[2.55rem] top-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
              <Briefcase size={12} className="text-primary-foreground" />
            </div>

            <span className="mono text-xs text-primary">{exp.period}</span>

            <h3 className="font-bold text-lg mt-1">
              {exp.role}
            </h3>

            <p className="text-muted-foreground text-sm mb-2">
              {exp.company} • {exp.location}
            </p>

            <ul className="text-muted-foreground text-sm space-y-2 list-disc ml-4">
              {exp.achievements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;