"use client";

import { motion } from "framer-motion";
import {
  Brain,
  MessageSquare,
  BarChart3,
  Workflow,
  Shield,
  Lightbulb,
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Strategy & Roadmap",
    description:
      "We audit your operations, identify high-impact AI opportunities, and build a prioritized implementation roadmap tied to real business outcomes.",
    accent: "text-accent",
  },
  {
    icon: MessageSquare,
    title: "Custom AI Assistants",
    description:
      "Purpose-built AI agents for your team — customer support bots, internal knowledge bases, document processing, and workflow automation.",
    accent: "text-accent-cyan",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description:
      "Transform your data into foresight. Demand forecasting, churn prediction, pricing optimization, and anomaly detection.",
    accent: "text-accent-green",
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description:
      "Eliminate repetitive work. We connect AI to your existing tools — CRM, ERP, email, documents — to automate end-to-end workflows.",
    accent: "text-accent",
  },
  {
    icon: Shield,
    title: "AI Governance & Compliance",
    description:
      "Responsible AI frameworks, bias audits, data privacy compliance, and model monitoring to keep your AI safe and trustworthy.",
    accent: "text-accent-cyan",
  },
  {
    icon: Lightbulb,
    title: "Team Training & Enablement",
    description:
      "Hands-on workshops and ongoing coaching so your team can leverage AI tools confidently — from prompt engineering to building internal tools.",
    accent: "text-accent-green",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-accent uppercase">
            What We Do
          </span>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            AI Services That{" "}
            <span className="gradient-text">Move the Needle</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Not every problem needs AI. We help you find the ones that do — and
            solve them fast.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="gradient-border group rounded-2xl bg-card p-8 transition-all hover:bg-card/80"
            >
              <service.icon
                className={`mb-4 h-8 w-8 ${service.accent}`}
              />
              <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
              <p className="leading-relaxed text-muted">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
