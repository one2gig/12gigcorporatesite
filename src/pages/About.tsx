import { l } from '../content/corp';
import { Btn, Card, Cta, Heading, Intro, Page, Section, TextBlock, useTx } from '../components/corp/blocks';
import { MARKETPLACE_URL } from '../lib/site';
import { companyProfilePath } from '../lib/companyProfile';
import { useI18n } from '../i18n/I18nProvider';

export default function About() {
  const tx = useTx();
  const { locale } = useI18n();
  return (
    <Page>
      <Intro
        eye={tx(l('About 12Gig', 'Tentang 12Gig'))}
        title={tx(l('Connecting skills with income opportunities', 'Menghubungkan kemahiran dengan peluang pendapatan'))}
        body={tx(
          l(
            '12Gig was built to help people with skills reach customers and participate in the services market.',
            '12Gig dibangunkan untuk membantu individu berkemahiran menjangkau pelanggan dan menyertai pasaran perkhidmatan.',
          ),
        )}
        actions={<Btn href={MARKETPLACE_URL}>{tx(l('Explore the marketplace', 'Terokai marketplace'))}</Btn>}
      />
      <Section tone="white">
        <TextBlock
          title={tx(l('Closing the market gap', 'Merapatkan jurang pasaran'))}
          body={tx(
            l(
              'Many Malaysians possess skills but lack easy access to customers. At the same time, individuals, businesses and organisations need reliable ways to discover service providers. 12Gig creates a space where those needs can meet.',
              'Ramai rakyat Malaysia memiliki kemahiran tetapi sukar mendapat pelanggan. Pada masa yang sama, individu, perniagaan dan organisasi memerlukan cara yang lebih mudah untuk menemui penyedia servis. 12Gig menyediakan ruang untuk memenuhi kedua-dua keperluan.',
            ),
          )}
        />
      </Section>
      <Section>
        <Heading
          eye={tx(l('Our principles', 'Prinsip kami'))}
          title={tx(l('Building the People’s Economy', 'Membina The People’s Economy'))}
        />
        <div className="cg-grid cg-two">
          <Card
            icon="people"
            title={tx(l('Gigger First', 'Gigger First'))}
            body={tx(
              l(
                'Give individuals a way to present services, build a reputation and access demand.',
                'Beri individu ruang memperkenalkan servis, membina reputasi dan mengakses permintaan.',
              ),
            )}
          />
          <Card
            icon="check"
            title={tx(l('Responsible growth', 'Pertumbuhan bertanggungjawab'))}
            body={tx(
              l(
                'Improve listing quality, customer experience and actual market activity in stages.',
                'Tingkatkan kualiti penyenaraian, pengalaman pengguna dan aktiviti pasaran sebenar secara berperingkat.',
              ),
            )}
          />
        </div>
      </Section>
      <Cta
        title={tx(l('Learn more about 12Gig Sdn. Bhd.', 'Kenali 12Gig Sdn. Bhd.'))}
        body={tx(
          l(
            'Explore the company’s approach and opportunities for institutional collaboration.',
            'Terokai pendekatan syarikat dan peluang kerjasama institusi.',
          ),
        )}
        actions={
          <>
            <Btn href={companyProfilePath(locale)}>{tx(l('Company profile', 'Profil syarikat'))}</Btn>
            <Btn href="/partnerships" kind="secondary">
              {tx(l('Partnerships', 'Kerjasama'))}
            </Btn>
          </>
        }
      />
    </Page>
  );
}
