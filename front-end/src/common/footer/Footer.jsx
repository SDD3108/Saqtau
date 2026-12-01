"use client";

import Link from "next/link";
import { privacyHref } from "@/src/feature/Privacy/links";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/src/components/Logo/Logo";

import { siteNavigation } from "@/src/utils/navigation";

export default function Footer({ c, locale = "ru" }) {
  return (
    <footer className="wrap">
      <div className="footer-top">
        <div>
          <Logo />
          <p>{c.footer}</p>
        </div>

        <nav>
          {siteNavigation(c).map(({ id, href, label }) => (
            <a key={id} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 SaqtauAI ·{" "}
          <a
            href="https://www.instagram.com/saqtau.ai/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ↗
          </a>
        </span>

        <span>Astana, Kazakhstan · {c.footerNote}</span>

        <Link
          href={privacyHref(locale)}
          className="inline-flex items-center gap-2"
        >
          {c.privacy}
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  );
}
