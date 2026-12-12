import { l } from '../content/corp';
import { Btn, Cta, ImpactBody, Intro, Page, Section, TextBlock, useTx } from '../components/corp/blocks';

export default function Impact() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('Impact & performance', 'Impak & prestasi'))}
        title={tx(l('Building opportunity that can be measured', 'Membina peluang yang boleh diukur'))}
        body={tx(
          l(
            'We measure progress through community growth, readiness, platform engagement and real service activity.',
            'Kami mengukur kemajuan melalui pertumbuhan komuniti, kesediaan, penglibatan platform dan aktiviti servis sebenar.',
          ),
        )}
      />
      <ImpactBody />
      <Section>
        <TextBlock
          title={tx(l('Growing through trust', 'Membina kepercayaan secara berperingkat'))}
          body={tx(
            l(
              '12Gig is in a growth phase. Our focus is quality services, genuine participation, customer adoption and practical partnerships. Programme indicators are agreed with partners based on objectives and available data.',
              '12Gig sedang dalam fasa pertumbuhan. Fokus kami adalah servis berkualiti, penyertaan sebenar, penggunaan oleh pelanggan dan kerjasama praktikal. Penunjuk program dipersetujui dengan rakan kerjasama berdasarkan objektif dan data yang tersedia.',
            ),
          )}
        />
      </Section>
      <Cta
        title={tx(l('Explore institutional collaboration', 'Terokai kerjasama institusi'))}
        body={tx(l('Work with 12Gig to connect skills and real demand.', 'Bekerjasama dengan 12Gig untuk menghubungkan kemahiran dan permintaan sebenar.'))}
        actions={<Btn href="/partnerships">{tx(l('Partnerships', 'Kerjasama'))}</Btn>}
      />
    </Page>
  );
}
