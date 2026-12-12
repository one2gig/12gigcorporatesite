import { l } from '../content/corp';
import {
  Audience,
  Btn,
  Categories,
  Cta,
  Heading,
  Page,
  Reward,
  Section,
  Steps,
  Stores,
  useTx,
} from '../components/corp/blocks';
import { Icon } from '../components/corp/Icon';
import { MARKETPLACE_URL } from '../lib/site';

export default function Home() {
  const tx = useTx();
  return (
    <Page>
      <section className="cg-hero">
        <div className="cg-wrap cg-hero-grid">
          <div className="cg-hero-copy">
            <div className="cg-eyebrow">{tx(l('The People’s Economy', 'The People’s Economy'))}</div>
            <h1>
              <span>
                {tx(l('Local skills.', 'Kemahiran tempatan.'))}
                <br />
                <span>{tx(l('Real opportunities.', 'Peluang sebenar.'))}</span>
              </span>
            </h1>
            <p>
              {tx(
                l(
                  '12Gig connects people who need services with local individuals who have the skills to deliver them. Find help, offer your services and grow with the community.',
                  '12Gig menghubungkan mereka yang memerlukan servis dengan individu tempatan yang mempunyai kemahiran. Cari bantuan, tawarkan servis dan maju bersama komuniti.',
                ),
              )}
            </p>
            <div className="cg-hero-actions">
              <Btn href={MARKETPLACE_URL}>{tx(l('Find services', 'Cari servis'))}</Btn>
              <Btn href="/for-giggers" kind="secondary">
                {tx(l('Become a Gigger', 'Jadi Gigger'))}
              </Btn>
            </div>
            <Stores />
          </div>
          <div className="cg-hero-visual">
            <img
              src="/community.webp"
              alt="Illustration of local Malaysian service providers and the 12Gig marketplace"
            />
            <div className="cg-visual-label">
              <div>
                <p>{tx(l('Made for local communities', 'Untuk komuniti tempatan'))}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="cg-trust-strip">
        <div className="cg-wrap cg-trust-row cg-two">
          <div className="cg-trust-item">
            <Icon name="people" />
            {tx(l('Gigger First approach', 'Pendekatan Gigger First'))}
          </div>
          <div className="cg-trust-item">
            <Icon name="web" />
            {tx(l('Android, iOS and web', 'Android, iOS dan web'))}
          </div>
        </div>
      </div>
      <Audience />
      <Categories />
      <Steps />
      <Reward />
      <Section tone="white">
        <div className="cg-comparison">
          <div className="cg-panel">
            <div className="cg-eyebrow">{tx(l('Our purpose', 'Matlamat kami'))}</div>
            <h2>
              {tx(
                l(
                  'More skills in the market. More choices for everyone.',
                  'Lebih banyak kemahiran dalam pasaran. Lebih banyak pilihan untuk semua.',
                ),
              )}
            </h2>
            <p>
              {tx(
                l(
                  'We are building a local services ecosystem that helps people turn their abilities into visible, accessible service offerings.',
                  'Kami membina ekosistem perkhidmatan tempatan yang membantu orang ramai menjadikan kemahiran mereka sebagai tawaran servis yang mudah ditemui.',
                ),
              )}
            </p>
            <Btn href="/about" kind="secondary">
              {tx(l('Get to know 12Gig', 'Kenali 12Gig'))}
            </Btn>
          </div>
          <div className="cg-panel cg-dark">
            <div className="cg-eyebrow">{tx(l('For institutions', 'Untuk institusi'))}</div>
            <h2>{tx(l('A practical pathway after training.', 'Laluan praktikal selepas latihan.'))}</h2>
            <p>
              {tx(
                l(
                  'Partner with 12Gig to help participants move from training to service listings, market engagement and measurable participation.',
                  'Bekerjasama dengan 12Gig untuk membantu peserta beralih daripada latihan kepada penyenaraian servis, penglibatan pasaran dan penyertaan yang boleh diukur.',
                ),
              )}
            </p>
            <Btn href="/partnerships" kind="light">
              {tx(l('Discuss a partnership', 'Bincang kerjasama'))}
            </Btn>
          </div>
        </div>
      </Section>
      <Section>
        <Heading
          eye={tx(l('Latest from 12Gig', 'Terkini daripada 12Gig'))}
          title={tx(l('Now available on Android and iOS', 'Kini tersedia di Android dan iOS'))}
        />
        <div className="cg-article">
          <div className="cg-news-date">
            {tx(l('November 2026 · Platform update', 'November 2026 · Kemas kini platform'))}
          </div>
          <h3>
            {tx(
              l(
                'The 12Gig marketplace is now accessible through the app and the web.',
                'Marketplace 12Gig kini boleh diakses melalui aplikasi dan web.',
              ),
            )}
          </h3>
          <p>
            {tx(
              l(
                'Discover services, offer your skills and engage with the marketplace from your preferred device.',
                'Terokai servis, tawarkan kemahiran dan libatkan diri dalam marketplace melalui peranti pilihan anda.',
              ),
            )}
          </p>
          <Btn href="/news#platform-access-november-2026" kind="secondary">
            {tx(l('Read the update', 'Baca kemas kini'))}
          </Btn>
        </div>
      </Section>
      <Cta />
    </Page>
  );
}
