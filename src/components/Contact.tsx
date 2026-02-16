"use client";

import { motion } from "framer-motion";
import { Send, Mail, Calendar, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 inline-block text-sm font-medium tracking-widest text-accent uppercase">
              Let&apos;s Talk
            </span>
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Ready to Put{" "}
              <span className="gradient-text">AI to Work?</span>
            </h2>
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-muted">
              Book a free 30-minute discovery call. We&apos;ll assess your
              current operations and identify the top 3 AI opportunities for
              your business — no strings attached.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Calendar className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold">Book a Discovery Call</p>
                  <p className="text-sm text-muted">
                    30 min — Free — No commitment
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-cyan/10">
                  <Mail className="h-5 w-5 text-accent-cyan" />
                </div>
                <div>
                  <p className="font-semibold">Email Us Directly</p>
                  <p className="text-sm text-muted">hello@aiconsulting.dev</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <form className="gradient-border rounded-2xl bg-card p-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Your company"
                  className="w-full rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  How can we help?
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project or challenge..."
                  className="w-full resize-none rounded-lg border border-card-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/25"
              >
                <Send className="h-4 w-4" />
                Send Message
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
