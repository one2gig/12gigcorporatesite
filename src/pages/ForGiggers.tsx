import { l } from '../content/corp';
import { Btn, Card, Cta, Heading, Intro, Page, Reward, Section, Steps, TextBlock, useTx } from '../components/corp/blocks';
import { MARKETPLACE_URL } from '../lib/site';

export default function ForGiggers() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('For Giggers', 'Untuk Gigger'))}
        title={tx(l('Your skills have value. Bring them to the market.', 'Kemahiran anda bernilai. Bawa ke pasaran.'))}
        body={tx(
          l(
            'Whether you are a skilled worker, freelancer, student, homemaker, retiree or solo entrepreneur, 12Gig provides a space to offer your services.',
            'Sama ada anda pekerja mahir, pekerja bebas, pelajar, suri rumah, pesara atau usahawan solo, 12Gig menyediakan ruang untuk menawarkan servis anda.',
          ),
        )}
        actions={
          <>
            <Btn href="/app?role=gigger">{tx(l('Register as a Gigger', 'Daftar sebagai Gigger'))}</Btn>
            <Btn href={MARKETPLACE_URL} kind="secondary">
              {tx(l('Open marketplace', 'Buka marketplace'))}
            </Btn>
          </>
        }
      />
      <Section tone="white">
        <Heading eye={tx(l('Gigger First', 'Gigger First'))} title={tx(l('Build your own presence', 'Bina kehadiran anda sendiri'))} />
        <div className="cg-grid cg-three">
          <Card
            icon="briefcase"
            title={tx(l('Offer your own services', 'Tawarkan servis sendiri'))}
            body={tx(l('Define what you offer, explain your scope and set your price.', 'Tentukan tawaran, jelaskan skop dan tetapkan harga.'))}
          />
          <Card
            icon="people"
            title={tx(l('Reach potential customers', 'Jangkau bakal pelanggan'))}
            body={tx(
              l(
                'Make your service visible to people who are browsing the marketplace.',
                'Pastikan servis anda boleh ditemui oleh pengguna yang melayari marketplace.',
              ),
            )}
          />
          <Card
            icon="check"
            title={tx(l('Manage your work', 'Urus kerja anda'))}
            body={tx(
              l(
                'Handle enquiries, bookings and service completion in the platform.',
                'Urus pertanyaan, tempahan dan penyelesaian servis dalam platform.',
              ),
            )}
          />
        </div>
      </Section>
      <Steps initial="gigger" />
      <Section>
        <TextBlock
          title={tx(l('Gigger-friendly fee structure', 'Struktur fi mesra Gigger'))}
          body={tx(
            l(
              '12Gig’s platform fee is charged to Users, not Giggers. Applicable statutory, payment-related or protection-related deductions may still apply. Income depends on demand, pricing and completed work; it is not guaranteed.',
              'Fi platform 12Gig dikenakan kepada Pengguna, bukan Gigger. Potongan berkanun, pembayaran atau perlindungan yang berkenaan mungkin masih terpakai. Pendapatan bergantung pada permintaan, harga dan kerja yang selesai; ia tidak dijamin.',
            ),
          )}
        />
      </Section>
      <Reward />
      <Cta />
    </Page>
  );
}
