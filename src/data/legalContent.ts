export function getLegalContent(slug: string, lang: string) {
  const isId = lang === 'id';

  if (slug === 'terms') {
    return {
      title: isId ? 'Syarat dan Ketentuan Layanan' : 'Terms of Service',
      lastUpdated: isId ? 'Terakhir Diperbarui: 1 Juli 2026' : 'Last Updated: July 1, 2026',
      sections: isId ? [
        {
          heading: '1. Penerimaan Syarat',
          content: 'Dengan mengakses atau menggunakan situs web ScaffoldPro dan layanan penyewaan perancah (scaffolding) kami, Anda setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, Anda tidak diperkenankan untuk menggunakan layanan kami.'
        },
        {
          heading: '2. Layanan Penyewaan',
          content: 'ScaffoldPro menyediakan layanan penyewaan perancah dan perlengkapannya untuk berbagai keperluan konstruksi. Harga yang tertera adalah estimasi dan dapat berubah sewaktu-waktu. Semua penyewaan tunduk pada ketersediaan barang di gudang kami.'
        },
        {
          heading: '3. Kewajiban Pengguna',
          content: 'Anda setuju untuk memberikan informasi yang akurat dan lengkap saat melakukan pemesanan. Anda bertanggung jawab penuh atas penggunaan scaffolding yang disewa di lokasi proyek Anda, termasuk mematuhi standar Keselamatan dan Kesehatan Kerja (K3) yang berlaku di Indonesia.'
        },
        {
          heading: '4. Pembayaran dan Penagihan',
          content: 'Pembayaran dapat dilakukan melalui transfer bank atau metode lain yang disetujui. Untuk proyek berskala besar, DP (Down Payment) mungkin diwajibkan sebelum mobilisasi barang dilakukan.'
        },
        {
          heading: '5. Hukum yang Berlaku',
          content: 'Syarat dan ketentuan ini diatur dan ditafsirkan sesuai dengan hukum yang berlaku di Negara Kesatuan Republik Indonesia. Setiap perselisihan yang timbul akan diselesaikan di pengadilan wilayah hukum kota Makassar.'
        }
      ] : [
        {
          heading: '1. Acceptance of Terms',
          content: 'By accessing or using the ScaffoldPro website and our scaffolding rental services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.'
        },
        {
          heading: '2. Rental Services',
          content: 'ScaffoldPro provides scaffolding equipment rentals for construction purposes. Displayed prices are estimates and subject to change. All rentals are subject to equipment availability.'
        },
        {
          heading: '3. User Obligations',
          content: 'You agree to provide accurate information when placing orders. You are fully responsible for the use of the rented scaffolding at your project site, including compliance with Occupational Health and Safety (K3) standards applicable in Indonesia.'
        },
        {
          heading: '4. Payments and Billing',
          content: 'Payments can be made via bank transfer or other approved methods. For large-scale projects, a Down Payment (DP) may be required before mobilization.'
        },
        {
          heading: '5. Governing Law',
          content: 'These terms and conditions are governed by and construed in accordance with the laws of the Republic of Indonesia. Any disputes arising shall be resolved in the courts of Makassar.'
        }
      ]
    };
  }

  if (slug === 'privacy') {
    return {
      title: isId ? 'Kebijakan Privasi' : 'Privacy Policy',
      lastUpdated: isId ? 'Terakhir Diperbarui: 1 Juli 2026' : 'Last Updated: July 1, 2026',
      sections: isId ? [
        {
          heading: '1. Pengumpulan Informasi',
          content: 'Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami saat Anda melakukan pemesanan, seperti Nama Lengkap, Nama Perusahaan, Nomor Telepon, dan Alamat Proyek. Data ini sangat penting untuk kelancaran logistik dan mobilisasi barang.'
        },
        {
          heading: '2. Penggunaan Informasi',
          content: 'Informasi Anda digunakan murni untuk memproses pesanan penyewaan, mengatur jadwal pengiriman dan penjemputan barang, serta untuk keperluan komunikasi terkait layanan yang Anda gunakan. Kami juga menggunakannya untuk menerbitkan *invoice* yang sah.'
        },
        {
          heading: '3. Perlindungan Data',
          content: 'Kami mengimplementasikan berbagai langkah keamanan untuk menjaga keamanan informasi pribadi Anda. Kami mematuhi Undang-Undang Perlindungan Data Pribadi (UU PDP) yang berlaku di Indonesia.'
        },
        {
          heading: '4. Berbagi Informasi',
          content: 'Kami tidak pernah menjual, memperdagangkan, atau menyewakan informasi identifikasi pribadi Anda kepada pihak ketiga. Informasi hanya dapat dibagikan kepada mitra logistik kami semata-mata untuk keperluan pengantaran pesanan Anda ke lokasi proyek.'
        }
      ] : [
        {
          heading: '1. Information Collection',
          content: 'We collect information you provide directly to us when placing an order, such as your Full Name, Company Name, Phone Number, and Project Address. This data is essential for smooth logistics and mobilization.'
        },
        {
          heading: '2. Use of Information',
          content: 'Your information is used purely to process rental orders, arrange delivery and pickup schedules, and for communication regarding the services you use. We also use it to issue valid invoices.'
        },
        {
          heading: '3. Data Protection',
          content: 'We implement various security measures to maintain the safety of your personal information. We comply with the Personal Data Protection Law (UU PDP) applicable in Indonesia.'
        },
        {
          heading: '4. Information Sharing',
          content: 'We never sell, trade, or rent your personal identification information to third parties. Information may only be shared with our logistics partners solely for the purpose of delivering your order to the project site.'
        }
      ]
    };
  }

  if (slug === 'rental') {
    return {
      title: isId ? 'Perjanjian Penyewaan (Rental Agreement)' : 'Rental Agreement',
      lastUpdated: isId ? 'Terakhir Diperbarui: 1 Juli 2026' : 'Last Updated: July 1, 2026',
      sections: isId ? [
        {
          heading: '1. Jaminan Identitas (Deposit)',
          content: 'Untuk setiap penyewaan, pelanggan diwajibkan menyerahkan jaminan berupa Kartu Identitas Asli (KTP/SIM) atau uang deposit sejumlah yang disepakati. Jaminan ini akan dikembalikan secara utuh ketika seluruh barang sewaan dikembalikan dalam kondisi baik.'
        },
        {
          heading: '2. Durasi Sewa dan Keterlambatan',
          content: 'Durasi sewa dihitung mulai dari tanggal barang tiba di lokasi proyek (Tanggal Mulai). Keterlambatan pengembalian barang dari tanggal jatuh tempo akan dikenakan denda biaya sewa harian berjalan.'
        },
        {
          heading: '3. Kehilangan dan Kerusakan',
          content: 'Penyewa bertanggung jawab penuh atas keamanan barang di lokasi proyek. Apabila terjadi kehilangan atau kerusakan permanen pada perancah (scaffolding) dan aksesorisnya, penyewa wajib mengganti rugi sesuai dengan harga beli barang baru di pasaran saat ini.'
        },
        {
          heading: '4. Biaya Mobilisasi',
          content: 'Sesuai dengan ketentuan awal, biaya sewa harian belum termasuk Biaya Mobilisasi (Antar-Jemput). Biaya ini ditanggung sepenuhnya oleh penyewa dan dihitung berdasarkan jarak tempuh armada kami dari gudang ScaffoldPro ke lokasi proyek.'
        },
        {
          heading: '5. Pemutusan Sepihak',
          content: 'Pihak ScaffoldPro berhak menarik kembali barang sewaan secara sepihak dari lokasi proyek apabila penyewa gagal melakukan pembayaran tagihan perpanjangan sewa yang telah jatuh tempo lebih dari 7 (tujuh) hari kerja.'
        }
      ] : [
        {
          heading: '1. Identity Guarantee (Deposit)',
          content: 'For every rental, customers are required to submit an original ID Card (KTP/SIM) or a monetary deposit as agreed. This guarantee will be fully returned when all rented items are returned in good condition.'
        },
        {
          heading: '2. Rental Duration and Delays',
          content: 'The rental duration is calculated starting from the date the equipment arrives at the project site (Start Date). Late returns past the due date will incur ongoing daily rental fees.'
        },
        {
          heading: '3. Loss and Damage',
          content: 'The renter is fully responsible for the security of the equipment at the project site. In the event of loss or permanent damage to the scaffolding and its accessories, the renter must provide compensation equal to the current market purchase price of new items.'
        },
        {
          heading: '4. Mobilization Fees',
          content: 'As initially stated, daily rental fees do not include Mobilization Fees (Delivery/Pickup). This cost is fully borne by the renter and calculated based on the distance of our fleet from the ScaffoldPro warehouse to the project site.'
        },
        {
          heading: '5. Unilateral Termination',
          content: 'ScaffoldPro reserves the right to unilaterally withdraw rented equipment from the project site if the renter fails to pay overdue rental extension invoices for more than 7 (seven) working days.'
        }
      ]
    };
  }

  return null;
}
