import { l } from '../content/corp';
import { Btn, Cta, ImpactBody, Intro, Page, PartnershipBody, Section, TextBlock, useTx } from '../components/corp/blocks';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../lib/site';

const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('12Gig partnership enquiry')}`;

export default function Partnerships() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('Partnerships', 'Kerjasama'))}
        title={tx(l('Build opportunities together', 'Bina peluang bersama'))}
        body={tx(
          l(
            '12Gig welcomes collaboration with government agencies, educational institutions, TVET providers, associations, community organisations and industry.',
            '12Gig mengalu-alukan kerjasama dengan agensi kerajaan, institusi pendidikan, penyedia TVET, persatuan, organisasi komuniti dan industri.',
          ),
        )}
        actions={
          <>
            <Btn href={MAIL}>{tx(l('Propose a partnership', 'Cadangkan kerjasama'))}</Btn>
            <Btn href="/contact" kind="secondary">
              {tx(l('Contact our team', 'Hubungi pasukan kami'))}
            </Btn>
          </>
        }
      />
      <PartnershipBody />
      <Section>
        <TextBlock
          title={tx(l('A programme shaped around your community', 'Program mengikut keperluan komuniti anda'))}
          body={tx(
            l(
              'Partnerships can be structured around participant groups, programme calendars, roles and agreed outcomes. A discussion helps determine the most practical approach rather than imposing a fixed schedule.',
              'Kerjasama boleh disusun berdasarkan kumpulan peserta, takwim program, peranan dan hasil yang dipersetujui. Perbincangan membantu menentukan pendekatan paling praktikal tanpa menetapkan jadual yang mengikat.',
            ),
          )}
        />
      </Section>
      <ImpactBody />
      <Cta
        title={tx(l('Start a conversation', 'Mulakan perbincangan'))}
        body={tx(l('Talk to our team about your organisation’s objectives.', 'Bincang dengan pasukan kami tentang objektif organisasi anda.'))}
        actions={
          <>
            <Btn href={MAIL}>{tx(l('Email 12Gig', 'E-mel 12Gig'))}</Btn>
            <Btn href={WHATSAPP_URL} kind="secondary">
              WhatsApp
            </Btn>
          </>
        }
      />
    </Page>
  );
}
