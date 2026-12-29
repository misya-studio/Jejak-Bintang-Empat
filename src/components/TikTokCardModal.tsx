import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Heart,
  MessageCircle,
  Music2,
  Share2,
  X,
} from 'lucide-react';
import { renderTikTokCard } from '../utils/tiktokCardRenderer';
import type { TikTokExportPayload } from '../utils/tiktokExportTypes';
import {
  buildPayloadCaption,
  buildPayloadFilename,
  renderOutcomeTikTokCard,
  renderProfileTikTokCard,
  renderRanksTikTokCard,
  renderRoadmapTikTokCard,
  renderStructureTikTokCard,
} from '../utils/tiktokSectionRenderers';

interface TikTokCardModalProps {
  open: boolean;
  payload: TikTokExportPayload | null;
  onClose: () => void;
}

const MODAL_TITLES: Record<TikTokExportPayload['kind'], string> = {
  question: 'Unduh Soal & Pilihan 9:16 untuk TikTok',
  outcome: 'Unduh Respon & Dampak Keputusan 9:16',
  profile: 'Unduh Profil & Tanda Penghormatan 9:16',
  structure: 'Unduh Struktur & Dinamika Jabatan 9:16',
  roadmap: 'Unduh Peta Target Promosi 9:16',
  ranks: 'Unduh Hierarki Kepangkatan 9:16 (Tanpa Gaji)',
};

const MODAL_DESC: Record<TikTokExportPayload['kind'], string> = {
  question:
    'Seluruh judul kasus, soal, dan pilihan A–D otomatis dikemas di dalam area aman TikTok.',
  outcome:
    'Menampilkan keputusan yang diambil, hasil di lapangan, dampak 4 pilar, respon relasi, status promosi, dan penghargaan baru.',
  profile:
    'Menampilkan pangkat, jabatan, lokasi, 4 pilar, dan rak tanda kehormatan/piagam di dalam area aman TikTok.',
  structure:
    'Menampilkan atasan langsung, posisi Anda, teman sejawat, dan bawahan langsung di dalam area aman TikTok.',
  roadmap:
    'Menampilkan jenjang karier dari awal hingga puncak komando lengkap dengan posisi Anda saat ini.',
  ranks:
    'Menampilkan seluruh jenjang kepangkatan perwira beserta jabatan puncak tanpa nominal gaji.',
};

export function TikTokCardModal({ open, payload, onClose }: TikTokCardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showSafeGuide, setShowSafeGuide] = useState(true);
  const [includeProfileHeader, setIncludeProfileHeader] = useState(true);
  const [includeCommentCta, setIncludeCommentCta] = useState(true);
  const [includeFinanceOnProfile, setIncludeFinanceOnProfile] = useState(true);
  const [isRendering, setIsRendering] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  useEffect(() => {
    if (!open || !payload || !canvasRef.current) return;
    let cancelled = false;
    const canvas = canvasRef.current;
    setIsRendering(true);
    setDownloaded(false);

    const run = async () => {
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed with fallback fonts
        }
      }
      if (cancelled) return;

      if (payload.kind === 'question') {
        await renderTikTokCard(canvas, {
          ...payload,
          includeProfileHeader,
          includeCommentCta,
        });
      } else if (payload.kind === 'outcome') {
        await renderOutcomeTikTokCard(canvas, payload, includeFinanceOnProfile);
      } else if (payload.kind === 'profile') {
        await renderProfileTikTokCard(canvas, payload, includeFinanceOnProfile);
      } else if (payload.kind === 'structure') {
        await renderStructureTikTokCard(canvas, payload);
      } else if (payload.kind === 'roadmap') {
        await renderRoadmapTikTokCard(canvas, payload);
      } else {
        await renderRanksTikTokCard(canvas, payload);
      }
    };

    void run().finally(() => {
      if (!cancelled) setIsRendering(false);
    });

    return () => {
      cancelled = true;
    };
  }, [open, payload, includeProfileHeader, includeCommentCta, includeFinanceOnProfile]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !payload) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = buildPayloadFilename(payload);
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCopyCaption = async () => {
    const text = buildPayloadCaption(payload);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCaption(true);
      window.setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedCaption(true);
      window.setTimeout(() => setCopiedCaption(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tiktok-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 sm:p-5"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="w-full max-w-4xl rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 shrink-0">
          <div>
            <h2
              id="tiktok-modal-title"
              className="font-display text-xl font-semibold text-[#f5f6f2]"
            >
              {MODAL_TITLES[payload.kind]}
            </h2>
            <p className="text-xs text-[#98a299]">
              Format HD 1080×1920 px — posisi konten aman dari ikon kanan &amp; deskripsi bawah TikTok.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau TikTok"
            className="rounded-md p-1.5 text-[#98a299] hover:bg-white/10 hover:text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Left: Live 9:16 Preview */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] rounded-xl overflow-hidden border border-white/20 bg-[#0b0f0e] shadow-2xl">
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                aria-label={MODAL_TITLES[payload.kind]}
              />

              {/* Toggleable TikTok UI Safe-Zone Guide (Preview Only — NOT downloaded!) */}
              {showSafeGuide && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                >
                  {/* Top Bar Zone (145 / 1920 = 7.55%) */}
                  <div className="h-[7.55%] w-full bg-[#d64545]/15 border-b border-dashed border-[#f2bc7d]/70 flex items-end justify-center pb-1">
                    <span className="text-[9px] font-semibold tracking-wide text-[#f6e4b3]/90">
                      Mengikuti &nbsp;|&nbsp; Untuk Anda
                    </span>
                  </div>

                  {/* Middle Row with Right Icon Rail (200 / 1080 = 18.52%) */}
                  <div className="flex-1 flex justify-end">
                    <div className="w-[18.52%] h-full bg-[#d64545]/15 border-l border-dashed border-[#f2bc7d]/70 flex flex-col items-center justify-end gap-3.5 pb-4 text-white/80">
                      <div className="w-7 h-7 rounded-full border border-white/60 bg-black/50 flex items-center justify-center text-[8px] font-bold">
                        +
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <Heart className="w-5 h-5" />
                        <span className="text-[8px]">Like</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-[8px]">Komen</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <Bookmark className="w-5 h-5" />
                        <span className="text-[8px]">Simpan</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <Share2 className="w-5 h-5" />
                        <span className="text-[8px]">Bagikan</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Caption & Music Zone (320 / 1920 = 16.67%) */}
                  <div className="h-[16.67%] w-full bg-[#d64545]/15 border-t border-dashed border-[#f2bc7d]/70 p-2.5 flex flex-col justify-end gap-1 text-white/85">
                    <div className="text-[10px] font-bold">@akun.kamu</div>
                    <div className="text-[9px] leading-snug max-w-[78%] text-white/75">
                      Deskripsi postingan TikTok dan #hashtag tampil di area merah ini...
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] text-white/70 pt-0.5">
                      <Music2 className="w-3 h-3 shrink-0" />
                      <span>Suara asli - Jejak Bintang Empat</span>
                    </div>
                  </div>
                </div>
              )}

              {isRendering && (
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center text-xs font-medium text-[#f5e3b0]">
                  Menyiapkan gambar HD...
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowSafeGuide((v) => !v)}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-[#101513] text-xs font-medium text-[#cfd6d0] hover:border-[#c8a24b]/60 hover:text-white transition-colors"
            >
              {showSafeGuide ? (
                <EyeOff className="w-3.5 h-3.5 text-[#c8a24b]" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-[#c8a24b]" />
              )}
              <span>
                {showSafeGuide ? 'Sembunyikan Area Aman TikTok' : 'Tampilkan Area Aman TikTok'}
              </span>
            </button>
          </div>

          {/* Right: Controls & Download Actions */}
          <div className="md:col-span-6 space-y-4">
            <div className="rounded-md border border-white/10 bg-[#101513] p-4 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                Area Aman TikTok 9:16
              </div>
              <p className="text-xs text-[#b5bfb7] leading-relaxed">
                {MODAL_DESC[payload.kind]} Tidak tertimpa tombol Like, Komen, Simpan, Share di
                kanan maupun deskripsi &amp; audio di bagian bawah layar TikTok.
              </p>
              <p className="text-[11px] text-[#8e9890] leading-relaxed">
                Garis merah putus-putus di pratinjau hanya panduan dan tidak ikut tercetak di file
                PNG hasil unduhan.
              </p>
            </div>

            {(payload.kind === 'question' ||
              payload.kind === 'profile' ||
              payload.kind === 'outcome') && (
              <div className="rounded-md border border-white/10 bg-[#101513] p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                  Isi Gambar
                </div>

                {payload.kind === 'question' && (
                  <>
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#dde3de]">
                      <input
                        type="checkbox"
                        checked={includeProfileHeader}
                        onChange={(e) => setIncludeProfileHeader(e.target.checked)}
                        className="mt-0.5 accent-[#c8a24b]"
                      />
                      <span>Tampilkan info pangkat, jabatan, dan lokasi penugasan</span>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#dde3de]">
                      <input
                        type="checkbox"
                        checked={includeCommentCta}
                        onChange={(e) => setIncludeCommentCta(e.target.checked)}
                        className="mt-0.5 accent-[#c8a24b]"
                      />
                      <span>Tampilkan ajakan komentar (&ldquo;Kamu pilih A, B, C, atau D?&rdquo;)</span>
                    </label>
                  </>
                )}

                {(payload.kind === 'profile' || payload.kind === 'outcome') && (
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#dde3de]">
                    <input
                      type="checkbox"
                      checked={includeFinanceOnProfile}
                      onChange={(e) => setIncludeFinanceOnProfile(e.target.checked)}
                      className="mt-0.5 accent-[#c8a24b]"
                    />
                    <span>
                      {payload.kind === 'outcome'
                        ? 'Tampilkan perubahan gaji & saldo tabungan di kartu dampak'
                        : 'Tampilkan gaji & saldo tabungan di kartu profil'}
                    </span>
                  </label>
                )}
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                disabled={isRendering}
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#c8a24b] text-[#0e1211] text-sm font-semibold hover:bg-[#d8b45e] disabled:opacity-60 transition-colors"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Gambar 9:16 Berhasil Diunduh!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Unduh Gambar 9:16 (PNG HD)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyCaption}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-white/15 bg-[#1b221e] text-[#eceee9] text-xs font-semibold hover:border-[#c8a24b]/60 transition-colors"
              >
                {copiedCaption ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#7be0ab]" />
                    <span className="text-[#7be0ab]">Caption TikTok Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#c8a24b]" />
                    <span>Salin Caption &amp; Hashtag TikTok</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
