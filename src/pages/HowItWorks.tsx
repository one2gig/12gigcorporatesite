import { l } from '../content/corp';
import { Cta, Intro, Page, Section, Steps, TextBlock, useTx } from '../components/corp/blocks';

export default function HowItWorks() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('How it works', 'Cara berfungsi'))}
        title={tx(l('A marketplace designed around your role', 'Marketplace mengikut peranan anda'))}
        body={tx(
          l(
            'Explore the steps for Users seeking services and Giggers making service offers.',
            'Terokai langkah untuk Pengguna yang mencari servis dan Gigger yang menawarkan servis.',
          ),
        )}
      />
      <Steps />
      <Section tone="soft" id="organisasi">
        <TextBlock
          title={tx(l('For organisations', 'Untuk organisasi'))}
          body={tx(
            l(
              'Work with 12Gig on participant readiness, onboarding, service listings and relevant programme outcomes. Scope and responsibilities can be discussed based on each programme.',
              'Bekerjasama dengan 12Gig dalam kesediaan peserta, pendaftaran, penyenaraian servis dan hasil program yang berkaitan. Skop dan tanggungjawab boleh dibincangkan mengikut program.',
            ),
          )}
        />
      </Section>
      <Cta />
    </Page>
  );
}
