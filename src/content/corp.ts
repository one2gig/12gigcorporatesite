export type L = { en: string; ms: string };

export function l(en: string, ms: string): L {
  return { en, ms };
}

export const corp = {
  campaign: {
    text: l(
      '12Gig Rewards is here. Refer eligible friends and earn rewards.',
      'Ganjaran 12Gig kini tersedia. Rujuk rakan yang layak dan raih ganjaran.',
    ),
    cta: l('View rewards', 'Lihat ganjaran'),
  },
  nav: {
    about: l('About', 'Tentang Kami'),
    giggers: l('For Giggers', 'Untuk Gigger'),
    users: l('For Users', 'Untuk Pengguna'),
    partnerships: l('Partnerships', 'Kerjasama'),
    impact: l('Impact', 'Impak'),
    news: l('News', 'Berita'),
    contact: l('Contact', 'Hubungi'),
    getApp: l('Get the app', 'Muat turun'),
    menu: l('Menu', 'Menu'),
    home: l('Home', 'Utama'),
  },
  footer: {
    tagline: l(
      'The People’s Economy. Connecting local skills with real opportunities.',
      'The People’s Economy. Menghubungkan kemahiran tempatan dengan peluang sebenar.',
    ),
    corporate: l('Corporate', 'Korporat'),
    platform: l('Platform', 'Platform'),
    help: l('Help & policies', 'Bantuan & polisi'),
    about: l('About 12Gig', 'Tentang 12Gig'),
    profile: l('Company profile', 'Profil syarikat'),
    what: l('What we do', 'Apa kami lakukan'),
    impact: l('Impact & performance', 'Impak & prestasi'),
    partnerships: l('Partnerships', 'Kerjasama'),
    news: l('News & media', 'Berita & media'),
    stories: l('Stories', 'Kisah'),
    giggers: l('For Giggers', 'Untuk Gigger'),
    users: l('For Users', 'Untuk Pengguna'),
    orgs: l('For organisations', 'Untuk organisasi'),
    how: l('How it works', 'Cara berfungsi'),
    app: l('Download app', 'Muat turun aplikasi'),
    market: l('Open marketplace', 'Buka marketplace'),
    faq: l('FAQ', 'Soalan lazim'),
    support: l('Contact support', 'Hubungi sokongan'),
    privacy: l('Privacy & data protection', 'Privasi & perlindungan data'),
    terms: l('Terms & policies', 'Terma & polisi'),
    cookies: l('Cookie settings', 'Tetapan kuki'),
    refunds: l('Cancellation & refunds', 'Pembatalan & bayaran balik'),
    disputes: l('Complaints & disputes', 'Aduan & pertikaian'),
    rights: l('All rights reserved.', 'Hak cipta terpelihara.'),
  },
  stores: {
    play: l('GET IT ON', 'DAPATKAN DI'),
    apple: l('Download on the', 'Muat turun di'),
  },
  categories: {
    eye: l('Explore services', 'Terokai servis'),
    title: l('From daily needs to specialist skills', 'Daripada keperluan harian hingga kemahiran khusus'),
    desc: l(
      'Explore a category on the live 12Gig marketplace.',
      'Terokai kategori dalam marketplace 12Gig.',
    ),
    all: l('Browse all services', 'Lihat semua servis'),
    items: [
      {
        icon: 'tool' as const,
        title: l('Servicing', 'Perkhidmatan'),
        body: l(
          'Cleaning, maintenance, repairs, delivery and everyday help.',
          'Pembersihan, penyelenggaraan, pembaikan, penghantaran dan bantuan harian.',
        ),
        slug: 'home',
      },
      {
        icon: 'event' as const,
        title: l('Events', 'Acara'),
        body: l(
          'Catering, event support and related services.',
          'Katering, bantuan acara dan perkhidmatan berkaitan.',
        ),
        slug: 'food',
      },
      {
        icon: 'heart' as const,
        title: l('Lifestyle', 'Gaya hidup'),
        body: l(
          'Personal, family and lifestyle services.',
          'Perkhidmatan peribadi, keluarga dan gaya hidup.',
        ),
        slug: 'family',
      },
      {
        icon: 'digital' as const,
        title: l('Digital', 'Digital'),
        body: l(
          'Design, tutoring, web and online support.',
          'Reka bentuk, tuisyen, laman web dan sokongan dalam talian.',
        ),
        slug: 'digital',
      },
      {
        icon: 'rural' as const,
        title: l('Rural', 'Luar bandar'),
        body: l(
          'Agriculture, rural skills and community services.',
          'Pertanian, kemahiran luar bandar dan perkhidmatan komuniti.',
        ),
        slug: 'agriculture',
      },
    ],
  },
  steps: {
    eye: l('How it works', 'Cara berfungsi'),
    title: l('A clear path from search to service', 'Langkah jelas dari carian hingga servis'),
    desc: l('Choose your role to see the process.', 'Pilih peranan anda untuk melihat proses.'),
    user: l('I need services', 'Saya perlukan servis'),
    gigger: l('I offer services', 'Saya tawarkan servis'),
    users: [
      [l('Register', 'Daftar'), l('Create an account and complete the required profile information.', 'Cipta akaun dan lengkapkan maklumat profil yang diperlukan.')],
      [l('Find a service', 'Cari servis'), l('Browse by category, read listings and view Gigger profiles.', 'Semak mengikut kategori, baca tawaran dan lihat profil Gigger.')],
      [l('Book and pay', 'Tempah dan bayar'), l('Review the scope, price and applicable fee before confirming a booking.', 'Semak skop, harga dan fi yang berkenaan sebelum mengesahkan tempahan.')],
      [l('Confirm completion', 'Sahkan selesai'), l('Review the completed service and confirm completion in the platform.', 'Semak servis yang disiapkan dan sahkan penyelesaian dalam platform.')],
    ] as const,
    giggers: [
      [l('Create your account', 'Cipta akaun'), l('Register as a Gigger and complete your profile and verification.', 'Daftar sebagai Gigger dan lengkapkan profil serta pengesahan.')],
      [l('List your services', 'Senaraikan servis'), l('Show what you do, set your service price and explain your offer.', 'Tunjukkan kemahiran, tetapkan harga dan jelaskan tawaran servis.')],
      [l('Manage bookings', 'Urus tempahan'), l('Respond to enquiries, agree on service details and manage bookings.', 'Jawab pertanyaan, persetujui butiran servis dan urus tempahan.')],
      [l('Complete the work', 'Siapkan kerja'), l('Deliver the service and follow the platform’s completion and payout process.', 'Laksanakan servis dan ikuti proses penyelesaian serta bayaran platform.')],
    ] as const,
  },
  reward: {
    eye: l('12Gig rewards', 'Ganjaran 12Gig'),
    title: l('Share good opportunities. Get rewarded.', 'Kongsi peluang. Raih ganjaran.'),
    body: l(
      'Invite friends to join 12Gig and earn a voucher for qualifying referrals. Explore other rewards and eligibility in the programme.',
      'Jemput rakan menyertai 12Gig dan dapatkan baucar bagi rujukan yang layak. Terokai insentif lain dan syarat kelayakan dalam program.',
    ),
    cta: l('Explore the rewards programme', 'Terokai program ganjaran'),
    note: l(
      'Terms and conditions apply. Voucher is not withdrawable as cash.',
      'Tertakluk pada terma dan syarat. Baucar tidak boleh dikeluarkan sebagai wang tunai.',
    ),
    amount: 'RM10',
    tile: l('Cashback voucher', 'Baucar pulangan tunai'),
    tileBody: l(
      'For every 3 qualifying, KYC-verified direct referrals.',
      'Bagi setiap 3 rujukan langsung yang layak dan disahkan KYC.',
    ),
  },
  audience: {
    eye: l('One marketplace, many opportunities', 'Satu marketplace, pelbagai peluang'),
    title: l('What brings you to 12Gig?', 'Apa tujuan anda di 12Gig?'),
  },
  impact: {
    eye: l('Impact & performance', 'Impak & prestasi'),
    title: l('Measuring meaningful participation', 'Mengukur penyertaan yang bermakna'),
    desc: l(
      'We focus on actual market activity, not registration figures alone.',
      'Kami memberi tumpuan kepada aktiviti pasaran sebenar, bukan jumlah pendaftaran semata-mata.',
    ),
  },
  together: {
    eye: l('Working together', 'Bekerjasama'),
    title: l('From training to market access', 'Daripada latihan ke akses pasaran'),
  },
  cta: {
    title: l('Ready to get started?', 'Bersedia untuk bermula?'),
    body: l(
      'Download 12Gig or access the marketplace from your browser.',
      'Muat turun 12Gig atau akses marketplace melalui pelayar anda.',
    ),
    app: l('Download 12Gig', 'Muat turun 12Gig'),
    market: l('Open marketplace', 'Buka marketplace'),
  },
  faq: [
    [
      l('What is 12Gig?', 'Apakah 12Gig?'),
      l(
        '12Gig is a digital services marketplace connecting Users who need services with independent providers known as Giggers.',
        '12Gig ialah marketplace perkhidmatan digital yang menghubungkan Pengguna dengan penyedia servis bebas yang dikenali sebagai Gigger.',
      ),
    ],
    [
      l('How do I become a Gigger?', 'Bagaimana menjadi Gigger?'),
      l(
        'Download the app or open the marketplace, register, complete the required verification and publish a service listing.',
        'Muat turun aplikasi atau buka marketplace, daftar, lengkapkan pengesahan yang diperlukan dan terbitkan senarai servis.',
      ),
    ],
    [
      l('How do I book a service?', 'Bagaimana menempah servis?'),
      l(
        'Find a service in the marketplace, review the Gigger profile, check the quoted price and applicable fee, then follow the booking process.',
        'Cari servis dalam marketplace, semak profil Gigger, harga dan fi yang berkenaan, kemudian ikuti proses tempahan.',
      ),
    ],
    [
      l('Does 12Gig charge Giggers a platform fee?', 'Adakah 12Gig mengenakan fi platform kepada Gigger?'),
      l(
        '12Gig’s model places the platform fee on the User. Other applicable statutory, payment or protection-related deductions may still apply. Check the details in the app before accepting a booking.',
        'Model 12Gig meletakkan fi platform kepada Pengguna. Potongan berkanun, pembayaran atau perlindungan yang berkenaan mungkin masih terpakai. Semak butiran dalam aplikasi sebelum menerima tempahan.',
      ),
    ],
    [
      l('How do I earn the RM10 referral voucher?', 'Bagaimana mendapatkan baucar rujukan RM10?'),
      l(
        'Each set of three qualifying, KYC-verified direct referrals earns one RM10 non-withdrawable voucher, subject to the programme terms.',
        'Setiap tiga rujukan langsung yang layak dan disahkan KYC memberikan satu baucar RM10 yang tidak boleh dikeluarkan sebagai tunai, tertakluk pada terma program.',
      ),
    ],
    [
      l(
        'Does registration automatically activate PERKESO or KWSP incentives?',
        'Adakah pendaftaran mengaktifkan PERKESO atau insentif KWSP secara automatik?',
      ),
      l(
        'No. Registration on 12Gig does not automatically activate PERKESO coverage or guarantee eligibility for KWSP incentives. Check the applicable official requirements.',
        'Tidak. Pendaftaran di 12Gig tidak secara automatik mengaktifkan perlindungan PERKESO atau menjamin kelayakan insentif KWSP. Semak syarat rasmi yang berkenaan.',
      ),
    ],
    [
      l('How do I obtain support?', 'Bagaimana mendapatkan bantuan?'),
      l(
        'Contact the 12Gig support team using the official email or WhatsApp details on the Contact page.',
        'Hubungi pasukan sokongan 12Gig melalui e-mel atau WhatsApp rasmi di halaman Hubungi Kami.',
      ),
    ],
  ] as const,
};
