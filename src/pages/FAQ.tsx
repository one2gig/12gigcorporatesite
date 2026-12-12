import { l } from '../content/corp';
import { Btn, Cta, FaqList, Intro, Page, Section, useTx } from '../components/corp/blocks';

export default function FAQ() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('Help centre', 'Pusat bantuan'))}
        title={tx(l('Frequently asked questions', 'Soalan lazim'))}
        body={tx(
          l(
            'Learn how 12Gig works, how to join and where to get support.',
            'Ketahui cara 12Gig berfungsi, cara menyertai dan tempat mendapatkan bantuan.',
          ),
        )}
      />
      <Section tone="white">
        <FaqList />
      </Section>
      <Cta
        title={tx(l('Need more help?', 'Perlukan bantuan lanjut?'))}
        body={tx(l('Get in touch with the 12Gig team.', 'Hubungi pasukan 12Gig.'))}
        actions={<Btn href="/contact">{tx(l('Contact support', 'Hubungi sokongan'))}</Btn>}
      />
    </Page>
  );
}
