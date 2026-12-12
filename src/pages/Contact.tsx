import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { l } from '../content/corp';
import { Icon } from '../components/corp/Icon';
import { Btn, Intro, Page, Section, useTx } from '../components/corp/blocks';
import { useI18n } from '../i18n/I18nProvider';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/site';

const PARTNERSHIP_INTENTS = new Set([
  'kerjasama',
  'cadangan-program',
  'keperluan-organisasi',
  'penyelidikan',
]);

const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('12Gig partnership enquiry')}`;

export default function Contact() {
  const tx = useTx();
  const { t } = useI18n();
  const p = t.contact;
  const [searchParams, setSearchParams] = useSearchParams();
  const intentIds = p.types.map((item) => item.id);
  const rawIntent = searchParams.get('tujuan') ?? 'pertanyaan-umum';
  const intent = intentIds.includes(rawIntent) ? rawIntent : 'pertanyaan-umum';
  const selected = p.types.find((item) => item.id === intent) ?? p.types[0];

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [org, setOrg] = React.useState('');
  const [ref, setRef] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [consent, setConsent] = React.useState(false);
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const setIntent = (id: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('tujuan', id);
    setSearchParams(next, { replace: true });
  };

  const resetFields = () => {
    setName('');
    setEmail('');
    setPhone('');
    setOrg('');
    setRef('');
    setSubject('');
    setMessage('');
    setConsent(false);
  };

  const encodeFormData = (data: Record<string, string>) =>
    Object.keys(data)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
      .join('&');

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!consent || status === 'submitting') return;
    setStatus('submitting');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          'enquiry-type': selected.title,
          name,
          email,
          phone,
          org,
          ref,
          subject,
          message,
        }),
      });
      if (!response.ok) throw new Error(`Netlify Forms responded with ${response.status}`);
      setStatus('success');
      resetFields();
    } catch (error) {
      console.error('Contact form submission failed', error);
      setStatus('error');
    }
  };

  return (
    <Page>
      <Intro
        eye={tx(l('Contact us', 'Hubungi kami'))}
        title={tx(l('Let’s talk about your next step', 'Mari bincangkan langkah anda seterusnya'))}
        body={tx(
          l(
            'For marketplace support, Gigger enquiries or institutional collaboration, contact the 12Gig team through our official channels.',
            'Untuk sokongan marketplace, pertanyaan Gigger atau kerjasama institusi, hubungi pasukan 12Gig melalui saluran rasmi kami.',
          ),
        )}
      />
      <Section tone="white">
        <div className="cg-grid cg-two">
          <div className="cg-card">
            <h3>{tx(l('Contact details', 'Butiran hubungan'))}</h3>
            <p>
              12Gig Sdn. Bhd.
              <br />
              Kota Kinabalu, Sabah, Malaysia
            </p>
            <div className="cg-contact-detail">
              <Icon name="mail" />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
            <div className="cg-contact-detail">
              <Icon name="phone" />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
          <div className="cg-card">
            <h3>{tx(l('Institutional enquiries', 'Pertanyaan institusi'))}</h3>
            <p>
              {tx(
                l(
                  'Tell us your organisation, target participants, proposed objectives and intended programme timeline.',
                  'Nyatakan organisasi, sasaran peserta, objektif cadangan dan tempoh program yang dirancang.',
                ),
              )}
            </p>
            <Btn href={MAIL}>{tx(l('Email our partnership team', 'E-mel pasukan kerjasama'))}</Btn>
          </div>
        </div>
      </Section>
      <Section>
        <div className="cg-comparison">
          <div className="cg-panel">
            <h3>{tx(l('Marketplace support', 'Sokongan marketplace'))}</h3>
            <p>
              {tx(
                l(
                  'For help with accounts, bookings and platform use, contact our support channels.',
                  'Untuk bantuan akaun, tempahan dan penggunaan platform, hubungi saluran sokongan kami.',
                ),
              )}
            </p>
            <Btn href={WHATSAPP_URL}>{tx(l('WhatsApp support', 'Sokongan WhatsApp'))}</Btn>
          </div>
          <div className="cg-panel">
            <h3>{tx(l('Get started', 'Mula sekarang'))}</h3>
            <p>{tx(l('Explore services or become a Gigger.', 'Terokai servis atau jadi Gigger.'))}</p>
            <Btn href="/app">{tx(l('Download the app', 'Muat turun aplikasi'))}</Btn>
          </div>
        </div>
      </Section>
      <Section tone="white" id="borang-hubungan">
        <div className="cg-card">
          <h2 style={{ marginBottom: 8 }}>{p.formTitle}</h2>
          <p style={{ marginBottom: 20 }}>{p.formEyebrow}</p>
          {PARTNERSHIP_INTENTS.has(intent) && (
            <div className="cg-note">
              <strong>{p.partnershipIntentTitle}</strong>
              <p>{p.partnershipIntentBody}</p>
            </div>
          )}
          {status === 'success' ? (
            <div>
              <h3>{p.formSuccessTitle}</h3>
              <p>{p.formSuccessBody}</p>
              <button type="button" className="cg-btn cg-secondary" onClick={() => setStatus('idle')}>
                {p.formSuccessReset}
              </button>
            </div>
          ) : (
            <form className="cg-form" onSubmit={onSubmit}>
              <div>
                <label htmlFor="enquiry-type">{p.formType}</label>
                <select id="enquiry-type" value={intent} onChange={(event) => setIntent(event.target.value)}>
                  {p.types.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="cg-fields">
                <div>
                  <label htmlFor="name">{p.formName}</label>
                  <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="email">{p.formEmail}</label>
                  <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="cg-fields">
                <div>
                  <label htmlFor="phone">{p.formPhone}</label>
                  <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="org">{p.formOrg}</label>
                  <input id="org" value={org} onChange={(e) => setOrg(e.target.value)} />
                </div>
              </div>
              <div>
                <label htmlFor="ref">{p.formRef}</label>
                <input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} />
              </div>
              <div>
                <label htmlFor="subject">{p.formSubject}</label>
                <input id="subject" required value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div>
                <label htmlFor="message">{p.formMessage}</label>
                <textarea id="message" required value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              <p>{p.formAttachNote}</p>
              <label className="cg-check">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                <span>{p.formConsent}</span>
              </label>
              {status === 'error' ? <p className="cg-error">{p.formErrorBody}</p> : null}
              <div className="cg-hero-actions">
                <button type="submit" className="cg-btn cg-primary" disabled={!consent || status === 'submitting'}>
                  {status === 'submitting' ? p.formSending : p.formSubmit}
                </button>
                <Link to="/privacy" className="cg-link">
                  {p.formPrivacy}
                </Link>
              </div>
            </form>
          )}
        </div>
      </Section>
    </Page>
  );
}
