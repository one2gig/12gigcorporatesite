import React from 'react';
import { SiteLogo } from '@/components/SiteLogo';
import { cn } from '@/lib/utils';
import { useI18n } from '../i18n/I18nProvider';
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/site';

const PROMO_SLIDES = [
  '/app/luck1.jpeg',
  '/app/luck2.jpeg',
  '/app/luck3.jpeg',
  '/app/luck4.jpeg',
  '/app/luck5.jpeg',
  '/app/luck6.jpeg',
] as const;

function isAndroidDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
}

function AppStoreBadge({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 165 50" className="h-12 w-full sm:h-14" aria-hidden>
      <rect width="165" height="50" rx="8" fill="#000" />
      <g fill="#fff" transform="translate(14 10)">
        <path d="M16.2 6.2c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.8.8-3.7 1.9-.8 1-1.5 2.5-1.3 4 1.4.1 2.8-.7 3.7-1.8z" />
        <path d="M17.5 8c-2.1-.1-3.8 1.2-4.8 1.2s-2.6-1.1-4.2-1.1c-2.2.1-4.2 1.3-5.3 3.2-2.3 3.9-.6 9.7 1.6 12.9 1.1 1.6 2.3 3.3 4 3.2 1.6-.1 2.2-1 4.2-1s2.5 1 4.2 1c1.7 0 2.9-1.6 4-3.1 1.2-1.8 1.7-3.6 1.8-3.7-.1 0-3.4-1.3-3.4-5.1 0-3.2 2.6-4.7 2.7-4.8 1.5-2.2.4-4.3.3-4.4-1.3-.1-2.8 1-3.4 1.6z" />
      </g>
      <text x="48" y="20" fill="#fff" fontFamily="system-ui, -apple-system, sans-serif" fontSize="8">
        Download on the
      </text>
      <text x="48" y="36" fill="#fff" fontFamily="system-ui, -apple-system, sans-serif" fontSize="15" fontWeight="600">
        App Store
      </text>
      <title>{label}</title>
    </svg>
  );
}

function PlayStoreBadge({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 175 50" className="h-12 w-full sm:h-14" aria-hidden>
      <rect width="175" height="50" rx="8" fill="#000" />
      <g transform="translate(12 13)">
        <path fill="#4285F4" d="M1.1 1.1C.5 1.4.2 2 .2 2.6v19.2c0 .6.3 1.2.9 1.5L12.4 12.4Z" />
        <path fill="#34A853" d="M12.4 12.4 1.1 23.3c.6.4 1.4.4 2.2 0l14-8c1.1-.6 1.1-1.7 0-2.3Z" />
        <path fill="#FBBC04" d="M12.4 12.4 17.3 7.4 3.3 1.5C2.5 1.1 1.7 1.1 1.1 1.5Z" />
        <path fill="#EA4335" d="m12.4 12.4 4.9 5 3.9-2.2c1.1-.6 1.1-1.7 0-2.3l-3.9-2.2z" />
      </g>
      <text x="42" y="20" fill="#fff" fontFamily="system-ui, sans-serif" fontSize="8" letterSpacing="0.6">
        GET IT ON
      </text>
      <text x="42" y="36" fill="#fff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="600">
        Google Play
      </text>
      <title>{label}</title>
    </svg>
  );
}

function PromoCarousel({ alts }: { alts: readonly string[] }) {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const indexRef = React.useRef(0);
  const pausedRef = React.useRef(false);
  const [index, setIndex] = React.useState(0);

  const goTo = React.useCallback((next: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: next * scroller.clientWidth, behavior: 'smooth' });
  }, []);

  React.useEffect(() => {
    indexRef.current = index;
  }, [index]);

  React.useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onScroll = () => {
      const next = Math.round(scroller.scrollLeft / scroller.clientWidth);
      const clamped = Math.min(PROMO_SLIDES.length - 1, Math.max(0, next));
      setIndex(clamped);
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      goTo((indexRef.current + 1) % PROMO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [goTo]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <div
      className="w-full space-y-3"
      onPointerDown={pause}
      onPointerUp={resume}
      onPointerCancel={resume}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border bg-background [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROMO_SLIDES.map((src, i) => (
          <div key={src} className="aspect-[4/5] w-full min-w-full shrink-0 snap-center">
            <img src={src} alt={alts[i] ?? ''} className="h-full w-full object-contain" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2">
        {PROMO_SLIDES.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={alts[i]}
            aria-current={i === index ? true : undefined}
            className={cn(
              'h-2 rounded-full transition-all',
              i === index ? 'w-5 bg-primary' : 'w-2 bg-muted-foreground/35'
            )}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function AppDownload() {
  const { t } = useI18n();
  const p = t.appDownload;
  const playFirst = isAndroidDevice();

  const stores = playFirst
    ? [
        { href: PLAY_STORE_URL, label: p.playStore, badge: 'play' as const },
        { href: APP_STORE_URL, label: p.appStore, badge: 'apple' as const },
      ]
    : [
        { href: APP_STORE_URL, label: p.appStore, badge: 'apple' as const },
        { href: PLAY_STORE_URL, label: p.playStore, badge: 'play' as const },
      ];

  return (
    <div className="flex flex-col items-center px-5 py-12 text-center sm:py-16">
      <div className="flex w-full max-w-xl flex-col items-center gap-5">
        <SiteLogo size="lg" className="h-20 w-20" />
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{p.subtitle}</p>
        </div>
        <div className="flex w-full items-center justify-center gap-2 sm:gap-3">
          {stores.map((store) => (
            <a
              key={store.href}
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={store.label}
              className="inline-flex min-h-12 min-w-0 flex-1 max-w-[180px] items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {store.badge === 'apple' ? <AppStoreBadge label={store.label} /> : <PlayStoreBadge label={store.label} />}
            </a>
          ))}
        </div>
        <PromoCarousel alts={p.promoAlts} />
      </div>
    </div>
  );
}
