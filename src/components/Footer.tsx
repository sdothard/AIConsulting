import { Sparkles } from "lucide-react";

const links = {
  Services: [
    "AI Strategy",
    "Custom Assistants",
    "Predictive Analytics",
    "Process Automation",
    "Training",
  ],
  Company: ["About", "Blog", "Careers", "Contact"],
  Resources: ["Case Studies", "AI Readiness Quiz", "Newsletter", "Documentation"],
};

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-lg font-bold">
                AI <span className="text-accent">Consulting</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Practical AI solutions for businesses that want results, not
              research papers.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-card-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} AI Consulting. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="text-sm text-muted hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
