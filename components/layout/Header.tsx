'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ctas, mainNav, isLive } from '@/content/site';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

const navLinkClass =
  'rounded-sm px-3 py-2 text-[14px] font-medium text-fg transition-colors hover:text-brand';

/**
 * 56px tall and white, with a thin line below. It is not sticky. Until 2 Jan
 * 2027 it was navy, the same as the product's top bar; the product still has
 * the navy bar until it moves to the lilac and peach colours too.
 */
export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-14 max-w-container items-center justify-between gap-4 px-4 md:px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {mainNav.filter(isLive).map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
          <Link href="/about" className={navLinkClass}>
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {/* A plain anchor, not next/link: /app is a different application behind the
          same nginx, not a route in this Next.js site. <Link> client-routes to it
          and prefetches an RSC payload at /app/signin/index.txt, which does not
          exist -- the login button 404ed on a file nobody asked for. */}
          <a href={ctas.login.href} className={navLinkClass}>
            Sign in
          </a>
          <Button href={ctas.install.href} variant="nav" arrow={false}>
            {ctas.install.label}
          </Button>
        </div>

        {/* On phones the install button is always in the bar, so nothing on the
            page (such as the cookie box) can hide the only way to install. */}
        <div className="flex items-center gap-1 lg:hidden">
          <Button href={ctas.install.href} variant="nav" arrow={false}>
            <span>
              Install<span className="max-sm:sr-only"> on Shopify</span>
            </span>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
