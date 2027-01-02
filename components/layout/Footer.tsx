import Link from 'next/link';
import { footer, isLive, site } from '@/content/site';
import { CookieSettingsLink } from './CookieSettingsLink';
import { Logo } from './Logo';

const linkClass = 'rounded-sm text-small text-muted-fg transition-colors hover:text-brand';

/** Footer (A6, B10.2): four link columns, newsletter, bottom line. */
export function Footer() {
  return (
    <footer className="bg-chrome text-fg">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-small text-muted-fg">{site.tagline}</p>
            <p className="mt-1 max-w-sm text-small text-muted-fg">{site.taglineSecondary}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="t-eyebrow text-fg">{column.title}</h2>
                <ul className="mt-4 space-y-3">
                  {column.links.filter(isLive).map((link) => (
                    <li key={link.label}>
                      {'action' in link && link.action === 'cookie-settings' ? (
                        <CookieSettingsLink label={link.label} className={linkClass} />
                      ) : (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-fg/15 pt-6 text-small text-muted-fg">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
