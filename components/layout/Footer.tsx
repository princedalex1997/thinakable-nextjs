import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_LIST } from '@/data/siteData';
import { Reveal } from '@/components/motion/Reveal';

const FOOTER_SERVICES = [
  { label: 'Custom Software Development', href: '/services' },
  { label: 'Web Development', href: '/services' },
  { label: 'Mobile App Development', href: '/services' },
  { label: 'AI Solutions', href: '/services' },
  { label: 'ERP & Business Applications', href: '/services' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface-muted py-16 text-muted md:py-20">
      <span
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[19vw] font-bold leading-none tracking-tighter text-foreground opacity-[0.035]"
        aria-hidden="true"
      >
        THINKABLE
      </span>

      <div className="shell relative z-10">
        <div className="stagger grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <Reveal variant="fadeInUp" className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="Thinkable Innovations home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold text-primary-foreground shadow-soft transition-transform duration-200 group-hover:scale-[1.04]">
                T
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                Thinkable <span className="font-semibold text-muted">Innovations</span>
              </span>
            </Link>
            <p className="text-sm font-semibold text-foreground">
              {COMPANY_INFO.primaryTagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {COMPANY_INFO.shortDescription}
            </p>
            <div className="space-y-1 text-xs text-muted">
              <p>
                <span className="font-semibold text-foreground">Business Type:</span>{' '}
                {COMPANY_INFO.businessType}
              </p>
              <p>
                <span className="font-semibold text-foreground">Proprietor:</span>{' '}
                {COMPANY_INFO.proprietor}
              </p>
            </div>
          </Reveal>

          <Reveal variant="fadeInUp" className="space-y-4 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Services
            </h2>
            <ul className="space-y-3 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-underline text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="fadeInUp" className="space-y-4 lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Products
            </h2>
            <ul className="space-y-3 text-sm">
              {PRODUCTS_LIST.map((product) => (
                <li key={product.id}>
                  <Link
                    href="/products"
                    className="link-underline text-muted transition-colors hover:text-foreground"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="fadeInUp" className="space-y-4 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Company
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY_INFO.phoneClean}`}
                  className="link-underline text-muted transition-colors hover:text-foreground"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="link-underline break-all text-muted transition-colors hover:text-foreground"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span className="text-muted">{COMPANY_INFO.location}</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs">
              <Link
                href="/about"
                className="link-underline text-muted transition-colors hover:text-foreground"
              >
                About
              </Link>
              <Link
                href="/portfolio"
                className="link-underline text-muted transition-colors hover:text-foreground"
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                className="link-underline text-muted transition-colors hover:text-foreground"
              >
                Contact
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal
          variant="fadeIn"
          className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-muted sm:flex-row"
        >
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacy-policy"
              className="link-underline text-muted transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="link-underline text-muted transition-colors hover:text-foreground"
            >
              Terms &amp; Conditions
            </Link>
          </div>
          <span className="text-xs font-semibold text-muted">
            © {year} Thinkable Innovations
          </span>
        </Reveal>
      </div>
    </footer>
  );
}
