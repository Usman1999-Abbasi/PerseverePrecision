import Link from "next/link";
import { Wordmark } from "./site-header";
import { ArrowUpRight } from "lucide-react";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-6 max-w-xs text-sm leading-7 text-muted">
              Purposeful software for people,
              <br />
              practices, and the work between.
            </p>
          </div>
          <div>
            <h2 className="footer-label">OUR WORK</h2>
            <Link href="/products/hrms">Enterprise HRMS</Link>
            <Link href="/products/cpms">
              CPMS <span className="text-xs text-muted">· Private preview</span>
            </Link>
            <Link href="/solutions/ai-agents">AI Agents & Automation</Link>
          </div>
          <div>
            <h2 className="footer-label">THE COMPANY</h2>
            <Link href="/about">About Persevere Precision</Link>
            <Link href="/contact">
              Get in touch
              <ArrowUpRight size={14} />
            </Link>
            <a
              href="https://perseverehcm.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Enterprise HRMS
              <ArrowUpRight size={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-line py-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Persevere Precision. All rights
            reserved.
          </p>
          <p>Technology. Innovation. Precision.</p>
        </div>
      </div>
    </footer>
  );
}
