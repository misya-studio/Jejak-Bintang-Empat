import type { CommandStructure, MatraTNI, StatistikPemain } from '../types/game';
import { getMatraCommandStructure } from './commandStructureMatra';

export function getCommandStructure(
  pangkat: string,
  jabatan: string,
  kecabangan: string,
  stats?: StatistikPemain,
  flags: string[] = [],
  matra: MatraTNI = 'TNI AD',
): CommandStructure {
  if (matra === 'TNI AL' || matra === 'TNI AU' || matra === 'Polri') {
    return getMatraCommandStructure(matra, pangkat, jabatan, kecabangan, stats, flags);
  }
  const rank = pangkat.toLowerCase();
  const job = jabatan.toLowerCase();
  const pol = stats?.dukungan_politik ?? 55;
  const intVal = stats?.integritas ?? 55;

  if (rank.includes('capratar') || rank.includes('sertar')) {
    return {
      kesatuan: 'Resimen Taruna Akademi Militer',
      kendali_personel: rank.includes('sertar')
        ? '1 Regu Taruna (10 Taruna)'
        : 'Anggota Pleton Taruna',
      atasan_langsung: [
        {
          nama: 'Letkol Inf. Surya Pranoto',
          jabatan: 'Komandan Batalyon Taruna',
          pangkat: 'Letnan Kolonel',
          peran: 'Penanggung jawab pembinaan karakter, jasmani, dan disiplin batalyon taruna.',
          hubungan: 'Atasan Pucuk Batalyon',
        },
        {
          nama: 'Lettu Inf. Bayu Pamungkas',
          jabatan: 'Komandan Peleton Pengasuh (Danton Tar)',
          pangkat: 'Letnan Satu',
          peran: 'Mengawasi langsung aktivitas harian, apel, dan latihan lapangan peleton Anda.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Capratar Gilang Ramadhan',
          jabatan: 'Rekan Letting — Regu Alpha',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Rekan seangkatan satu barak yang kompak menjaga kekompakan fisik dan akademik.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Capratar Reza Pahlevi',
          jabatan: 'Rekan Letting — Regu Bravo',
          pangkat: rank.includes('sertar') ? 'Sertar' : 'Capratar',
          peran: 'Pesaing utama perebutan peringkat terbaik jasmani dan nilai kepemimpinan peleton.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: rank.includes('sertar')
        ? [
            {
              nama: 'Capratar Dimas Saputra',
              jabatan: 'Wakil Komandan Regu Taruna',
              pangkat: 'Capratar',
              peran: 'Membantu pengecekan perlengkapan dan formasi regu saat latihan berganda.',
              hubungan: 'Bawahan Langsung',
            },
            {
              nama: 'Capratar Arif Budiman & 8 Anggota Regu',
              jabatan: 'Anggota Regu Taruna',
              pangkat: 'Capratar',
              peran: 'Melaksanakan perintah navigasi, penjagaan, dan tugas regu di lapangan.',
              hubungan: 'Bawahan Langsung',
            },
          ]
        : [
            {
              nama: 'Prada / Koptu Pendamping Lapangan',
              jabatan: 'Belum Memiliki Bawahan Struktural',
              pangkat: 'Prada',
              peran: 'Sebagai Capratar tingkat I, fokus Anda adalah kedisiplinan pribadi dan membangun reputasi di tengah persaingan rekan seangkatan.',
              hubungan: 'Pendukung Latihan',
            },
          ],
    };
  }

  if (rank.includes('sermatutar')) {
    return {
      kesatuan: `Korps Taruna Tingkat IV (${kecabangan})`,
      kendali_personel: '1 Batalyon Taruna (±120 Taruna)',
      atasan_langsung: [
        {
          nama: 'Mayjen TNI Hendri Gunawan',
          jabatan: 'Gubernur Akademi Militer',
          pangkat: 'Mayor Jenderal',
          peran: 'Pimpinan tertinggi lembaga pendidikan perwira TNI AD.',
          hubungan: 'Pimpinan Lembaga',
        },
        {
          nama: 'Kolonel Inf. Bambang Sutrisno',
          jabatan: 'Komandan Resimen Taruna (Danmentar)',
          pangkat: 'Kolonel',
          peran: 'Membawahi langsung para perwira pengasuh dan pejabat korps taruna.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Sermatutar Andi Wijaya',
          jabatan: 'Ketua Senat Korps Taruna',
          pangkat: 'Sermatutar',
          peran: 'Bersaing memperebutkan predikat Adhi Makayasa sekaligus berbeda pandangan soal jalur penempatan elite.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Sermatutar Kevin Mahendra',
          jabatan: 'Komandan Batalyon Taruna II',
          pangkat: 'Sermatutar',
          peran: 'Sahabat satu tim riset strategi yang sering bertukar catatan doktrin taktis.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Sertar Farhan Alamsyah',
          jabatan: 'Komandan Kompi Taruna A',
          pangkat: 'Sertar',
          peran: 'Mengkoordinasikan apel kompi dan kesiapan kegiatan akademi.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Sertar Yoga Pratama',
          jabatan: 'Komandan Pleton Tata Tertib Korps',
          pangkat: 'Sertar',
          peran: 'Menjalankan pembinaan junior serta tata tertib barak.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('letnan dua')) {
    const bintaraNote = flags.includes('bina_bintara_senior')
      ? 'Sangat setia setelah Anda menyelesaikan selisih gudang secara bermartabat.'
      : flags.includes('audit_peleton_bersih')
        ? 'Patuh penuh meski awalnya terkejut oleh ketegasan audit fisik Anda.'
        : 'Mengurus logistik, absensi, dan pembinaan mental anggota peleton.';

    return {
      kesatuan: `Kompi Senapan B — Batalyon ${kecabangan}`,
      kendali_personel: '1 Peleton (±36 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Letkol Inf. Dharmawan Putra',
          jabatan: 'Komandan Batalyon (Danyon)',
          pangkat: 'Letnan Kolonel',
          peran: 'Pemegang kendali operasi, pembinaan satuan, dan disiplin seluruh batalyon.',
          hubungan: 'Atasan Satuan',
        },
        {
          nama: 'Kapten Inf. Rony Firmansyah',
          jabatan: 'Komandan Kompi Senapan B (Danki)',
          pangkat: 'Kapten',
          peran: 'Memberikan perintah taktis harian dan menilai kinerja para Danton untuk rekomendasi kursus lanjutan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Letda Inf. Bagas Prasetyo',
          jabatan: 'Komandan Peleton 1 — Kompi B',
          pangkat: 'Letnan Dua',
          peran: 'Rekan satu letting Akmil; sering bertukar informasi jalur patroli dan logistik peleton.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
        {
          nama: 'Letda Inf. Rendra Mahardika',
          jabatan: 'Komandan Peleton 3 — Kompi B',
          pangkat: 'Letnan Dua',
          peran:
            pol < 50
              ? 'Ambisius mendekati Danki dan memanfaatkan celah politik satuan untuk menyalip urutan promosi.'
              : 'Saingan terdekat dalam penilaian ketangkasan peleton untuk jatah komandan kompi termuda.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Serka Agus Supriyanto',
          jabatan: 'Bintara Peleton (Baton)',
          pangkat: 'Serka',
          peran: bintaraNote,
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serda Dwi Cahyono',
          jabatan: 'Komandan Regu 1 (Danru 1)',
          pangkat: 'Serda',
          peran: 'Memimpin regu pengintai terdepan saat patroli jalur perbatasan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kopka Wahyu Hidayat',
          jabatan: 'Komandan Regu 2 (Danru 2)',
          pangkat: 'Kopka',
          peran: 'Mengendalikan regu penutup dan pengamanan pos jaga peleton.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Praka Riko Firmansyah',
          jabatan: 'Penembak Senjata Bantuan Peleton',
          pangkat: 'Praka',
          peran: 'Mengawaki senjata bantuan dan komunikasi lapangan bersama Tamtama regu.',
          hubungan: 'Anggota Peleton',
        },
      ],
    };
  }

  if (rank.includes('letnan satu')) {
    return {
      kesatuan: `Kompi Operasional & Teritorial ${kecabangan}`,
      kendali_personel: '1 Kompi (±130 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Kolonel Inf. Wibowo Kusumo',
          jabatan: 'Komandan Korem / Dansatgas Wilayah',
          pangkat: 'Kolonel',
          peran: 'Mengatur koordinasi operasi terpadu dan dukungan lintas satuan.',
          hubungan: 'Atasan Operasi',
        },
        {
          nama: 'Letkol Inf. Dharmawan Putra',
          jabatan: 'Komandan Batalyon (Danyon)',
          pangkat: 'Letnan Kolonel',
          peran: 'Memberikan mandat penugasan kompi serta persetujuan pengerahan pasukan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Lettu Inf. Dimas Aditya',
          jabatan: 'Komandan Kompi Senapan A',
          pangkat: 'Letnan Satu',
          peran: 'Bersaing ketat memperebutkan posisi Pasiops Batalyon dan jatah Diklapa II gelombang pertama.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Lettu Kav. Satria Nugraha',
          jabatan: 'Komandan Kompi Bantuan',
          pangkat: 'Letnan Satu',
          peran: 'Mendukung pergerakan kendaraan taktis serta logistik darurat saat operasi bencana.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letda Inf. Arman Maulana',
          jabatan: 'Komandan Peleton 1',
          pangkat: 'Letnan Dua',
          peran: 'Memimpin peleton evakuasi air dan penyisiran permukiman terdampak.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Pelda Slamet Riyadi',
          jabatan: 'Bintara Tata Usaha & Urusan Dalam (Batuud)',
          pangkat: 'Pelda',
          peran: 'Mengendalikan administrasi personel, amunisi, dan logistik kompi.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Sertu Ilham Fauzi',
          jabatan: 'Bintara Kesehatan & Radio Lapangan',
          pangkat: 'Sertu',
          peran: 'Menangani pertolongan medis darurat serta jaring komunikasi posko.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('kapten')) {
    if (flags.includes('branch_ajudan_bupati') || job.includes('ajudan khusus bupati') || job.includes('ajudan bupati')) {
      return {
        kesatuan: `Pendopo Kabupaten & Kodim Penyangga (${kecabangan})`,
        kendali_personel: 'Tim Pengamanan Pendopo & Penghubung Forkopimda',
        atasan_langsung: [
          {
            nama: 'H. Bambang Sutrisno, S.Sos.',
            jabatan: 'Bupati Kepala Daerah Kabupaten Strategis',
            pangkat: 'Kepala Daerah',
            peran: 'Memegang kendali anggaran daerah, proyek infrastruktur, dan akses langsung jaringan pusat.',
            hubungan: 'Pimpinan Protokol Daerah',
          },
          {
            nama: 'Letkol Inf. Hartanto Wibowo',
            jabatan: 'Komandan Kodim Pembina & Pengawas Militer',
            pangkat: 'Letnan Kolonel',
            peran: 'Menilai kedisiplinan militer dan netralitas TNI selama penugasan Anda di Pendopo.',
            hubungan: 'Atasan Komando AD',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Kapten Inf. Deni Firmansyah',
            jabatan: 'Ajudan Wakil Bupati / Staf Penghubung',
            pangkat: 'Kapten',
            peran: 'Mitra harian koordinasi protokoler yang kerap memantau tarik-menarik hibah pendopo.',
            hubungan: 'Rekan Sejawat',
            status_relasi: 'Waspada',
          },
          {
            nama: 'Drs. Hendro Kusworo',
            jabatan: 'Sekretaris Daerah (Sekda) Kabupaten',
            pangkat: 'Pembina Utama Madya',
            peran: 'Mengatur persetujuan teknis APBD dan sering meminta paraf pengawalan proyek.',
            hubungan: 'Mitra Birokrasi',
            status_relasi: 'Sekutu',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Peltu Heru Santoso',
            jabatan: 'Komandan Tim Pengawal & Pengamanan Pendopo',
            pangkat: 'Peltu',
            peran: 'Mengatur jadwal pengamanan Bupati, akses tamu kontraktor, dan laporan harian lapangan.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Serma Eko Yulianto',
            jabatan: 'Bintara Tata Usaha & Arsip Nota Dinas Ajudan',
            pangkat: 'Serma',
            peran: 'Mencatat disposisi resmi, memo anggaran, serta surat keluar sekretariat pendopo.',
            hubungan: 'Bawahan Langsung',
          },
        ],
      };
    }

    if (flags.includes('branch_ajudan_gubernur') || job.includes('ajudan gubernur')) {
      return {
        kesatuan: `Gedung Negara Provinsi & Staf Khusus Pangdam (${kecabangan})`,
        kendali_personel: 'Tim Protokol Strategis & Pengamanan VVIP Gubernur',
        atasan_langsung: [
          {
            nama: 'H. Pratama Suryadiningrat',
            jabatan: 'Gubernur Provinsi — Pimpinan Forkopimda Provinsi',
            pangkat: 'Kepala Daerah Provinsi',
            peran: 'Mengendalikan koordinasi proyek strategis provinsi serta jaringan menteri dan parlemen.',
            hubungan: 'Pimpinan Penugasan VVIP',
          },
          {
            nama: 'Mayjen TNI Wahyu Indrawan',
            jabatan: 'Panglima Kodam (Pembina Percepatan Wilayah)',
            pangkat: 'Mayor Jenderal',
            peran: 'Memberikan persetujuan mutasi cepat menuju Pamen berdasarkan performa stabilitas provinsi.',
            hubungan: 'Atasan Komando AD',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Kapten Pom. Rizky Ramadhan',
            jabatan: 'Kepala Regu Pengawal VVIP Provinsi',
            pangkat: 'Kapten',
            peran: 'Rekan kerja erat di Gedung Negara yang mengawal sterilisasi agenda strategis Gubernur.',
            hubungan: 'Rekan Tugas',
            status_relasi: 'Sekutu',
          },
          {
            nama: 'Kapten Inf. Guntur Permana',
            jabatan: 'Pasi Pers Kodam / Saingan Kuota Seskoad',
            pangkat: 'Kapten',
            peran: 'Mengawasi ketat agar penugasan ajudan provinsi tidak melangkahi daftar senior di Kodam.',
            hubungan: 'Rekan Setingkat',
            status_relasi: 'Saingan Ketat',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Peltu Hendri Gunawan',
            jabatan: 'Bintara Protokol & Komunikasi Ajudan Gubernur',
            pangkat: 'Peltu',
            peran: 'Menyusun agenda koordinasi lintas dinas dan menyaring tamu pengembang kawasan.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Serma Agus Supriyanto',
            jabatan: 'Komandan Regu Pengaman Kediaman Dinas',
            pangkat: 'Serma',
            peran: 'Mengendalikan pos pengamanan dan pengawalan darurat saat unjuk rasa buruh.',
            hubungan: 'Bawahan Langsung',
          },
        ],
      };
    }

    if (flags.includes('branch_militer_prestasi') || job.includes('satuan tempur elit')) {
      return {
        kesatuan: `Batalyon Tempur Elit / Brigade Raider (${kecabangan})`,
        kendali_personel: 'Staf Operasi & Tim Khusus Batalyon Elit (±450 Prajurit)',
        atasan_langsung: [
          {
            nama: 'Kolonel Inf. Yudhistira Hadi',
            jabatan: 'Komandan Brigade Raider (Danbrig)',
            pangkat: 'Kolonel',
            peran: 'Menilai kelayakan operasi lintas udara/hutan dan menerbitkan rekomendasi Seskoad jalur prestasi.',
            hubungan: 'Atasan Brigade',
          },
          {
            nama: 'Letkol Inf. Teguh Prasetya',
            jabatan: 'Komandan Batalyon Tempur Elit (Danyon)',
            pangkat: 'Letnan Kolonel',
            peran: 'Menguji ketahanan doktrin dan kemandirian taktis perwira operasi jalur prestasi.',
            hubungan: 'Atasan Langsung',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Kapten Inf. Fajar Wibowo',
            jabatan: 'Komandan Kompi Khusus Raider',
            pangkat: 'Kapten',
            peran: 'Rekan satu tim latihan gabungan yang siap turun ke sektor operasi berisiko tinggi.',
            hubungan: 'Rekan Operasi',
            status_relasi: 'Sekutu',
          },
          {
            nama: 'Kapten Inf. Baskoro Aji',
            jabatan: 'Pasiops Brigade Elit',
            pangkat: 'Kapten',
            peran: 'Saingan langsung perebutan predikat lulusan terbaik uji kesiapan tempur brigade.',
            hubungan: 'Rekan Setingkat',
            status_relasi: 'Saingan Ketat',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Letda Inf. Bagas Prasetyo',
            jabatan: 'Komandan Peleton Pengintai & Serbu',
            pangkat: 'Letnan Dua',
            peran: 'Memimpin regu pengintai terdepan saat operasi penyergapan senyap.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Serma Eko Yulianto',
            jabatan: 'Bintara Pelatih Tempur & Sandi Radio',
            pangkat: 'Serma',
            peran: 'Menjaga kesiapan alat bidik malam, amunisi, dan latihan fisik prajurit Raider.',
            hubungan: 'Bawahan Langsung',
          },
        ],
      };
    }

    return {
      kesatuan: `Staf Operasi Markas Batalyon ${kecabangan}`,
      kendali_personel: 'Staf Operasi & Dukungan Latihan Batalyon',
      atasan_langsung: [
        {
          nama: 'Letkol Inf. Teguh Prasetya',
          jabatan: 'Komandan Batalyon (Danyon)',
          pangkat: 'Letnan Kolonel',
          peran: 'Menyetujui rencana latihan, anggaran tempur, dan rekomendasi seleksi Seskoad.',
          hubungan: 'Atasan Langsung',
        },
        {
          nama: 'Mayor Inf. Hendra Wijaya',
          jabatan: 'Wakil Komandan Batalyon (Wadanyon)',
          pangkat: 'Mayor',
          peran: 'Mengkoordinasikan kerja seluruh perwira seksi staf batalyon.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kapten Inf. Fajar Wibowo',
          jabatan: 'Perwira Seksi Intelijen (Pasi Intel)',
          pangkat: 'Kapten',
          peran: 'Mitra strategis penyusunan skenario latihan, namun sangat kritis pada celah administrasi.',
          hubungan: 'Rekan Staf',
          status_relasi: 'Waspada',
        },
        {
          nama: 'Kapten Arm. Guntur Permana',
          jabatan: 'Perwira Seksi Personel (Pasi Pers)',
          pangkat: 'Kapten',
          peran: 'Pesaing langsung dalam pemeringkatan kuota pendidikan Seskoad di tingkat Kodam.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Peltu Heru Santoso',
          jabatan: 'Bintara Seksi Operasi (Basiops)',
          pangkat: 'Peltu',
          peran: 'Menyusun jadwal latihan, peta taktis, dan administrasi pergeseran pasukan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Serma Eko Yulianto',
          jabatan: 'Bintara Sandi & Pengendali Lapangan Tembak',
          pangkat: 'Serma',
          peran: 'Menyiapkan sarana lapangan tembak, komunikasi radio, dan data evaluasi latihan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('mayor')) {
    return {
      kesatuan: `Satgas Taktis Batalyon ${kecabangan}`,
      kendali_personel: '±650 Prajurit Batalyon (Wakil Pemegang Komando)',
      atasan_langsung: [
        {
          nama: 'Kolonel Inf. Yudhistira Hadi',
          jabatan: 'Komandan Brigade / Danrem Operasi',
          pangkat: 'Kolonel',
          peran: 'Menetapkan garis besar operasi wilayah dan pengendalian bantuan udara/artileri.',
          hubungan: 'Atasan Satgas',
        },
        {
          nama: 'Letkol Inf. Teguh Prasetya',
          jabatan: 'Komandan Batalyon (Danyon)',
          pangkat: 'Letnan Kolonel',
          peran: 'Pimpinan utama batalyon yang memberi mandat pengendalian staf & tugas taktis.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Mayor Inf. Baskoro Aji',
          jabatan: 'Kepala Seksi Operasi Brigade',
          pangkat: 'Mayor',
          peran: 'Saingan kuat untuk promosi Komandan Batalyon termuda pada rotasi jabatan tahun depan.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Mayor Czi. Hendrawan Putra',
          jabatan: 'Wadanyon Satuan Penyangga',
          pangkat: 'Mayor',
          peran: 'Rekan satu angkatan Seskoad yang membantu dukungan logistik pembukaan jalur.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Kapten Inf. Irfan Hakim',
          jabatan: 'Komandan Kompi Raider / Penyerbu',
          pangkat: 'Kapten',
          peran: 'Memimpin regu infiltrasi senyap dan pengamanan sektor penyanderaan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kapten Inf. Deni Kurniawan',
          jabatan: 'Perwira Seksi Logistik & Kesehatan Satgas',
          pangkat: 'Kapten',
          peran: 'Menjamin pasokan amunisi, evakuasi medis, dan dukungan komunikasi kompi.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('letnan kolonel')) {
    const isDandim = job.includes('dandim') || job.includes('kodim');
    if (isDandim) {
      return {
        kesatuan: 'Komando Distrik Militer (Kodim)',
        kendali_personel: 'Seluruh Koramil & Babinsa Kabupaten/Kota',
        atasan_langsung: [
          {
            nama: 'Mayjen TNI Wahyu Indrawan',
            jabatan: 'Panglima Komando Daerah Militer (Pangdam)',
            pangkat: 'Mayor Jenderal',
            peran: 'Penentu kebijakan teritorial dan pengawasan netralitas TNI tingkat daerah militer.',
            hubungan: 'Atasan Wilayah',
          },
          {
            nama: 'Kolonel Inf. Hartanto Wibowo',
            jabatan: 'Komandan Korem (Danrem)',
            pangkat: 'Kolonel',
            peran: 'Membina langsung kinerja para Dandim di jajaran Korem.',
            hubungan: 'Atasan Langsung',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Letkol Inf. Surya Darmawan',
            jabatan: 'Dandim Sektor Tetangga',
            pangkat: 'Letnan Kolonel',
            peran:
              intVal >= 65
                ? 'Mengakui ketegasan Anda menjaga netralitas, namun tetap bersaing menuju kursi Kolonel.'
                : 'Memanfaatkan kedekatan dengan elite daerah untuk mengatrol citra teritorialnya.',
            hubungan: 'Rekan Setingkat',
            status_relasi: 'Saingan Ketat',
          },
          {
            nama: 'Letkol Kav. Aditya Mahendra',
            jabatan: 'Kepala Seksi Operasi Korem',
            pangkat: 'Letnan Kolonel',
            peran: 'Rekan diskusi yang memberi peringatan dini jika ada manuver politik lokal.',
            hubungan: 'Rekan Letting',
            status_relasi: 'Sekutu',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Mayor Inf. Rahmat Hidayat',
            jabatan: 'Kepala Staf Kodim (Kasdim)',
            pangkat: 'Mayor',
            peran: 'Mengendalikan administrasi markas Kodim serta koordinasi antar-seksi.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Kapten Inf. Sujono',
            jabatan: 'Komandan Koramil Kota (Danramil)',
            pangkat: 'Kapten',
            peran: 'Memimpin pembinaan teritorial tingkat kecamatan serta menjaga netralitas Babinsa.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Serma Mulyadi',
            jabatan: 'Koordinator Bintara Pembina Desa (Babinsa)',
            pangkat: 'Serma',
            peran: 'Ujung tombak pendampingan warga desa dan deteksi dini gangguan wilayah.',
            hubungan: 'Bawahan Teritorial',
          },
        ],
      };
    }

    return {
      kesatuan: `Batalyon Tempur ${kecabangan}`,
      kendali_personel: '1 Batalyon Penuh (±650 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Mayjen TNI Wahyu Indrawan',
          jabatan: 'Panglima Kodam',
          pangkat: 'Mayor Jenderal',
          peran: 'Pemegang otoritas pengerahan satuan strategis di wilayah.',
          hubungan: 'Atasan Tinggi',
        },
        {
          nama: 'Kolonel Inf. Hartanto Wibowo',
          jabatan: 'Komandan Brigade / Danrem',
          pangkat: 'Kolonel',
          peran: 'Memberikan perintah operasi penyekatan massa dan evaluasi kinerja Danyon.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Letkol Inf. Surya Darmawan',
          jabatan: 'Danyonif Tetangga',
          pangkat: 'Letnan Kolonel',
          peran: 'Pesaing terkuat Anda untuk penempatan Dandim strategis maupun promosi Kolonel.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Letkol Kav. Aditya Mahendra',
          jabatan: 'Danyonkav Penyangga',
          pangkat: 'Letnan Kolonel',
          peran: 'Mitra angkatan yang menyokong kendaraan taktis penyekatan wilayah.',
          hubungan: 'Rekan Letting',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Mayor Inf. Andi Pratama',
          jabatan: 'Wakil Komandan Batalyon (Wadanyon)',
          pangkat: 'Mayor',
          peran: 'Mengatur kesiapan internal staf markas dan pembinaan disiplin satuan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kapten Inf. Bima Sakti',
          jabatan: 'Komandan Kompi Penyekat & Binter',
          pangkat: 'Kapten',
          peran: 'Memimpin langsung pergerakan pasukan penyekat dan komunikasi warga.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('kolonel')) {
    if (flags.includes('branch_ajudan_presiden') || job.includes('ajudan presiden')) {
      return {
        kesatuan: 'Sekretariat Militer Presiden (Setmilpres) — Istana Kepresidenan',
        kendali_personel: 'Koordinasi Ajudan Matra, Protokol Istana & Pengamanan VVIP RI-1',
        atasan_langsung: [
          {
            nama: 'Presiden Republik Indonesia',
            jabatan: 'Presiden RI — Panglima Tertinggi TNI',
            pangkat: 'Panglima Tertinggi',
            peran: 'Menilai kedekatan kerja, keteguhan etika kenegaraan, serta memantau kapasitas calon Perwira Tinggi masa depan.',
            hubungan: 'Pimpinan Tertinggi Negara',
          },
          {
            nama: 'Mayjen TNI / Laksda Sesmilpres',
            jabatan: 'Sekretaris Militer Presiden (Sesmilpres)',
            pangkat: 'Mayor Jenderal',
            peran: 'Mengatur rotasi bintang satu serta memastikan ajudan matra darat tidak terseret lobi bisnis Istana.',
            hubungan: 'Atasan Langsung Istana',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Kolonel Laut (P) Aditya Samudra',
            jabatan: 'Ajudan Presiden RI (Matra Laut)',
            pangkat: 'Kolonel',
            peran: 'Rekan sesama ajudan presiden yang kelak menjadi pesaing jalur percepatan di tingkat Mabes TNI.',
            hubungan: 'Sesama Ajudan RI-1',
            status_relasi: 'Saingan Ketat',
          },
          {
            nama: 'Kolonel Pnb. Surya Dirgantara',
            jabatan: 'Ajudan Presiden RI (Matra Udara)',
            pangkat: 'Kolonel',
            peran: 'Rekan kerja pengawalan penerbangan kepresidenan sekaligus perwakilan kepentingan TNI AU di Istana.',
            hubungan: 'Sesama Ajudan RI-1',
            status_relasi: 'Waspada',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Letkol Inf. Bagus Santosa',
            jabatan: 'Komandan Detasemen Pengamanan Pribadi Presiden (Paspampres Grup A)',
            pangkat: 'Letnan Kolonel',
            peran: 'Mengendalikan ring satu pengawalan fisik Presiden dalam agenda kenegaraan.',
            hubungan: 'Bawahan Koordinasi',
          },
          {
            nama: 'Mayor Cke. Danang Setiawan',
            jabatan: 'Perwira Sandi & Komunikasi Rahasia Istana',
            pangkat: 'Mayor',
            peran: 'Mengamankan komunikasi tertutup dan daftar tamu VIP Presiden.',
            hubungan: 'Bawahan Langsung',
          },
        ],
      };
    }

    if (flags.includes('branch_prestasi_pamen') || job.includes('brigade tempur elit')) {
      return {
        kesatuan: `Brigade Tempur Elit & Korem Strategis (${kecabangan})`,
        kendali_personel: '3 Batalyon Tempur Elit & Unsur Bantuan (±2.800 Prajurit)',
        atasan_langsung: [
          {
            nama: 'Jenderal TNI Subagyo Hadi',
            jabatan: 'Kepala Staf Angkatan Darat (KSAD)',
            pangkat: 'Jenderal',
            peran: 'Menilai kelayakan komandan brigade jalur prestasi untuk promosi cepat ke bintang satu.',
            hubungan: 'Pimpinan Matra',
          },
          {
            nama: 'Mayjen TNI Teguh Santoso',
            jabatan: 'Panglima Divisi Infanteri Kostrad',
            pangkat: 'Mayor Jenderal',
            peran: 'Atasan langsung dalam latihan gabungan strategis serta pengamanan perbatasan.',
            hubungan: 'Atasan Langsung',
          },
        ],
        teman_sejawat: [
          {
            nama: 'Kolonel Inf. Wibisono Santoso',
            jabatan: 'Komandan Brigade Mekanis Tetangga',
            pangkat: 'Kolonel',
            peran: 'Pesaing terdekat dalam perebutan kursi bintang satu jalur operasi tahun ini.',
            hubungan: 'Rekan Setingkat',
            status_relasi: 'Saingan Ketat',
          },
          {
            nama: 'Kolonel Arh. Yudha Prakoso',
            jabatan: 'Komandan Resimen Artileri Pertahanan Udara',
            pangkat: 'Kolonel',
            peran: 'Sekutu utama dalam uji tembak peluru kendali dan pertahanan udara terpadu.',
            hubungan: 'Rekan Seangkatan',
            status_relasi: 'Sekutu',
          },
        ],
        bawahan_langsung: [
          {
            nama: 'Letkol Inf. Bagus Santosa',
            jabatan: 'Kepala Staf Brigade (Kasbrig)',
            pangkat: 'Letnan Kolonel',
            peran: 'Mengendalikan kesiapan logistik tempur dan pergeseran ketiga batalyon.',
            hubungan: 'Bawahan Langsung',
          },
          {
            nama: 'Letkol Inf. Surya Darmawan',
            jabatan: 'Komandan Batalyon Penyerbu Utama',
            pangkat: 'Letnan Kolonel',
            peran: 'Memimpin satuan pemukul terdepan dalam latihan gabungan multinasional.',
            hubungan: 'Bawahan Langsung',
          },
        ],
      };
    }

    return {
      kesatuan: 'Komando Resor Militer (Korem) & Tim Alutsista',
      kendali_personel: 'Beberapa Kodim & Batalyon Penyangga (±3.500 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Jenderal TNI Subagyo Hadi',
          jabatan: 'Kepala Staf Angkatan Darat (KSAD)',
          pangkat: 'Jenderal',
          peran: 'Menetapkan postur modernisasi alutsista dan pembinaan kekuatan matra darat.',
          hubungan: 'Pimpinan Matra',
        },
        {
          nama: 'Mayjen TNI Wahyu Indrawan',
          jabatan: 'Panglima Kodam (Pangdam)',
          pangkat: 'Mayor Jenderal',
          peran: 'Atasan langsung yang menerima laporan strategis Korem dan hasil evaluasi teknis.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Kolonel Inf. Wibisono Santoso',
          jabatan: 'Asisten Operasi (Asops) Kasdam',
          pangkat: 'Kolonel',
          peran: 'Saingan langsung perebutan satu kursi jatah Perwira Tinggi bintang satu tahun ini.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Kolonel Arh. Yudha Prakoso',
          jabatan: 'Komandan Brigade Pertahanan Udara',
          pangkat: 'Kolonel',
          peran: 'Mendukung kajian keamanan siber radar terhadap intervensi vendor alutsista.',
          hubungan: 'Rekan Seangkatan',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letkol Inf. Bagus Santosa',
          jabatan: 'Kepala Staf Korem (Kasrem)',
          pangkat: 'Letnan Kolonel',
          peran: 'Mengkoordinasikan seluruh seksi staf Korem dan pengawasan administrasi.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letkol Cke. Danang Setiawan',
          jabatan: 'Kepala Perhubungan & Penguji Teknis Alutsista',
          pangkat: 'Letnan Kolonel',
          peran: 'Menguji enkripsi komunikasi radar dan keamanan sistem komando lapangan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('brigadir jenderal')) {
    return {
      kesatuan: 'Markas Komando Daerah Militer (Kodam)',
      kendali_personel: 'Staf Umum Kodam & Satuan Pelaksana Wilayah',
      atasan_langsung: [
        {
          nama: 'Jenderal TNI Subagyo Hadi',
          jabatan: 'Kepala Staf Angkatan Darat (KSAD)',
          pangkat: 'Jenderal',
          peran: 'Menentukan kebijakan latihan operasi gabungan dan pertahanan siber matra darat.',
          hubungan: 'Pimpinan Matra',
        },
        {
          nama: 'Mayjen TNI Hermawan Kusuma',
          jabatan: 'Panglima Kodam (Pangdam)',
          pangkat: 'Mayor Jenderal',
          peran: 'Pemegang komando utama Kodam; Anda bertindak sebagai penggerak utama staf.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Brigjen TNI Hartono Wijaya',
          jabatan: 'Danrem Tipe A Wilayah Strategis',
          pangkat: 'Brigjen TNI',
          peran: 'Pesaing terdekat menuju promosi Pangdam bintang dua dengan jaringan kuat di pusat.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Brigjen TNI Lukman Hakim',
          jabatan: 'Wakil Asisten Operasi KSAD',
          pangkat: 'Brigjen TNI',
          peran: 'Sekutu strategis di Mabesad yang memasok data intelijen siber untuk latihan Opsgab.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Kolonel Inf. Eko Prasetyo',
          jabatan: 'Asisten Operasi (Asops) Kasdam',
          pangkat: 'Kolonel',
          peran: 'Mengendalikan rencana manuver brigade darat dan sandi komunikasi lapangan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kolonel Cke. Hendra Kurniawan',
          jabatan: 'Kepala Perhubungan Kodam (Kahubdam)',
          pangkat: 'Kolonel',
          peran: 'Menjaga jaringan frekuensi radio taktis dan penanggulangan sabotase siber.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('mayor jenderal')) {
    return {
      kesatuan: 'Komando Daerah Militer (Kodam)',
      kendali_personel: '±18.000 Prajurit Wilayah Kodam',
      atasan_langsung: [
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Panglima TNI',
          pangkat: 'Jenderal',
          peran: 'Memberikan direktif strategis operasi tanggap darurat dan stabilitas nasional.',
          hubungan: 'Atasan Tertinggi TNI',
        },
        {
          nama: 'Letjen TNI Gunawan Wibawa',
          jabatan: 'Wakil KSAD / Pangkostrad',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengkoordinasikan dukungan pasukan cadangan strategis dan logistik lintas wilayah.',
          hubungan: 'Pimpinan Koordinasi',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Mayjen TNI Agung Laksono',
          jabatan: 'Pangdam Wilayah Tetangga',
          pangkat: 'Mayor Jenderal',
          peran: 'Saingan terkuat menuju jabatan bintang tiga (Pangkostrad / Wakasad) di periode mutasi mendatang.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Mayjen TNI Teguh Santoso',
          jabatan: 'Panglima Divisi Infanteri Kostrad',
          pangkat: 'Mayor Jenderal',
          peran: 'Mitra koalisi yang cepat mengirim batalyon Zeni dan Penerbad saat bencana besar.',
          hubungan: 'Rekan Seangkatan',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Brigjen TNI Arifin Jaya',
          jabatan: 'Kepala Staf Kodam (Kasdam)',
          pangkat: 'Brigadir Jenderal',
          peran: 'Mengendalikan staf harian Kodam dan pengawasan akuntabilitas logistik bencana.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Kolonel Czi. Surya Baskara',
          jabatan: 'Komandan Korem Pesisir & Satgas Zeni',
          pangkat: 'Kolonel',
          peran: 'Memimpin pembangunan jembatan darurat dan pengamanan koridor distribusi BBM.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (rank.includes('letnan jenderal')) {
    return {
      kesatuan: 'Markas Besar TNI AD / Kostrad',
      kendali_personel: 'Korps Pasukan Cadangan Strategis & Jajaran Komando Utama AD',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi',
          pangkat: 'Panglima Tertinggi',
          peran: 'Menentukan penunjukan Kepala Staf Angkatan Darat (KASAD) dan pimpinan tertinggi TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Jenderal TNI Aditya Pangestu',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Pimpinan puncak Matra Darat yang akan segera memasuki masa transisi kepemimpinan.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Letjen TNI Prabowo Nugroho',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Letnan Jenderal',
          peran: 'Rival utama internal AD dalam perebutan bintang empat dan kursi KASAD.',
          hubungan: 'Rekan Setingkat',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Letjen TNI Darma Kusuma',
          jabatan: 'Komandan Kodiklatad',
          pangkat: 'Letnan Jenderal',
          peran: 'Rekan senior Dewan Pertimbangan yang menghargai konsistensi meritokrasi Anda.',
          hubungan: 'Rekan Sejawat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Mayjen TNI Agung Laksono',
          jabatan: 'Panglima Divisi Infanteri 1 Kostrad',
          pangkat: 'Mayor Jenderal',
          peran: 'Memimpin kesiapan tempur divisi strategis serta operasi lintas pulau.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Mayjen TNI Teguh Santoso',
          jabatan: 'Asisten Operasi (Asops) KSAD',
          pangkat: 'Mayor Jenderal',
          peran: 'Menjalankan perencanaan strategis postur pertahanan darat.',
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
    // Jenderal Bintang Empat — Kepala Staf Angkatan Darat (KASAD)
    return {
      kesatuan: 'Markas Besar TNI Angkatan Darat (Mabesad)',
      kendali_personel: 'Seluruh Jajaran TNI Angkatan Darat (±350.000 Prajurit)',
      atasan_langsung: [
        {
          nama: 'Presiden Republik Indonesia',
          jabatan: 'Presiden RI — Panglima Tertinggi TNI',
          pangkat: 'Panglima Tertinggi',
          peran: 'Pemegang hak prerogatif tertinggi penentuan Wakil Panglima TNI dan Panglima TNI.',
          hubungan: 'Kepala Negara',
        },
        {
          nama: 'Laksamana TNI (Purn/Petahana) Wibowo Sakti',
          jabatan: 'Panglima TNI (Petahana)',
          pangkat: 'Jenderal',
          peran: 'Panglima TNI petahana yang menilai kelayakan para Kepala Staf Angkatan sebelum pensiun.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
          pangkat: 'Jenderal',
          peran: 'Rival matra laut yang menuntut dominasi anggaran fregat/kapal selam dan mengincar kursi Panglima TNI.',
          hubungan: 'Kepala Staf Matra Laut',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Jenderal',
          peran: 'Rival matra udara yang melobi parlemen dan konsorsium dirgantara untuk menggeser dominasi AD.',
          hubungan: 'Kepala Staf Matra Udara',
          status_relasi: 'Saingan Ketat',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letjen TNI Darma Kusuma',
          jabatan: 'Wakil Kepala Staf Angkatan Darat (Wakasad)',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengendalikan manajemen harian Mabesad, pembinaan personel, dan evaluasi audit internal AD.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letjen TNI Agung Laksono',
          jabatan: 'Panglima Kostrad (Pangkostrad)',
          pangkat: 'Letnan Jenderal',
          peran: 'Memimpin satuan pemukul strategis Kostrad dan kesiapan tempur matra darat.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  if (isWakilPanglima) {
    // Jenderal Bintang Empat — Wakil Panglima TNI (Duel Menuju Panglima TNI vs KSAL & KSAU)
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
          nama: 'Jenderal TNI (Senior) Wibowo Sakti',
          jabatan: 'Panglima TNI (Menjelang Purna Tugas)',
          pangkat: 'Jenderal',
          peran: 'Pimpinan tertinggi TNI aktif yang segera menyerahkan tongkat komando Panglima TNI.',
          hubungan: 'Atasan Langsung',
        },
      ],
      teman_sejawat: [
        {
          nama: 'Laksamana TNI Hendra Prayitno',
          jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
          pangkat: 'Jenderal',
          peran: 'Pesaing terkuat dari TNI AL dengan dukungan kaukus maritim Senayan & argumen giliran matra laut.',
          hubungan: 'Kandidat Panglima TNI (AL)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Marsekal TNI Fadli Gunawan',
          jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
          pangkat: 'Jenderal',
          peran: 'Pesaing agresif dari TNI AU yang disokong lobi dirgantara dan mengkritik dominasi matra darat.',
          hubungan: 'Kandidat Panglima TNI (AU)',
          status_relasi: 'Saingan Ketat',
        },
        {
          nama: 'Jenderal TNI Bimo Prakoso',
          jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
          pangkat: 'Jenderal',
          peran: 'Penerus Anda di Mabesad yang menjaga soliditas internal TNI AD selama pertarungan di Cilangkap.',
          hubungan: 'Pimpinan Matra Darat',
          status_relasi: 'Sekutu',
        },
      ],
      bawahan_langsung: [
        {
          nama: 'Letjen TNI Darma Kusuma',
          jabatan: 'Kepala Staf Umum (Kasum) TNI',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengkoordinasikan staf operasi gabungan, intelijen strategis, dan logistik lintas angkatan.',
          hubungan: 'Bawahan Langsung',
        },
        {
          nama: 'Letjen TNI Teguh Santoso',
          jabatan: 'Panglima Komando Gabungan Wilayah Pertahanan',
          pangkat: 'Letnan Jenderal',
          peran: 'Mengendalikan gelar pasukan gabungan darat-laut-udara di wilayah rawan perbatasan.',
          hubungan: 'Bawahan Langsung',
        },
      ],
    };
  }

  // Pucuk Tertinggi — Panglima TNI
  const wonByPatronage = flags.includes('koalisi_jegal_matra') || pol >= 76 && intVal < 62;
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
        nama: 'Jenderal TNI Agung Laksono',
        jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
        pangkat: 'Jenderal',
        peran: 'Memimpin pembinaan kekuatan dan kesiapsiagaan tempur TNI Angkatan Darat.',
        hubungan: 'Bawahan Langsung',
      },
      {
        nama: 'Laksamana TNI Hendra Prayitno',
        jabatan: 'Kepala Staf Angkatan Laut (KSAL)',
        pangkat: 'Jenderal',
        peran: wonByPatronage
          ? 'Tunduk di bawah komando Anda setelah kalah lobi koalisi, namun masih menyimpan friksi.'
          : 'Kini bersinergi penuh di bawah komando Panglima TNI dalam operasi maritim terpadu.',
        hubungan: 'Bawahan Langsung (Matra Laut)',
      },
      {
        nama: 'Marsekal TNI Fadli Gunawan',
        jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
        pangkat: 'Jenderal',
        peran: wonByPatronage
          ? 'Mengikuti garis komando Mabes TNI sambil mengawasi pembagian proyek dirgantara.'
          : 'Mendukung operasi superioritas udara dan pertahanan udara nasional terintegrasi.',
        hubungan: 'Bawahan Langsung (Matra Udara)',
      },
    ],
  };
}
