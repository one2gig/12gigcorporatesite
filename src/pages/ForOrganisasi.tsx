import { l } from '../content/corp';
import { Btn, Cta, Intro, Page, PartnershipBody, useTx } from '../components/corp/blocks';
import { MARKETPLACE_URL } from '../lib/site';

export default function ForOrganisasi() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('For organisations', 'Untuk organisasi'))}
        title={tx(l('Connect your organisation with practical skills', 'Hubungkan organisasi anda dengan kemahiran praktikal'))}
        body={tx(
          l(
            'Access a range of independent service providers, or work with 12Gig to introduce a gig-economy participation programme.',
            'Akses pelbagai penyedia servis bebas, atau bekerjasama dengan 12Gig untuk memperkenalkan program penyertaan ekonomi gig.',
          ),
        )}
        actions={
          <>
            <Btn href="/partnerships">{tx(l('Explore collaboration', 'Terokai kerjasama'))}</Btn>
            <Btn href={MARKETPLACE_URL} kind="secondary">
              {tx(l('Browse services', 'Terokai servis'))}
            </Btn>
          </>
        }
      />
      <PartnershipBody />
      <Cta
        title={tx(l('Have a programme in mind?', 'Ada program yang dirancang?'))}
        body={tx(
          l(
            'Let’s explore objectives, target participants and suitable delivery arrangements.',
            'Mari terokai objektif, sasaran peserta dan kaedah pelaksanaan yang sesuai.',
          ),
        )}
        actions={<Btn href="/contact">{tx(l('Contact our team', 'Hubungi pasukan kami'))}</Btn>}
      />
    </Page>
  );
}
