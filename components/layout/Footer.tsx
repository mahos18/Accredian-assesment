import Link from "next/link";
import { Bird, ExternalLink, GitFork } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { SITE_NAME } from "@/constants/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-surface-card border-t border-surface-border"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link
              href="/"
              className="font-display font-bold text-xl text-white hover:text-brand-blue transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
              aria-label="Accredian home"
            >
              {SITE_NAME}
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Empowering the next generation of technical and strategic leaders
              through industry-led programs.
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://twitter.com/accredian"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Accredian on Twitter"
                className="p-2 rounded-lg text-text-muted hover:text-white hover:bg-surface-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                <Bird className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/company/accredian"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Accredian on LinkedIn"
                className="p-2 rounded-lg text-text-muted hover:text-white hover:bg-surface-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/accredian"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Accredian on GitHub"
                className="p-2 rounded-lg text-text-muted hover:text-white hover:bg-surface-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                <GitFork className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h3 className="text-white text-sm font-semibold tracking-wide">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-text-muted text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            © {currentYear} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-text-muted text-xs hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
            >
              Privacy Policy
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-text-muted text-xs hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
