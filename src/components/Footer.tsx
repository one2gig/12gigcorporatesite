import { Link } from 'react-router-dom';
import { corp } from '../content/corp';
import { useI18n } from '../i18n/I18nProvider';
import { companyProfilePath } from '../lib/companyProfile';
import { CONTACT_EMAIL, MARKETPLACE_URL, SOCIAL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/site';
import { useTx } from './corp/blocks';
import { Brand } from './Navbar';

export function Footer() {
  const tx = useTx();
  const { locale } = useI18n();
  const f = corp.footer;
  const columns = [
    {
      title: f.corporate,
      links: [
        [f.about, '/about'],
        [f.profile, companyProfilePath(locale)],
        [f.what, '/what-we-do'],
        [f.impact, '/impact'],
        [f.partnerships, '/partnerships'],
        [f.news, '/news'],
        [f.stories, '/stories'],
      ],
    },
    {
      title: f.platform,
      links: [
        [f.giggers, '/for-giggers'],
        [f.users, '/for-users'],
        [f.orgs, '/for-organisasi'],
        [f.how, '/how-it-works'],
        [f.app, '/app'],
        [f.market, MARKETPLACE_URL],
      ],
    },
    {
      title: f.help,
      links: [
        [f.faq, '/faq'],
        [f.support, '/contact'],
        [f.privacy, '/privacy'],
        [f.terms, '/terms'],
        [f.cookies, '/cookie-settings'],
        [f.refunds, '/terms#pembatalan-bayaran-balik'],
        [f.disputes, '/terms#aduan-pertikaian'],
      ],
    },
  ] as const;

  return (
    <footer className="cg-footer">
      <div className="cg-wrap">
        <div className="cg-footer-grid">
          <div>
            <Brand />
            <p>{tx(f.tagline)}</p>
            <p>
              12Gig Sdn. Bhd.
              <br />
              Kota Kinabalu, Sabah, Malaysia
            </p>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </p>
            <p>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              {' · '}
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title.en}>
              <h4>{tx(column.title)}</h4>
              <ul>
                {column.links.map(([label, href]) => (
                  <li key={label.en}>
                    {href.startsWith('http') ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {tx(label)}
                      </a>
                    ) : (
                      <Link to={href}>{tx(label)}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="cg-footerbottom">
          <span>
            © {new Date().getFullYear()} 12Gig Sdn. Bhd. {tx(f.rights)}
          </span>
        </div>
      </div>
    </footer>
  );
}
