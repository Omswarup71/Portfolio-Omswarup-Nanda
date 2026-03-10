import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  { title: "Cloud Platforms", skills: ["AWS"] },
  { title: "Containers & Orchestration", skills: ["Docker", "Kubernetes"] },
  { title: "Infrastructure as Code", skills: ["Terraform", "Ansible"] },
  { title: "CI/CD", skills: ["GitHub Actions", "Jenkins", "GitLab CI"] },
  { title: "Monitoring & Observability", skills: ["Prometheus", "Grafana", "ELK Stack"] },
  { title: "Version Control", skills: ["Git", "GitHub"] },
  { title: "Operating Systems", skills: ["Linux", "Ubuntu", "Shell Scripting"] },
  { title: "Programming / Automation", skills: ["Python", "Bash", "YAML"] },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding bg-card/30">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="mono text-primary text-sm mb-2"></p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Tech <span className="text-gradient">Stack</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="p-5 rounded-xl border border-border bg-card card-hover"
          >
            <h3 className="font-semibold text-sm text-primary mb-3 mono">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
