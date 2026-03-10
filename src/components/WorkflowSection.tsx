import { motion } from "framer-motion";
import {
  Code2,
  GitBranch,
  Cog,
  FlaskConical,
  ShieldCheck,
  Container,
  Database,
  Server,
  Activity,
  ArrowRight
} from "lucide-react";

const steps = [
  { icon: Code2, label: "Developer" },
  { icon: GitBranch, label: "Git Repository" },
  { icon: Cog, label: "CI Build" },
  { icon: FlaskConical, label: "Unit Tests" },
  { icon: ShieldCheck, label: "Security Scan" },
  { icon: Container, label: "Docker Image" },
  { icon: Database, label: "Container Registry" },
  { icon: Server, label: "Kubernetes Deploy" },
  { icon: Activity, label: "Monitoring" },
];

const WorkflowSection = () => (
  <section className="section-padding bg-card/30">
    <div className="container mx-auto max-w-6xl">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <p className="mono text-primary text-sm mb-2">
          AUTOMATED DELIVERY
        </p>

        <h2 className="text-3xl md:text-4xl font-bold">
          Production DevOps <span className="text-gradient">Pipeline</span>
        </h2>

        <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm">
          End-to-end automated CI/CD pipeline used to build, test,
          secure, containerize, deploy, and monitor cloud-native
          applications on Kubernetes infrastructure.
        </p>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0">

        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex items-center"
          >

            <div className="flex flex-col items-center gap-2 p-4 md:p-6 rounded-xl border border-border bg-card card-hover min-w-[110px]">

              <step.icon className="text-primary" size={28} />

              <span className="text-xs font-medium mono text-muted-foreground text-center">
                {step.label}
              </span>

            </div>

            {i < steps.length - 1 && (
              <ArrowRight
                className="text-primary mx-2 md:mx-3 hidden sm:block"
                size={20}
              />
            )}

          </motion.div>
        ))}

      </div>
    </div>
  </section>
);

export default WorkflowSection;