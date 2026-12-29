import type { MatraTNI, OpsiKeputusan } from '../types/game';
import { publicAsset } from './assetPath';

export const TIKTOK_WIDTH = 1080;
export const TIKTOK_HEIGHT = 1920;

// Official TikTok 9:16 Safe Zone boundaries (in 1080x1920 px)
// Reserves top navigation tabs, right action column (avatar/like/comment/bookmark/share/audio),
// and bottom caption/description + music ticker + nav bar.
export const TIKTOK_SAFE_ZONE = {
  left: 56,
  right: 880, // 200px clear on the right for Like/Comment/Bookmark/Share icons
  top: 145, // 145px clear on top for status bar & Search/tabs
  bottom: 1600, // 320px clear on bottom for caption/dots/nav (adds +140px lower reach!)
} as const;

export const SAFE_W = TIKTOK_SAFE_ZONE.right - TIKTOK_SAFE_ZONE.left; // 824px
export const SAFE_H = TIKTOK_SAFE_ZONE.bottom - TIKTOK_SAFE_ZONE.top; // 1455px

export interface TikTokCardData {
  matra: MatraTNI;
  turn: number;
  tahunDinas: string;
  kasusTahun: number;
  totalKasusTahun: number;
  pangkat: string;
  jabatan: string;
  lokasiVisual: string;
  judulAdegan: string;
  laporanSituasi: string;
  opsiKeputusan: Array<Pick<OpsiKeputusan, 'kode' | 'teks'>>;
  includeProfileHeader: boolean;
  includeCommentCta: boolean;
}

const LOGO_SRC = publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg');

let cachedLogo: HTMLImageElement | null = null;
let logoLoadAttempted = false;

async function loadLogoImage(): Promise<HTMLImageElement | null> {
  if (cachedLogo) return cachedLogo;
  if (logoLoadAttempted) return null;
  logoLoadAttempted = true;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      cachedLogo = img;
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = LOGO_SRC;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const lines: string[] = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx += 1) {
    const words = paragraphs[pIdx].split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Handle single ultra-long token safely
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
    if (pIdx < paragraphs.length - 1) {
      lines.push(''); // blank line between paragraphs
    }
  }

  return lines;
}

interface LayoutMetrics {
  scale: number;
  headerHeight: number;
  metaHeight: number;
  titleFont: number;
  titleLineH: number;
  titleLines: string[];
  storyFont: number;
  storyLineH: number;
  storyLines: string[];
  storyPadY: number;
  storyPadX: number;
  storyCardH: number;
  sectionLabelFont: number;
  sectionLabelH: number;
  optFont: number;
  optLineH: number;
  optCodeFont: number;
  optPadX: number;
  optPadY: number;
  optGap: number;
  optLinesList: string[][];
  optHeights: number[];
  ctaFont: number;
  ctaHeight: number;
  gapAfterHeader: number;
  gapAfterMeta: number;
  gapAfterTitle: number;
  gapAfterStory: number;
  gapAfterSectionLabel: number;
  gapBeforeCta: number;
  totalHeight: number;
}

function measureLayout(
  ctx: CanvasRenderingContext2D,
  data: TikTokCardData,
  scale: number,
): LayoutMetrics {
  const s = (n: number) => Math.round(n * scale);

  const headerHeight = s(88);
  const gapAfterHeader = s(24);

  const metaHeight = data.includeProfileHeader ? s(68) : s(0);
  const gapAfterMeta = data.includeProfileHeader ? s(22) : s(0);

  const titleFont = s(42);
  const titleLineH = s(50);
  ctx.font = `700 ${titleFont}px "Oswald", "Plus Jakarta Sans", sans-serif`;
  const titleLines = wrapText(ctx, data.judulAdegan.toUpperCase(), SAFE_W - s(8));
  const gapAfterTitle = s(22);

  const storyFont = s(25);
  const storyLineH = s(36);
  const storyPadX = s(28);
  const storyPadY = s(28);
  ctx.font = `400 ${storyFont}px "Plus Jakarta Sans", sans-serif`;
  const storyLines = wrapText(ctx, data.laporanSituasi, SAFE_W - storyPadX * 2);
  const storyInnerH = storyLines.reduce(
    (acc, line) => acc + (line === '' ? Math.round(storyLineH * 0.48) : storyLineH),
    0,
  );
  const storyCardH = storyInnerH + storyPadY * 2;
  const gapAfterStory = s(28);

  const sectionLabelFont = s(22);
  const sectionLabelH = s(30);
  const gapAfterSectionLabel = s(14);

  const optFont = s(22);
  const optLineH = s(31);
  const optCodeFont = s(26);
  const optPadX = s(22);
  const optPadY = s(20);
  const optGap = s(16);
  const codeColW = s(56);
  const optTextMaxW = SAFE_W - optPadX * 2 - codeColW;

  ctx.font = `500 ${optFont}px "Plus Jakarta Sans", sans-serif`;
  const optLinesList = data.opsiKeputusan.map((opsi) =>
    wrapText(ctx, opsi.teks, optTextMaxW),
  );
  const optHeights = optLinesList.map((lines) => {
    const h = lines.length * optLineH + optPadY * 2;
    return Math.max(s(78), h);
  });
  const optionsTotalH =
    optHeights.reduce((sum, h) => sum + h, 0) +
    Math.max(0, optHeights.length - 1) * optGap;

  const ctaFont = s(22);
  const gapBeforeCta = data.includeCommentCta ? s(26) : 0;
  const ctaHeight = data.includeCommentCta ? s(68) : 0;

  const totalHeight =
    headerHeight +
    gapAfterHeader +
    metaHeight +
    gapAfterMeta +
    titleLines.length * titleLineH +
    gapAfterTitle +
    storyCardH +
    gapAfterStory +
    sectionLabelH +
    gapAfterSectionLabel +
    optionsTotalH +
    gapBeforeCta +
    ctaHeight;

  return {
    scale,
    headerHeight,
    metaHeight,
    titleFont,
    titleLineH,
    titleLines,
    storyFont,
    storyLineH,
    storyLines,
    storyPadY,
    storyPadX,
    storyCardH,
    sectionLabelFont,
    sectionLabelH,
    optFont,
    optLineH,
    optCodeFont,
    optPadX,
    optPadY,
    optGap,
    optLinesList,
    optHeights,
    ctaFont,
    ctaHeight,
    gapAfterHeader,
    gapAfterMeta,
    gapAfterTitle,
    gapAfterStory,
    gapAfterSectionLabel,
    gapBeforeCta,
    totalHeight,
  };
}

function chooseBestLayout(
  ctx: CanvasRenderingContext2D,
  data: TikTokCardData,
): LayoutMetrics {
  const candidates = [1.12, 1.08, 1.04, 1.0, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72, 0.68, 0.64, 0.6];
  for (const scale of candidates) {
    const layout = measureLayout(ctx, data, scale);
    if (layout.totalHeight <= SAFE_H) {
      return layout;
    }
  }
  return measureLayout(ctx, data, 0.56);
}

export async function renderTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokCardData,
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading throws
    }
  }

  const logoImg = await loadLogoImage();

  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Full 9:16 Rich Dark Tactical Background
  const bgGrad = ctx.createLinearGradient(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);
  bgGrad.addColorStop(0, '#0b0f0e');
  bgGrad.addColorStop(0.45, '#111815');
  bgGrad.addColorStop(1, '#080b0a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);

  // Subtle brass ambient glow behind upper-left safe zone
  const glowTop = ctx.createRadialGradient(380, 320, 40, 380, 320, 700);
  glowTop.addColorStop(0, 'rgba(200, 162, 75, 0.14)');
  glowTop.addColorStop(0.6, 'rgba(200, 162, 75, 0.03)');
  glowTop.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glowTop;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);

  // Faint watermark emblem centered aesthetically in the background
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.07;
    const wmSize = 760;
    ctx.drawImage(
      logoImg,
      TIKTOK_SAFE_ZONE.left + (SAFE_W - wmSize) / 2,
      TIKTOK_SAFE_ZONE.top + (SAFE_H - wmSize) / 2,
      wmSize,
      wmSize,
    );
    ctx.restore();
  }

  // Subtle vertical tactical grid lines across full 9:16 backdrop
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < TIKTOK_WIDTH; gx += 90) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, TIKTOK_HEIGHT);
    ctx.stroke();
  }
  for (let gy = 0; gy < TIKTOK_HEIGHT; gy += 90) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(TIKTOK_WIDTH, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Thin framing brass accent lines at top & bottom borders (decorative only)
  const topLineGrad = ctx.createLinearGradient(0, 0, TIKTOK_WIDTH, 0);
  topLineGrad.addColorStop(0, 'rgba(200, 162, 75, 0.0)');
  topLineGrad.addColorStop(0.5, 'rgba(200, 162, 75, 0.55)');
  topLineGrad.addColorStop(1, 'rgba(200, 162, 75, 0.0)');
  ctx.fillStyle = topLineGrad;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, 6);
  ctx.fillRect(0, TIKTOK_HEIGHT - 6, TIKTOK_WIDTH, 6);

  // 2. Measure content strictly inside expanded TikTok Safe Zone (824 x 1455)
  const m = chooseBestLayout(ctx, data);
  const s = (n: number) => Math.round(n * m.scale);

  // Use vertical space generously so the card extends lower and leaves minimal dead space
  const freeY = Math.max(0, SAFE_H - m.totalHeight);
  let y = TIKTOK_SAFE_ZONE.top + Math.round(freeY * 0.45);
  const x = TIKTOK_SAFE_ZONE.left;

  // 3. Brand Header Row (Logo + Komando TNI-Polri + Matra & Babak)
  const logoSize = s(74);
  if (logoImg) {
    ctx.save();
    drawRoundedRect(ctx, x, y + (m.headerHeight - logoSize) / 2, logoSize, logoSize, s(14));
    ctx.fillStyle = '#0e1417';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(logoImg, x, y + (m.headerHeight - logoSize) / 2, logoSize, logoSize);
    ctx.restore();

    drawRoundedRect(ctx, x, y + (m.headerHeight - logoSize) / 2, logoSize, logoSize, s(14));
    ctx.strokeStyle = 'rgba(200, 162, 75, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const brandX = logoImg ? x + logoSize + s(18) : x;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#f5f6f2';
  ctx.font = `700 ${s(30)}px "Oswald", "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('JEJAK BINTANG EMPAT', brandX, y + s(10));

  ctx.fillStyle = '#c8a24b';
  ctx.font = `600 ${s(17)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(
    `${data.matra}  ·  Tahun ${data.tahunDinas}  ·  Babak ${data.turn}`,
    brandX,
    y + s(48),
  );

  // Subtle brass divider under header
  const headerBottomY = y + m.headerHeight;
  ctx.fillStyle = 'rgba(200, 162, 75, 0.35)';
  ctx.fillRect(x, headerBottomY - 2, SAFE_W, 2);
  y = headerBottomY + m.gapAfterHeader;

  // 4. Optional Officer Metadata Bar
  if (data.includeProfileHeader) {
    drawRoundedRect(ctx, x, y, SAFE_W, m.metaHeight, s(10));
    ctx.fillStyle = 'rgba(21, 27, 24, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#e4c26f';
    ctx.font = `600 ${s(18)}px "Plus Jakarta Sans", sans-serif`;
    const rankLine = `${data.pangkat} · Kasus ${data.kasusTahun}/${data.totalKasusTahun}`;
    ctx.fillText(rankLine, x + s(18), y + s(12));

    ctx.fillStyle = '#b4beb6';
    ctx.font = `400 ${s(16)}px "Plus Jakarta Sans", sans-serif`;
    const locText = `${data.jabatan} — ${data.lokasiVisual}`;
    const trimmedLoc =
      ctx.measureText(locText).width > SAFE_W - s(36)
        ? `${locText.slice(0, Math.floor((locText.length * (SAFE_W - s(56))) / ctx.measureText(locText).width))}…`
        : locText;
    ctx.fillText(trimmedLoc, x + s(18), y + s(38));

    y += m.metaHeight + m.gapAfterMeta;
  }

  // 5. Case Title (Oswald bold uppercase)
  ctx.fillStyle = '#f5f6f2';
  ctx.font = `700 ${m.titleFont}px "Oswald", "Plus Jakarta Sans", sans-serif`;
  for (const line of m.titleLines) {
    ctx.fillText(line, x, y);
    y += m.titleLineH;
  }
  y += m.gapAfterTitle;

  // 6. Situation / Soal Card
  drawRoundedRect(ctx, x, y, SAFE_W, m.storyCardH, s(14));
  ctx.fillStyle = 'rgba(21, 27, 24, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Left gold accent bar inside story card
  drawRoundedRect(ctx, x, y, s(7), m.storyCardH, s(4));
  ctx.fillStyle = '#c8a24b';
  ctx.fill();

  let sy = y + m.storyPadY;
  ctx.fillStyle = '#e5ebe6';
  ctx.font = `400 ${m.storyFont}px "Plus Jakarta Sans", sans-serif`;
  for (const line of m.storyLines) {
    if (line === '') {
      sy += Math.round(m.storyLineH * 0.48);
    } else {
      ctx.fillText(line, x + m.storyPadX, sy);
      sy += m.storyLineH;
    }
  }
  y += m.storyCardH + m.gapAfterStory;

  // 7. Choices Header Label
  ctx.fillStyle = '#c8a24b';
  ctx.font = `700 ${m.sectionLabelFont}px "Oswald", "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('PUTUSAN KOMANDO — PILIH A, B, C, ATAU D', x, y);
  y += m.sectionLabelH + m.gapAfterSectionLabel;

  // 8. Multiple-Choice Options A–D (zero risiko_perkiraan spoiler!)
  for (let i = 0; i < data.opsiKeputusan.length; i += 1) {
    const opsi = data.opsiKeputusan[i];
    const lines = m.optLinesList[i];
    const cardH = m.optHeights[i];

    drawRoundedRect(ctx, x, y, SAFE_W, cardH, s(12));
    ctx.fillStyle = 'rgba(16, 21, 19, 0.96)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Option Letter Badge
    const badgeSize = s(40);
    const badgeX = x + m.optPadX;
    const badgeY = y + (cardH - badgeSize) / 2;
    drawRoundedRect(ctx, badgeX, badgeY, badgeSize, badgeSize, s(8));
    ctx.fillStyle = 'rgba(200, 162, 75, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 162, 75, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#f5e3b0';
    ctx.font = `700 ${m.optCodeFont}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(opsi.kode, badgeX + badgeSize / 2, badgeY + badgeSize / 2 + 1);

    // Option Text
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f1f4f0';
    ctx.font = `500 ${m.optFont}px "Plus Jakarta Sans", sans-serif`;
    const textTotalH = lines.length * m.optLineH;
    let oy = y + Math.round((cardH - textTotalH) / 2);
    const textX = badgeX + badgeSize + s(16);
    for (const line of lines) {
      ctx.fillText(line, textX, oy);
      oy += m.optLineH;
    }

    y += cardH + m.optGap;
  }

  // 9. Optional Comment Call-to-Action inside safe zone
  if (data.includeCommentCta) {
    y = y - m.optGap + m.gapBeforeCta;
    drawRoundedRect(ctx, x, y, SAFE_W, m.ctaHeight, s(12));
    ctx.fillStyle = 'rgba(200, 162, 75, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 162, 75, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#f6e4b3';
    ctx.font = `700 ${m.ctaFont}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      'Kamu pilih A, B, C, atau D? Tulis alasanmu di komentar!',
      x + SAFE_W / 2,
      y + m.ctaHeight / 2 + 1,
    );
  }
}

export function buildTikTokCaption(data: TikTokCardData): string {
  const matraTag = data.matra.replace(/\s+/g, '');
  const choices = data.opsiKeputusan
    .map((o) => `${o.kode}. ${o.teks}`)
    .join('\n');
  return [
    `[${data.matra} · Tahun ${data.tahunDinas} · Babak ${data.turn}]`,
    data.judulAdegan,
    '',
    data.laporanSituasi,
    '',
    'Pilihan Komando:',
    choices,
    '',
    'Kalau kamu jadi perwira ini, pilih A, B, C, atau D? Tulis di komentar!',
    `#JejakBintangEmpat #${matraTag} #TNI #Polri #SimulasiKarier #DilemaPemimpin`,
  ].join('\n');
}

export function buildTikTokFilename(data: TikTokCardData): string {
  const matraSlug = data.matra.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const titleSlug = data.judulAdegan
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  return `komando-${matraSlug}-babak-${data.turn}-${titleSlug || 'soal'}-tiktok-9x16.png`;
}
