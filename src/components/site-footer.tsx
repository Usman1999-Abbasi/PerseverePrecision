import Link from "next/link";
import { Wordmark } from "./site-header";
import { ArrowUpRight, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://pk.linkedin.com/company/persevere-precision-technologies",
    icon: LinkedinIcon,
    modifier: "social-link--linkedin",
  },
  {
    label: "X",
    href: "https://x.com/persevere_tech",
    icon: XIcon,
    modifier: "social-link--x",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596938820666",
    icon: FacebookIcon,
    modifier: "social-link--facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/persevere_precision_tech/",
    icon: InstagramIcon,
    modifier: "social-link--instagram",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCw-l519r8UMMiIFlWUUaKnA",
    icon: YoutubeIcon,
    modifier: "social-link--youtube",
  },
] as const;

function LinkedinIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9.98h3.96V21H3V9.98ZM9.5 9.98h3.8v1.5h.05c.53-.98 1.82-2 3.75-2 4 0 4.74 2.5 4.74 5.76V21h-3.96v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21H9.5V9.98Z" />
    </svg>
  );
}

function FacebookIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.1c0-.8.22-1.35 1.4-1.35h1.5V5.24C15.9 5.1 15 5 13.95 5c-2.23 0-3.75 1.36-3.75 3.86v2.14H7.8v2.8h2.4V21h3.3Z" />
    </svg>
  );
}

function XIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 3h3.6l4.1 5.6L16.3 3H19l-6.1 7.9L19.4 21h-3.6l-4.4-6-5 6H3.4l6.5-8.3L4 3Zm2.4 1.6 10.5 14.8h1.6L8 4.6H6.4Z" />
    </svg>
  );
}

function InstagramIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.6 7.6a2.5 2.5 0 0 0-1.76-1.77C18.1 5.4 12 5.4 12 5.4s-6.1 0-7.84.43A2.5 2.5 0 0 0 2.4 7.6 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.4 2.5 2.5 0 0 0 1.76 1.77C5.9 18.6 12 18.6 12 18.6s6.1 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.4ZM10.1 15.1V8.9L15.3 12l-5.2 3.1Z" />
    </svg>
  );
}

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
            <a
              href="mailto:info@persevereprecision.com"
              className="mt-5 inline-flex items-center gap-2 text-sm"
            >
              <Mail size={15} />
              info@persevereprecision.com
            </a>
            <div className="social-row">
              {socialLinks.map(({ label, href, icon: Icon, modifier }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Persevere Precision on ${label}`}
                  className={`social-link ${modifier}`}
                >
                  <Icon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2 className="footer-label">OUR WORK</h2>
            <Link href="/products/hrms">Persevere HCM</Link>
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
              Visit Persevere HCM
              <ArrowUpRight size={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-2 text-xs text-muted">
              Persevere HCM is a product by Persevere Precision.
            </p>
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
