import type {
  InteractiveHotspot,
  MatraTNI,
  MoodLighting,
  RelasiKomando,
  ScenePreset,
  StatistikPemain,
} from '../types/game';
import { formatRupiah } from './finance';
import { localizeTextForMatra } from './matraLocalizer';
import { MATRIX_TRACK_META, type MatrixTrack } from './matrix/types';

export type EarlyBranchId =
  | 'REGULER'
  | 'AJUDAN_BUPATI'
  | 'AJUDAN_GUBERNUR'
  | 'PRESTASI_MILITER';

export type SeniorBranchId =
  | 'KEMHAN_REGULER'
  | 'AJUDAN_PRESIDEN'
  | 'PRESTASI_PAMEN'
  | 'PATRONASE_ELIT';

export interface BranchChoice {
  kode: 'A' | 'B' | 'C' | 'D';
  teks: string;
  risiko_perkiraan: 'Tinggi' | 'Sedang' | 'Rendah';
  deltas: Partial<StatistikPemain>;
  relasiDeltas?: Partial<RelasiKomando>;
  saldoDelta?: number;
  addFlag?: string;
  blocksPromotion?: boolean;
  acceleratesPromotion?: boolean;
  percepatanTahun?: number;
  isKorupsi?: boolean;
  isNepotisme?: boolean;
  jalurLabel?: string;
  outcomeText: string;
}

export interface BranchOverlay {
  jabatan: string;
  lokasi_kerja: string;
  pendidikan: string;
  scene: {
    preset: ScenePreset;
    judul: string;
    lokasi: string;
    mood: MoodLighting;
    hotspots: InteractiveHotspot[];
  };
  laporan_situasi: string;
  choices: BranchChoice[];
}

export function getEarlyBranch(flags: string[]): EarlyBranchId {
  if (flags.includes('branch_ajudan_bupati')) return 'AJUDAN_BUPATI';
  if (flags.includes('branch_ajudan_gubernur')) return 'AJUDAN_GUBERNUR';
  if (flags.includes('branch_militer_prestasi')) return 'PRESTASI_MILITER';
  return 'REGULER';
}

export function getSeniorBranch(flags: string[]): SeniorBranchId {
  if (flags.includes('branch_ajudan_presiden')) return 'AJUDAN_PRESIDEN';
  if (flags.includes('branch_prestasi_pamen')) return 'PRESTASI_PAMEN';
  if (flags.includes('branch_patronase')) return 'PATRONASE_ELIT';
  return 'KEMHAN_REGULER';
}

export function getActiveBranchSummary(
  flags: string[],
  matra: MatraTNI = 'TNI AD',
): {
  early: EarlyBranchId;
  senior: SeniorBranchId;
  labelSingkat: string;
} {
  const early = getEarlyBranch(flags);
  const senior = getSeniorBranch(flags);

  if (senior === 'AJUDAN_PRESIDEN') {
    return {
      early,
      senior,
      labelSingkat: 'Ajudan Presiden RI (Percepatan Istana)',
    };
  }
  if (senior === 'PRESTASI_PAMEN') {
    return {
      early,
      senior,
      labelSingkat:
        matra === 'Polri'
          ? 'Komando Operasional Elit (Percepatan Prestasi)'
          : 'Komando Tempur Elit (Percepatan Prestasi)',
    };
  }
  if (senior === 'PATRONASE_ELIT') {
    return {
      early,
      senior,
      labelSingkat: 'Jaringan Patronase Politik & Oligarki',
    };
  }
  if (early === 'AJUDAN_BUPATI') {
    return {
      early,
      senior,
      labelSingkat:
        matra === 'Polri'
          ? 'Ajudan Bupati -> Komando Kewilayahan'
          : 'Ajudan Bupati -> Komando Teritorial',
    };
  }
  if (early === 'AJUDAN_GUBERNUR') {
    return { early, senior, labelSingkat: 'Ajudan Gubernur -> Percepatan Wilayah' };
  }
  if (early === 'PRESTASI_MILITER') {
    return {
      early,
      senior,
      labelSingkat:
        matra === 'Polri'
          ? 'Jalur Prestasi Kepolisian (Satuan Elit)'
          : 'Jalur Prestasi Militer (Pasukan Elit)',
    };
  }
  return {
    early,
    senior,
    labelSingkat:
      matra === 'Polri'
        ? 'Jalur Reguler Komando Kepolisian'
        : 'Jalur Reguler Komando Lapangan',
  };
}

function applyTrackFlavorToBranchOverlay(
  overlay: BranchOverlay,
  matrixTrack?: MatrixTrack,
): BranchOverlay {
  if (!matrixTrack) {
    return overlay;
  }

  const meta = MATRIX_TRACK_META[matrixTrack];
  const extraAngles: Record<1 | 2 | 3 | 4, string> = {
    1: 'Tekanan lapangan juga datang dari tokoh wilayah dan masyarakat daerah yang menuntut kepastian teritorial di sekitar penugasan ini.',
    2: 'Tim inspektorat dan pengawas keuangan pusat ikut menyoroti akuntabilitas anggaran serta celah penyimpangan dalam keputusan Anda kali ini.',
    3: 'Faksi elit di lingkaran parlemen dan atasan memantau tajam posisi Anda sebagai bahan kalkulasi peta dukungan politik mendatang.',
    4: 'Para prajurit bawah dan perwira muda menimbang apakah keputusan ini sungguh memuliakan etika korps serta kesejahteraan pasukan.',
  };

  return {
    ...overlay,
    scene: {
      ...overlay.scene,
      judul: `${overlay.scene.judul} · ${meta.shortLabel}`,
    },
    laporan_situasi: `${overlay.laporan_situasi}\n\n[${meta.label}] ${extraAngles[matrixTrack]}`,
  };
}

function applyMatraToBranchOverlay(
  overlay: BranchOverlay,
  matra: MatraTNI = 'TNI AD',
): BranchOverlay {
  if (matra === 'TNI AD') return overlay;
  return {
    ...overlay,
    jabatan: localizeTextForMatra(overlay.jabatan, matra),
    lokasi_kerja: localizeTextForMatra(overlay.lokasi_kerja, matra),
    pendidikan: localizeTextForMatra(overlay.pendidikan, matra),
    scene: {
      ...overlay.scene,
      judul: localizeTextForMatra(overlay.scene.judul, matra),
      lokasi: localizeTextForMatra(overlay.scene.lokasi, matra),
      hotspots: overlay.scene.hotspots.map((hs) => ({
        ...hs,
        label: localizeTextForMatra(hs.label, matra),
        efek_teks: localizeTextForMatra(hs.efek_teks, matra),
      })),
    },
    laporan_situasi: localizeTextForMatra(overlay.laporan_situasi, matra),
    choices: overlay.choices.map((c) => ({
      ...c,
      teks: localizeTextForMatra(c.teks, matra),
      jalurLabel: c.jalurLabel ? localizeTextForMatra(c.jalurLabel, matra) : c.jalurLabel,
      outcomeText: localizeTextForMatra(c.outcomeText, matra),
    })),
  };
}

export function buildBranchStageOverlay(params: {
  stageId: string;
  tahun_dinas: string;
  usia: number;
  actualRank: string;
  kecabangan: string;
  flags: string[];
  saldoTabungan: number;
  gajiBulanan: number;
  lastOutcomeParagraph: string;
  matrixTrack?: MatrixTrack;
  matra?: MatraTNI;
}): BranchOverlay | null {
  const raw = resolveRawBranchStageOverlay(params);
  if (!raw) return null;
  const withTrack = applyTrackFlavorToBranchOverlay(raw, params.matrixTrack);
  return applyMatraToBranchOverlay(withTrack, params.matra ?? 'TNI AD');
}

function resolveRawBranchStageOverlay(params: {
  stageId: string;
  tahun_dinas: string;
  usia: number;
  actualRank: string;
  kecabangan: string;
  flags: string[];
  saldoTabungan: number;
  gajiBulanan: number;
  lastOutcomeParagraph: string;
}): BranchOverlay | null {
  const {
    stageId,
    tahun_dinas,
    usia,
    actualRank,
    kecabangan,
    flags,
    saldoTabungan,
    lastOutcomeParagraph,
  } = params;

  const early = getEarlyBranch(flags);
  const senior = getSeniorBranch(flags);

  // =========================================================================
  // CABANG PERWIRA PERTAMA & MENENGAH AWAL (y4 & y6)
  // =========================================================================

  if (early === 'AJUDAN_BUPATI') {
    if (stageId === 'y4_c1_anggaran_latihan') {
      return {
        jabatan: `Ajudan Khusus Bupati / Perwira Penghubung (${kecabangan})`,
        lokasi_kerja: 'Pendopo Kabupaten Strategis, Jawa Tengah',
        pendidikan: 'Diklapa II & Manajemen Tata Kelola Daerah',
        scene: {
          preset: 'RUANG_ATASAN',
          judul: 'Penugasan Ajudan Bupati: Nota Hibah Pendopo & Proyek Jalan',
          lokasi: 'Pendopo Kabupaten & Kantor Sekretariat Daerah',
          mood: 'wibawa_komando',
          hotspots: [
            {
              id: 'hs_berkas',
              label: 'Periksa Berkas Hibah Daerah',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'berkas_intel',
              efek_teks:
                'Sekda menyelipkan pos anggaran pengamanan jalan kabupaten senilai Rp 350 juta di luar DIPA Kodim.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang dipercaya menjabat **Ajudan Bupati**, Anda mendampingi langsung agenda Bupati dan jajaran Forkopimda. Dalam rapat tertutup di Pendopo, Sekretaris Daerah menyodorkan draf dana hibah "pengamanan infrastruktur kabupaten" senilai Rp 350 juta yang meminta paraf Anda sebagai perwira penghubung, dengan imbalan tunjangan operasional khusus Rp 140 juta.`,
        choices: [
          {
            kode: 'A',
            teks: 'Paraf nota hibah di balik layar dan terima "dana koordinasi ajudan" Rp 140 juta agar cepat masuk lingkaran inti Bupati.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 7, integritas: -10, loyalitas_pasukan: -4 },
            relasiDeltas: { atasan: 3, sejawat: -5, bawahan: -5 },
            saldoDelta: 140_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            addFlag: 'skandal_hibah_bupati',
            outcomeText:
              'Dana Rp 140 juta langsung masuk rekening pribadi dan Anda menjadi orang kepercayaan Pendopo, namun audit daerah mulai menandai kejanggalan pos pengamanan tersebut.',
          },
          {
            kode: 'B',
            teks: 'Tolak menandatangani berkas hibah non-prosedural; arahkan seluruh dukungan Pemkab melalui mekanisme resmi Kodim & BPKP meski Bupati tersinggung.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -5 },
            relasiDeltas: { atasan: -4, sejawat: 4, bawahan: 6 },
            addFlag: 'ajudan_bupati_bersih',
            outcomeText:
              'Bupati merengut atas ketegasan aturan Anda dan akses politik daerah menyempit, namun Komandan Korem memuji sikap Anda menjaga marwah seragam.',
          },
          {
            kode: 'C',
            teks: 'Terima dukungan fasilitas kendaraan operasional lapangan tanpa paraf uang tunai, sambil tetap meminta audit inspektorat di akhir tahun.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 4, dukungan_politik: 2, integritas: -2, loyalitas_pasukan: 1 },
            relasiDeltas: { atasan: -1, sejawat: 2, bawahan: 2 },
            outcomeText:
              'Operasional patroli terbantu tanpa transaksi tunai gelap, walau Sekda merasa kurang nyaman dengan catatan audit susulan Anda.',
          },
          {
            kode: 'D',
            teks: 'Susun perjanjian kerja sama resmi TNI–Pemkab di depan pengawas BPKP dengan menanggung biaya rapat verifikasi lapangan Rp 12 juta dari dana pribadi.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 4, dukungan_politik: 4, integritas: 2, loyalitas_pasukan: -1 },
            saldoDelta: -12_000_000,
            outcomeText:
              'Kerja sama resmi berjalan rapi tanpa celah hukum berkat pengorbanan biaya verifikasi pribadi Anda.',
          },
        ],
      };
    }

    if (stageId === 'y4_c2_nepotisme_seskoad') {
      return {
        jabatan: `Ajudan Khusus Bupati / Kandidat Seskoad (${kecabangan})`,
        lokasi_kerja: 'Pendopo Kabupaten & Panitia Seleksi Seskoad',
        pendidikan: 'Seleksi Sekolah Staf dan Komando AD (Seskoad)',
        scene: {
          preset: 'RUANG_ATASAN',
          judul: 'Tekanan Pilkada Bupati vs Tiket Masuk Seskoad',
          lokasi: 'Ruang Kerja Bupati & Makorem',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_berkas',
              label: 'Cek Jadwal Kampanye & Surat Tugas',
              aksi_visual: 'toggle_class',
              target_svg_id: 'berkas_intel',
              efek_teks:
                'Tim sukses petahana meminta Ajudan mengerahkan dukungan informal Koramil menjelang Pilkada.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenjelang tahun politik kabupaten sekaligus seleksi masuk Seskoad, posisi Ajudan Bupati menempatkan Anda di persimpangan rawan. Tim sukses Bupati meminta Anda menyampaikan pesan "arahan terselubung" ke para Danramil agar membantu pengamanan kampanye petahana—sebagai imbalannya, jaringan politisi kabupaten siap melobi petinggi pusat untuk meloloskan Anda ke Seskoad.`,
        choices: [
          {
            kode: 'A',
            teks: 'Ajukan penarikan tugas sementara dari Pendopo selama masa kampanye agar bebas dari tudingan cawe-cawe, walau membuat Bupati jengkel.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 2, integritas: 3, kemampuan_taktis: 4, loyalitas_pasukan: -2 },
            relasiDeltas: { atasan: 2, sejawat: 3, bawahan: 2 },
            outcomeText:
              'Penarikan sementara menyelamatkan Anda dari jerat netralitas, namun kedekatan Anda dengan lingkar politik daerah ikut merenggang.',
          },
          {
            kode: 'B',
            teks: 'Ikut mengatur komunikasi informal dengan aparat kecamatan demi tiket lobi Seskoad jalur pintas.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5, kemampuan_taktis: -2 },
            isNepotisme: true,
            blocksPromotion: true,
            addFlag: 'ajudan_langgar_netralitas',
            outcomeText:
              'Lobi politik menguat drastis, namun laporan dugaan cawe-cawe ajudan masuk ke meja pengawas internal Kodam.',
          },
          {
            kode: 'C',
            teks: 'Tegaskan batas netralitas TNI secara terbuka di hadapan Bupati dan fokus menembus Seskoad murni lewat ujian akademik.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 7, kemampuan_taktis: 5, dukungan_politik: -5 },
            relasiDeltas: { atasan: -4, sejawat: 5, bawahan: 5 },
            addFlag: 'benteng_netralitas',
            outcomeText:
              'Lobi politik kabupaten membeku dingin, namun nilai ujian taktis dan integritas Anda meloloskan berkas Seskoad secara terhormat.',
          },
          {
            kode: 'D',
            teks: 'Alihkan agenda lapangan Bupati ke posko penanganan kekeringan & ketahanan pangan sehingga para Danramil hanya hadir dalam giat kemanusiaan.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -1, integritas: 1 },
            outcomeText:
              'Pengalihan isu ke operasi kemanusiaan menjaga netralitas Koramil, meski tim sukses geram karena rencana kampanye terselubung gagal.',
          },
        ],
      };
    }

    if (stageId === 'y4_c3_bongkar_sindikat') {
      return {
        jabatan: `Ajudan Bupati — Evaluasi Akhir Menuju Mayor (${kecabangan})`,
        lokasi_kerja: 'Pendopo Kabupaten & Kawasan Tambang Galian Daerah',
        pendidikan: 'Sekolah Staf dan Komando AD (Seskoad)',
        scene: {
          preset: 'DAERAH_KONFLIK',
          judul: 'Konflik Izin Tambang Kerabat Bupati & Arah Mutasi Mayor',
          lokasi: 'Kantor Pertambangan Daerah & Makorem',
          mood: 'darurat_merah',
          hotspots: [
            {
              id: 'hs_taktis',
              label: 'Tinjau Izin Lokasi Tambang',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'titik_taktis',
              efek_teks:
                'Tambang galian tanpa izin milik kerabat Bupati memicu protes warga dan merusak tanggul irigasi.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenutup penugasan sebagai Ajudan Bupati menuju promosi Mayor, Anda menerima bukti intelijen bahwa proyek galian C ilegal milik kerabat Bupati merusak tanggul desa. Membuka kasus ini berisiko memicu kemarahan jaringan kepala daerah yang bisa membuang Anda ke sektor operasi paling terpencil di Papua.`,
        choices: [
          {
            kode: 'A',
            teks: 'Fasilitasi inspeksi resmi gabungan bersama Dinas ESDM sehingga penertiban berjalan lewat prosedur sipil tanpa sorotan publik berlebihan.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 1, loyalitas_pasukan: -2 },
            outcomeText:
              'Penertiban berjalan tertib melalui otoritas sipil, meski sejumlah aktivis desa menilai sanksinya terlalu lunak.',
          },
          {
            kode: 'B',
            teks: 'Minta Danrem menegur tertutup pengelola tambang agar memperbaiki tanggul tanpa memproses izin galian ke penegak hukum.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 3, dukungan_politik: 4, integritas: -3, loyalitas_pasukan: -2 },
            relasiDeltas: { atasan: 3, sejawat: -2, bawahan: -3 },
            outcomeText:
              'Tanggul diperbaiki diam-diam dan ketegangan Pendopo mereda, namun prajurit teritorial mencium kompromi dengan kerabat penguasa.',
          },
          {
            kode: 'C',
            teks: 'Serahkan bukti lengkap ke Polisi Militer & Kejaksaan Provinsi, siap dimutasi ke garis depan Papua akibat kemarahan elite daerah.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -6 },
            relasiDeltas: { atasan: -4, sejawat: 4, bawahan: 6 },
            addFlag: 'mutasi_papua_keras',
            outcomeText:
              'Tambang ilegal ditutup dan warga terselamatkan. Sebagai konsekuensi friksi politik daerah, Anda dimutasi ke sektor tempur berat Papua Pegunungan.',
          },
          {
            kode: 'D',
            teks: 'Tahan laporan intelijen sebagai kartu tawar dengan imbalan komisi Rp 210 juta agar jaringan Bupati ikut menyokong promosi Mayor Anda.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 7, integritas: -10, loyalitas_pasukan: -5 },
            saldoDelta: 210_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            outcomeText:
              'Komisi Rp 210 juta mengalir diam-diam dan jaringan Bupati memuji Anda, namun warga desa menuding aparat membekingi perusak lingkungan.',
          },
        ],
      };
    }

    if (stageId === 'y6_c1_danyon_binter') {
      return {
        jabatan: `Komandan Kodim / Danyon Eks-Ajudan Bupati (${kecabangan})`,
        lokasi_kerja: 'Makassar, Sulawesi Selatan — Wilayah Penugasan Baru',
        pendidikan: 'Seskoad & Kursus Komandan Batalyon',
        scene: {
          preset: 'RUANG_ATASAN',
          judul: 'Tagihan Budi Jaringan Mantan Bupati di Penugasan Letkol',
          lokasi: 'Markas Komando Sulawesi Selatan',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_patroli',
              label: 'Cek Daftar Tamu Kontraktor',
              aksi_visual: 'toggle_class',
              target_svg_id: 'patroli_lapangan',
              efek_teks:
                'Rekanan proyek dari jaringan lama datang membawa surat pengantar mantan Bupati.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenjabat sebagai ${actualRank} di Sulawesi Selatan, jaringan bisnis yang dulu Anda kenal semasa menjadi Ajudan Bupati ternyata telah berekspansi hingga tingkat regional. Malam ini utusan pengusaha lama tersebut datang menagih "kedekatan masa lalu" agar batalyon Anda mengawal klaim lahan sengketa mereka melawan warga.`,
        choices: [
          {
            kode: 'A',
            teks: 'Arahkan kedua pihak ke pengadilan dan tempatkan pasukan murni sebagai penyekat damai, menanggung kritik tajam pengacara pengusaha dan LSM.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, integritas: 2, dukungan_politik: -2, loyalitas_pasukan: 2 },
            outcomeText:
              'Situasi sengketa terkendali tanpa korban jiwa, meski kedua belah pihak sempat menuduh Kodim lamban bertindak.',
          },
          {
            kode: 'B',
            teks: 'Putus tegas utang budi masa lalu dengan mantan Bupati dan lindungi warga melalui mediasi hukum terbuka.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 7, loyalitas_pasukan: 7, dukungan_politik: -5 },
            relasiDeltas: { atasan: -3, sejawat: 4, bawahan: 7 },
            addFlag: 'binter_teladan',
            outcomeText:
              'Prajurit dan warga menghormati integritas Anda memutus rantai patronase daerah, meski jejaring politisi lama langsung memusuhi Anda.',
          },
          {
            kode: 'C',
            teks: 'Desak pengusaha membayar dana kompensasi sosial melalui yayasan desa agar warga mundur tanpa melibatkan pasukan di garis sengketa.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 5, kemampuan_taktis: 2, integritas: -3, loyalitas_pasukan: -2 },
            outcomeText:
              'Konflik mereda cepat lewat kompensasi uang, namun tokoh masyarakat tahu hak tanah mereka dibeli di bawah tekanan.',
          },
          {
            kode: 'D',
            teks: 'Bantu mengamankan klaim lahan mitra lama demi membesarkan jaringan politik nasional Anda.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -6, kemampuan_taktis: -2 },
            blocksPromotion: true,
            outcomeText:
              'Mitra lama senang, tetapi bentrokan kecil di lapangan menjadi sorotan media dan catatan buruk Kodam.',
          },
        ],
      };
    }
  }

  if (early === 'AJUDAN_GUBERNUR') {
    if (stageId === 'y4_c1_anggaran_latihan') {
      return {
        jabatan: `Ajudan Gubernur Provinsi (${kecabangan})`,
        lokasi_kerja: 'Gedung Negara Gubernur — Ibu Kota Provinsi',
        pendidikan: 'Diklapa II & Protokoler Pemerintahan Provinsi',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Penugasan Ajudan Gubernur: Lobi Proyek Pelabuhan Provinsi',
          lokasi: 'Ruang Kerja Gubernur Provinsi',
          mood: 'cerah_resmi',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Teliti Memo Koordinasi Proyek',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Proyek strategis provinsi senilai Rp 1,2 triliun mengalami gesekan jadwal dengan otoritas pelabuhan.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang menjabat **Ajudan Gubernur** melalui jalur percepatan wilayah, Anda berada di pusat kendali pemerintahan provinsi (saldo ${formatRupiah(saldoTabungan)}). Seorang kepala dinas strategis meminta bantuan Anda menyaring akses jadwal Gubernur agar hanya konsorsium tertentu yang mendapat persetujuan proyek pelabuhan dengan imbalan komisi Rp 220 juta.`,
        choices: [
          {
            kode: 'A',
            teks: 'Terapkan sistem registrasi tamu digital berjadwal agar investor mendapat antrean setara, walau kepala dinas mengeluh birokrasi jadi kaku.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 3, loyalitas_pasukan: -1 },
            outcomeText:
              'Tata kelola akses gubernur menjadi tertib dan profesional tanpa menimbulkan konflik terbuka, meski beberapa birokrat tersinggung.',
          },
          {
            kode: 'B',
            teks: 'Atur jadwal eksklusif untuk konsorsium dan terima "uang terima kasih" Rp 220 juta.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5 },
            saldoDelta: 220_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            addFlag: 'skandal_jadwal_gubernur',
            outcomeText:
              'Saldo bertambah Rp 220 juta dan Anda masuk lingkaran bisnis provinsi, tetapi aduan investor yang tersingkir mulai berhembus ke inspektorat.',
          },
          {
            kode: 'C',
            teks: 'Tolak uang tunai, namun tetap beri prioritas jadwal kepada konsorsium besar demi mendongkrak serapan investasi provinsi.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 6, kemampuan_taktis: 2, integritas: -3, loyalitas_pasukan: -2 },
            outcomeText:
              'Target investasi provinsi melesat cepat, meski pengusaha lokal merasa dianaktirikan di gerbang kantor Gubernur.',
          },
          {
            kode: 'D',
            teks: 'Tolak mengatur akses jadwal secara transaksional dan laporkan upaya suap kepala dinas langsung kepada Gubernur.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: 4, dukungan_politik: -4 },
            addFlag: 'ajudan_gubernur_bersih',
            outcomeText:
              'Gubernur menaruh kepercayaan penuh pada kejujuran Anda, sementara jaringan birokrat proyek provinsi mulai menjauhi Anda.',
          },
        ],
      };
    }

    if (stageId === 'y4_c2_nepotisme_seskoad') {
      return {
        jabatan: `Ajudan Gubernur — Seleksi Seskoad (${kecabangan})`,
        lokasi_kerja: 'Gedung Negara Provinsi & Seskoad Bandung',
        pendidikan: 'Seleksi Sekolah Staf dan Komando AD (Seskoad)',
        scene: {
          preset: 'RUANG_ATASAN',
          judul: 'Rekomendasi Gubernur ke Mabes vs Meritokrasi Seskoad',
          lokasi: 'Gedung Negara & Panitia Seleksi Pusat',
          mood: 'wibawa_komando',
          hotspots: [
            {
              id: 'hs_berkas',
              label: 'Tinjau Berkas Rekomendasi Pusat',
              aksi_visual: 'toggle_class',
              target_svg_id: 'berkas_intel',
              efek_teks:
                'Gubernur memiliki hubungan dekat dengan pejabat tinggi di Jakarta.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenjelang seleksi Seskoad, Gubernur menawari Anda surat rekomendasi khusus langsung ke lingkaran pejabat tinggi di Jakarta agar tidak perlu bersaing di kelas lapangan—namun seorang pengusaha mitra Gubernur menitipkan syarat agar Anda melunakkan pengawasan distribusi logistik provinsi.`,
        choices: [
          {
            kode: 'A',
            teks: 'Tetap ikuti ujian penuh Seskoad dengan prestasi murni tanpa ikatan syarat dari mitra bisnis Gubernur.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, kemampuan_taktis: 6, dukungan_politik: -3, loyalitas_pasukan: 2 },
            outcomeText:
              'Anda lulus Seskoad di peringkat atas secara terhormat, walau kelompok pengusaha provinsi menarik simpati politiknya.',
          },
          {
            kode: 'B',
            teks: 'Terima surat apresiasi kinerja resmi atas tugas ajudan tanpa syarat proyek apa pun sambil tetap mengikuti seluruh tes.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 4, integritas: 3, kemampuan_taktis: 4, loyalitas_pasukan: -2 },
            outcomeText:
              'Catatan prestasi ajudan resmi memperkuat posisi Anda di Dewan Pendidikan, walau rekan tempur merasa Anda terlalu banyak di balik meja.',
          },
          {
            kode: 'C',
            teks: 'Terima paket lobi mitra bisnis Gubernur senilai Rp 240 juta agar lolos cepat tanpa tes lapangan berat.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 9, integritas: -10, loyalitas_pasukan: -5, kemampuan_taktis: -3 },
            saldoDelta: 240_000_000,
            isKorupsi: true,
            isNepotisme: true,
            blocksPromotion: true,
            outcomeText:
              'Komisi Rp 240 juta diterima dan surat lobi keluar cepat, tetapi rekan seangkatan mencibir jalur pintas Anda.',
          },
          {
            kode: 'D',
            teks: 'Tolak halus syarat pengusaha dan gunakan dana pribadi Rp 20 juta untuk riset independen tata kelola logistik pertahanan Seskoad.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: -1 },
            saldoDelta: -20_000_000,
            outcomeText:
              'Kajian riset independen Anda memikat penguji Seskoad tanpa harus berutang budi kepada makelar provinsi.',
          },
        ],
      };
    }

    if (stageId === 'y4_c3_bongkar_sindikat') {
      return {
        jabatan: `Ajudan Gubernur — Menuju Pangkat Mayor (${kecabangan})`,
        lokasi_kerja: 'Ibu Kota Provinsi & Wilayah Tambang Strategis',
        pendidikan: 'Sekolah Staf dan Komando AD (Seskoad)',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Konflik Lintas Kabupaten & Jalan Pintas Promosi Mayor',
          lokasi: 'Ruang Rapat Terbatas Forkopimda Provinsi',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Cek Peta Konsesi Tambang Provinsi',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Perselisihan izin konsesi antara pemprov dan penegak hukum pusat memicu ketegangan.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenutup masa tugas di Gedung Gubernur menuju pangkat Mayor, Anda mengetahui adanya penyimpangan kuota BBM bersubsidi untuk proyek provinsi yang melibatkan pejabat teras daerah. Keberanian membuka fakta ini dapat membawa Anda dimutasi ke medan operasi berat di Papua, sementara menutupinya membuka lobi politik.`,
        choices: [
          {
            kode: 'A',
            teks: 'Sampaikan laporan koreksi internal langsung kepada Gubernur agar sistem distribusi dibenahi secara senyap tanpa gejolak politik.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 1, loyalitas_pasukan: -3 },
            outcomeText:
              'Gubernur segera menertibkan pejabat dinas secara senyap, namun publik tidak pernah tahu siapa aktor pengemplang subsidi sebenarnya.',
          },
          {
            kode: 'B',
            teks: 'Serahkan data audit ke tim terpadu pusat demi menyelamatkan subsidi rakyat, siap ditempatkan di sektor tempur Papua.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
            addFlag: 'mutasi_papua_keras',
            outcomeText:
              'Penyelamatan subsidi mendapat apresiasi pimpinan TNI, namun gesekan politik membuat Anda segera dikirim ke sektor berat Papua Pegunungan.',
          },
          {
            kode: 'C',
            teks: 'Beri petunjuk anonim ke lembaga pengawas sipil agar kasus terbongkar dari luar tanpa menyeret nama Kodam dalam konflik dinas.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: -4, integritas: -2, kemampuan_taktis: 4, loyalitas_pasukan: 3 },
            outcomeText:
              'Pembocor anonim memicu investigasi besar di dinas provinsi, tetapi cara bermain di balik layar membuat atasan curiga.',
          },
          {
            kode: 'D',
            teks: 'Biarkan praktik tersebut berjalan dan minta imbalan Rp 260 juta serta akses promosi cepat ke Jakarta.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5 },
            saldoDelta: 260_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            outcomeText:
              'Dana Rp 260 juta diterima, tetapi nama Anda ikut terseret dalam catatan pengawasan transaksi tidak wajar.',
          },
        ],
      };
    }
  }

  if (early === 'PRESTASI_MILITER') {
    if (stageId === 'y4_c1_anggaran_latihan') {
      return {
        jabatan: `Perwira Operasi Satuan Tempur Elit (${kecabangan})`,
        lokasi_kerja: 'Markas Kostrad / Pusat Latihan Tempur Strategis',
        pendidikan: 'Diklapa II & Kursus Taktik Operasi Khusus',
        scene: {
          preset: 'LAPANGAN_HUTAN',
          judul: 'Jalur Prestasi Militer: Latihan Gabungan Multinasional',
          lokasi: 'Daerah Latihan Tempur Gabungan',
          mood: 'wibawa_komando',
          hotspots: [
            {
              id: 'hs_patroli',
              label: 'Inspeksi Kesiapan Munisi & Manuver',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'patroli_lapangan',
              efek_teks:
                'Tim pengamat militer asing menilai langsung ketepatan tembak dan manuver kompi elit Anda.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMelalui **Jalur Prestasi Militer** sebagai ${actualRank}, Anda ditunjuk memimpin perencanaan manuver pada **Latihan Gabungan Multinasional**. Menjelang hari-H, seorang perwira logistik mengusulkan pengurangan jatah latihan tembak malam hari untuk menghemat anggaran guna menjamu delegasi tamu VIP—padahal kesuksesan tembak malam menjadi tolok ukur utama keunggulan tempur satuan Anda.`,
        choices: [
          {
            kode: 'A',
            teks: 'Kurangi 40% jatah tembak malam prajurit demi pesta jamuan VIP untuk mengambil hati atasan dan pengamat.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 6, kemampuan_taktis: -7, loyalitas_pasukan: -6, integritas: -6 },
            blocksPromotion: true,
            outcomeText:
              'Performa tembak malam regu merosot di hadapan pengamat asing dan mencoreng reputasi satuan tempur elit.',
          },
          {
            kode: 'B',
            teks: 'Pertahankan 100% porsi latihan tembak malam prajurit dan pangkas total biaya seremonial jamuan VIP.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 5, dukungan_politik: -5 },
            addFlag: 'jaga_dana_latihan',
            outcomeText:
              'Pasukan Anda mencetak nilai tembak malam terbaik, namun panitia protokol kecewa berat atas ketiadaan jamuan VIP.',
          },
          {
            kode: 'C',
            teks: 'Pertahankan seluruh munisi tembak malam sambil menyumbang Rp 15 juta dana pribadi untuk menjamu delegasi secara sederhana dan bermartabat.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: 3, integritas: 2 },
            saldoDelta: -15_000_000,
            outcomeText:
              'Latihan gabungan berlangsung cemerlang dan kehormatan tuan rumah tetap terjaga berkat pengorbanan dana pribadi Anda.',
          },
          {
            kode: 'D',
            teks: 'Ganti sebagian sesi tembak peluru tajam malam hari dengan simulasi laser taktis untuk menghemat anggaran bagi protokol.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 2, dukungan_politik: 4, loyalitas_pasukan: -3, integritas: -1 },
            outcomeText:
              'Acara protokoler aman tanpa kekurangan dana, tetapi regu tempur merasa kurang teruji dalam tembakan tajam malam.',
          },
        ],
      };
    }

    if (stageId === 'y4_c2_nepotisme_seskoad') {
      return {
        jabatan: `Perwira Operasi Satuan Tempur Elit — Seleksi Seskoad (${kecabangan})`,
        lokasi_kerja: 'Markas Satuan Elit & Kampus Seskoad Bandung',
        pendidikan: 'Seleksi Sekolah Staf dan Komando AD (Seskoad)',
        scene: {
          preset: 'RUANG_ATASAN',
          judul: 'Ujian Peringkat 1 Seskoad: Meritokrasi Murni vs Gerbong Titipan',
          lokasi: 'Kampus Seskoad, Bandung',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_berkas',
              label: 'Cek Peringkat Nilai Jasmani & Strategi',
              aksi_visual: 'toggle_class',
              target_svg_id: 'berkas_intel',
              efek_teks:
                'Selisih skor Anda dengan pesaing terdekat hanya 0,4 poin pada uji akhir.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nDalam seleksi Seskoad jalur prestasi militer, Anda bertarung memperebutkan peringkat terbaik angkatan. Seorang rekan dari kelompok elit menawarkan bocoran soal kajian strategis sekaligus kontrak proyek koperasi Rp 180 juta agar Anda mau mengalah dan memberi jalan bagi menantu jenderal ke posisi lulusan terbaik.`,
        choices: [
          {
            kode: 'A',
            teks: 'Bentuk kelompok riset taktis resmi bersama perwira berprestasi lain dan jaga stabilitas nilai di papan atas tanpa memicu friksi.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 2, integritas: 3, loyalitas_pasukan: -1 },
            outcomeText:
              'Hasil ujian Anda kokoh di jajaran atas tanpa konflik terbuka dengan kelompok elit.',
          },
          {
            kode: 'B',
            teks: 'Terima proyek Rp 180 juta dan mengalah secara taktis untuk masuk gerbong patron elit.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -4 },
            saldoDelta: 180_000_000,
            isKorupsi: true,
            isNepotisme: true,
            blocksPromotion: true,
            outcomeText:
              'Uang Rp 180 juta diterima, tetapi reputasi Anda sebagai perwira prestasi tempur langsung luntur di mata pengajar Seskoad.',
          },
          {
            kode: 'C',
            teks: 'Tolak tegas suap dan kunci posisi Peringkat 1 Seskoad lewat kerja keras serta kajian taktis orisinal meski kelompok elit memusuhi Anda.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, kemampuan_taktis: 7, loyalitas_pasukan: 4, dukungan_politik: -5 },
            outcomeText:
              'Anda lulus sebagai Peringkat 1 Seskoad, namun jaringan jenderal pemilik kepentingan mulai mengawasi langkah karier Anda.',
          },
          {
            kode: 'D',
            teks: 'Laporkan upaya penyuapan bocoran soal secara resmi ke Komandan Seskoad untuk membersihkan panitia ujian.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -7, kemampuan_taktis: 2 },
            relasiDeltas: { atasan: -5, sejawat: 4, bawahan: 6 },
            outcomeText:
              'Penguji membersihkan tim soal, tetapi keluarga jenderal bersangkutan menaruh dendam mendalam terhadap ketegasan Anda.',
          },
        ],
      };
    }

    if (stageId === 'y6_c1_danyon_binter') {
      return {
        jabatan: `Komandan Batalyon Raider Teladan (${kecabangan})`,
        lokasi_kerja: 'Makassar, Sulawesi Selatan — Markas Batalyon Raider',
        pendidikan: 'Seskoad & Kursus Komandan Batalyon Terbaik',
        scene: {
          preset: 'DAERAH_KONFLIK',
          judul: 'Danyon Raider Teladan: Penumpasan Sel Bersenjata & Netralitas Wilayah',
          lokasi: 'Sektor Pegunungan & Pelabuhan Sulawesi Selatan',
          mood: 'darurat_merah',
          hotspots: [
            {
              id: 'hs_patroli',
              label: 'Pantau Pergerakan Tim Raider',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'patroli_lapangan',
              efek_teks:
                'Sel penyelundup senjata api berusaha menyusup melalui jalur sengketa perkebunan.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nDengan predikat perwira prestasi, Anda dipercaya memimpin **Batalyon Raider** di Sulawesi Selatan sebagai ${actualRank}. Di balik ketegangan sengketa lahan malam ini, intelijen Anda mendeteksi adanya penyusupan sel bersenjata yang hendak memancing bentrokan terbuka di permukiman warga.`,
        choices: [
          {
            kode: 'A',
            teks: 'Terapkan penyekatan berlapis bersama aparat wilayah sambil membuka koridor evakuasi warga, walau membuat pengejaran penyusup melambat.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 3, loyalitas_pasukan: 3, integritas: -1 },
            outcomeText:
              'Operasi penyekatan berhasil mencegah bentrokan massa, meski sebagian sel penyusup sempat kabur ke perbukitan.',
          },
          {
            kode: 'B',
            teks: 'Kerahkan tembakan kejut massal tanpa verifikasi menyeluruh sehingga memicu kepanikan warga.',
            risiko_perkiraan: 'Tinggi',
            deltas: { kemampuan_taktis: -7, loyalitas_pasukan: -6, integritas: -5, dukungan_politik: -3 },
            blocksPromotion: true,
            outcomeText:
              'Kepanikan warga menimbulkan korban luka ringan dan mengundang evaluasi keras dari Pangdam.',
          },
          {
            kode: 'C',
            teks: 'Lumpuhkan sel penyusup dengan tim Raider senyap sementara pasukan utama berdiri menjaga keselamatan warga di garis desa.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 7, integritas: 5, dukungan_politik: -2 },
            addFlag: 'binter_teladan',
            outcomeText:
              'Sel provokator diringkus sebelum satu pun tembakan mengenai warga. Batalyon Anda dinobatkan sebagai Batalyon Teladan Nasional.',
          },
          {
            kode: 'D',
            teks: 'Serahkan penanganan penyusup ke unsur Polres dan Brimob sambil menarik penuh batalyon ke pos komando agar terhindar risiko sengketa lahan.',
            risiko_perkiraan: 'Rendah',
            deltas: { dukungan_politik: 4, integritas: 2, kemampuan_taktis: -3, loyalitas_pasukan: -2 },
            outcomeText:
              'Anda terhindar dari risiko benturan sipil, namun komandan lapangan menilai Batalyon Raider terlalu pasif saat ancaman senjata nyata muncul.',
          },
        ],
      };
    }
  }

  // =========================================================================
  // CABANG PERWIRA MENENGAH LANJUT -> PERWIRA TINGGI (y8_c2, y8_c3, y9, y10, y11)
  // =========================================================================

  if (senior === 'AJUDAN_PRESIDEN') {
    if (stageId === 'y8_c2_parlemen') {
      return {
        jabatan: `Ajudan Presiden RI — Istana Kepresidenan (${kecabangan})`,
        lokasi_kerja: 'Istana Merdeka, Jakarta Pusat',
        pendidikan: 'Sesko TNI & Protokoler Kenegaraan Kepresidenan',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Ajudan Presiden RI: Memo Siluman Oligarki di Meja Kepala Negara',
          lokasi: 'Ruang Kerja Presiden, Istana Merdeka Jakarta',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_meja',
              label: 'Periksa Map Keppres Pertahanan',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'meja_kabinet',
              efek_teks:
                'Seorang menteri koordinator menyelipkan draf penunjukan langsung kontrak bernilai Rp 4 triliun tanpa paraf Dewan Pertahanan.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nBerpangkat ${actualRank} sebagai **Ajudan Presiden RI**, Anda memegang akses paling dekat terhadap arus dokumen di Istana Merdeka. Malam ini seorang pembantu Presiden beserta makelar proyek raksasa menitipkan map tambahan penunjukan langsung alutsista senilai Rp 4 triliun untuk disodorkan bersama berkas rutin besok pagi—dengan imbalan "uang pengamanan akses" Rp 2 miliar untuk Anda.`,
        choices: [
          {
            kode: 'A',
            teks: 'Kembalikan berkas ke sekretariat kementerian terkait dengan catatan wajib kajian resmi Mabes TNI dan Kemenkeu, walau menteri bersangkutan kesal.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 3, loyalitas_pasukan: -1 },
            relasiDeltas: { atasan: 4, sejawat: 4, bawahan: 2 },
            outcomeText:
              'Prosedur tata kelola negara terjaga elegan tanpa kegaduhan terbuka, meski menteri pengusul mulai membatasi komunikasi dengan Anda.',
          },
          {
            kode: 'B',
            teks: 'Sisipkan map penunjukan langsung ke meja Presiden dan terima komisi Rp 2 miliar dari konsorsium.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 9, integritas: -13, loyalitas_pasukan: -6, kemampuan_taktis: -2 },
            relasiDeltas: { atasan: -4, sejawat: -7, bawahan: -6 },
            saldoDelta: 2_000_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            addFlag: 'skandal_istana_memo',
            outcomeText:
              'Dana Rp 2 miliar mengalir ke rekening cangkang, tetapi Sekretaris Kabinet mencium penyimpangan prosedur naskah dan menegur keras posisi Anda di Istana.',
          },
          {
            kode: 'C',
            teks: 'Singkirkan memo selundupan dari map resmi Presiden dan laporkan langsung ke Sesmilpres serta Kepala Negara sesuai tata naskah dinas.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -5 },
            relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 6 },
            addFlag: 'ajudan_presiden_amanah',
            outcomeText:
              'Presiden sangat terkesan oleh keteguhan Anda menjaga integritas meja Kepala Negara, meski kelompok makelar kabinet kini memusuhi Anda secara terbuka.',
          },
          {
            kode: 'D',
            teks: 'Tahan map selundupan di brankas ajudan dengan alasan jadwal Kepala Negara padat hingga batas akhir masa tender terlewati.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: -2, kemampuan_taktis: 3, integritas: 1, loyalitas_pasukan: -2 },
            relasiDeltas: { atasan: -2, sejawat: 2, bawahan: 2 },
            outcomeText:
              'Penunjukan langsung gagal lewat batas waktu tanpa perlu bentrok langsung, namun makelar proyek mencium penjegalan halus Anda.',
          },
        ],
      };
    }

    if (stageId === 'y8_c3_percepatan_brigjen') {
      return {
        jabatan: `Ajudan Presiden RI — Penutup Masa Tugas Istana`,
        lokasi_kerja: 'Istana Negara, Jakarta Pusat',
        pendidikan: 'Seleksi Perwira Tinggi & Lemhannas RI',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Jalur Percepatan Istana: Pengamanan Data Rahasia Menuju Brigjen',
          lokasi: 'Istana Merdeka & Mabes TNI',
          mood: 'cerah_resmi',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Cek Enkripsi Dokumen Strategis',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Presiden menyiapkan daftar promosi Perwira Tinggi Bintang Satu jalur percepatan Istana.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenutup penugasan sebagai Ajudan Presiden pada usia ${usia} tahun, terjadi ancaman penyadapan dokumen rencana pertahanan nasional menjelang kunjungan kenegaraan. Penanganan Anda yang cepat dan terpercaya menentukan apakah Presiden langsung menandatangani **Jalur Percepatan Brigadir Jenderal (Bintang Satu)** lebih awal bagi Anda.`,
        choices: [
          {
            kode: 'A',
            teks: 'Manfaatkan kedekatan Istana untuk menekan Dewan Kepangkatan agar meloloskan Anda beserta perwira titipan patron.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -6 },
            isNepotisme: true,
            acceleratesPromotion: true,
            jalurLabel: 'Jalur Patronase Istana',
            addFlag: 'nepotisme_brigjen',
            outcomeText:
              'SK promosi turun cepat berkat pengaruh politik, namun para jenderal senior Mabesad mulai memandang sinis jalur Anda.',
          },
          {
            kode: 'B',
            teks: 'Pimpin langsung pengamanan siber fisik dokumen Istana bersama Paspampres & Satsiber TNI hingga tuntas tanpa kebocoran.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, integritas: 6, dukungan_politik: 4, loyalitas_pasukan: 3 },
            relasiDeltas: { atasan: 8, sejawat: 4, bawahan: 5 },
            acceleratesPromotion: true,
            percepatanTahun: 1,
            jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
            addFlag: 'fast_track_brigjen',
            outcomeText:
              'Operasi pengamanan Istana sukses mutlak! Presiden langsung mempromosikan Anda melalui Jalur Percepatan menuju pangkat Brigadir Jenderal di usia muda!',
          },
          {
            kode: 'C',
            teks: 'Serahkan penanganan teknis sesuai protokol rutin dan lanjutkan evaluasi reguler Lemhannas tanpa mengejar percepatan.',
            risiko_perkiraan: 'Rendah',
            deltas: { integritas: 4, loyalitas_pasukan: 4, dukungan_politik: 1, kemampuan_taktis: 1 },
            outcomeText:
              'Transisi pengamanan berjalan tertib dan membuka jalan promosi standar menuju Perwira Tinggi.',
          },
          {
            kode: 'D',
            teks: 'Bekukan akses seluruh staf khusus sipil kementerian di Istana selama 72 jam demi audit total sumber penyadapan.',
            risiko_perkiraan: 'Tinggi',
            deltas: { kemampuan_taktis: 7, integritas: 5, dukungan_politik: -6, loyalitas_pasukan: 2 },
            relasiDeltas: { atasan: 2, sejawat: 3, bawahan: 5 },
            outcomeText:
              'Lubang kebocoran tertutup rapat, tetapi pembekuan akses staf sipil memicu protes keras beberapa menteri kepada Anda.',
          },
        ],
      };
    }

    if (stageId === 'y9_c1_opsgab_siber') {
      return {
        jabatan: 'Kepala Staf Kodam / Danrem Strategis (Eks-Ajudan Presiden)',
        lokasi_kerja: 'Medan / Sektor Barat — Wilayah Pengamanan VVIP Nasional',
        pendidikan: 'Lemhannas RI — Program Pendidikan Strategis',
        scene: {
          preset: 'DAERAH_KONFLIK',
          judul: 'Ujian Jenderal Muda Eks-Ajudan Presiden: Kecemburuan Senior & KTT',
          lokasi: 'Pusat Pengamanan KTT & Markas Kodam Wilayah Barat',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_taktis',
              label: 'Cek Pengamanan Jalur KTT',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'titik_taktis',
              efek_teks:
                'Beberapa perwira senior meragukan ketangguhan lapangan jenderal muda jebolan Istana.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenyandang pangkat ${actualRank} di usia relatif muda (${usia} tahun) sebagai mantan Ajudan Presiden, penugasan Anda di wilayah strategis langsung disambut kecemburuan sejumlah perwira senior yang menganggap Anda "jenderal jalur Istana". Tepat saat mengawal KTT Kepala Negara, jaringan komunikasi taktis menghadapi serangan siber terkoordinasi.`,
        choices: [
          {
            kode: 'A',
            teks: 'Sinergikan operasi siber Mabes TNI dengan para komandan satuan senior agar kredit keberhasilan dibagi merata di wilayah.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 4, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -1 },
            relasiDeltas: { atasan: 5, sejawat: 6, bawahan: 3 },
            outcomeText:
              'Sikap rendah hati merangkul para senior mencairkan kecemburuan dan mengamankan KTT, meski porsi pujian taktis Anda terbagi.',
          },
          {
            kode: 'B',
            teks: 'Gunakan otoritas Istana membungkam kritik senior dan tutupi gangguan siber dari laporan Mabesad.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 4, kemampuan_taktis: -7, integritas: -7, loyalitas_pasukan: -5 },
            blocksPromotion: true,
            outcomeText:
              'Arogansi jalur Istana membuat jajaran komandan lapangan menjauh dan menunda kelayakan bintang dua.',
          },
          {
            kode: 'C',
            teks: 'Turun langsung ke pos terdepan, alihkan komando ke radio sandi darat, dan pimpin tim kontra-sabotase hingga KTT aman.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -3 },
            relasiDeltas: { atasan: 5, sejawat: 6, bawahan: 7 },
            outcomeText:
              'Ketangguhan Anda di lapangan membungkam sindiran senior, meski protokol Istana sempat panik karena jaringan utama dialihkan.',
          },
          {
            kode: 'D',
            teks: 'Putus total jaringan data komersial di sekitar kawasan KTT selama 12 jam untuk memutus jalur masuk penyusup.',
            risiko_perkiraan: 'Tinggi',
            deltas: { kemampuan_taktis: 6, dukungan_politik: -5, integritas: 1, loyalitas_pasukan: 2 },
            outcomeText:
              'Serangan siber terhenti seketika, tetapi pemadaman sinyal sipil memicu protes luas wartawan dan pelaku usaha lokal.',
          },
        ],
      };
    }

    if (stageId === 'y10_c1_megathrust') {
      return {
        jabatan: 'Panglima Kodam Strategis (Eks-Ajudan Presiden)',
        lokasi_kerja: 'Jakarta / Wilayah Penyangga Ibu Kota — Makodam Jaya',
        pendidikan: 'Lemhannas RI & Komando Strategis Nasional',
        scene: {
          preset: 'BENCANA_ALAM',
          judul: 'Pangdam Penyangga Istana: Bencana Besar & Tekanan Kabinet',
          lokasi: 'Posko Darurat Kodam Ibu Kota & Pelabuhan Nasional',
          mood: 'darurat_merah',
          hotspots: [
            {
              id: 'hs_heli',
              label: 'Pantau Rantai Pasok Pangan Ibu Kota',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'tim_evakuasi',
              efek_teks:
                'Pelabuhan utama lumpuh; spekulan menimbun BBM sementara menteri menuntut stabilitas kota.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nDi usia ${usia} tahun sebagai ${actualRank} Pangdam wilayah penyangga Ibu Kota, gempa besar memutus rantai logistik pangan dan BBM jutaan warga. Sejumlah pejabat kabinet mendesak Anda memprioritaskan kawasan bisnis VIP terlebih dahulu.`,
        choices: [
          {
            kode: 'A',
            teks: 'Kerahkan batalyon Zeni memulihkan akses pelabuhan dan jembatan utama agar pasokan kota dan rakyat berjalan beriringan.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: 2, integritas: -1 },
            outcomeText:
              'Pemulihan akses pelabuhan berjalan cepat, walau menteri mengeluh kawasan bisnis VIP tidak mendapat pengawalan eksklusif.',
          },
          {
            kode: 'B',
            teks: 'Fokuskan pasukan menjaga sentra bisnis konglomerat sesuai desakan menteri.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -7, kemampuan_taktis: -2 },
            blocksPromotion: true,
            outcomeText:
              'Keterlambatan bantuan di pemukiman padat memicu gelombang protes warga terhadap Kodam.',
          },
          {
            kode: 'C',
            teks: 'Buka posko darurat rakyat, tindak tegas penimbun BBM berdasarkan aturan darurat, dan pimpin evakuasi tanpa pandang bulu.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -3 },
            outcomeText:
              'Distribusi logistik rakyat pulih dalam 48 jam. Citra Anda melesat di mata prajurit dan rakyat, meski segelintir penimbun berjejaring melayangkan protes.',
          },
          {
            kode: 'D',
            teks: 'Sumbangkan Rp 150 juta dana pribadi ditambah anggaran taktis Kodam untuk menyewa tongkang logistik swasta pengangkut beras & BBM.',
            risiko_perkiraan: 'Sedang',
            deltas: { loyalitas_pasukan: 6, dukungan_politik: 4, integritas: 3, kemampuan_taktis: 2 },
            saldoDelta: -150_000_000,
            outcomeText:
              'Pasokan pangan darurat tiba lewat jalur laut sebelum jalan raya pulih, membuat warga dan kabinet menghormati pengorbanan pribadi Anda.',
          },
        ],
      };
    }

    if (stageId === 'y11_c1_mabes_transisi') {
      return {
        jabatan: 'Wakil Kepala Staf AD (Wakasad) / Eks-Ajudan Presiden',
        lokasi_kerja: 'Mabesad & Istana Negara, Jakarta Pusat',
        pendidikan: 'Dewan Pertimbangan Tinggi TNI AD',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Bursa KASAD Usia Muda: Tuduhan "Anak Emas Istana" dari Faksi Senior',
          lokasi: 'Markas Besar TNI Angkatan Darat, Jakarta Pusat',
          mood: 'wibawa_komando',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Cek Peta Suara Dewan Kepangkatan',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Faksi perwira senior mempersoalkan usia Anda yang menembus Bintang Tiga sebelum 50 tahun.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenembus ${actualRank} pada usia ${usia} tahun lewat jalur percepatan Istana membuat Anda menjadi kandidat terkuat Kepala Staf Angkatan Darat (KASAD) di awal usia 50-an. Namun faksi senior di Mabesad melancarkan serangan opini bahwa Anda terlalu dekat dengan kekuasaan sipil Istana dan belum cukup mengakar di komando tempur darat—sambil menyodorkan petisi faksi untuk Anda tanda tangani.`,
        choices: [
          {
            kode: 'A',
            teks: 'Bentuk tim kerja perwira lintas generasi di Mabesad untuk memadukan pengalaman senior dan visi modernisasi pertahanan.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 1, loyalitas_pasukan: -2 },
            relasiDeltas: { atasan: 5, sejawat: 6, bawahan: 2 },
            outcomeText:
              'Rekonsiliasi lintas generasi di Mabesad melicinkan dukungan Dewan Kepangkatan, walau komandan garis depan menilai Anda terlalu akomodatif.',
          },
          {
            kode: 'B',
            teks: 'Tolak petisi faksi politik, hadiri forum komandan satuan darat, dan buktikan netralitas TNI di atas kepentingan kelompok.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, loyalitas_pasukan: 7, dukungan_politik: -4, kemampuan_taktis: 2 },
            relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 7 },
            outcomeText:
              'Para Pangdam dan prajurit lapangan berdiri di belakang ketegasan Anda, meski lobi politik Senayan agak mendingin.',
          },
          {
            kode: 'C',
            teks: 'Gunakan pengaruh Istana untuk meminggirkan faksi senior dan kunci dukungan lewat kesepakatan tertutup.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -7 },
            blocksPromotion: true,
            outcomeText:
              'Faksi senior melakukan perlawanan dingin di Dewan Pertimbangan dan menahan surat rekomendasi KASAD Anda.',
          },
          {
            kode: 'D',
            teks: 'Gelar uji publik terbuka doktrin pertahanan TNI AD bersama purnawirawan dan pakar sipil untuk mematahkan stigma "anak emas".',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: -2, loyalitas_pasukan: 3 },
            outcomeText:
              'Forum terbuka membuktikan kedalaman visi strategis Anda, meski faksi konservatif Mabesad merasa kurang nyaman dievaluasi terbuka.',
          },
        ],
      };
    }
  }

  if (senior === 'PRESTASI_PAMEN') {
    if (stageId === 'y8_c2_parlemen') {
      return {
        jabatan: `Komandan Brigade Tempur Elit / Danrem Strategis (${kecabangan})`,
        lokasi_kerja: 'Komando Brigade & Komisi Pertahanan Jakarta',
        pendidikan: 'Sesko TNI & Komando Operasi Gabungan',
        scene: {
          preset: 'DAERAH_KONFLIK',
          judul: 'Jalur Prestasi Militer: Kesiapsiagaan Brigade vs Potongan Politik Senayan',
          lokasi: 'Markas Brigade Strategis & Senayan, Jakarta',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_meja',
              label: 'Periksa Anggaran Munisi & Perlengkapan',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'meja_kabinet',
              efek_teks:
                'Oknum komisi meminta anggaran peremajaan tempur brigade dialihkan ke proyek infrastruktur daerah pemilihan.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenjabat Komandan Brigade Tempur Elit dengan pangkat ${actualRank}, Anda dipanggil ke rapat tertutup anggaran di Senayan. Pimpinan panja meminta jatah anggaran kendaraan tempur dan alat bidik malam brigade Anda dialihkan menjadi proyek konstruksi di daerah pemilihan mereka agar usulan anggaran Anda disetujui cepat.`,
        choices: [
          {
            kode: 'A',
            teks: 'Ajukan skema kerja sama karya bakti pertahanan sipil-militer yang sah tanpa memangkas pos tempur brigade.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, dukungan_politik: 5, integritas: 2, loyalitas_pasukan: -2 },
            outcomeText:
              'Komisi anggaran menerima paparan Anda dan anggaran modernisasi brigade tetap utuh, meski prajurit lelah menanggung tugas karya bakti tambahan.',
          },
          {
            kode: 'B',
            teks: 'Pertahankan utuh anggaran tempur brigade dan sajikan data ancaman riil perbatasan di hadapan publik dan pimpinan TNI.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 6, kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: -6 },
            addFlag: 'alutsista_mandiri',
            outcomeText:
              'Prajurit tempur bersorak atas pembelaan Anda, namun pimpinan panja Senayan geram dan memangkas dukungan politik mereka terhadap Anda.',
          },
          {
            kode: 'C',
            teks: 'Setujui pengalihan anggaran tempur ke proyek mitra politisi dengan komisi Rp 1,8 miliar agar jalan menuju Perwira Tinggi lebih licin.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 9, integritas: -11, kemampuan_taktis: -6 },
            saldoDelta: 1_800_000_000,
            isKorupsi: true,
            blocksPromotion: true,
            outcomeText:
              'Dana Rp 1,8 miliar masuk via rekanan proyek, tetapi kompi tempur Anda kekurangan perlengkapan malam saat siaga perbatasan.',
          },
          {
            kode: 'D',
            teks: 'Tunda pengadaan kendaraan angkut baru demi menyelamatkan pos alat bidik malam agar rapat Senayan tidak menemui jalan buntu.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 3, dukungan_politik: 2, integritas: 1, loyalitas_pasukan: -3 },
            outcomeText:
              'Alat bidik malam tetap aman, walau mobilitas tempur brigade harus bertahan memakai truk lama.',
          },
        ],
      };
    }

    if (stageId === 'y8_c3_percepatan_brigjen') {
      return {
        jabatan: `Danbrig / Kandidat Perwira Tinggi Jalur Prestasi`,
        lokasi_kerja: 'Mabes TNI Cilangkap & Pusat Latihan Gabungan',
        pendidikan: 'Seleksi Perwira Tinggi & Lemhannas RI',
        scene: {
          preset: 'LAPANGAN_HUTAN',
          judul: 'Uji Gelar Pasukan Reaksi Cepat: Percepatan Bintang Satu Prestasi',
          lokasi: 'Pusat Misi Operasi Gabungan TNI',
          mood: 'cerah_resmi',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Tinjau Hasil Latihan Reaksi Cepat',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Brigade Anda mencatat rekor penyebaran udara-darat tercepat dalam evaluasi Panglima TNI.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nPada usia ${usia} tahun, prestasi Brigade Tempur Anda membawa Anda masuk nominasi **Jalur Percepatan Brigadir Jenderal (Bintang Satu)**. Dewan Kepangkatan menguji rancangan doktrin Pasukan Reaksi Cepat Tri-Matra Anda—sebuah keberhasilan akan memangkas antrean kepangkatan reguler.`,
        choices: [
          {
            kode: 'A',
            teks: 'Minta bantuan lobi patron parlemen untuk menjegal kandidat lain demi memastikan satu kursi Pati.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -5 },
            isNepotisme: true,
            acceleratesPromotion: true,
            jalurLabel: 'Jalur Nepotisme Pati',
            addFlag: 'nepotisme_brigjen',
            outcomeText:
              'Anda melesat cepat lewat tekanan patron, namun reputasi prestasi militer murni Anda ternoda.',
          },
          {
            kode: 'B',
            teks: 'Gabungkan kajian operasional dengan evaluasi bertahap Lemhannas agar dukungan semua matra merata tanpa memburu percepatan.',
            risiko_perkiraan: 'Rendah',
            deltas: { integritas: 4, kemampuan_taktis: 5, dukungan_politik: 2, loyalitas_pasukan: 1 },
            outcomeText:
              'Doktrin Anda diterima baik melalui jalur standar dan melancarkan langkah menuju Perwira Tinggi.',
          },
          {
            kode: 'C',
            teks: 'Presentasikan doktrin Pasukan Reaksi Cepat hasil uji tempur nyata dan buktikan keunggulan operasional di hadapan Panglima TNI.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 8, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: 1 },
            acceleratesPromotion: true,
            percepatanTahun: 1,
            jalurLabel: 'Jalur Percepatan Prestasi Militer',
            addFlag: 'fast_track_brigjen',
            outcomeText:
              'Panglima TNI dan Dewan Kepangkatan mengesahkan doktrin Anda serta langsung meloloskan promosi percepatan menuju Brigadir Jenderal!',
          },
          {
            kode: 'D',
            teks: 'Serahkan separuh porsi komando dukungan udara taktis ke matra lain agar koalisi lintas matra tidak menjegal usulan doktrin Anda.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 5, kemampuan_taktis: 2, loyalitas_pasukan: -4, integritas: 2 },
            outcomeText:
              'Doktrin lolos mulus berkat kompromi lintas matra, tetapi perwira lapangan menilai hak komando darat terlalu banyak dikorbankan.',
          },
        ],
      };
    }

    if (stageId === 'y9_c1_opsgab_siber') {
      return {
        jabatan: 'Panglima Divisi / Wakil Komandan Operasi Gabungan Multinasional',
        lokasi_kerja: 'Selat Malaka & Natuna — Komando Operasi Gabungan',
        pendidikan: 'Lemhannas RI & Komando Operasi Terpadu',
        scene: {
          preset: 'DAERAH_KONFLIK',
          judul: 'Prestasi Militer: Sabotase Radar saat Latihan Gabungan Multinasional',
          lokasi: 'Pusat Kendali Operasi Laut-Darat Gabungan',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_taktis',
              label: 'Periksa Enkripsi Radar Artileri Pantai',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'titik_taktis',
              efek_teks:
                'Serangan perang elektronik mengacaukan link data antara kapal perang dan baterai artileri pantai AD.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenyandang Bintang Satu di usia ${usia} tahun lewat jalur prestasi militer, Anda memimpin manuver darat-pantai dalam Latihan Gabungan Multinasional di perbatasan Selat Malaka–Natuna. Serangan perang elektronik memutus tautan data radar di tengah skenario pendaratan gabungan.`,
        choices: [
          {
            kode: 'A',
            teks: 'Bentuk tim kontra-elektronik terpadu dengan AL dan AU untuk menjebak sumber gangguan sambil mengatur jeda taktis.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 6, dukungan_politik: 4, loyalitas_pasukan: 3, integritas: -1 },
            outcomeText:
              'Sinergi tiga matra berhasil melumpuhkan pengganggu sinyal, walau jeda taktis membuat tempo serangan pantai sedikit melambat.',
          },
          {
            kode: 'B',
            teks: 'Aktifkan prosedur manual sandi darat dan pimpin langsung penyelarasan tembakan artileri pesisir secara real-time.',
            risiko_perkiraan: 'Tinggi',
            deltas: { kemampuan_taktis: 9, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -3 },
            outcomeText:
              'Manuver gabungan tetap mengenai sasaran tepat waktu! Namun perwira birokrat pusat sempat cemas melihat keberanian Anda menembak secara manual.',
          },
          {
            kode: 'C',
            teks: 'Hentikan skenario baterai darat secara sepihak dan salahkan koordinasi matra lain di depan pengamat.',
            risiko_perkiraan: 'Tinggi',
            deltas: { kemampuan_taktis: -7, dukungan_politik: -5, integritas: -6, loyalitas_pasukan: -4 },
            blocksPromotion: true,
            outcomeText:
              'Sikap saling menyalahkan antar-matra membuat perwira AL dan AU kecewa dan menunda promosi bintang dua Anda.',
          },
          {
            kode: 'D',
            teks: 'Batalkan sesi tembakan langsung artileri dan ganti dengan paparan evaluasi teknis untuk menghindari risiko salah sasaran.',
            risiko_perkiraan: 'Rendah',
            deltas: { integritas: 4, loyalitas_pasukan: 2, kemampuan_taktis: -3, dukungan_politik: -2 },
            outcomeText:
              'Keselamatan terjamin seratus persen, namun pengamat multinasional menilai pasukan Anda gagal membuktikan tembakan nyata di tengah gangguan siber.',
          },
        ],
      };
    }

    if (stageId === 'y11_c1_mabes_transisi') {
      return {
        jabatan: 'Panglima Kostrad (Pangkostrad) — Jalur Prestasi Militer',
        lokasi_kerja: 'Markas Kostrad & Mabesad, Jakarta Pusat',
        pendidikan: 'Dewan Pertimbangan Tinggi TNI AD',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Pangkostrad Muda di Bursa KASAD: Komando Lapangan vs Lobi Elit Sipil',
          lokasi: 'Markas Kostrad & Mabesad, Jakarta',
          mood: 'wibawa_komando',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Tinjau Dukungan Pangkotama AD',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks:
                'Seluruh Pangdam & Divisi Kostrad mendukung Anda, tetapi faksi parlemen meragukan kompromi politik Anda.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenembus Bintang Tiga (${actualRank}) sebagai **Pangkostrad** di usia ${usia} tahun, Anda menjadi kandidat KASAD berumur awal 50-an dengan rekor operasi tempur paling gemilang. Namun kubu lawan di Senayan menuding jenderal tempur murni seperti Anda "kaku dan sulit diajak kompromi politik", lalu menyodorkan pakta dukungan terselubung.`,
        choices: [
          {
            kode: 'A',
            teks: 'Bangun komunikasi elegan dengan pimpinan DPR melalui paparan terbuka postur pertahanan modern dan akuntabilitas anggaran.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -2 },
            relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 3 },
            outcomeText:
              'Paparan strategis Anda melunakkan stigma di DPR, walau sebagian perwira tempur menilai Anda mulai berkompromi dengan politisi.',
          },
          {
            kode: 'B',
            teks: 'Tugaskan staf perencanaan menjembatani Senayan secara formal sementara Anda tetap turun memimpin latihan besar pasukan Kostrad.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -2, integritas: 2 },
            outcomeText:
              'Kesiapsiagaan tempur Kostrad tetap berada di puncaknya, walau pimpinan fraksi Senayan tersinggung karena Anda tidak hadir melobi langsung.',
          },
          {
            kode: 'C',
            teks: 'Tolak pakta politik praktis; tegaskan bahwa kekuatan TNI AD berdiri di atas profesionalisme pasukan dan ketaatan konstitusi.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -5 },
            relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 8 },
            outcomeText:
              'Seluruh jajaran Kostrad dan Kodam berdiri tegak di belakang Anda, namun faksi parlemen menjegal komunikasi politik Anda.',
          },
          {
            kode: 'D',
            teks: 'Tanda tangani kesepakatan bagi-bagi jabatan strategis demi mengamankan suara koalisi.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -7 },
            blocksPromotion: true,
            outcomeText:
              'Kesepakatan kotor bocor ke perwira menengah Kostrad dan merusak reputasi emas Anda.',
          },
        ],
      };
    }
  }

  if (senior === 'PATRONASE_ELIT') {
    if (stageId === 'y8_c2_parlemen') {
      return {
        jabatan: `Perwira Penghubung Konsorsium & Parlemen (${kecabangan})`,
        lokasi_kerja: 'Kompleks Parlemen Senayan & Hotel Properti Elit Jakarta',
        pendidikan: 'Sesko TNI & Jaringan Strategis Parlemen',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Jalur Patronase Elit: Pengawalan Anggaran Raksasa Koalisi',
          lokasi: 'Ruang Rapat VIP Senayan, Jakarta',
          mood: 'tegang_malam',
          hotspots: [
            {
              id: 'hs_meja',
              label: 'Cek Kontrak Konsorsium Koalisi',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'meja_kabinet',
              efek_teks:
                'Taipan dan ketua fraksi mengunci anggaran modernisasi dengan syarat proyek fasilitas diarahkan ke grup mereka.',
            },
          ],
        },
        laporan_situasi: `${lastOutcomeParagraph}\n\nMenempuh jalur percepatan lewat lobi konsorsium dan elit parlemen, Anda dijamu para taipan pertahanan dan pimpinan fraksi di Senayan. Mereka menawarkan dukungan penuh meloloskan Anda menuju Bintang Satu dan dana komisi Rp 2,4 miliar—asalkan seluruh proyek infrastruktur pangkalan dialihkan ke konsorsium mereka.`,
        choices: [
          {
            kode: 'A',
            teks: 'Batasi peran konsorsium hanya pada skema kemitraan teknis yang diawasi ketat tanpa komisi pribadi.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 4, dukungan_politik: 3, integritas: 2, loyalitas_pasukan: -2 },
            outcomeText:
              'Jaringan koalisi tetap terjaga tanpa transaksi gelap di rekening Anda, walau para taipan merasa keuntungan mereka dipangkas ketat.',
          },
          {
            kode: 'B',
            teks: 'Kunci kesepakatan konsorsium-fraksi dan terima komisi Rp 2,4 miliar untuk membiayai gerbong politik Anda.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 10, integritas: -12, loyalitas_pasukan: -6, kemampuan_taktis: -2 },
            relasiDeltas: { atasan: 5, sejawat: -6, bawahan: -7 },
            saldoDelta: 2_400_000_000,
            isKorupsi: true,
            isNepotisme: true,
            blocksPromotion: true,
            outcomeText:
              'Saldo melonjak Rp 2,4 miliar dan dukungan elit parlemen menguat tajam, sementara prajurit lapangan mulai mencibir kedekatan Anda dengan konglomerat.',
          },
          {
            kode: 'C',
            teks: 'Tarik rem mendadak: tolak Rp 2,4 miliar dan kembalikan proses pengadaan ke jalur tender terbuka BPKP.',
            risiko_perkiraan: 'Tinggi',
            deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -7, kemampuan_taktis: 2 },
            outcomeText:
              'Para taipan geram dan menarik dukungan mereka drastis, namun Anda menyelamatkan diri dari jerat korupsi besar.',
          },
          {
            kode: 'D',
            teks: 'Pecah proyek menjadi paket tender terbuka untuk komponen utama dan penunjukan konsorsium lokal untuk fasilitas penunjang tanpa komisi pribadi.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: 5, kemampuan_taktis: 2, integritas: -4, loyalitas_pasukan: -3 },
            outcomeText:
              'Fraksi tetap memberi suara dukungan, namun pengamat anggaran menilai pemecahan paket itu akal-akalan menghindari lelang penuh.',
          },
        ],
      };
    }
  }

  // Fallback for minor branch tweaks if any stage is visited on an accelerated timeline
  if (stageId === 'y8_c2_parlemen' && tahun_dinas !== '2046') {
    return null;
  }

  return null;
}
