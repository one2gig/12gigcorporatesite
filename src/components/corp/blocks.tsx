import React from 'react';
import { Link } from 'react-router-dom';
import { corp, type L } from '../../content/corp';
import { useI18n } from '../../i18n/I18nProvider';
import { APP_STORE_URL, MARKETPLACE_URL, PLAY_STORE_URL } from '../../lib/site';
import { Icon, type IconName } from './Icon';

export function useTx() {
  const { locale } = useI18n();
  return React.useCallback((text: L) => text[locale], [locale]);
}

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="cg-page">{children}</div>;
}

export function Btn({
  href,
  kind = 'primary',
  children,
}: {
  href: string;
  kind?: 'primary' | 'secondary' | 'light' | 'white';
  children: React.ReactNode;
}) {
  const className = `cg-btn cg-${kind}`;
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a
        className={className}
        href={href}
        {...(href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={href}>
      {children}
    </Link>
  );
}

export function TextLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a
        className={className}
        href={href}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={href}>
      {children}
    </Link>
  );
}

export function Intro({
  eye,
  title,
  body,
  actions,
}: {
  eye: string;
  title: string;
  body: string;
  actions?: React.ReactNode;
}) {
  const tx = useTx();
  return (
    <section className="cg-pagehero">
      <div className="cg-wrap">
        <div className="cg-breadcrumb">
          <TextLink href="/">{tx(corp.nav.home)}</TextLink>
          {' / '}
          {eye}
        </div>
        <div className="cg-eyebrow">{eye}</div>
        <h1>{title}</h1>
        <p>{body}</p>
        {actions ? <div className="cg-hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}

export function Section({
  children,
  tone = '',
  id,
}: {
  children: React.ReactNode;
  tone?: '' | 'white' | 'soft';
  id?: string;
}) {
  return (
    <section className={`cg-section ${tone ? `cg-${tone}` : ''}`} id={id}>
      <div className="cg-wrap">{children}</div>
    </section>
  );
}

export function Heading({
  eye,
  title,
  desc,
}: {
  eye: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="cg-section-head">
      <div>
        <div className="cg-eyebrow">{eye}</div>
        <h2>{title}</h2>
      </div>
      {desc ? <p>{desc}</p> : null}
    </div>
  );
}

export function Card({
  icon,
  title,
  body,
  href,
  action,
  feature,
}: {
  icon: IconName;
  title: string;
  body: string;
  href?: string;
  action?: string;
  feature?: boolean;
}) {
  return (
    <article className={`cg-card${feature ? ' cg-feature' : ''}`}>
      <div className="cg-iconbox">
        <Icon name={icon} />
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
      {href && action ? (
        <TextLink href={href} className="cg-link">
          {action}
        </TextLink>
      ) : null}
    </article>
  );
}

export function Stores() {
  const tx = useTx();
  return (
    <div className="cg-store-links">
      <a className="cg-store" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
        <Icon name="play" />
        <span>
          <small>{tx(corp.stores.play)}</small>
          <strong>Google Play</strong>
        </span>
      </a>
      <a className="cg-store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        <Icon name="apple" />
        <span>
          <small>{tx(corp.stores.apple)}</small>
          <strong>App Store</strong>
        </span>
      </a>
    </div>
  );
}

export function Categories() {
  const tx = useTx();
  const c = corp.categories;
  return (
    <Section tone="white" id="services">
      <Heading eye={tx(c.eye)} title={tx(c.title)} desc={tx(c.desc)} />
      <div className="cg-category-grid">
        {c.items.map((item) => (
          <a
            key={item.slug}
            className="cg-category"
            href={`${MARKETPLACE_URL}directory/${item.slug}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name={item.icon} />
            <h3>{tx(item.title)}</h3>
            <p>{tx(item.body)}</p>
          </a>
        ))}
      </div>
      <div className="cg-section-foot">
        <Btn href={MARKETPLACE_URL} kind="secondary">
          {tx(c.all)}
        </Btn>
      </div>
    </Section>
  );
}

export function Steps({ initial = 'user' }: { initial?: 'user' | 'gigger' }) {
  const tx = useTx();
  const [role, setRole] = React.useState(initial);
  const items = role === 'user' ? corp.steps.users : corp.steps.giggers;
  return (
    <Section tone="white" id="how">
      <Heading eye={tx(corp.steps.eye)} title={tx(corp.steps.title)} desc={tx(corp.steps.desc)} />
      <div className="cg-stepshell">
        <div className="cg-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={role === 'user'}
            onClick={() => setRole('user')}
          >
            {tx(corp.steps.user)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === 'gigger'}
            onClick={() => setRole('gigger')}
          >
            {tx(corp.steps.gigger)}
          </button>
        </div>
        <div className="cg-step-grid">
          {items.map(([title, body], index) => (
            <article className="cg-step" key={title.en}>
              <b>{index + 1}</b>
              <h3>{tx(title)}</h3>
              <p>{tx(body)}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Reward() {
  const tx = useTx();
  return (
    <Section id="rewards">
      <div className="cg-reward-panel">
        <div>
          <div className="cg-eyebrow">{tx(corp.reward.eye)}</div>
          <h2>{tx(corp.reward.title)}</h2>
          <p>{tx(corp.reward.body)}</p>
          <Btn href="/app#rewards" kind="light">
            {tx(corp.reward.cta)}
          </Btn>
          <p className="cg-small">{tx(corp.reward.note)}</p>
        </div>
        <div className="cg-reward-tile">
          <div className="cg-amount">{corp.reward.amount}</div>
          <h3>{tx(corp.reward.tile)}</h3>
          <p>{tx(corp.reward.tileBody)}</p>
        </div>
      </div>
    </Section>
  );
}

export function Audience() {
  const tx = useTx();
  return (
    <Section>
      <Heading eye={tx(corp.audience.eye)} title={tx(corp.audience.title)} />
      <div className="cg-grid cg-three">
        <Card
          feature
          icon="briefcase"
          title={tx(lSafe('Earn as a Gigger', 'Jana pendapatan sebagai Gigger'))}
          body={tx(
            lSafe(
              'Turn your skills into services. Build a profile, offer your work and manage bookings.',
              'Jadikan kemahiran sebagai servis. Bina profil, tawarkan kerja dan urus tempahan.',
            ),
          )}
          href="/for-giggers"
          action={tx(lSafe('Become a Gigger', 'Jadi Gigger'))}
        />
        <Card
          icon="home"
          title={tx(lSafe('Find a service', 'Cari servis'))}
          body={tx(
            lSafe(
              'Find local providers for everyday needs, specialist work and digital services.',
              'Cari penyedia servis tempatan untuk keperluan harian, kerja khusus dan perkhidmatan digital.',
            ),
          )}
          href="/for-users"
          action={tx(lSafe('Find services', 'Cari servis'))}
        />
        <Card
          icon="people"
          title={tx(lSafe('Partner with 12Gig', 'Bekerjasama dengan 12Gig'))}
          body={tx(
            lSafe(
              'Connect skills programmes and communities with pathways to the services market.',
              'Hubungkan program kemahiran dan komuniti dengan laluan ke pasaran perkhidmatan.',
            ),
          )}
          href="/partnerships"
          action={tx(lSafe('Explore collaboration', 'Terokai kerjasama'))}
        />
      </div>
    </Section>
  );
}

function lSafe(en: string, ms: string): L {
  return { en, ms };
}

export function ImpactBody() {
  const tx = useTx();
  const cards: { icon: IconName; title: L; body: L }[] = [
    {
      icon: 'people',
      title: lSafe('Participation', 'Penyertaan'),
      body: lSafe(
        'Registered Giggers and Users entering the ecosystem.',
        'Gigger dan Pengguna berdaftar memasuki ekosistem.',
      ),
    },
    {
      icon: 'check',
      title: lSafe('Readiness', 'Kesediaan'),
      body: lSafe('Completed profiles and published services.', 'Profil lengkap dan servis yang diterbitkan.'),
    },
    {
      icon: 'digital',
      title: lSafe('Activity', 'Aktiviti'),
      body: lSafe(
        'Searches, enquiries and platform engagement.',
        'Carian, pertanyaan dan penglibatan dalam platform.',
      ),
    },
    {
      icon: 'briefcase',
      title: lSafe('Transactions', 'Transaksi'),
      body: lSafe(
        'Completed service engagements through the platform.',
        'Urus niaga servis yang selesai melalui platform.',
      ),
    },
    {
      icon: 'heart',
      title: lSafe('Repeat use', 'Penggunaan semula'),
      body: lSafe(
        'Returning customers and further work opportunities.',
        'Pelanggan berulang dan peluang kerja seterusnya.',
      ),
    },
  ];
  return (
    <Section tone="white">
      <Heading eye={tx(corp.impact.eye)} title={tx(corp.impact.title)} desc={tx(corp.impact.desc)} />
      <div className="cg-grid cg-three">
        {cards.map((card) => (
          <React.Fragment key={card.title.en}>
            <Card icon={card.icon} title={tx(card.title)} body={tx(card.body)} />
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
}

export function PartnershipBody() {
  const tx = useTx();
  const cards: { icon: IconName; title: L; body: L }[] = [
    {
      icon: 'people',
      title: lSafe('Participant onboarding', 'Pendaftaran peserta'),
      body: lSafe(
        'Help participants create profiles and understand the marketplace.',
        'Bantu peserta membina profil dan memahami marketplace.',
      ),
    },
    {
      icon: 'briefcase',
      title: lSafe('Market readiness', 'Kesediaan pasaran'),
      body: lSafe(
        'Support participants in turning skills into clearly defined service offers.',
        'Bantu peserta menukar kemahiran kepada tawaran servis yang jelas.',
      ),
    },
    {
      icon: 'check',
      title: lSafe('Activity & outcomes', 'Aktiviti & hasil'),
      body: lSafe(
        'Agree on suitable measures, track participation and review programme outcomes.',
        'Persetujui ukuran yang sesuai, pantau penyertaan dan semak hasil program.',
      ),
    },
  ];
  return (
    <Section tone="white">
      <Heading eye={tx(corp.together.eye)} title={tx(corp.together.title)} />
      <div className="cg-grid cg-three">
        {cards.map((card) => (
          <React.Fragment key={card.title.en}>
            <Card icon={card.icon} title={tx(card.title)} body={tx(card.body)} />
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
}

export function TextBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="cg-text-section">
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

export function Cta({
  title,
  body,
  actions,
}: {
  title?: string;
  body?: string;
  actions?: React.ReactNode;
}) {
  const tx = useTx();
  return (
    <section className="cg-cta">
      <div className="cg-wrap">
        <h2>{title ?? tx(corp.cta.title)}</h2>
        <p>{body ?? tx(corp.cta.body)}</p>
        <div className="cg-hero-actions">
          {actions ?? (
            <>
              <Btn href="/app">{tx(corp.cta.app)}</Btn>
              <Btn href={MARKETPLACE_URL} kind="secondary">
                {tx(corp.cta.market)}
              </Btn>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function FaqList() {
  const tx = useTx();
  return (
    <div className="cg-faq">
      {corp.faq.map(([q, a]) => (
        <details key={q.en}>
          <summary>{tx(q)}</summary>
          <p>{tx(a)}</p>
        </details>
      ))}
    </div>
  );
}
