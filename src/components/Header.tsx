"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { company } from "@/data/company";
import { PhoneLinks } from "@/components/PhoneLinks";
import { WhatsAppLinks } from "@/components/WhatsAppLinks";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const mainLinks = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetlerimiz", dropdown: "services" as const },
  { href: "/projeler", label: "Projeler", dropdown: "projects" as const },
  { href: "/ruhsatlar", label: "İnşaat Ruhsatlarımız" },
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "Bize Ulaşın" },
] as const;

function DropdownShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-white/15 bg-[#1a1a1a]/92 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileExpand, setMobileExpand] = useState<string | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (open) {
        setHidden(false);
        lastY.current = y;
        return;
      }

      const delta = y - lastY.current;

      if (y < 40) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -8) {
        setHidden(false);
      }

      lastY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
    setMobileExpand(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const servicesActive = pathname.startsWith("/hizmetler");
  const projectsActive = pathname.startsWith("/projeler");
  const headerHidden = hidden && !open;

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled && !open
            ? "border-b border-white/10 bg-black/90 backdrop-blur-md"
            : open
              ? "bg-transparent"
              : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
        initial={false}
        animate={{
          y: headerHidden ? "-100%" : "0%",
          opacity: headerHidden ? 0 : 1,
        }}
        transition={{
          y: {
            duration: headerHidden ? 0.45 : 0.95,
            ease: headerHidden ? [0.4, 0, 1, 1] : [0.22, 1, 0.36, 1],
          },
          opacity: {
            duration: headerHidden ? 0.3 : 0.85,
            ease: "easeOut",
          },
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/" className={`group flex items-center gap-2.5 ${open ? "invisible" : ""}`}>
            <Image
              src={company.logo}
              alt={company.name}
              width={112}
              height={112}
              priority
              quality={100}
              unoptimized
              className="h-12 w-12 rounded-full object-contain md:h-14 md:w-14"
            />
            <div className="leading-none">
              <span className="block font-display text-lg tracking-[0.22em] text-gold-soft transition group-hover:text-gold md:text-xl">
                ERKAM
              </span>
              <span className="mt-1 hidden text-[10px] uppercase tracking-[0.18em] text-steel sm:block">
                İnşaat
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {mainLinks.map((link) => {
              if ("dropdown" in link && link.dropdown === "services") {
                return (
                  <div key={link.href} className="group/nav relative">
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1.5 py-7 text-[12px] uppercase tracking-[0.18em] transition group-hover/nav:text-gold ${
                        servicesActive ? "text-gold" : "text-foreground/85"
                      }`}
                    >
                      {link.label}
                    </Link>

                    <div className="invisible absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-1 opacity-0 transition duration-200 group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:opacity-100">
                      <DropdownShell>
                        <ul>
                          {services.map((service, i) => (
                            <li key={service.id} className="group/item relative">
                              {i > 0 && <div className="mx-4 h-px bg-white/10" />}
                              <Link
                                href={`/hizmetler#${service.id}`}
                                className="flex items-center justify-between gap-6 px-5 py-3.5 text-[14px] text-white/90 transition hover:bg-white/[0.06] hover:text-gold"
                              >
                                <span>{service.shortTitle}</span>
                                {service.items.length > 0 && (
                                  <span className="text-white/45 transition group-hover/item:text-gold" aria-hidden>
                                    ›
                                  </span>
                                )}
                              </Link>

                              {service.items.length > 0 && (
                                <div className="invisible absolute left-[calc(100%-2px)] top-0 z-[60] pl-2 opacity-0 transition duration-150 group-hover/item:visible group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:opacity-100">
                                  <DropdownShell className="min-w-[280px]">
                                    <ul>
                                      {service.items.map((item, j) => (
                                        <li key={item.slug}>
                                          {j > 0 && <div className="mx-4 h-px bg-white/10" />}
                                          <Link
                                            href={`/hizmetler/${item.slug}`}
                                            className="block px-5 py-3.5 text-[13px] text-white/85 transition hover:bg-white/[0.06] hover:text-gold"
                                          >
                                            {item.title}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </DropdownShell>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </DropdownShell>
                    </div>
                  </div>
                );
              }

              if ("dropdown" in link && link.dropdown === "projects") {
                return (
                  <div key={link.href} className="group/nav relative">
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1.5 py-7 text-[12px] uppercase tracking-[0.18em] transition group-hover/nav:text-gold ${
                        projectsActive ? "text-gold" : "text-foreground/85"
                      }`}
                    >
                      {link.label}
                    </Link>

                    <div className="invisible absolute left-1/2 top-full z-50 w-[280px] -translate-x-1/2 pt-1 opacity-0 transition duration-200 group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:opacity-100">
                      <DropdownShell>
                        <ul>
                          {projects.map((project, i) => (
                            <li key={project.slug}>
                              {i > 0 && <div className="mx-4 h-px bg-white/10" />}
                              <Link
                                href={`/projeler/${project.slug}`}
                                className="block px-5 py-3.5 text-[14px] text-white/90 transition hover:bg-white/[0.06] hover:text-gold"
                              >
                                {project.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </DropdownShell>
                    </div>
                  </div>
                );
              }

              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[12px] uppercase tracking-[0.18em] transition ${
                    active ? "text-gold" : "text-foreground/85 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className={`relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden ${
              open ? "invisible" : ""
            }`}
            aria-label="Menüyü aç"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span className="block h-[2.5px] w-3 rounded-full bg-white" />
            <span className="block h-[2.5px] w-6 rounded-full bg-white" />
            <span className="block h-[2.5px] w-3 rounded-full bg-white" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-[#111111] lg:hidden"
            style={{ paddingTop: "env(safe-area-inset-top)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-contain"
                />
                <span className="font-display text-xl tracking-[0.22em] text-gold-soft">
                  ERKAM
                </span>
              </Link>

              <button
                type="button"
                aria-label="Menüyü kapat"
                className="flex h-11 w-11 items-center justify-center text-white"
                onClick={() => setOpen(false)}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col items-center justify-center gap-5 overflow-y-auto px-6 py-6">
              {mainLinks.map((link, i) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                if ("dropdown" in link && link.dropdown === "services") {
                  const expanded = mobileExpand === "services";
                  return (
                    <motion.div
                      key={link.href}
                      className="w-full max-w-sm text-center"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + i * 0.05, duration: 0.3 }}
                    >
                      <button
                        type="button"
                        onClick={() => setMobileExpand(expanded ? null : "services")}
                        className={`text-[22px] font-medium uppercase tracking-[0.14em] ${
                          active || expanded ? "text-gold" : "text-white"
                        }`}
                      >
                        {link.label}
                      </button>
                      {expanded && (
                        <div className="mt-4 space-y-4 text-left">
                          {services.map((service) => (
                            <div key={service.id}>
                              <Link
                                href={`/hizmetler#${service.id}`}
                                onClick={() => setOpen(false)}
                                className="block text-sm font-medium text-gold-soft"
                              >
                                {service.shortTitle}
                              </Link>
                              <ul className="mt-2 space-y-2 border-l border-white/15 pl-3">
                                {service.items.map((item) => (
                                  <li key={item.slug}>
                                    <Link
                                      href={`/hizmetler/${item.slug}`}
                                      onClick={() => setOpen(false)}
                                      className="text-sm text-white/70 hover:text-gold"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                }

                if ("dropdown" in link && link.dropdown === "projects") {
                  const expanded = mobileExpand === "projects";
                  return (
                    <motion.div
                      key={link.href}
                      className="w-full max-w-sm text-center"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + i * 0.05, duration: 0.3 }}
                    >
                      <button
                        type="button"
                        onClick={() => setMobileExpand(expanded ? null : "projects")}
                        className={`text-[22px] font-medium uppercase tracking-[0.14em] ${
                          active || expanded ? "text-gold" : "text-white"
                        }`}
                      >
                        {link.label}
                      </button>
                      {expanded && (
                        <ul className="mt-4 space-y-2 text-left">
                          {projects.map((project) => (
                            <li key={project.slug}>
                              <Link
                                href={`/projeler/${project.slug}`}
                                onClick={() => setOpen(false)}
                                className="block text-sm text-white/75 hover:text-gold"
                              >
                                {project.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`text-[22px] font-medium uppercase tracking-[0.14em] transition ${
                        active ? "text-gold" : "text-white hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div
              className="px-6"
              style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
            >
              <div className="mx-auto mb-6 h-px max-w-xs bg-white/15" />
              <div className="flex flex-col items-center gap-2 text-center text-sm text-white/55">
                <PhoneLinks linkClassName="hover:text-gold" />
                <WhatsAppLinks
                  className="space-y-1"
                  linkClassName="inline-flex items-center justify-center gap-1.5 text-[#25D366] hover:text-[#3de07a]"
                  showLabel={false}
                />
                <a href={company.emailHref} className="hover:text-gold">
                  {company.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
