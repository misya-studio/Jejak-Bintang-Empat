import type {
  CommandStructure,
  MatraTNI,
  StatistikPemain,
} from '../types/game';

export function getMatraCommandStructure(
  matra: Exclude<MatraTNI, 'TNI AD'>,
  pangkat: string,
  jabatan: string,
  kecabangan: string,
  stats?: StatistikPemain,
  flags: string[] = [],
): CommandStructure {
  if (matra === 'TNI AL') {
    return getNavalCommandStructure(pangkat, jabatan, kecabangan, stats, flags);
  }
  if (matra === 'TNI AU') {
    return getAirForceCommandStructure(pangkat, jabatan, kecabangan, stats, flags);
  }
  return getPoliceCommandStructure(pangkat, jabatan, kecabangan, stats, flags);
}

function getNavalCommandStructure(
  pangkat: string,
  jabatan: string,
  kecabangan: string,
  stats?: StatistikPemain,
  flags: string[] = [],
): CommandStructure {
  const rank = pangkat.toLowerCase();
  const job = jabatan.toLowerCase();
  const pol = stats?.dukungan_politik ?? 55;
  const intVal = stats?.integritas ?? 55;

  if (rank.includes('capratar') || rank.includes('sertar')) {
    return {
      kesatuan: 'Resimen Taruna Akademi Angkatan Laut (AAL)',
      kendali_personel: rank.includes('sertar')
        ? '1 Regu Taruna Laut (10 Taruna)'
        : 'Anggota Peleton Taruna Laut',
      atasan_langsung: [
        {
          nama: 'Letkol Laut (P) Aditya Mahesa',
          jabatan: 'Komandan Batalyon Taruna AAL',
          pangkat: 'Letnan Kolonel',
          peran: 'Penanggung jawab pembinaan mental bahari, navigasi, dan disiplin taruna laut.',
          hubungan: 'Atasan Batalyon Taruna',
        },
        {
          nama: 'Lettu Laut (P) Rendy Kusuma',
          jabatan: 'Komandan Peleton Pengasuh AAL',
          pangkat: 'Letnan Satu',
          peran: 'Mengawasi langsung latihan pelayaran dasar, apel geladak, dan tata tertib barak.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Capratar Laut Bagas Prakoso',
          jabatan: 'Rekan Letting — Regu KRI Latih',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Rekan seangkatan satu barak AAL yang solid menjaga disiplin bahari.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Capratar Laut Fajar Nugroho',
          jabatan: 'Rekan Letting — Regu Navigasi',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Pesaing utama perebutan peringkat terbaik pelayaran dan nilai kepemimpinan AAL.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: rank.includes('sertar')
        ? [
            {
              nama: 'Capratar Laut Dimas Alamsyah',
              jabatan: 'Wakil Komandan Regu Taruna AAL',
              pangkat: 'Capratar',
              peran: 'Membantu pengecekan perlengkapan pelayaran dan formasi jaga laut.',
              hubungan: 'Bawahan Langsung',
            },
            {
              nama: 'Capratar Laut Arif & 8 Anggota Regu',
              jabatan: 'Anggota Regu Taruna Laut',
              pangkat: 'Capratar',
              peran: 'Melaksanakan dinas jaga anjungan dan latihan dayung bersama.',
              hubungan: 'Bawahan Langsung',
            },
          ]
        : [
            {
              nama: 'Kelasi Dua (Kld) Pendamping Latih',
              jabatan: 'Belum Memiliki Bawahan Struktural',
              pangkat: 'Kld',
              peran: 'Sebagai taruna muda AAL di Bumimoro, fokus utama Anda adalah ketahanan bahari dan disiplin.',
              hubungan: 'Pendukung Latihan',
            },
          ],
    };
  }

  if (rank.includes('sermatutar')) {
    return {
      kesatuan: `Korps Taruna Tingkat IV AAL (${kecabangan})`,
      kendali_personel: '1 Batalyon Taruna AAL (±120 Taruna)',
      atasan_langsung: [
        {
          nama: 'Laksda TNI Hendra Kuswara',
          jabatan: 'Gubernur Akademi Angkatan Laut (AAL)',
          pangkat: 'Laksamana Muda',
          peran: 'Pimpinan tertinggi lembaga pendidikan perwira TNI AL di Bumimoro Surabaya.',
          hubungan: 'Pimpinan Lembaga',
        },
        {
          nama: 'Kolonel Laut (P) Teguh Wibowo',
          jabatan: 'Komandan Resimen Taruna AAL',
          pangkat: 'Kolonel',
          peran: 'Membawahi langsung perwira pengasuh dan pejabat korps taruna pelayaran.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Sermatutar Laut Andi Hartono',
          jabatan: 'Ketua Senat Korps Taruna AAL',
          pangkat: 'Sermatutar',
          peran: 'Saingan utama perebutan Adhi Makayasa AAL dan penempatan kapal fregat utama.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Sermatutar Laut Kevin Darmawan',
          jabatan: 'Komandan Batalyon Taruna Pelaut',
          pangkat: 'Sermatutar',
          peran: 'Sahabat satu tim pelayaran Kartika Jala Krida yang menjaga kekompakan angkatan.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Sertar Laut Farhan Hakim',
          jabatan: 'Komandan Divisi Taruna A',
          pangkat: 'Sertar',
          peran: 'Mengkoordinasikan apel divisi dan kesiapan pelayaran latih taruna.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Sertar Laut Yoga Pratama',
          jabatan: 'Komandan Peleton Tata Tertib AAL',
          pangkat: 'Sertar',
          peran: 'Menjaga kedisiplinan junior saat latihan geladak dan pos jaga.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('letnan dua')) {
    const bintaraNote = flags.includes('bina_bintara_senior')
      ? 'Sangat loyal setelah Anda menyelesaikan selisih logistik geladak secara bermartabat.'
      : 'Mengawaki logistik kapal, jadwal jaga anjungan, dan pembinaan kelasi.';

    return {
      kesatuan: `Unsur Patroli KRI — Satuan ${kecabangan}`,
      kendali_personel: '1 Divisi / Peleton Tempur Laut (±36 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Letkol Laut (P) Dharmawan Putra',
          jabatan: 'Komandan KRI / Komandan Satuan',
          pangkat: 'Letnan Kolonel',
          peran: 'Pemegang komando penuh kesiapan berlayar, patroli perbatasan laut, dan disiplin awak.',
          hubungan: 'Atasan Satuan',
        },
        {
          nama: 'Kapten Laut (P) Rony Firmansyah',
          jabatan: 'Kepala Departemen Operasi (Kadepsops)',
          pangkat: 'Kapten',
          peran: 'Mengatur tugas jaga tempur serta menilai kinerja perwira muda untuk rekomendasi dikspespa.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Letda Laut Bagas Prasetyo',
          jabatan: 'Perwira Divisi Navigasi KRI',
          pangkat: 'Letnan Dua',
          peran: 'Rekan seangkatan AAL yang kompak mengawal patroli alur laut kepulauan.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Letda Laut Rendra Mahardika',
          jabatan: 'Perwira Divisi Senjata & Amunisi',
          pangkat: 'Letnan Dua',
          peran:
            pol < 50
              ? 'Cerdik melobi atasan untuk mengejar penempatan KRI fregat modern.'
              : 'Saingan terdekat dalam penilaian ketangkasan pelayaran divisi.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Serka Bah. Agus Supriyanto',
          jabatan: 'Bintara Divisi Geladak (Bintara Jaga)',
          pangkat: 'Serka',
          peran: bintaraNote,
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serda Nav. Dwi Cahyono',
          jabatan: 'Juru Mudi & Pengintai Radar',
          pangkat: 'Serda',
          peran: 'Mengendalikan peta navigasi dan deteksi kontak permukaan di laut.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kopka Mes. Wahyu Hidayat',
          jabatan: 'Kepala Regu Kamar Mesin',
          pangkat: 'Kopka',
          peran: 'Menjaga keandalan mesin penggerak KRI selama pelayaran jarak jauh.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kelasi Kepala (Klk) Riko Saputra',
          jabatan: 'Awak Meriam & Sekoci Patroli',
          pangkat: 'Klk',
          peran: 'Melaksanakan pemeriksaan kapal target dan pengawakan meriam geladak.',
          hubungan: 'Anggota Divisi',
        },
      ],
    };
  }

  if (rank.includes('letnan satu') || rank.includes('kapten')) {
    const isKapten = rank.includes('kapten');
    return {
      kesatuan: isKapten
        ? `KRI Patroli Cepat / Staf Operasi Lanal (${kecabangan})`
        : `Divisi Tempur KRI & Patroli Laut (${kecabangan})`,
      kendali_personel: isKapten ? '1 Unsur KRI Patroli (±90–130 Prajurit)' : '1 Divisi Kapal / Kompi Pendarat',
      atasan_langsung: [
        {
          nama: 'Kolonel Laut (P) Wibowo Kusumo',
          jabatan: 'Komandan Satuan Kapal Eskorta (Dansatkor)',
          pangkat: 'Kolonel',
          peran: 'Mengatur rotasi gelar unsur KRI serta operasi keamanan laut kawasan.',
          hubungan: 'Atasan Operasi',
        },
        {
          nama: 'Letkol Laut (P) Hendarto Wijaya',
          jabatan: isKapten ? 'Komandan Pangkalan TNI AL (Danlanal)' : 'Komandan KRI Utama',
          pangkat: 'Letnan Kolonel',
          peran: 'Memberikan mandat penugasan berlayar dan rekomendasi Diklapa / Seskoal.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: isKapten ? 'Kapten Laut Dimas Aditya' : 'Lettu Laut Dimas Aditya',
          jabatan: 'Komandan Unsur Patroli B',
          pangkat,
          peran: 'Bersaing merebut kuota Komandan KRI korvet serta penugasan operasi luar negeri.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isKapten ? 'Kapten Laut Aris Munandar' : 'Lettu Laut Aris Munandar',
          jabatan: 'Perwira Operasi Satgas Laut',
          pangkat,
          peran: 'Rekan satu angkatan yang saling membantu koordinasi pengisian bahan bakar di laut.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Lettu Laut (T) Galih Permana',
          jabatan: 'Kepala Kamar Mesin / Palaksa Muda',
          pangkat: 'Letnan Satu',
          peran: 'Mengelola kesiapan teknis propulsi kapal dan suplai amunisi patroli.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serma Bah. Suryadi',
          jabatan: 'Bintara Utama Kapal (Bautama)',
          pangkat: 'Serma',
          peran: 'Menjadi penghubung disiplin seluruh tamtama dan bintara di atas KRI.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('mayor') || rank.includes('letnan kolonel')) {
    const isLetkol = rank.includes('letnan kolonel');
    return {
      kesatuan: isLetkol
        ? 'Pangkalan TNI AL (Lanal) / Gugus Tugas Armada'
        : `KRI Fregat / Batalyon Pertahanan Pangkalan (${kecabangan})`,
      kendali_personel: isLetkol ? '1 Lanal / Gugus Unsur Laut (±700 Prajurit)' : '1 Kapal Perang Utama / Batalyon (±350 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Laksma TNI Suryo Baskoro',
          jabatan: 'Komandan Pangkalan Utama TNI AL (Danlantamal)',
          pangkat: 'Laksamana Pertama',
          peran: 'Membina kesiapan pangkalan, dukungan logistik KRI, dan keamanan laut wilayah.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'Kolonel Laut (P) Bambang Prasetyo',
          jabatan: 'Asisten Operasi Pangkoarmada',
          pangkat: 'Kolonel',
          peran: 'Menilai kelayakan taktis komandan KRI dan Danlanal menuju pangkat Kolonel.',
          hubungan: 'Atasan Staf Armada',
        },
      ],
      teman_sejawat: [
        {
          nama: isLetkol ? 'Letkol Laut (P) Raka Pradipta' : 'Mayor Laut (P) Raka Pradipta',
          jabatan: isLetkol ? 'Komandan Lanal Sektor Utara' : 'Komandan KRI Perusak Kawal',
          pangkat,
          peran: 'Pesaing kuat menuju jabatan strategis Komandan Gugus Tempur dan Lemhannas.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isLetkol ? 'Letkol Laut (E) Taufik Hidayat' : 'Mayor Laut (E) Taufik Hidayat',
          jabatan: 'Kepala Staf Satuan Radar & Elektronika',
          pangkat,
          peran: 'Mitra strategis dalam integrasi sensor kapal dan deteksi bawah air.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: isLetkol ? 'Mayor Laut (P) Irawan Putra' : 'Kapten Laut (P) Irawan Putra',
          jabatan: isLetkol ? 'Palaksa Lanal / Pasiops' : 'Perwira Pelaksana (Palaksa) KRI',
          pangkat: isLetkol ? 'Mayor' : 'Kapten',
          peran: 'Mengkoordinasikan seluruh departemen operasional, logistik, dan keamanan pangkalan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Peltu Saa. Herman Wijaya',
          jabatan: 'Bintara Utama Satuan',
          pangkat: 'Peltu',
          peran: 'Menjaga moral serta kesejahteraan keluarga prajurit di pangkalan laut.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('kolonel')) {
    return {
      kesatuan: 'Gugus Tempur Laut / Markas Armada TNI AL',
      kendali_personel: 'Satuan Kapal Eskorta & Pangkalan (±2.500 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Laksda TNI Darmawan Sakti',
          jabatan: 'Panglima Komando Armada (Pangkoarmada)',
          pangkat: 'Laksamana Muda',
          peran: 'Pemegang kendali operasi laut kawasan dan pemberi rekomendasi bintang satu AL.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'Laksma TNI Irfan Hakim',
          jabatan: 'Kepala Staf Koarmada (Kaskoarmada)',
          pangkat: 'Laksamana Pertama',
          peran: 'Mengawasi disiplin staf, kesiapan dok kapal, dan audit pengadaan armada.',
          hubungan: 'Atasan Staf',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kolonel Laut (P) Yudha Prakoso',
          jabatan: 'Komandan Gugus Keamanan Laut (Danguskamla)',
          pangkat: 'Kolonel',
          peran: 'Rival langsung berebut kursi bintang satu (Laksamana Pertama) dari jalur armada.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Kolonel Mar. Sigit Permana',
          jabatan: 'Komandan Brigade Infanteri Marinir',
          pangkat: 'Kolonel',
          peran: 'Mitra pendaratan amfibi yang solid dalam latihan gabungan laut-darat.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letkol Laut (P) Adi Nugraha',
          jabatan: 'Komandan KRI Markas / Pabandya Ops',
          pangkat: 'Letnan Kolonel',
          peran: 'Memimpin persiapan manuver armada dan pengawalan laut yurisdiksi nasional.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Mayor Laut (S) Bintang Ramadhan',
          jabatan: 'Kepala Dinas Logistik & BBM Satuan',
          pangkat: 'Mayor',
          peran: 'Mengelola rantai pasok bahan bakar kapal dan pemeliharaan dermaga.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('laksamana pertama') || rank.includes('laksamana muda')) {
    const isLaksda = rank.includes('laksamana muda');
    return {
      kesatuan: isLaksda ? 'Komando Armada RI (Koarmada)' : 'Komando Pangkalan Utama / Guspurla',
      kendali_personel: isLaksda ? 'Seluruh Unsur KRI & Lantamal Armada (±22.000 Prajurit)' : 'Gugus Tempur Laut & Pangkalan Utama',
      atasan_langsung: [
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
          pangkat: 'Laksamana',
          peran: 'Pimpinan puncak TNI AL yang menentukan promosi pati bintang dua dan tiga maritim.',
          hubungan: 'Atasan Puncak Matra',
        },
        {
          nama: 'Laksdya TNI Gunawan Wibisana',
          jabatan: 'Panglima Koarmada RI / Wakasal',
          pangkat: 'Laksamana Madya',
          peran: 'Mengkoordinasikan postur armada dan pengawasan proyek modernisasi kapal perang.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: isLaksda ? 'Laksda TNI Prabowo Haryo' : 'Laksma TNI Prabowo Haryo',
          jabatan: isLaksda ? 'Panglima Kolinlamil' : 'Komandan Lantamal Strategis',
          pangkat,
          peran: 'Rival seangkatan dalam bursa jabatan Panglima Koarmada dan Wakasal.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isLaksda ? 'Mayjen Mar. Teguh Santoso' : 'Brigjen Mar. Teguh Santoso',
          jabatan: isLaksda ? 'Komandan Korps Marinir (Dankormar)' : 'Danpasmar Strategis',
          pangkat: isLaksda ? 'Laksamana Muda' : 'Laksamana Pertama',
          peran: 'Sekutu tangguh yang menopang operasi amfibi dan pengamanan pulau terluar.',
          hubungan: 'Rekan Seangkatan',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: isLaksda ? 'Laksma TNI Arifin Jaya' : 'Kolonel Laut (P) Arifin Jaya',
          jabatan: isLaksda ? 'Kepala Staf Koarmada' : 'Asisten Operasi Lantamal',
          pangkat: isLaksda ? 'Laksamana Pertama' : 'Kolonel',
          peran: 'Mengendalikan staf harian, jadwal patroli Natuna–Ambalat, dan audit bahan bakar armada.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kolonel Laut (T) Surya Baskara',
          jabatan: 'Kepala Dinas Pemeliharaan Kapal & Dermaga',
          pangkat: 'Kolonel',
          peran: 'Memastikan seluruh kapal selam, fregat, dan pangkalan siap tempur.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('laksamana madya')) {
    return {
      kesatuan: 'Markas Besar TNI AL / Komando Armada RI',
      kendali_personel: 'Seluruh Armada Kapal Perang, Kapal Selam & Marinir',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan penunjukan Kepala Staf Angkatan Laut (KASAL) dan Panglima TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
          pangkat: 'Laksamana',
          peran: 'Pimpinan tertinggi Matra Laut yang akan menyerahkan estafet kepemimpinan Mabesal.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Laksdya TNI Prabowo Nugroho',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Laksamana Madya',
          peran: 'Rival internal TNI AL dalam perebutan bintang empat dan kursi KASAL.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Laksdya TNI Darma Kusuma',
          jabatan: 'Komandan Kodiklatal',
          pangkat: 'Laksamana Madya',
          peran: 'Rekan senior Dewan Pertimbangan yang menghargai ketegasan meritokrasi maritim.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Laksda TNI Agung Laksono',
          jabatan: 'Panglima Koarmada II',
          pangkat: 'Laksamana Muda',
          peran: 'Memimpin kesiapan kapal tempur utama kawasan timur Indonesia.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Laksda TNI Teguh Santoso',
          jabatan: 'Asisten Operasi (Asops) KASAL',
          pangkat: 'Laksamana Muda',
          peran: 'Menyusun rencana strategis operasi laut dan pertahanan kepulauan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  const isWakilPanglima = job.includes('wakil panglima');
  const isPanglimaPuncak =
    job.includes('panglima tni') &&
    !isWakilPanglima &&
    !job.includes('calon') &&
    !job.includes('kandidat');

  if (!isWakilPanglima && !isPanglimaPuncak) {
    // Laksamana Bintang Empat — Kepala Staf Angkatan Laut (KASAL)
    return {
      kesatuan: 'Markas Besar TNI Angkatan Laut (Mabesal)',
      kendali_personel: 'Seluruh Jajaran TNI Angkatan Laut & Korps Marinir',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi TNI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Pemegang hak prerogatif penentuan Wakil Panglima TNI dan Panglima TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Jenderal TNI (Petahana) Wibowo Sakti',
          jabatan: 'Panglima TNI (Petahana)',
          pangkat: 'Jenderal',
          peran: 'Panglima TNI petahana yang mengevaluasi kinerja KASAD, KASAL, dan KSAU.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Rival matra darat yang berupaya mempertahankan dominasi postur teritorial di Mabes TNI.',
          hubungan: 'Kepala Staf Matra Darat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Marsekal',
          peran: 'Rival matra udara yang melobi parlemen dan industri dirgantara untuk kursi Panglima TNI.',
          hubungan: 'Kepala Staf Matra Udara',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Laksdya TNI Darma Kusuma',
          jabatan: 'Wakil Kepala Staf Angkatan Laut (Wakasal)',
          pangkat: 'Laksamana Madya',
          peran: 'Mengendalikan manajemen harian Mabesal, modernisasi armada, dan audit logistik laut.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Laksdya TNI Agung Laksono',
          jabatan: 'Panglima Koarmada RI (Pangkoarmada RI)',
          pangkat: 'Laksamana Madya',
          peran: 'Memimpin kekuatan pemukul kapal perang, kapal selam, dan pendaratan amfibi.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (isWakilPanglima) {
    return {
      kesatuan: 'Markas Besar TNI Cilangkap — Kantor Wakil Panglima TNI',
      kendali_personel: 'Koordinasi Staf Gabungan Tri-Matra (AD, AL, AU)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi TNI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan pilihan Panglima TNI tunggal di hadapan Komisi I DPR RI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Jenderal TNI Wibowo Sakti',
          jabatan: 'Panglima TNI (Menjelang Purna Tugas)',
          pangkat: 'Jenderal',
          peran: 'Pimpinan tertinggi TNI aktif yang segera menyerahkan tongkat komando Panglima TNI.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Pesaing terkuat dari matra darat dengan basis komando teritorial luas di Senayan.',
          hubungan: 'Kandidat Panglima TNI (AD)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Marsekal',
          peran: 'Pesaing ambisius dari TNI AU yang mengusung doktrin superioritas udara dan siber.',
          hubungan: 'Kandidat Panglima TNI (AU)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Laksamana TNI Bimo Prakoso',
          jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
          pangkat: 'Laksamana',
          peran: 'Penerus Anda di Mabesal yang menjaga soliditas korps pelaut dan Marinir.',
          hubungan: 'Pimpinan Matra Laut',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Laksdya TNI Darma Kusuma',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Laksamana Madya',
          peran: 'Mengkoordinasikan staf operasi gabungan, intelijen strategis, dan logistik lintas angkatan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letjen TNI Teguh Santoso',
          jabatan: 'Panglima Komando Gabungan Wilayah Pertahanan',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengendalikan gelar pasukan gabungan darat-laut-udara di selat dan perbatasan rawan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  // Laksamana — Panglima TNI
  const wonByPatronage = flags.includes('koalisi_jegal_matra') || (pol >= 76 && intVal < 62);
  return {
    kesatuan: 'Markas Besar Tentara Nasional Indonesia (Mabes TNI)',
    kendali_personel: 'Seluruh Matra Darat, Laut, dan Udara TNI',
    atasan_langsung: [
      {
        nama: 'Presiden Republik Indonesia',
        jabatan: 'Presiden RI — Panglima Tertinggi TNI',
        pangkat: 'Panglima Tertinggi',
        peran: 'Pemegang kekuasaan tertinggi atas Angkatan Darat, Laut, dan Udara sesuai konstitusi.',
        hubungan: 'Atasan Langsung',
      },
    ],
    teman_sejawat: [
      {
        nama: 'Jenderal TNI Bimo Prakoso',
        jabatan: 'Wakil Panglima TNI / Koordinator Mabes',
        pangkat: 'Jenderal',
        peran: 'Membantu pengendalian operasi gabungan harian dan sinergi antar-kepala staf angkatan.',
        hubungan: 'Pendamping Puncak',
        status_relasi: 'Sekutu',
      },
    ],
    bawahan_langsung: [
      {
        nama: 'Jenderal TNI Aditya Pangestu',
        jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
        pangkat: 'Jenderal',
        peran: wonByPatronage
          ? 'Mengikuti komando Anda setelah kalah lobi koalisi, walau friksi matra darat masih terasa.'
          : 'Kini bersinergi penuh di bawah komando Panglima TNI dari matra laut.',
        hubungan: 'Bawahan Langsung (Matra Darat)',
      },
      {
        nama: 'Laksamana TNI Agung Laksono',
        jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
        pangkat: 'Laksamana',
        peran: 'Memimpin pembinaan kekuatan armada laut, kapal selam, dan Korps Marinir.',
        hubungan: 'Bawahan Langsung (Matra Laut)',
      },
      {
        nama: 'Marsekal TNI Fadli Gunawan',
        jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
        pangkat: 'Marsekal',
        peran: 'Mendukung operasi superioritas udara dan patroli maritim udara terpadu.',
        hubungan: 'Bawahan Langsung (Matra Udara)',
      },
    ],
  };
}

function getAirForceCommandStructure(
  pangkat: string,
  jabatan: string,
  kecabangan: string,
  stats?: StatistikPemain,
  flags: string[] = [],
): CommandStructure {
  const rank = pangkat.toLowerCase();
  const job = jabatan.toLowerCase();
  const pol = stats?.dukungan_politik ?? 55;
  const intVal = stats?.integritas ?? 55;

  if (rank.includes('capratar') || rank.includes('sertar')) {
    return {
      kesatuan: 'Wing Taruna Akademi Angkatan Udara (AAU)',
      kendali_personel: rank.includes('sertar')
        ? '1 Regu Taruna Udara (10 Taruna)'
        : 'Anggota Peleton Taruna AAU',
      atasan_langsung: [
        {
          nama: 'Letkol Pnb. Surya Pranoto',
          jabatan: 'Komandan Skadron Taruna AAU',
          pangkat: 'Letnan Kolonel',
          peran: 'Penanggung jawab pembinaan kedirgantaraan, fisik, dan disiplin taruna AAU.',
          hubungan: 'Atasan Skadron Taruna',
        },
        {
          nama: 'Lettu Pnb. Bayu Pamungkas',
          jabatan: 'Komandan Peleton Pengasuh AAU',
          pangkat: 'Letnan Satu',
          peran: 'Mengawasi aktivitas harian, simulator terbang dasar, dan latihan lapangan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Capratar Udara Gilang Ramadhan',
          jabatan: 'Rekan Letting — Flight Alpha',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Rekan satu angkatan AAU yang kompak menjaga standar akademis dan fisik.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Capratar Udara Reza Pahlevi',
          jabatan: 'Rekan Letting — Flight Bravo',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Saingan utama perebutan kuota sekolah penerbang dan nilai terbaik skadron.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: rank.includes('sertar')
        ? [
            {
              nama: 'Capratar Udara Dimas Saputra',
              jabatan: 'Wakil Komandan Regu Taruna AAU',
              pangkat: 'Capratar',
              peran: 'Membantu pengecekan perlengkapan bina terbang dan formasi regu.',
              hubungan: 'Bawahan Langsung',
            },
            {
              nama: 'Capratar Udara Arif & 8 Anggota Regu',
              jabatan: 'Anggota Regu Taruna Udara',
              pangkat: 'Capratar',
              peran: 'Melaksanakan navigasi udara dasar, penjagaan hanggar, dan latihan lapangan.',
              hubungan: 'Bawahan Langsung',
            },
          ]
        : [
            {
              nama: 'Prada Udara Pendamping Latih',
              jabatan: 'Belum Memiliki Bawahan Struktural',
              pangkat: 'Prada',
              peran: 'Sebagai taruna muda AAU di Maguwo Yogyakarta, fokus utama Anda adalah disiplin dan dasar dirgantara.',
              hubungan: 'Pendukung Latihan',
            },
          ],
    };
  }

  if (rank.includes('sermatutar')) {
    return {
      kesatuan: `Korps Taruna Tingkat IV AAU (${kecabangan})`,
      kendali_personel: '1 Wing Taruna AAU (±120 Taruna)',
      atasan_langsung: [
        {
          nama: 'Marsda TNI Hendri Gunawan',
          jabatan: 'Gubernur Akademi Angkatan Udara (AAU)',
          pangkat: 'Marsekal Muda',
          peran: 'Pimpinan tertinggi lembaga pendidikan perwira TNI AU di Adisutjipto.',
          hubungan: 'Pimpinan Lembaga',
        },
        {
          nama: 'Kolonel Pnb. Bambang Sutrisno',
          jabatan: 'Komandan Wing Taruna (Danwingtar)',
          pangkat: 'Kolonel',
          peran: 'Membawahi langsung pengasuh dan pejabat korps taruna tingkat akhir AAU.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Sermatutar Udara Andi Wijaya',
          jabatan: 'Ketua Senat Korps Taruna AAU',
          pangkat: 'Sermatutar',
          peran: 'Pesaing ketat predikat Adhi Makayasa AAU dan penempatan skadron tempur.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Sermatutar Udara Kevin Mahendra',
          jabatan: 'Komandan Skadron Taruna II',
          pangkat: 'Sermatutar',
          peran: 'Sahabat satu tim aerodinamika dan riset operasi udara.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Sertar Udara Farhan Alamsyah',
          jabatan: 'Komandan Flight Taruna A',
          pangkat: 'Sertar',
          peran: 'Mengkoordinasikan apel pagi serta kesiapan latihan para junior.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Sertar Udara Yoga Pratama',
          jabatan: 'Komandan Peleton Tata Tertib Wingtar',
          pangkat: 'Sertar',
          peran: 'Menegakkan ketertiban barak dan kesiapan seremonial AAU.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('letnan dua')) {
    const bintaraNote = flags.includes('bina_bintara_senior')
      ? 'Sangat setia menjaga kesiapan garis terbang setelah Anda menuntaskan audit logistik dengan adil.'
      : 'Mengurus kesiapan apron, perlengkapan skadron, dan kedisiplinan teknisi muda.';

    return {
      kesatuan: `Skadron / Satuan Udara — ${kecabangan}`,
      kendali_personel: '1 Flight / Regu Teknis & Tempur (±36 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Letkol Pnb. Dharmawan Putra',
          jabatan: 'Komandan Skadron Udara (Danskadron)',
          pangkat: 'Letnan Kolonel',
          peran: 'Pemegang kendali jam terbang, kesiapan tempur, dan keselamatan penerbangan skadron.',
          hubungan: 'Atasan Satuan',
        },
        {
          nama: 'Kapten Pnb. Rony Firmansyah',
          jabatan: 'Komandan Flight Operasi (Danflight)',
          pangkat: 'Kapten',
          peran: 'Mengatur jadwal sortie harian serta mengevaluasi perwira muda untuk kualifikasi tempur.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Letda Pnb. Bagas Prasetyo',
          jabatan: 'Perwira Wingman / Flight A',
          pangkat: 'Letnan Dua',
          peran: 'Rekan satu angkatan AAU yang kompak menjaga kesiapan penerbangan dan tugas darat.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Letda Pnb. Rendra Mahardika',
          jabatan: 'Perwira Operasi Flight B',
          pangkat: 'Letnan Dua',
          peran:
            pol < 50
              ? 'Aktif mendekati komando pangkalan demi mendapatkan jatah sortie tempur tambahan.'
              : 'Saingan terdekat memperebutkan peringkat perwira muda terbaik di skadron.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Serka Tek. Agus Supriyanto',
          jabatan: 'Bintara Teknik Pesawat / Flight',
          pangkat: 'Serka',
          peran: bintaraNote,
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serda Kal. Dwi Cahyono',
          jabatan: 'Bintara Pembekalan & Munisi Udara',
          pangkat: 'Serda',
          peran: 'Mengawasi penyimpanan komponen kritis dan logistik suku cadang skadron.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kopka Psk. Wahyu Hidayat',
          jabatan: 'Kepala Regu Pengamanan Lanud',
          pangkat: 'Kopka',
          peran: 'Mengendalikan pengamanan perimeter landasan pacu dan hanggar skadron.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Praka Tek. Riko Firmansyah',
          jabatan: 'Kru Darat & Ground Handling',
          pangkat: 'Praka',
          peran: 'Memastikan kesiapan pesawat sebelum dan sesudah misi terbang.',
          hubungan: 'Anggota Flight',
        },
      ],
    };
  }

  if (rank.includes('letnan satu') || rank.includes('kapten')) {
    const isKapten = rank.includes('kapten');
    return {
      kesatuan: isKapten
        ? `Flight Tempur & Operasi Udara (${kecabangan})`
        : `Skadron Operasi & Pertahanan Udara (${kecabangan})`,
      kendali_personel: isKapten ? '1 Flight Tempur / Satgas Radar (±95 Prajurit)' : '1 Sub-Unit Operasi Skadron',
      atasan_langsung: [
        {
          nama: 'Kolonel Pnb. Wibowo Kusumo',
          jabatan: 'Komandan Wing Udara (Danwing)',
          pangkat: 'Kolonel',
          peran: 'Mengkoordinasikan kesiapan antar-skadron dan latihan tempur udara nasional.',
          hubungan: 'Atasan Operasi',
        },
        {
          nama: 'Letkol Pnb. Dharmawan Putra',
          jabatan: 'Komandan Skadron Udara (Danskadron)',
          pangkat: 'Letnan Kolonel',
          peran: 'Memberi mandat misi patroli udara dan rekomendasi sekolah komando lanjutan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: isKapten ? 'Kapten Pnb. Dimas Aditya' : 'Lettu Pnb. Dimas Aditya',
          jabatan: 'Komandan Flight Tempur B',
          pangkat,
          peran: 'Bersaing merebut posisi Kasiops Skadron dan kuota Diklapa II gelombang pertama.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isKapten ? 'Kapten Tek. Aris Munandar' : 'Lettu Tek. Aris Munandar',
          jabatan: 'Kepala Pemeliharaan Skadron',
          pangkat,
          peran: 'Mitra tepercaya yang menjaga tingkat kesiapan teknis pesawat di atas 85%.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Lettu Pnb. Galih Permana',
          jabatan: 'Perwira Penerbang / Pengendali Udara Muda',
          pangkat: 'Letnan Satu',
          peran: 'Melaksanakan patroli sektor perbatasan udara dan dukungan angkutan cepat.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serma Tek. Suryadi',
          jabatan: 'Bintara Kepala Line Maintenance',
          pangkat: 'Serma',
          peran: 'Mengawal pengecekan kelayakan terbang harian dan kedisiplinan teknisi.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('mayor') || rank.includes('letnan kolonel')) {
    const isLetkol = rank.includes('letnan kolonel');
    return {
      kesatuan: isLetkol
        ? `Skadron Udara Utama / Staf Operasi Lanud (${kecabangan})`
        : `Skadron / Batalyon Kopasgat (${kecabangan})`,
      kendali_personel: isLetkol ? '1 Skadron Udara Penuh (±450 Prajurit)' : '1 Unit Tempur / Kasiops Skadron',
      atasan_langsung: [
        {
          nama: 'Marsma TNI Suryo Baskoro',
          jabatan: 'Komandan Pangkalan Udara Tipe A (Danlanud)',
          pangkat: 'Marsekal Pertama',
          peran: 'Pemegang kendali pangkalan utama, pertahanan udara kawasan, dan evaluasi promosi Kolonel.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'Kolonel Pnb. Bambang Prasetyo',
          jabatan: 'Komandan Wing Udara',
          pangkat: 'Kolonel',
          peran: 'Menilai kesiapan operasi skadron serta integritas penggunaan anggaran bahan bakar avtur.',
          hubungan: 'Atasan Satuan',
        },
      ],
      teman_sejawat: [
        {
          nama: isLetkol ? 'Letkol Pnb. Raka Pradipta' : 'Mayor Pnb. Raka Pradipta',
          jabatan: isLetkol ? 'Komandan Skadron Angkut Berat' : 'Kasiops Skadron Tempur',
          pangkat,
          peran: 'Pesaing kuat merebut kursi Komandan Wing Udara dan Komandan Lanud Tipe B.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isLetkol ? 'Letkol Lek. Taufik Hidayat' : 'Mayor Lek. Taufik Hidayat',
          jabatan: 'Komandan Satuan Radar Pertahanan',
          pangkat,
          peran: 'Mitra strategis dalam penindakan pelanggaran ruang udara nasional.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: isLetkol ? 'Mayor Pnb. Irawan Putra' : 'Kapten Pnb. Irawan Putra',
          jabatan: isLetkol ? 'Kepala Seksi Operasi Skadron' : 'Danflight Pemeliharaan & Operasi',
          pangkat: isLetkol ? 'Mayor' : 'Kapten',
          peran: 'Mengendalikan kesiapan awak terbang, jadwal latihan malam, dan misi angkutan logistik.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Peltu Tek. Herman Wijaya',
          jabatan: 'Bintara Utama Skadron',
          pangkat: 'Peltu',
          peran: 'Menjaga moril dan kedisiplinan seluruh teknisi serta awak darat.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('kolonel')) {
    return {
      kesatuan: 'Pangkalan Udara (Lanud) / Komando Wing Udara',
      kendali_personel: 'Wing Udara & Unsur Pertahanan Lanud (±2.200 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Marsda TNI Darmawan Sakti',
          jabatan: 'Panglima Komando Operasi Udara (Pangkoopsud)',
          pangkat: 'Marsekal Muda',
          peran: 'Pemegang kendali operasi udara wilayah dan pengusul perwira menengah ke pati bintang satu.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'Marsma TNI Irfan Hakim',
          jabatan: 'Kepala Staf Koopsud (Kaskoopsud)',
          pangkat: 'Marsekal Pertama',
          peran: 'Mengawasi audit kesiapan alutsista udara, radar, dan tata kelola suku cadang.',
          hubungan: 'Atasan Staf',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kolonel Pnb. Yudha Prakoso',
          jabatan: 'Komandan Lanud Strategis Wilayah Timur',
          pangkat: 'Kolonel',
          peran: 'Rival langsung berebut pangkat Marsekal Pertama dan jabatan Danlanud Tipe A.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Kolonel Pas. Sigit Permana',
          jabatan: 'Komandan Wing Kopasgat',
          pangkat: 'Kolonel',
          peran: 'Mitra solid dalam perebutan pangkalan udara dan operasi SAR tempur.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letkol Pnb. Adi Nugraha',
          jabatan: 'Kepala Dinas Operasi (Kadisops) Lanud',
          pangkat: 'Letnan Kolonel',
          peran: 'Mengatur lalu lintas operasi udara, pertahanan pangkalan, dan latihan bersama.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letkol Kal. Bintang Ramadhan',
          jabatan: 'Kepala Dinas Logistik (Kadislog) Lanud',
          pangkat: 'Letnan Kolonel',
          peran: 'Mengelola ketersediaan avtur, hanggar, dan rantai pasok suku cadang.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('marsekal pertama') || rank.includes('marsekal muda')) {
    const isMarsda = rank.includes('marsekal muda');
    return {
      kesatuan: isMarsda ? 'Komando Operasi Udara (Koopsud)' : 'Lanud Tipe A / Kosek Pertahanan Udara',
      kendali_personel: isMarsda ? 'Seluruh Lanud & Wing Tempur Wilayah (±20.000 Prajurit)' : 'Lanud Tipe A & Sektor Radar (±4.500 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Marsekal',
          peran: 'Pimpinan tertinggi TNI AU yang menilai kesiapan perwira tinggi dirgantara.',
          hubungan: 'Atasan Puncak Matra',
        },
        {
          nama: 'Marsdya TNI Gunawan Wibisana',
          jabatan: 'Panglima Koopsudnas / Wakasau',
          pangkat: 'Marsekal Madya',
          peran: 'Mengendalikan pertahanan udara nasional dan proyek pengadaan radar/pesawat tempur.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: isMarsda ? 'Marsda TNI Prabowo Haryo' : 'Marsma TNI Prabowo Haryo',
          jabatan: isMarsda ? 'Komandan Kopasgat (Dankopasgat)' : 'Komandan Lanud Halim/Iswahjudi',
          pangkat,
          peran: 'Pesaing kuat berebut posisi Pangkoopsudnas dan kursi Wakasau.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: isMarsda ? 'Marsda TNI Teguh Santoso' : 'Marsma TNI Teguh Santoso',
          jabatan: isMarsda ? 'Asisten Perencanaan KSAU' : 'Komandan Kosek IKN',
          pangkat,
          peran: 'Mitra strategis dalam modernisasi sistem komando dan kendali udara nasional.',
          hubungan: 'Rekan Seangkatan',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: isMarsda ? 'Marsma TNI Arifin Jaya' : 'Kolonel Pnb. Arifin Jaya',
          jabatan: isMarsda ? 'Kepala Staf Koopsud' : 'Komandan Wing Udara Lanud',
          pangkat: isMarsda ? 'Marsekal Pertama' : 'Kolonel',
          peran: 'Mengendalikan operasi harian skadron tempur, angkut berat, dan audit bahan bakar.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kolonel Tek. Surya Baskara',
          jabatan: 'Asisten Logistik & Pemeliharaan',
          pangkat: 'Kolonel',
          peran: 'Menjaga kesiapan tempur pesawat tempur, radar pertahanan, dan angkutan strategis.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('marsekal madya')) {
    return {
      kesatuan: 'Markas Besar TNI AU / Koopsudnas',
      kendali_personel: 'Seluruh Komando Pertahanan Udara & Skadron Nasional',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan penunjukan Kepala Staf Angkatan Udara (KSAU) dan Panglima TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Marsekal',
          peran: 'Pimpinan puncak Matra Udara yang segera memasuki masa transisi kepemimpinan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Marsdya TNI Prabowo Nugroho',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Marsekal Madya',
          peran: 'Rival utama internal TNI AU dalam perebutan bintang empat dan kursi KSAU.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsdya TNI Darma Kusuma',
          jabatan: 'Komandan Kodiklatau',
          pangkat: 'Marsekal Madya',
          peran: 'Rekan senior Dewan Pertimbangan yang mendukung meritokrasi dan disiplin ruang udara.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Marsda TNI Agung Laksono',
          jabatan: 'Panglima Koopsud I',
          pangkat: 'Marsekal Muda',
          peran: 'Mengendalikan kesiapan tempur udara kawasan barat dan perbatasan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Marsda TNI Teguh Santoso',
          jabatan: 'Asisten Operasi (Asops) KSAU',
          pangkat: 'Marsekal Muda',
          peran: 'Menjalankan perencanaan strategis pertahanan udara dan siber dirgantara.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  const isWakilPanglima = job.includes('wakil panglima');
  const isPanglimaPuncak =
    job.includes('panglima tni') &&
    !isWakilPanglima &&
    !job.includes('calon') &&
    !job.includes('kandidat');

  if (!isWakilPanglima && !isPanglimaPuncak) {
    // Marsekal Bintang Empat — Kepala Staf Angkatan Udara (KSAU)
    return {
      kesatuan: 'Markas Besar TNI Angkatan Udara (Mabesau)',
      kendali_personel: 'Seluruh Jajaran TNI Angkatan Udara & Kopasgat',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi TNI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Pemegang hak prerogatif penentuan Wakil Panglima TNI dan Panglima TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Jenderal TNI (Petahana) Wibowo Sakti',
          jabatan: 'Panglima TNI (Petahana)',
          pangkat: 'Jenderal',
          peran: 'Panglima TNI petahana yang menilai kelayakan KASAD, KASAL, dan KSAU.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Rival matra darat yang berupaya mempertahankan dominasi AD di pucuk pimpinan TNI.',
          hubungan: 'Kepala Staf Matra Darat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
          pangkat: 'Laksamana',
          peran: 'Rival matra laut yang melobi parlemen dan kaukus maritim untuk kursi Panglima TNI.',
          hubungan: 'Kepala Staf Matra Laut',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Marsdya TNI Darma Kusuma',
          jabatan: 'Wakil Kepala Staf Angkatan Udara (Wakasau)',
          pangkat: 'Marsekal Madya',
          peran: 'Mengendalikan manajemen harian Mabesau, modernisasi skadron, dan audit pengadaan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Marsdya TNI Agung Laksono',
          jabatan: 'Panglima Koopsudnas (Pangkoopsudnas)',
          pangkat: 'Marsekal Madya',
          peran: 'Memimpin kekuatan udara pemukul, radar pertahanan, dan Kopasgat.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (isWakilPanglima) {
    return {
      kesatuan: 'Markas Besar TNI Cilangkap — Kantor Wakil Panglima TNI',
      kendali_personel: 'Koordinasi Staf Gabungan Tri-Matra (AD, AL, AU)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi TNI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan siapa yang dilantik menjadi Panglima TNI tunggal di hadapan Komisi I DPR RI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Jenderal TNI Wibowo Sakti',
          jabatan: 'Panglima TNI (Menjelang Purna Tugas)',
          pangkat: 'Jenderal',
          peran: 'Pimpinan tertinggi TNI aktif yang segera menyerahkan tongkat komando Panglima TNI.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Pesaing terkuat dari matra darat dengan basis komando teritorial luas di Senayan.',
          hubungan: 'Kandidat Panglima TNI (AD)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
          pangkat: 'Laksamana',
          peran: 'Pesaing tangguh dari TNI AL dengan dukungan kaukus maritim dan argumen armada laut.',
          hubungan: 'Kandidat Panglima TNI (AL)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsekal TNI Bimo Prakoso',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Marsekal',
          peran: 'Penerus Anda di Mabesau yang menjaga soliditas korps dirgantara di Cilangkap.',
          hubungan: 'Pimpinan Matra Udara',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Marsdya TNI Darma Kusuma',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Marsekal Madya',
          peran: 'Mengkoordinasikan staf operasi gabungan, intelijen strategis, dan logistik lintas angkatan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letjen TNI Teguh Santoso',
          jabatan: 'Panglima Komando Gabungan Wilayah Pertahanan',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengendalikan gelar pasukan gabungan darat-laut-udara di wilayah perbatasan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  // Marsekal — Panglima TNI
  const wonByPatronage = flags.includes('koalisi_jegal_matra') || (pol >= 76 && intVal < 62);
  return {
    kesatuan: 'Markas Besar Tentara Nasional Indonesia (Mabes TNI)',
    kendali_personel: 'Seluruh Matra Darat, Laut, dan Udara TNI',
    atasan_langsung: [
      {
        nama: 'Presiden Republik Indonesia',
        jabatan: 'Presiden RI — Panglima Tertinggi TNI',
        pangkat: 'Panglima Tertinggi',
        peran: 'Pemegang kekuasaan tertinggi atas Angkatan Darat, Laut, dan Udara sesuai konstitusi.',
        hubungan: 'Atasan Langsung',
      },
    ],
    teman_sejawat: [
      {
        nama: 'Jenderal TNI Bimo Prakoso',
        jabatan: 'Wakil Panglima TNI / Koordinator Mabes',
        pangkat: 'Jenderal',
        peran: 'Membantu pengendalian operasi gabungan harian dan sinergi antar-kepala staf angkatan.',
        hubungan: 'Pendamping Puncak',
        status_relasi: 'Sekutu',
      },
    ],
    bawahan_langsung: [
      {
        nama: 'Jenderal TNI Aditya Pangestu',
        jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
        pangkat: 'Jenderal',
        peran: wonByPatronage
          ? 'Mengikuti komando Anda setelah kalah lobi koalisi, walau friksi matra darat masih terasa.'
          : 'Kini bersinergi penuh di bawah komando Panglima TNI dari matra udara.',
        hubungan: 'Bawahan Langsung (Matra Darat)',
      },
      {
        nama: 'Laksamana TNI Hendra Prayitno',
        jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
        pangkat: 'Laksamana',
        peran: 'Mengawal operasi maritim terpadu dengan perlindungan udara nasional.',
        hubungan: 'Bawahan Langsung (Matra Laut)',
      },
      {
        nama: 'Marsekal TNI Agung Laksono',
        jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
        pangkat: 'Marsekal',
        peran: 'Memimpin kesiapan skadron tempur, radar pertahanan udara, dan Kopasgat.',
        hubungan: 'Bawahan Langsung (Matra Udara)',
      },
    ],
  };
}

function getPoliceCommandStructure(
  pangkat: string,
  jabatan: string,
  kecabangan: string,
  stats?: StatistikPemain,
  flags: string[] = [],
): CommandStructure {
  const rank = pangkat.toLowerCase();
  const job = jabatan.toLowerCase();
  const pol = stats?.dukungan_politik ?? 55;
  const intVal = stats?.integritas ?? 55;

  if (
    rank.includes('bhayangkara taruna') ||
    rank.includes('bhatar') ||
    rank.includes('brigadir dua taruna') ||
    (rank.includes('brigtar') && !rank.includes('utama'))
  ) {
    return {
      kesatuan: 'Resimen Korps Taruna Akademi Kepolisian (Akpol)',
      kendali_personel:
        rank.includes('brigadir') || rank.includes('brigtar')
          ? '1 Regu Taruna Akpol (10 Taruna)'
          : 'Anggota Peleton Taruna Akpol',
      atasan_langsung: [
        {
          nama: 'AKBP Raden Suryo Pratama, S.I.K.',
          jabatan: 'Komandan Batalyon Taruna Akpol',
          pangkat: 'Ajun Komisaris Besar Polisi',
          peran: 'Penanggung jawab pembinaan karakter Tribrata, kesamaptaan, dan disiplin taruna Akpol.',
          hubungan: 'Atasan Batalyon Taruna',
        },
        {
          nama: 'Iptu Hendra Wijaya, S.Tr.K.',
          jabatan: 'Komandan Peleton Pengasuh Akpol',
          pangkat: 'Inspektur Polisi Satu',
          peran: 'Mengawasi langsung latihan lapangan, apel kesatrian, dan tata tertib barak Candi Baru.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Bhatar Bagas Prakoso',
          jabatan: 'Rekan Letting — Regu Taruna Akpol',
          pangkat:
            rank.includes('brigadir') || rank.includes('brigtar')
              ? 'Brigadir Dua Taruna'
              : 'Bhayangkara Taruna',
          peran: 'Rekan seangkatan satu barak Akpol Semarang yang solid menjaga disiplin korps.',
          hubungan: 'Teman Sejawat (Sekutu)',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Bhatar Reza Mahendra',
          jabatan: 'Ketua Regu Bravo Akpol',
          pangkat:
            rank.includes('brigadir') || rank.includes('brigtar')
              ? 'Brigadir Dua Taruna'
              : 'Bhayangkara Taruna',
          peran: 'Pesaing ketat dalam nilai kesamaptaan dan hukum kepolisian demi peringkat terbaik angkatan.',
          hubungan: 'Saingan Letting',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Bhatar Dimas Nugroho',
          jabatan: 'Taruna Regu Cadangan Akpol',
          pangkat: 'Bhayangkara Taruna',
          peran: 'Mengikuti arahan kekompakan dan latihan barak di bawah bimbingan Anda.',
          hubungan: 'Bawahan / Junior',
        },
      ],
    };
  }

  if (rank.includes('taruna utama') || rank.includes('brigtar utama')) {
    return {
      kesatuan: 'Batalyon Taruna Utama Akpol — Semarang',
      kendali_personel: '1 Peleton Taruna Akpol (32 Taruna)',
      atasan_langsung: [
        {
          nama: 'Kombes Pol. Teguh Wibowo, M.Si.',
          jabatan: 'Komandan Resimen Taruna (Danmentar) Akpol',
          pangkat: 'Komisaris Besar Polisi',
          peran: 'Menilai kelayakan penempatan pertama dan menyusun daftar peringkat Adhi Makayasa.',
          hubungan: 'Atasan Pucuk Taruna',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Brigtar Utama Ardiansyah Putra',
          jabatan: 'Komandan Kompi Taruna Akpol',
          pangkat: 'Brigadir Taruna Utama',
          peran: 'Rival utama dalam seleksi peringkat terbaik kelulusan Akpol Semarang.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Brigtar Fajar Ramadhan',
          jabatan: 'Komandan Regu I Akpol',
          pangkat: 'Brigadir Dua Taruna',
          peran: 'Menjalankan perintah penyiapan apel, latihan fungsi teknis, dan kedisiplinan barak.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('inspektur polisi dua') || /\bipda\b/.test(rank)) {
    return {
      kesatuan: `Polsek / Polres Perbatasan — Fungsi ${kecabangan}`,
      kendali_personel: '1 Unit Patroli / Penyelidikan (24 Personel)',
      atasan_langsung: [
        {
          nama: 'AKP Haryanto Kusuma, S.H.',
          jabatan: 'Kepala Kepolisian Sektor (Kapolsek)',
          pangkat: 'Ajun Komisaris Polisi',
          peran: 'Atasan langsung di Polsek yang menilai keberanian patroli perbatasan dan ketegasan hukum.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'AKBP Bramantyo Hadi, S.I.K.',
          jabatan: 'Kepala Kepolisian Resor (Kapolres)',
          pangkat: 'Ajun Komisaris Besar Polisi',
          peran: 'Pimpinan wilayah hukum Polres yang mengawasi penegakan hukum dan situasi kamtibmas.',
          hubungan: 'Pimpinan Satuan Kerja',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Ipda Rian Pratama, S.Tr.K.',
          jabatan: 'Kanit Sabhara Polsek Sektor Selatan',
          pangkat: 'Inspektur Polisi Dua',
          peran: 'Rekan satu letting Akpol yang saling mendukung menjaga pos perbatasan.',
          hubungan: 'Teman Sejawat',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Ipda Gilang Permana, S.Tr.K.',
          jabatan: 'Kanit Intelkam Polres Perbatasan',
          pangkat: 'Inspektur Polisi Dua',
          peran: 'Rival seangkatan yang ambisius mengejar pengungkapan kasus menonjol.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Aiptu Wahyu Sutrisno',
          jabatan: 'Kepala SPKT / Bintara Senior Polsek',
          pangkat: 'Aiptu',
          peran: 'Bintara senior lapangan yang paling mengenal jalur tikus perbatasan dan kultur warga lokal.',
          hubungan: 'Bawahan Senior',
        },
        {
          nama: 'Bripka Dedy Kurniawan',
          jabatan: 'Komandan Regu Patroli Perbatasan',
          pangkat: 'Bripka',
          peran: 'Memimpin langsung anggota lapangan saat penyergapan dan pengamanan pos.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('inspektur polisi satu') || /\biptu\b/.test(rank)) {
    return {
      kesatuan: `Polsek / Satbrimob BKO — ${kecabangan}`,
      kendali_personel: '1 Kompi / Polsek Tugas Khusus (65 Personel)',
      atasan_langsung: [
        {
          nama: 'Kompol Andi Wiratama, S.I.K.',
          jabatan: 'Wakil Kepala Kepolisian Resor (Wakapolres)',
          pangkat: 'Komisaris Polisi',
          peran: 'Mengawasi pengerahan operasi SAR, bantuan kemanusiaan, dan ketertiban wilayah.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Iptu Farhan Fadillah, S.Tr.K.',
          jabatan: 'Kapolsek Sektor Tetangga',
          pangkat: 'Inspektur Polisi Satu',
          peran: 'Bersaing menjadi pimpinan operasi kemanusiaan paling berprestasi di wilayah terdampak.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Waspada',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Aiptu Joko Santoso',
          jabatan: 'Bintara Administrasi & Logistik Posko',
          pangkat: 'Aiptu',
          peran: 'Mengatur kesiapan logistik bantuan, dapur lapangan, dan distribusi bahan bakar patroli.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Briptu Eko Prasetyo',
          jabatan: 'Anggota Tim SAR & Sabhara',
          pangkat: 'Briptu',
          peran: 'Personel ujung tombak evakuasi dan pengawalan konvoi bantuan bencana.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('ajun komisaris polisi') || /\bakp\b/.test(rank)) {
    return {
      kesatuan: `Polres Strategis — Satuan ${kecabangan}`,
      kendali_personel: '1 Satuan Fungsi Polres (90–120 Personel)',
      atasan_langsung: [
        {
          nama: 'AKBP Hendrawan Susilo, S.I.K.',
          jabatan: 'Kapolres & Ketua Dewan Penilai PTIK Daerah',
          pangkat: 'Ajun Komisaris Besar Polisi',
          peran: 'Menentukan rekomendasi seleksi PTIK/Sespimma dan mengevaluasi transparansi anggaran satuan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'AKP Bayu Anggoro, S.I.K.',
          jabatan: 'Kasat Lantas Polres Tetangga',
          pangkat: 'Ajun Komisaris Polisi',
          peran: 'Rival satu letting yang memperebutkan kuota terbatas sekolah lanjutan PTIK.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'AKP Satria Putra, S.I.K.',
          jabatan: 'Pasi Ops Satbrimob Polda',
          pangkat: 'Ajun Komisaris Polisi',
          peran: 'Teman diskusi strategis lintas fungsi yang saling bertukar informasi pengungkapan kasus.',
          hubungan: 'Sekutu',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Ipda Bagus Prasetya, S.Tr.K.',
          jabatan: 'Kepala Unit Penyidikan / Operasional',
          pangkat: 'Inspektur Polisi Dua',
          peran: 'Memimpin langsung tim penyidik dan unit operasional lapangan di bawah komando Anda.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Aipda Slamet Riyadi',
          jabatan: 'Bintara Keuangan & Sarpras Satuan',
          pangkat: 'Aipda',
          peran: 'Mencatat pertanggungjawaban dana penyelidikan dan logistik operasional Polres.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('komisaris polisi') || /\bkompol\b/.test(rank)) {
    return {
      kesatuan: `Satgas Operasi Khusus / Wakapolres — ${kecabangan}`,
      kendali_personel: '1 Detasemen / Jajaran Polres (~450 Personel)',
      atasan_langsung: [
        {
          nama: 'Kombes Pol. Wisnu Wardhana, S.I.K.',
          jabatan: 'Dansat Brimob / Pejabat Utama Polda',
          pangkat: 'Komisaris Besar Polisi',
          peran: 'Mengendalikan operasi berisiko tinggi dan menilai ketepatan taktis pembebasan sandera.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kompol Arya Mahendra, S.I.K.',
          jabatan: 'Danden Gegana Wilayah Timur',
          pangkat: 'Komisaris Polisi',
          peran: 'Rekan sejawat yang memantau keberhasilan operasi khusus sebagai tolok ukur menuju AKBP.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Waspada',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'AKP Rudi Hartono, S.I.K.',
          jabatan: 'Kepala Bagian Operasi (Kabagops)',
          pangkat: 'Ajun Komisaris Polisi',
          peran: 'Menjabarkan rencana penyergapan, taktis penindakan, dan pengamanan lokasi operasi.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Iptu Heri Susanto',
          jabatan: 'Komandan Tim Taktis Lapangan',
          pangkat: 'Inspektur Polisi Satu',
          peran: 'Memimpin regu penindakan di titik kritis pengamanan sandera.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('ajun komisaris besar') || /\bakbp\b/.test(rank)) {
    return {
      kesatuan: `Kepolisian Resor (Polres) — ${kecabangan}`,
      kendali_personel: 'Seluruh Jajaran Polsek & Satuan Polres (850+ Personel)',
      atasan_langsung: [
        {
          nama: 'Irjen Pol. Gunawan Wibisana, S.I.K.',
          jabatan: 'Kepala Kepolisian Daerah (Kapolda)',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Memegang kendali kamtibmas tingkat provinsi serta mengevaluasi netralitas dan audit Polres.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'AKBP Yoga Permadi, S.I.K.',
          jabatan: 'Kapolres Kota Tetangga',
          pangkat: 'Ajun Komisaris Besar Polisi',
          peran: 'Rival satu angkatan menuju kursi Kombes Pol di Polda utama.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Kompol Bambang Irawan, S.I.K.',
          jabatan: 'Wakapolres',
          pangkat: 'Komisaris Polisi',
          peran: 'Membantu pengendalian harian seluruh satuan fungsi dan disiplin personel Polres.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'AKP Adi Nugroho, S.I.K.',
          jabatan: 'Kasi Propam & Pengawasan Internal Polres',
          pangkat: 'Ajun Komisaris Polisi',
          peran: 'Menjaga penegakan kode etik anggota dan menindak penyimpangan personel.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('komisaris besar') || rank.includes('kombes')) {
    return {
      kesatuan: `Polda Utama / Bareskrim Mabes Polri — ${kecabangan}`,
      kendali_personel: 'Direktorat Penyidikan / Polrestabes (~2.500 Personel)',
      atasan_langsung: [
        {
          nama: 'Irjen Pol. Antonius Hermawan, S.I.K.',
          jabatan: 'Kepala Divisi / Pejabat Utama Mabes Polri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Menilai kelayakan berkas menuju perwira tinggi Polri (Brigjen Pol) dan seleksi Sespimti.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kombes Pol. Hendra Darmawan, S.I.K.',
          jabatan: 'Dirreskrimsus Polda Metro / Kandidat Sespimti',
          pangkat: 'Komisaris Besar Polisi',
          peran: 'Saingan terkuat pada seleksi Sespimti dan promosi pecah bintang satu Polri.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'AKBP Rendra Maulana, S.I.K.',
          jabatan: 'Kasubdit / Wakapolrestabes',
          pangkat: 'Ajun Komisaris Besar Polisi',
          peran: 'Mengendalikan penyidikan perkara besar dan operasi kamtibmas perkotaan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('brigadir jenderal polisi') || rank.includes('brigjen')) {
    return {
      kesatuan: 'Mabes Polri / Wakil Kepala Kepolisian Daerah',
      kendali_personel: '1 Jajaran Polda / Direktorat Bareskrim (~12.000 Personel)',
      atasan_langsung: [
        {
          nama: 'Komjen Pol. Agung Wicaksono, S.I.K.',
          jabatan: 'Kabareskrim / Irwasum Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Menilai kemampuan komando strategis Polri, tata kelola mutasi Wanjakti, dan penanganan krisis siber.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Brigjen Pol. Irfan Hakim, S.I.K.',
          jabatan: 'Direktur Tindak Pidana Siber Bareskrim',
          pangkat: 'Brigadir Jenderal Polisi',
          peran: 'Rival satu angkatan dalam perebutan promosi Kapolda Tipe A (Irjen Pol).',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Kombes Pol. Dodi Pratama, S.I.K.',
          jabatan: 'Karo Ops / Dirsiber Polda',
          pangkat: 'Komisaris Besar Polisi',
          peran: 'Mengkoordinasikan rencana operasi kepolisian dan pengamanan siber tingkat daerah.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('inspektur jenderal') || rank.includes('irjen')) {
    return {
      kesatuan: 'Kepolisian Daerah (Polda) Tipe A / Divisi Mabes Polri',
      kendali_personel: 'Seluruh Polres di 1 Provinsi Strategis (25.000+ Personel)',
      atasan_langsung: [
        {
          nama: 'Jenderal Pol. Sutrisno Hadi, M.H.',
          jabatan: 'Kepala Kepolisian Negara RI (Kapolri Petahana)',
          pangkat: 'Jenderal Polisi',
          peran: 'Pimpinan tertinggi Polri yang menilai integritas, pengendalian krisis daerah, dan kelayakan bintang tiga.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Irjen Pol. Taufik Hidayat, S.I.K.',
          jabatan: 'Kapolda Wilayah Strategis Lainnya',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Pesaing kuat menuju kursi bintang tiga (Komjen Pol) di Trunojoyo.',
          hubungan: 'Saingan Ketat',
          status_relasi: 'Waspada',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Brigjen Pol. Yudianto Wijaya, S.I.K.',
          jabatan: 'Wakil Kepala Kepolisian Daerah (Wakapolda)',
          pangkat: 'Brigadir Jenderal Polisi',
          peran: 'Mengawal pengendalian harian seluruh satuan kerja Polda dan puluhan Polres jajaran.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('komisaris jenderal') || rank.includes('komjen')) {
    return {
      kesatuan: 'Markas Besar Polri (Mabes Polri), Trunojoyo',
      kendali_personel: 'Badan Utama Polri & Pengawasan Nasional (~140.000+ Personel)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Pemegang Hak Prerogatif Kapolri',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menetapkan nominasi calon tunggal Kapolri kepada Komisi III DPR RI.',
          hubungan: 'Atasan Tertinggi Negara',
        },
        {
          nama: 'Jenderal Pol. Sutrisno Hadi, M.H.',
          jabatan: 'Kapolri (Petahana Menjelang Purna)',
          pangkat: 'Jenderal Polisi',
          peran: 'Menilai kesiapan para jenderal bintang tiga di lingkungan Mabes Polri.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Komjen Pol. Drs. Dharmawan Putra',
          jabatan: 'Inspektur Pengawasan Umum (Irwasum) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Rival utama internal Mabes Polri yang mengandalkan kekuatan pengawasan dan koalisi senior.',
          hubungan: 'Saingan Utama Trunojoyo',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Komjen Pol. Haryo Prakoso, S.I.K.',
          jabatan: 'Kepala Badan Pemelihara Keamanan (Kabaharkam) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Pesaing kuat dengan jaringan Kapolda kewilayahan dan dukungan komisi parlemen.',
          hubungan: 'Saingan Utama Trunojoyo',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Irjen Pol. Bima Kusuma, S.I.K.',
          jabatan: 'Wakil Kepala Bareskrim / Karo Ops Mabes Polri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Mengendalikan staf operasional, gelar perkara nasional, dan koordinasi teknis Mabes Polri.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  // Jenderal Polisi — Kandidat Utama (2056) / Wakapolri (2057 c1-c2) / Kapolri (WIN)
  const isFinalKapolri =
    job.includes('kapolri') &&
    !job.includes('wakapolri') &&
    !job.includes('calon') &&
    !job.includes('kandidat');
  const isWakapolri = job.includes('wakapolri') && !isFinalKapolri;

  if (!isFinalKapolri && !isWakapolri) {
    return {
      kesatuan: 'Markas Besar Polri (Mabes Polri) — Pimpinan Teras Trunojoyo',
      kendali_personel: 'Seluruh Satuan Utama Mabes Polri (~450.000 Personel)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menilai keteguhan reformasi Polri dan menentukan pengisian kursi Wakapolri hingga Kapolri.',
          hubungan: 'Atasan Tertinggi Negara',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Komjen Pol. Drs. Dharmawan Putra',
          jabatan: 'Inspektur Pengawasan Umum (Irwasum) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Rival langsung yang memperebutkan kepercayaan Istana dan dukungan Komisi III DPR.',
          hubungan: 'Saingan Utama Trunojoyo',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Komjen Pol. Haryo Prakoso, S.I.K.',
          jabatan: 'Kepala Badan Pemelihara Keamanan (Kabaharkam) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Pesaing kuat yang menggalang dukungan kewilayahan Polda untuk suksesi Trunojoyo.',
          hubungan: 'Saingan Utama Trunojoyo',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Irjen Pol. Bima Kusuma, S.I.K.',
          jabatan: 'Asisten Operasi (Asops) Kapolri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Mengendalikan gelar operasi kamtibmas nasional serta kesiapan Korps Brimob.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Irjen Pol. Bagus Santoso, S.I.K.',
          jabatan: 'Asisten Sumber Daya Manusia (As SDM) Kapolri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Mengelola Wanjakti mutasi dan promosi seluruh perwira tinggi Polri.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (isWakapolri) {
    return {
      kesatuan: 'Markas Besar Polri Trunojoyo — Kantor Wakapolri',
      kendali_personel: 'Seluruh Polda & Satker Mabes Polri (~450.000 Personel)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Pemegang Hak Prerogatif Kapolri',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan nama calon Kapolri tunggal yang diajukan ke Komisi III DPR RI.',
          hubungan: 'Atasan Tertinggi Negara',
        },
        {
          nama: 'Jenderal Pol. Sutrisno Hadi, M.H.',
          jabatan: 'Kapolri (Menjelang Purna Tugas)',
          pangkat: 'Jenderal Polisi',
          peran: 'Pimpinan tertinggi Polri aktif yang segera menyerahkan tongkat komando Trunojoyo.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Komjen Pol. Drs. Dharmawan Putra',
          jabatan: 'Inspektur Pengawasan Umum (Irwasum) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Pesaing tangguh dengan kekuatan audit internal dan lobi purnawirawan senior.',
          hubungan: 'Kandidat Kapolri (Irwasum)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Komjen Pol. Haryo Prakoso, S.I.K.',
          jabatan: 'Kepala Badan Pemelihara Keamanan (Kabaharkam) Polri',
          pangkat: 'Komisaris Jenderal Polisi',
          peran: 'Pesaing utama dengan sokongan jaringan Kapolda dan lobi Senayan.',
          hubungan: 'Kandidat Kapolri (Kabaharkam)',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Irjen Pol. Bima Kusuma, S.I.K.',
          jabatan: 'Asisten Operasi (Asops) Kapolri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Mengkoordinasikan kesiapan operasi kamtibmas, pengamanan nasional, dan Densus.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Irjen Pol. Teguh Santoso, S.I.K.',
          jabatan: 'Kepala Divisi Propam Polri',
          pangkat: 'Inspektur Jenderal Polisi',
          peran: 'Mengawal disiplin kode etik dan pengendalian pengawasan seluruh personel Polda.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  // Jenderal Polisi — Kapolri
  const wonByPatronage = flags.includes('koalisi_jegal_matra') || (pol >= 76 && intVal < 62);
  return {
    kesatuan: 'Markas Besar Kepolisian Negara Republik Indonesia (Mabes Polri)',
    kendali_personel: 'Seluruh Polda, Bareskrim, Brimob, Lantas & 450.000+ Personel Polri',
    atasan_langsung: [
      {
        nama: 'Presiden Republik Indonesia',
        jabatan: 'Presiden RI — Kepala Negara & Pemerintahan',
        pangkat: 'Panglima Tertinggi',
        peran: 'Atasan langsung Kapolri sesuai UU No. 2 Tahun 2002 tentang Kepolisian Negara RI.',
        hubungan: 'Atasan Langsung',
      },
    ],
    teman_sejawat: [
      {
        nama: 'Komjen Pol. Bimo Prakoso, S.I.K.',
        jabatan: 'Wakil Kepala Kepolisian Negara RI (Wakapolri)',
        pangkat: 'Komisaris Jenderal Polisi',
        peran: 'Membantu pengendalian harian Mabes Polri serta reformasi pengawasan seluruh Polda.',
        hubungan: 'Pendamping Puncak',
        status_relasi: 'Sekutu',
      },
    ],
    bawahan_langsung: [
      {
        nama: 'Komjen Pol. Drs. Dharmawan Putra',
        jabatan: 'Inspektur Pengawasan Umum (Irwasum) Polri',
        pangkat: 'Komisaris Jenderal Polisi',
        peran: wonByPatronage
          ? 'Mengikuti komando Anda setelah kalah lobi koalisi, walau gesekan di internal Trunojoyo masih terasa.'
          : 'Kini bersinergi penuh menegakkan pengawasan bersih di bawah komando Anda sebagai Kapolri.',
        hubungan: 'Bawahan Langsung',
      },
      {
        nama: 'Komjen Pol. Haryo Prakoso, S.I.K.',
        jabatan: 'Kepala Badan Pemelihara Keamanan (Kabaharkam) Polri',
        pangkat: 'Komisaris Jenderal Polisi',
        peran: 'Mengawal keamanan wilayah seluruh Indonesia dan operasi pemolisian masyarakat.',
        hubungan: 'Bawahan Langsung',
      },
      {
        nama: 'Komjen Pol. Aditya Pangestu, S.I.K.',
        jabatan: 'Kepala Badan Reserse Kriminal (Kabareskrim) Polri',
        pangkat: 'Komisaris Jenderal Polisi',
        peran: 'Memimpin penyidikan tindak pidana korupsi, siber, dan kejahatan terorganisir nasional.',
        hubungan: 'Bawahan Langsung',
      },
    ],
  };
}
