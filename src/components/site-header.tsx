"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  UsersRound,
  Activity,
} from "lucide-react";
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"

      className={`wordmark ${light ? "text-white" : ""}`}
    >
      <Image
        src={light ? "/brand/pp-monogram-white.svg" : "/brand/pp-monogram.svg"}
        alt=""
        width={31}
        height={39}
        priority
      />
      <span>
        persevere<span className="font-normal"> precision</span>{" "}
        <small>BUILT WITH INTENTION.</small>
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}
const links = [
  ["Enterprise HRMS", "/products/hrms"],
  ["CPMS", "/products/cpms"],
  ["AI Solutions", "/solutions/ai-agents"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container-shell flex h-[88px] items-center justify-between gap-5">
        <Wordmark />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          <Dropdown.Root>
            <Dropdown.Trigger
              className={`nav-link inline-flex items-center gap-1.5 ${path.startsWith("/products") ? "active" : ""}`}
            >
              Products
              <ChevronDown size={14} />
            </Dropdown.Trigger>
            <Dropdown.Portal>
              <Dropdown.Content
                className="product-menu"
                sideOffset={20}
                align="start"
              >
                <Dropdown.Item asChild>
                  <Link href="/products/hrms">
                    <span className="menu-icon bg-blue-soft text-brand">
                      <UsersRound size={20} />
                    </span>
                    <span>
                      <strong>Enterprise HRMS</strong>
                      <small>Bring workplace operations together</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                </Dropdown.Item>
                <Dropdown.Item asChild>
                  <Link href="/products/cpms">
                    <span className="menu-icon bg-green-soft text-green">
                      <Activity size={20} />
                    </span>
                    <span>
                      <strong>
                        CPMS <em>Private preview</em>
                      </strong>
                      <small>Connect the practice, from end to end</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                </Dropdown.Item>
              </Dropdown.Content>
            </Dropdown.Portal>
          </Dropdown.Root>
          {links.slice(2).map(([label, href]) => (
            <Link
              href={href}
              key={href}
              className={`nav-link ${path === href ? "active" : ""}`}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact?interest=cpms"
          className="button button-primary hidden sm:inline-flex"
        >
          Book a demo
          <ArrowUpRight size={16} />
        </Link>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button className="icon-button lg:hidden" aria-label="Open menu">
              <Menu size={23} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="mobile-overlay" />
            <Dialog.Content className="mobile-menu">
              <div className="flex items-center justify-between border-b border-line pb-6">
                <Dialog.Title className="font-semibold">
                  Persevere Precision
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button className="icon-button" aria-label="Close menu">
                    <X />
                  </button>
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                Company and product navigation
              </Dialog.Description>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col py-5"
              >
                {links.map(([label, href]) => (
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    key={href}
                    aria-current={path === href ? "page" : undefined}
                    className="flex items-center justify-between border-b border-line py-5 text-xl"
                  >
                    {label}
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
              </nav>
              <Link
                href="/contact?interest=cpms"
                onClick={() => setOpen(false)}
                className="button button-primary"
              >
                Book a demo
                <ArrowUpRight size={17} />
              </Link>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
