import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
}

const projects: Project[] = [
  {
    title: "CI/CD Pipeline Automation",
    description: "Automated build, test, and deployment using GitHub Actions and Docker. Reduced deployment time by 70% and eliminated manual errors.",
    tech: ["GitHub Actions", "Docker", "AWS ECR", "Bash"],
    highlights: ["Multi-stage builds", "Automated testing", "Blue-green deployments"],
  },
  {
    title: "Kubernetes Microservices Deployment",
    description: "Containerized microservices deployed on Kubernetes cluster with auto-scaling, service mesh, and rolling updates.",
    tech: ["Kubernetes", "Docker", "Helm", "Istio"],
    highlights: ["Horizontal Pod Autoscaler", "Service mesh", "ConfigMaps & Secrets"],
  },
  {
    title: "Infrastructure as Code with Terraform",
    description: "Automated provisioning of cloud infrastructure using Terraform modules. Managed VPCs, EC2, RDS, and S3 across multiple environments.",
    tech: ["Terraform", "AWS", "Python", "S3 Backend"],
    highlights: ["Module-based architecture", "State management", "Multi-env deployment"],
  },
  {
    title: "Monitoring & Logging Stack",
    description: "Implemented Prometheus and Grafana monitoring with centralized logging using ELK Stack for complete observability.",
    tech: ["Prometheus", "Grafana", "ELK Stack", "AlertManager"],
    highlights: ["Custom dashboards", "Alert rules", "Log aggregation"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="mono text-primary text-sm mb-2"></p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          DevOps <span className="text-gradient">Projects</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 rounded-xl border border-border bg-card card-hover group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <div className="flex gap-2">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={18} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              {project.description}
            </p>
            <div className="mb-3">
              <p className="text-xs text-primary mono mb-1">Architecture:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-0.5 text-xs rounded bg-secondary text-primary mono">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
