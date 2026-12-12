import { l } from '../content/corp';
import { Btn, Card, Cta, Intro, Page, Section, useTx } from '../components/corp/blocks';
import { useI18n } from '../i18n/I18nProvider';
import { companyProfilePdfPath } from '../lib/companyProfile';

const LEADER_PHOTOS: Record<
  string,
  { src: string; position: string; zoom?: number; shiftX?: number; shiftY?: number; bg: string }
> = {
  '/profile/syed-abdullah-mohamad': {
    src: '/team/syed-abdullah-mohamad.jpeg',
    position: 'center 18%',
    zoom: 1.65,
    shiftY: 16,
    bg: '#9eb0bc',
  },
  '/profile/redzuan-hiew': {
    src: '/team/redzuan-hiew.png',
    position: 'center 16%',
    zoom: 1.15,
    bg: '#6b6b6b',
  },
  '/profile/elaina-sukaimi': {
    src: '/team/elaina-sukaimi.jpeg',
    position: 'center 12%',
    zoom: 2.4,
    shiftY: 8,
    bg: '#d4d4d0',
  },
  '/profile/desmint-edward': {
    src: '/team/desmint-edward.png',
    position: '42% 18%',
    zoom: 0.9,
    shiftX: 5,
    shiftY: 14,
    bg: '#0d4a28',
  },
};

export default function CompanyProfile() {
  const tx = useTx();
  const { t, locale } = useI18n();
  const c = t.companyProfile;

  return (
    <Page>
      <Intro
        eye={tx(l('Company profile', 'Profil syarikat'))}
        title="12Gig Sdn. Bhd."
        body={tx(
          l(
            'A digital service marketplace connecting local skills to customers, businesses and organisations.',
            'Marketplace perkhidmatan digital yang menghubungkan kemahiran tempatan kepada pelanggan, perniagaan dan organisasi.',
          ),
        )}
      />
      <Section tone="white">
        <div className="cg-grid cg-three">
          <Card
            icon="pin"
            title={tx(l('Location', 'Lokasi'))}
            body="Kota Kinabalu, Sabah, Malaysia"
          />
          <Card
            icon="briefcase"
            title={tx(l('Business model', 'Model perniagaan'))}
            body={tx(
              l(
                'A digital marketplace for independent services and bookings.',
                'Marketplace digital untuk perkhidmatan bebas dan tempahan.',
              ),
            )}
          />
          <Card
            icon="people"
            title={tx(l('Focus', 'Fokus'))}
            body={tx(
              l(
                'Gigger participation, local demand and collaborative market access.',
                'Penyertaan Gigger, permintaan tempatan dan akses pasaran melalui kerjasama.',
              ),
            )}
          />
        </div>
      </Section>
      <Section id="kepimpinan">
        <div className="cg-section-head">
          <div>
            <div className="cg-eyebrow">{c.leadershipEyebrow}</div>
            <h2>{c.leadershipTitle}</h2>
          </div>
        </div>
        <div className="cg-leader-grid">
          {c.leaders.map((leader) => {
            const photo = LEADER_PHOTOS[leader.href];
            return (
              <article key={leader.name} className="cg-card cg-leader">
                {photo ? (
                  <div className="cg-avatar" style={{ backgroundColor: photo.bg }}>
                    <img
                      src={photo.src}
                      alt={leader.name}
                      style={{
                        objectPosition: photo.position,
                        transform: `scale(${photo.zoom ?? 1}) translate(${photo.shiftX ?? 0}%, ${photo.shiftY ?? 0}%)`,
                        transformOrigin: photo.position,
                      }}
                    />
                  </div>
                ) : null}
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
                <p>{leader.bio}</p>
                <a className="cg-link" href={leader.href}>
                  {leader.name}
                </a>
              </article>
            );
          })}
        </div>
        <div className="cg-section-foot">
          <a className="cg-btn cg-secondary" href={companyProfilePdfPath(locale)} download>
            {c.downloadPdf}
          </a>
        </div>
      </Section>
      <Cta
        title={tx(l('Let’s discuss collaboration', 'Mari bincangkan kerjasama'))}
        body={tx(
          l(
            'Contact our team about opportunities and programme design.',
            'Hubungi pasukan kami mengenai peluang dan reka bentuk program.',
          ),
        )}
        actions={<Btn href="/contact">{tx(l('Contact 12Gig', 'Hubungi 12Gig'))}</Btn>}
      />
    </Page>
  );
}
