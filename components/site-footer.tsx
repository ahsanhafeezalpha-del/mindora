import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { footerLinks } from "@/lib/content";
import { SunMark } from "@/components/ui/sun-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand brand--light" href="#home" aria-label="Mindora home">
              <SunMark className="brand-mark" />
              <span>Mindora</span>
            </a>
            <p>
              Smarter mental health,
              <br />
              powered by AI and human care.
            </p>
            <a className="footer-mail" href="mailto:hello@mindora.app">
              <Mail aria-hidden="true" strokeWidth={1.6} />
              hello@mindora.app
            </a>
          </div>

          <div className="footer-columns">
            {footerLinks.map((column) => (
              <div className="footer-column" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>
                        {link.label}
                        <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Mindora Health, Inc.</p>
          <p className="footer-note">Made for the quietly overwhelmed.</p>
          <a className="footer-top-link" href="#home">
            Back to top
            <ArrowUp aria-hidden="true" strokeWidth={1.6} />
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        Mindora
      </div>
    </footer>
  );
}
