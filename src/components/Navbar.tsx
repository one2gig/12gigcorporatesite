import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { corp } from '../content/corp';
import { useI18n } from '../i18n/I18nProvider';
import { useTx } from './corp/blocks';
import { Icon } from './corp/Icon';

const LINKS = [
  { href: '/about', label: corp.nav.about },
  { href: '/for-giggers', label: corp.nav.giggers },
  { href: '/for-users', label: corp.nav.users },
  { href: '/partnerships', label: corp.nav.partnerships },
  { href: '/impact', label: corp.nav.impact },
  { href: '/news', label: corp.nav.news },
  { href: '/contact', label: corp.nav.contact },
] as const;

export function Brand() {
  return (
    <Link to="/" className="cg-brand" aria-label="12Gig home">
      <img src="/logo.webp" alt="12Gig logo" width="45" height="45" />
      <span>12gig</span>
    </Link>
  );
}

export function Navbar() {
  const tx = useTx();
  const { locale, setLocale } = useI18n();
  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="cg-header">
      <div className="cg-wrap cg-nav">
        <Brand />
        <nav className={`cg-navlinks${open ? ' cg-open' : ''}`} id="navlinks" aria-label="Main navigation">
          {LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) => (isActive ? 'cg-active' : undefined)}
            >
              {tx(link.label)}
            </NavLink>
          ))}
        </nav>
        <div className="cg-navright">
          <div className="cg-lang" aria-label={locale === 'ms' ? 'Bahasa' : 'Language'}>
            <button
              type="button"
              className={locale === 'en' ? 'cg-active' : undefined}
              aria-pressed={locale === 'en'}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={locale === 'ms' ? 'cg-active' : undefined}
              aria-pressed={locale === 'ms'}
              onClick={() => setLocale('ms')}
            >
              BM
            </button>
          </div>
          <Link className="cg-btn cg-primary cg-navbtn" to="/app">
            {tx(corp.nav.getApp)}
          </Link>
          <button
            type="button"
            className="cg-mobile-menu"
            aria-expanded={open}
            aria-controls="navlinks"
            aria-label={tx(corp.nav.menu)}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
