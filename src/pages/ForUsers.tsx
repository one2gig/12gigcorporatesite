import { l } from '../content/corp';
import { Btn, Card, Categories, Cta, Heading, Intro, Page, Section, Steps, useTx } from '../components/corp/blocks';
import { MARKETPLACE_URL } from '../lib/site';

export default function ForUsers() {
  const tx = useTx();
  return (
    <Page>
      <Intro
        eye={tx(l('For Users', 'Untuk Pengguna'))}
        title={tx(l('Find the right skills for your needs', 'Cari kemahiran yang sesuai dengan keperluan anda'))}
        body={tx(
          l(
            'Browse local providers for household work, specialist help, events and digital services. Review listings before making your choice.',
            'Terokai penyedia servis tempatan untuk kerja rumah, bantuan khusus, acara dan servis digital. Semak tawaran sebelum membuat pilihan.',
          ),
        )}
        actions={
          <>
            <Btn href={MARKETPLACE_URL}>{tx(l('Find services', 'Cari servis'))}</Btn>
            <Btn href="/app" kind="secondary">
              {tx(l('Get the app', 'Muat turun aplikasi'))}
            </Btn>
          </>
        }
      />
      <Categories />
      <Steps />
      <Section>
        <Heading
          eye={tx(l('Book with clarity', 'Tempah dengan jelas'))}
          title={tx(l('Know what you are booking', 'Ketahui apa yang anda tempah'))}
        />
        <div className="cg-grid cg-three">
          <Card
            icon="people"
            title={tx(l('Review the provider', 'Semak penyedia'))}
            body={tx(
              l(
                'Look at the Gigger’s profile, listing and relevant information.',
                'Lihat profil Gigger, penyenaraian dan maklumat berkaitan.',
              ),
            )}
          />
          <Card
            icon="briefcase"
            title={tx(l('Review price and scope', 'Semak harga dan skop'))}
            body={tx(
              l(
                'Confirm the agreed service, any applicable fee and booking details.',
                'Sahkan servis yang dipersetujui, fi yang berkenaan dan butiran tempahan.',
              ),
            )}
          />
          <Card
            icon="shield"
            title={tx(l('Follow the platform process', 'Ikuti proses platform'))}
            body={tx(
              l(
                'Use the platform’s payment, confirmation and support process.',
                'Gunakan proses pembayaran, pengesahan dan sokongan platform.',
              ),
            )}
          />
        </div>
      </Section>
      <Cta />
    </Page>
  );
}
