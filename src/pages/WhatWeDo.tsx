import { l } from '../content/corp';
import { Audience, Categories, Cta, Intro, Page, Steps, useTx } from '../components/corp/blocks';

export default function WhatWeDo() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('What we do', 'Apa kami lakukan'))}
        title={tx(l('One platform for local services', 'Satu platform untuk servis tempatan'))}
        body={tx(
          l(
            'We connect those offering services with those who need them, through profiles, service listings and bookings.',
            'Kami menghubungkan penyedia servis dengan mereka yang memerlukannya melalui profil, penyenaraian servis dan tempahan.',
          ),
        )}
      />
      <Audience />
      <Categories />
      <Steps />
      <Cta />
    </Page>
  );
}
