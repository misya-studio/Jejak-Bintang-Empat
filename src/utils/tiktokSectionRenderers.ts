import { resolveRankCode } from '../components/RankInsignia';
import { formatRupiah } from '../data/finance';
import { publicAsset } from './assetPath';
import {
  SAFE_H,
  SAFE_W,
  TIKTOK_HEIGHT,
  TIKTOK_SAFE_ZONE,
  TIKTOK_WIDTH,
} from './tiktokCardRenderer';
import type {
  TikTokExportPayload,
  TikTokOutcomeData,
  TikTokProfileData,
  TikTokRanksData,
  TikTokRoadmapData,
  TikTokStructureData,
} from './tiktokExportTypes';

const LOGO_SRC = publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg');
let cachedLogo: HTMLImageElement | null = null;
let logoAttempted = false;

async function getLogo(): Promise<HTMLImageElement | null> {
  if (cachedLogo) return cachedLogo;
  if (logoAttempted) return null;
  logoAttempted = true;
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

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 3 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out.trim()}…`;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (let i = 0; i < words.length; i += 1) {
    const w = words[i];
    const next = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(next).width <= maxWidth) {
      cur = next;
    } else {
      if (cur) lines.push(cur);
      if (lines.length === maxLines - 1) {
        const rest = words.slice(i).join(' ');
        lines.push(truncateText(ctx, rest, maxWidth));
        return lines;
      }
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, maxLines);
}

function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
) {
  const bg = ctx.createLinearGradient(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);
  bg.addColorStop(0, '#0b0f0e');
  bg.addColorStop(0.45, '#111815');
  bg.addColorStop(1, '#080b0a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);

  const glow = ctx.createRadialGradient(380, 320, 40, 380, 320, 720);
  glow.addColorStop(0, 'rgba(200, 162, 75, 0.14)');
  glow.addColorStop(0.6, 'rgba(200, 162, 75, 0.03)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, TIKTOK_HEIGHT);

  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.06;
    const wm = 760;
    ctx.drawImage(
      logoImg,
      TIKTOK_SAFE_ZONE.left + (SAFE_W - wm) / 2,
      TIKTOK_SAFE_ZONE.top + (SAFE_H - wm) / 2,
      wm,
      wm,
    );
    ctx.restore();
  }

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

  const bar = ctx.createLinearGradient(0, 0, TIKTOK_WIDTH, 0);
  bar.addColorStop(0, 'rgba(200, 162, 75, 0)');
  bar.addColorStop(0.5, 'rgba(200, 162, 75, 0.55)');
  bar.addColorStop(1, 'rgba(200, 162, 75, 0)');
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, TIKTOK_WIDTH, 6);
  ctx.fillRect(0, TIKTOK_HEIGHT - 6, TIKTOK_WIDTH, 6);
}

function drawHeader(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  x: number,
  y: number,
  heading: string,
  subheading: string,
): number {
  const logoSize = 74;
  if (logoImg) {
    ctx.save();
    roundRect(ctx, x, y, logoSize, logoSize, 13);
    ctx.fillStyle = '#0e1417';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(logoImg, x, y, logoSize, logoSize);
    ctx.restore();
    roundRect(ctx, x, y, logoSize, logoSize, 13);
    ctx.strokeStyle = 'rgba(200, 162, 75, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const tx = logoImg ? x + logoSize + 18 : x;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#f5f6f2';
  ctx.font = '700 31px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(truncateText(ctx, heading.toUpperCase(), SAFE_W - (tx - x)), tx, y + 7);

  ctx.fillStyle = '#c8a24b';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(truncateText(ctx, subheading, SAFE_W - (tx - x)), tx, y + 45);

  const bottomY = y + logoSize + 16;
  ctx.fillStyle = 'rgba(200, 162, 75, 0.35)';
  ctx.fillRect(x, bottomY, SAFE_W, 2);
  return bottomY + 22;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawMiniRankBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pangkat: string,
  matra: string,
) {
  const code = resolveRankCode(pangkat);
  const isPolri = matra === 'Polri';
  const isAL = matra === 'TNI AL';
  const isAU = matra === 'TNI AU';

  const bgColor = isPolri
    ? '#2b241d'
    : isAL
      ? '#102030'
      : isAU
        ? '#152432'
        : '#1e2c1f';
  const isPati = ['jenderal', 'letjen', 'mayjen', 'brigjen', 'ri1'].includes(code);
  const borderColor = isPati ? '#e4c26f' : 'rgba(200, 162, 75, 0.6)';

  roundRect(ctx, x, y, w, h, 8);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = isPati ? 2 : 1.5;
  ctx.stroke();

  // Top red bar for Pati
  if (isPati) {
    roundRect(ctx, x + 2, y + 2, w - 4, 6, 3);
    ctx.fillStyle = '#c83c3c';
    ctx.fill();
  }

  ctx.fillStyle = '#f5d477';
  const cx = x + w / 2;
  const cy = y + h / 2 + (isPati ? 2 : 0);

  if (code === 'jenderal' || code === 'letjen' || code === 'mayjen' || code === 'brigjen') {
    const count = code === 'jenderal' ? 4 : code === 'letjen' ? 3 : code === 'mayjen' ? 2 : 1;
    const r = count >= 4 ? h * 0.14 : count === 3 ? h * 0.15 : h * 0.18;
    if (count === 1) {
      drawStar(ctx, cx, cy, r, r * 0.45);
    } else if (count === 2) {
      drawStar(ctx, cx, cy - r * 1.15, r, r * 0.45);
      drawStar(ctx, cx, cy + r * 1.15, r, r * 0.45);
    } else if (count === 3) {
      drawStar(ctx, cx, cy - r * 1.75, r * 0.9, r * 0.4);
      drawStar(ctx, cx, cy, r * 0.9, r * 0.4);
      drawStar(ctx, cx, cy + r * 1.75, r * 0.9, r * 0.4);
    } else {
      const dx = w * 0.2;
      const dy = h * 0.16;
      drawStar(ctx, cx - dx, cy - dy, r * 0.9, r * 0.4);
      drawStar(ctx, cx + dx, cy - dy, r * 0.9, r * 0.4);
      drawStar(ctx, cx - dx, cy + dy, r * 0.9, r * 0.4);
      drawStar(ctx, cx + dx, cy + dy, r * 0.9, r * 0.4);
    }
    return;
  }

  if (code === 'kolonel' || code === 'letkol' || code === 'mayor') {
    const count = code === 'kolonel' ? 3 : code === 'letkol' ? 2 : 1;
    const spacing = Math.min(13, h / (count + 1.5));
    const startY = cy - ((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i += 1) {
      drawStar(ctx, cx, startY + i * spacing, h * 0.11, h * 0.055);
    }
    return;
  }

  if (code === 'kapten' || code === 'lettu' || code === 'letda') {
    const count = code === 'kapten' ? 3 : code === 'lettu' ? 2 : 1;
    const barW = w * 0.58;
    const barH = Math.max(4, h * 0.1);
    const gap = Math.max(3, h * 0.08);
    const totalH = count * barH + (count - 1) * gap;
    let by = cy - totalH / 2;
    for (let i = 0; i < count; i += 1) {
      roundRect(ctx, cx - barW / 2, by, barW, barH, 2);
      ctx.fill();
      by += barH + gap;
    }
    return;
  }

  // Chevrons for Taruna / Bintara
  const chevCount =
    code === 'sermatutar' || code === 'serma'
      ? 3
      : code === 'sertar' || code === 'sertu'
        ? 2
        : 1;
  ctx.strokeStyle = '#f5d477';
  ctx.lineWidth = Math.max(2, h * 0.065);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const cw = w * 0.46;
  const ch = h * 0.12;
  const gap = Math.max(5, h * 0.14);
  const startY = cy - ((chevCount - 1) * gap) / 2;
  for (let i = 0; i < chevCount; i += 1) {
    const py = startY + i * gap;
    ctx.beginPath();
    ctx.moveTo(cx - cw / 2, py + ch / 2);
    ctx.lineTo(cx, py - ch / 2);
    ctx.lineTo(cx + cw / 2, py + ch / 2);
    ctx.stroke();
  }
}

function drawHonorRibbon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  colors: string[],
  hasStar?: boolean,
) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 3);
  ctx.clip();
  const list = colors.length > 0 ? colors : ['#c8a24b'];
  const sw = w / list.length;
  for (let i = 0; i < list.length; i += 1) {
    ctx.fillStyle = list[i];
    ctx.fillRect(x + i * sw, y, sw + 0.5, h);
  }
  ctx.restore();

  roundRect(ctx, x, y, w, h, 3);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  if (hasStar) {
    ctx.fillStyle = '#f8e39a';
    drawStar(ctx, x + w / 2, y + h / 2, 4.2, 1.9);
  }
}

function drawSectionFooter(ctx: CanvasRenderingContext2D, x: number, y: number, text: string) {
  roundRect(ctx, x, y, SAFE_W, 56, 12);
  ctx.fillStyle = 'rgba(200, 162, 75, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f6e4b3';
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(truncateText(ctx, text, SAFE_W - 28), x + SAFE_W / 2, y + 29);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
}

export async function renderProfileTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokProfileData,
  includeFinance = true,
) {
  const logoImg = await getLogo();
  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawBackdrop(ctx, logoImg);
  const x = TIKTOK_SAFE_ZONE.left;
  let y = drawHeader(
    ctx,
    logoImg,
    x,
    TIKTOK_SAFE_ZONE.top,
    'Profil & Pencapaian Perwira',
    `${data.matra}  ·  Tahun ${data.tahunDinas}  ·  Kasus ${data.kasusTahun}/${data.totalKasusTahun}`,
  );

  // Main Rank & Name Card
  roundRect(ctx, x, y, SAFE_W, 198, 14);
  ctx.fillStyle = 'rgba(21, 27, 24, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawMiniRankBadge(ctx, x + 22, y + 23, 84, 152, data.profil.pangkat, data.matra);

  const infoX = x + 124;
  const infoW = SAFE_W - 146;
  ctx.fillStyle = '#e4c26f';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  const badgeLine = `${data.matra} · ${data.profil.pangkat}${
    data.profil.promosi_terhambat ? ' · Promosi Terhambat' : ''
  }`;
  ctx.fillText(truncateText(ctx, badgeLine, infoW), infoX, y + 26);

  ctx.fillStyle = '#f5f6f2';
  ctx.font = '700 42px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(truncateText(ctx, data.profil.nama, infoW), infoX, y + 56);

  roundRect(ctx, infoX, y + 116, infoW, 58, 9);
  ctx.fillStyle = '#101513';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#8e9890';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Posisi / Jabatan Saat Ini', infoX + 14, y + 124);
  ctx.fillStyle = '#f3f4ef';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(truncateText(ctx, data.profil.jabatan, infoW - 28), infoX + 14, y + 146);

  y += 218;

  // Assignment Metadata 2x2 Grid
  const cellW = (SAFE_W - 14) / 2;
  const cellH = 84;
  const usia = data.profil.usia ?? 22;
  const batas = data.profil.batas_pensiun ?? 58;
  const metaItems = [
    { label: 'Lokasi Penugasan', val: data.profil.lokasi_kerja },
    {
      label: 'Usia / Batas Pensiun',
      val: `${usia} / ${batas} thn (Sisa ${Math.max(0, batas - usia)} thn)`,
    },
    {
      label: data.matra === 'Polri' ? 'Fungsi Teknis' : 'Korps / Kecabangan',
      val: data.profil.kecabangan,
    },
    { label: 'Target Promosi Berikutnya', val: data.targetPromosiLabel },
  ];
  metaItems.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = x + col * (cellW + 14);
    const cy = y + row * (cellH + 14);
    roundRect(ctx, cx, cy, cellW, cellH, 10);
    ctx.fillStyle = 'rgba(21, 27, 24, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#8e9890';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, cx + 16, cy + 16);
    ctx.fillStyle = idx === 3 ? '#e4c26f' : '#eceee9';
    ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, item.val, cellW - 32), cx + 16, cy + 42);
  });

  y += cellH * 2 + 34;

  // Optional Salary & Savings row
  if (includeFinance) {
    roundRect(ctx, x, y, SAFE_W, 84, 10);
    ctx.fillStyle = 'rgba(16, 21, 19, 0.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#8e9890';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Gaji & Tunjangan Bulanan', x + 18, y + 16);
    ctx.fillStyle = '#f3f4ef';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${formatRupiah(data.gajiBulanan)}/bln`, x + 18, y + 41);

    ctx.fillStyle = '#8e9890';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Saldo Tabungan (${data.savingsStatusLabel})`, x + SAFE_W / 2 + 12, y + 16);
    ctx.fillStyle = data.saldoTabungan < 0 ? '#f29b9b' : '#f5e3b0';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(formatRupiah(data.saldoTabungan), x + SAFE_W / 2 + 12, y + 41);

    y += 102;
  }

  // 4 Indicators + Koalisi/Relasi Card
  roundRect(ctx, x, y, SAFE_W, 152, 12);
  ctx.fillStyle = 'rgba(21, 27, 24, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#c8a24b';
  ctx.font = '700 17px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('EMPAT PILAR & DUKUNGAN KOMANDO', x + 20, y + 16);

  const pillars = [
    { label: 'INT', val: data.statistik.integritas },
    { label: 'LOY', val: data.statistik.loyalitas_pasukan },
    { label: 'TAK', val: data.statistik.kemampuan_taktis },
    { label: 'POL', val: data.statistik.dukungan_politik },
  ];
  const pW = (SAFE_W - 40 - 30) / 4;
  pillars.forEach((p, idx) => {
    const px = x + 20 + idx * (pW + 10);
    const py = y + 46;
    roundRect(ctx, px, py, pW, 60, 9);
    ctx.fillStyle = '#101513';
    ctx.fill();
    ctx.fillStyle = '#98a299';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(p.label, px + 14, py + 19);
    ctx.fillStyle = p.val >= 75 ? '#7be0ab' : p.val < 30 ? '#f29b9b' : '#f5e3b0';
    ctx.font = '700 25px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${p.val}`, px + pW - 14, py + 15);
    ctx.textAlign = 'left';
  });

  ctx.fillStyle = '#cfd6d0';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  const relSummary = `Koalisi Politik: ${data.koalisiSkor}/100  ·  Atasan: ${data.relasi.atasan}  ·  Publik: ${data.statusMasyarakat}`;
  ctx.fillText(truncateText(ctx, relSummary, SAFE_W - 40), x + 20, y + 118);

  y += 172;

  // Tanda Kehormatan, Satyalancana & Piagam Rack
  const maxFooterSpace = 76;
  const honorsBoxH = Math.max(220, TIKTOK_SAFE_ZONE.bottom - y - maxFooterSpace);
  roundRect(ctx, x, y, SAFE_W, honorsBoxH, 12);
  ctx.fillStyle = 'rgba(21, 27, 24, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f5e3b0';
  ctx.font = '700 20px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `TANDA KEHORMATAN & PIAGAM (${data.earnedHonors.length}/${data.totalHonorsCatalog} DIRAIH)`,
    x + 20,
    y + 18,
  );

  if (data.earnedHonors.length === 0) {
    ctx.fillStyle = '#98a299';
    ctx.font = '400 19px "Plus Jakarta Sans", sans-serif';
    const lines = wrapLines(
      ctx,
      'Belum ada tanda kehormatan atau piagam dinas. Laksanakan tugas operasi, pengabdian kemanusiaan, dan jaga integritas untuk membukanya.',
      SAFE_W - 40,
      4,
    );
    lines.forEach((line, i) => {
      ctx.fillText(line, x + 20, y + 66 + i * 30);
    });
  } else {
    const shown = data.earnedHonors.slice(0, 14);
    const cols = 2;
    const hGap = 12;
    const itemW = (SAFE_W - 40 - hGap) / cols;
    const itemH = 54;
    const maxRows = Math.floor((honorsBoxH - 68) / (itemH + 10));
    const displayList = shown.slice(0, Math.max(2, maxRows * cols));

    displayList.forEach((honor, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const hx = x + 20 + col * (itemW + hGap);
      const hy = y + 58 + row * (itemH + 10);
      roundRect(ctx, hx, hy, itemW, itemH, 9);
      ctx.fillStyle = '#101513';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      drawHonorRibbon(ctx, hx + 12, hy + 14, 48, 26, honor.pitaWarna, honor.bintangPita);
      ctx.fillStyle = '#f3f4ef';
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(truncateText(ctx, honor.singkat, itemW - 80), hx + 70, hy + 11);
      ctx.fillStyle = '#c8a24b';
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.fillText(honor.tahunDinas, hx + 70, hy + 31);
    });

    if (data.earnedHonors.length > displayList.length) {
      ctx.fillStyle = '#c8a24b';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(
        `+${data.earnedHonors.length - displayList.length} tanda jasa lainnya tercatat di arsip dinas`,
        x + 20,
        y + honorsBoxH - 28,
      );
    }
  }

  drawSectionFooter(
    ctx,
    x,
    TIKTOK_SAFE_ZONE.bottom - 58,
    `Simulasi Komando ${data.matra} — Bagaimana perjalanan kariermu?`,
  );
}

export async function renderStructureTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokStructureData,
) {
  const logoImg = await getLogo();
  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawBackdrop(ctx, logoImg);
  const x = TIKTOK_SAFE_ZONE.left;
  let y = drawHeader(
    ctx,
    logoImg,
    x,
    TIKTOK_SAFE_ZONE.top,
    'Struktur & Dinamika Jabatan',
    `${data.structure.kesatuan} · ${data.profil.lokasi_kerja}`,
  );

  ctx.fillStyle = '#a6b0a8';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    truncateText(ctx, `Kendali Personel: ${data.structure.kendali_personel}`, SAFE_W),
    x,
    y,
  );
  y += 32;

  const drawNodeCard = (
    nx: number,
    ny: number,
    nw: number,
    nh: number,
    accent: string,
    labelTop: string,
    name: string,
    jabatan: string,
    pangkat: string,
    highlight = false,
  ) => {
    roundRect(ctx, nx, ny, nw, nh, 12);
    ctx.fillStyle = highlight ? 'rgba(28, 37, 29, 0.96)' : 'rgba(16, 21, 19, 0.95)';
    ctx.fill();
    ctx.strokeStyle = highlight ? '#c8a24b' : 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = highlight ? 2.5 : 1.5;
    ctx.stroke();

    const badgeW = 54;
    const badgeH = Math.min(nh - 28, 96);
    drawMiniRankBadge(ctx, nx + 14, ny + (nh - badgeH) / 2, badgeW, badgeH, pangkat, data.matra);

    const tx = nx + 14 + badgeW + 16;
    const tw = nw - (tx - nx) - 14;
    ctx.fillStyle = accent;
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, labelTop, tw), tx, ny + 18);

    ctx.fillStyle = '#f5f6f2';
    ctx.font = highlight
      ? '700 25px "Oswald", "Plus Jakarta Sans", sans-serif'
      : '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, name, tw), tx, ny + (highlight ? 44 : 42));

    ctx.fillStyle = '#cfd6d0';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    const jLines = wrapLines(ctx, jabatan, tw, 3);
    jLines.forEach((jl, idx) => {
      ctx.fillText(jl, tx, ny + (highlight ? 80 : 72) + idx * 21);
    });
  };

  // Tier 1: Atasan Langsung
  ctx.fillStyle = '#d4b05c';
  ctx.font = '700 19px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`ATASAN LANGSUNG  ·  KESUKAAN ${data.relasi.atasan}/100`, x, y);
  y += 32;

  const atasan = data.structure.atasan_langsung.slice(0, 2);
  const halfW = (SAFE_W - 14) / 2;
  const nodeH = 166;
  atasan.forEach((n, idx) => {
    const nx = atasan.length === 1 ? x + (SAFE_W - halfW) / 2 : x + idx * (halfW + 14);
    drawNodeCard(
      nx,
      y,
      halfW,
      nodeH,
      '#d4b05c',
      `${n.pangkat} · ${n.hubungan}`,
      n.nama,
      n.jabatan,
      n.pangkat,
    );
  });
  y += nodeH + 22;

  // Connector down
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + SAFE_W / 2, y - 14);
  ctx.lineTo(x + SAFE_W / 2, y + 30);
  ctx.stroke();
  y += 40;

  // Tier 2: Posisi Anda (Center Hero)
  ctx.fillStyle = '#e4c26f';
  ctx.font = '700 19px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('POSISI ANDA SAAT INI', x, y);
  y += 32;

  drawNodeCard(
    x,
    y,
    SAFE_W,
    180,
    '#e4c26f',
    `${data.matra} · ${data.profil.pangkat} · Usia ${data.profil.usia ?? 22}/${data.profil.batas_pensiun ?? 58} thn`,
    data.profil.nama,
    data.profil.jabatan,
    data.profil.pangkat,
    true,
  );
  y += 208;

  // Tier 2B: Teman Sejawat (Saingan / Sekutu)
  ctx.fillStyle = '#c8a24b';
  ctx.font = '700 19px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`TEMAN SEJAWAT  ·  KESUKAAN ${data.relasi.sejawat}/100`, x, y);
  y += 32;

  const peers = data.structure.teman_sejawat.slice(0, 2);
  peers.forEach((n, idx) => {
    const tone =
      n.status_relasi === 'Saingan Ketat'
        ? '#f29b9b'
        : n.status_relasi === 'Waspada'
          ? '#f2bc7d'
          : n.status_relasi === 'Sekutu'
            ? '#7be0ab'
            : '#b7c2b9';
    drawNodeCard(
      x + idx * (halfW + 14),
      y,
      halfW,
      nodeH,
      tone,
      `${n.pangkat} · ${n.status_relasi ?? n.hubungan}`,
      n.nama,
      n.jabatan,
      n.pangkat,
    );
  });
  y += nodeH + 22;

  // Connector down to subordinates
  ctx.strokeStyle = 'rgba(123, 224, 171, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + SAFE_W / 2, y - 14);
  ctx.lineTo(x + SAFE_W / 2, y + 30);
  ctx.stroke();
  y += 40;

  // Tier 3: Bawahan Langsung
  ctx.fillStyle = '#7be0ab';
  ctx.font = '700 19px "Oswald", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`BAWAHAN LANGSUNG  ·  KESUKAAN ${data.relasi.bawahan}/100`, x, y);
  y += 32;

  const subs = data.structure.bawahan_langsung.slice(0, 4);
  const availSubH = Math.max(240, TIKTOK_SAFE_ZONE.bottom - 76 - y);
  const subH = Math.min(182, Math.floor((availSubH - 16) / 2));
  const subCols = 2;
  subs.forEach((n, idx) => {
    const col = idx % subCols;
    const row = Math.floor(idx / subCols);
    const sx = x + col * (halfW + 14);
    const sy = y + row * (subH + 16);
    if (sy + subH > TIKTOK_SAFE_ZONE.bottom - 66) return;
    drawNodeCard(
      sx,
      sy,
      halfW,
      subH,
      '#7be0ab',
      `${n.pangkat} · ${n.hubungan}`,
      n.nama,
      n.jabatan,
      n.pangkat,
    );
  });

  drawSectionFooter(
    ctx,
    x,
    TIKTOK_SAFE_ZONE.bottom - 58,
    `Peta Rantai Komando ${data.matra} — Siapa sekutu & rivalmu?`,
  );
}

export async function renderRoadmapTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokRoadmapData,
) {
  const logoImg = await getLogo();
  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawBackdrop(ctx, logoImg);
  const x = TIKTOK_SAFE_ZONE.left;
  let y = drawHeader(
    ctx,
    logoImg,
    x,
    TIKTOK_SAFE_ZONE.top,
    'Peta Target Promosi',
    `${data.matra}  ·  ${data.jalurLabel}`,
  );

  // Current summary bar
  roundRect(ctx, x, y, SAFE_W, 80, 11);
  ctx.fillStyle = 'rgba(21, 27, 24, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#e4c26f';
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    truncateText(
      ctx,
      `${data.profil.nama} · ${data.profil.pangkat} (Target Puncak: ${data.jabatanPuncak})`,
      SAFE_W - 32,
    ),
    x + 16,
    y + 16,
  );
  ctx.fillStyle = data.allMetForNext ? '#7be0ab' : '#cfd6d0';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    truncateText(
      ctx,
      data.allMetForNext
        ? 'Status evaluasi: Memenuhi syarat naik ke jenjang berikutnya'
        : `Posisi kini: ${data.profil.jabatan}`,
      SAFE_W - 32,
    ),
    x + 16,
    y + 44,
  );
  y += 98;

  // Vertical ladder of all visible steps filling expanded safe zone cleanly
  const availH = TIKTOK_SAFE_ZONE.bottom - 72 - y;
  const count = Math.max(1, data.steps.length);
  const gap = count > 11 ? 7 : 10;
  const rowH = Math.min(98, Math.floor((availH - gap * (count - 1)) / count));

  data.steps.forEach((step) => {
    const isCurrent = step.status === 'current';
    const isNext = step.status === 'next';
    const isPast = step.status === 'past';

    roundRect(ctx, x, y, SAFE_W, rowH, 9);
    ctx.fillStyle = isCurrent
      ? 'rgba(34, 43, 30, 0.96)'
      : isNext
        ? 'rgba(19, 34, 26, 0.96)'
        : isPast
          ? 'rgba(16, 21, 19, 0.8)'
          : 'rgba(14, 18, 17, 0.92)';
    ctx.fill();
    ctx.strokeStyle = isCurrent
      ? '#c8a24b'
      : isNext
        ? 'rgba(123, 224, 171, 0.65)'
        : 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = isCurrent || isNext ? 2 : 1;
    ctx.stroke();

    const badgeH = Math.max(40, rowH - 18);
    drawMiniRankBadge(ctx, x + 12, y + (rowH - badgeH) / 2, 38, badgeH, step.pangkat, data.matra);

    const tx = x + 64;
    const statusText = isCurrent
      ? 'SAAT INI'
      : isNext
        ? 'TARGET'
        : isPast
          ? 'LEWAT'
          : step.usiaLabel;
    const statusColor = isCurrent
      ? '#e4c26f'
      : isNext
        ? '#7be0ab'
        : isPast
          ? '#9eb5a8'
          : '#8e9890';

    const titleText = step.posisiLabel ? `${step.pangkat} — ${step.posisiLabel}` : step.pangkat;
    ctx.fillStyle = isPast ? '#b7c2b9' : '#f5f6f2';
    ctx.font = `700 ${rowH >= 72 ? 18 : 16}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(truncateText(ctx, titleText, SAFE_W - 190), tx, y + (rowH >= 72 ? 13 : 9));

    ctx.textAlign = 'right';
    ctx.fillStyle = statusColor;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(statusText, x + SAFE_W - 14, y + (rowH >= 72 ? 16 : 11));
    ctx.textAlign = 'left';

    ctx.fillStyle = '#aeb8b0';
    ctx.font = `500 ${rowH >= 72 ? 14 : 13}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(
      truncateText(ctx, step.menjadiJabatan, SAFE_W - 82),
      tx,
      y + (rowH >= 72 ? 39 : 31),
    );

    if (rowH >= 66 && step.syaratSingkat) {
      ctx.fillStyle = '#c8a24b';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillText(
        truncateText(ctx, `Syarat: ${step.syaratSingkat}`, SAFE_W - 82),
        tx,
        y + (rowH >= 72 ? 62 : 52),
      );
    }

    y += rowH + gap;
  });

  drawSectionFooter(
    ctx,
    x,
    TIKTOK_SAFE_ZONE.bottom - 58,
    `Target Puncak: ${data.jabatanPuncak} — Sampai mana pangkatmu sekarang?`,
  );
}

// IMPORTANT: Hierarki Kepangkatan STRICTLY WITHOUT SALARY/GAJI!
export async function renderRanksTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokRanksData,
) {
  const logoImg = await getLogo();
  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawBackdrop(ctx, logoImg);
  const x = TIKTOK_SAFE_ZONE.left;
  let y = drawHeader(
    ctx,
    logoImg,
    x,
    TIKTOK_SAFE_ZONE.top,
    `Hierarki Kepangkatan ${data.matra}`,
    `Taruna hingga ${data.bintangEmpatTitle} Bintang Empat (Perwira)`,
  );

  // 2-Column Clean Rank Grid — ZERO salary/gaji!
  const cols = 2;
  const gapX = 12;
  const gapY = 14;
  const cardW = (SAFE_W - gapX) / cols;
  const rows = Math.ceil(data.rankLadder.length / cols);
  const hasApex = data.apexPositions.length > 0;
  const reservedBottom = hasApex ? 340 : 80;
  const maxGridH = Math.max(400, TIKTOK_SAFE_ZONE.bottom - reservedBottom - y);
  const cardH = Math.min(132, Math.max(96, Math.floor((maxGridH - gapY * (rows - 1)) / Math.max(1, rows))));

  data.rankLadder.forEach((rank, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const rx = x + col * (cardW + gapX);
    const ry = y + row * (cardH + gapY);

    roundRect(ctx, rx, ry, cardW, cardH, 11);
    ctx.fillStyle = rank.isCurrent ? 'rgba(42, 36, 18, 0.94)' : 'rgba(16, 21, 19, 0.95)';
    ctx.fill();
    ctx.strokeStyle = rank.isCurrent ? '#c8a24b' : 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = rank.isCurrent ? 2 : 1;
    ctx.stroke();

    const badgeH = Math.min(84, cardH - 22);
    const badgeW = Math.round(badgeH * 0.64);
    drawMiniRankBadge(ctx, rx + 14, ry + (cardH - badgeH) / 2, badgeW, badgeH, rank.pangkat, data.matra);

    const tx = rx + 14 + badgeW + 14;
    const tw = cardW - (tx - rx) - 12;
    const textOffset = Math.max(18, Math.round((cardH - 66) / 2));
    ctx.fillStyle = rank.isCurrent ? '#f5e3b0' : '#f3f4ef';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, rank.pangkat, tw), tx, ry + textOffset);

    ctx.fillStyle = '#9aa49c';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, rank.kategori, tw), tx, ry + textOffset + 28);

    if (rank.isCurrent) {
      ctx.fillStyle = '#e4c26f';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('PANGKAT SAAT INI', tx, ry + textOffset + 50);
    } else {
      ctx.fillStyle = '#c8a24b';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText(`Singkat: ${rank.singkat}`, tx, ry + textOffset + 50);
    }
  });

  y += rows * (cardH + gapY) + 20;

  // Apex strategic positions section (NO salary!)
  if (hasApex && y + 180 < TIKTOK_SAFE_ZONE.bottom - 60) {
    ctx.fillStyle = '#c8a24b';
    ctx.font = '700 19px "Oswald", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `JABATAN STRATEGIS PUNCAK (${data.matra})`,
      x,
      y,
    );
    y += 32;

    const apW = (SAFE_W - 24) / Math.min(3, data.apexPositions.length);
    const apH = Math.min(250, TIKTOK_SAFE_ZONE.bottom - 76 - y);
    data.apexPositions.slice(0, 3).forEach((pos, idx) => {
      const px = x + idx * (apW + 12);
      roundRect(ctx, px, y, apW, apH, 12);
      ctx.fillStyle = 'rgba(21, 27, 24, 0.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200, 162, 75, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#f5e3b0';
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      const titleLines = wrapLines(ctx, pos.jabatan, apW - 24, 2);
      titleLines.forEach((tl, li) => {
        ctx.fillText(tl, px + 14, y + 18 + li * 22);
      });

      ctx.fillStyle = '#a6b0a8';
      ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
      const roleLines = wrapLines(ctx, pos.peran, apW - 28, 6);
      roleLines.forEach((rl, li) => {
        ctx.fillText(rl, px + 14, y + 72 + li * 20);
      });
    });
  }

  drawSectionFooter(
    ctx,
    x,
    TIKTOK_SAFE_ZONE.bottom - 58,
    `Simpan buat referensi! Target pangkatmu sampai mana di ${data.matra}?`,
  );
}

function fmtSigned(v: number): string {
  if (v > 0) return `+${v}`;
  return String(v);
}

export async function renderOutcomeTikTokCard(
  canvas: HTMLCanvasElement,
  data: TikTokOutcomeData,
  includeFinance = true,
): Promise<void> {
  canvas.width = TIKTOK_WIDTH;
  canvas.height = TIKTOK_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const logoImg = await getLogo();
  drawBackdrop(ctx, logoImg);

  const x = TIKTOK_SAFE_ZONE.left;
  const footerY = TIKTOK_SAFE_ZONE.bottom - 58;
  const maxBodyBottom = footerY - 18;

  let y = drawHeader(
    ctx,
    logoImg,
    x,
    TIKTOK_SAFE_ZONE.top,
    'Respon & Dampak Keputusan',
    `${data.matra} · Thn ${data.tahunDinas} · Babak ${data.turn} · ${data.pangkat}`,
  );

  // Subtle scene context line
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#9ea8a0';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    truncateText(
      ctx,
      `${data.judulAdegan} · K${data.kasusTahun}/${data.totalKasusTahun}`,
      SAFE_W,
    ),
    x,
    y,
  );
  y += 30;

  // Chosen command pill/card
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  const decLines = wrapLines(ctx, data.decisionLabel, SAFE_W - 44, 3);
  const decH = 44 + decLines.length * 30;
  roundRect(ctx, x, y, SAFE_W, decH, 12);
  ctx.fillStyle = 'rgba(200, 162, 75, 0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 162, 75, 0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e4c26f';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PERINTAH DILAKSANAKAN', x + 22, y + 14);
  ctx.fillStyle = '#f5f6f2';
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  decLines.forEach((line, idx) => {
    ctx.fillText(line, x + 22, y + 36 + idx * 30);
  });
  y += decH + 18;

  // Measure space needed for bottom grids + optional blocks so outcome text scales cleanly
  const hasMutasi = Boolean(data.mutasiLokasi);
  const hasPromo = Boolean(data.promotionMessage);
  const hasAwards = data.newlyEarnedAwards.length > 0;

  const statGridH = 112;
  const relGridH = 110;
  const finGridH = includeFinance ? 104 : 0;
  const mutasiH = hasMutasi ? 66 : 0;
  const promoH = hasPromo ? 116 : 0;
  const awardsH = hasAwards ? 96 : 0;

  const gapCount =
    2 +
    (includeFinance ? 1 : 0) +
    (hasMutasi ? 1 : 0) +
    (hasPromo ? 1 : 0) +
    (hasAwards ? 1 : 0);
  const reservedBottom = statGridH + relGridH + finGridH + mutasiH + promoH + awardsH + gapCount * 16;
  const availableOutcomeH = Math.max(190, maxBodyBottom - y - reservedBottom);

  // Outcome narrative box with adaptive font size
  const paragraphs = data.outcomeText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  let outFont = 23;
  let outLineH = 33;
  let outLines: string[] = [];
  for (const size of [24, 22, 20, 18]) {
    outFont = size;
    outLineH = Math.round(size * 1.44);
    ctx.font = `500 ${outFont}px "Plus Jakarta Sans", sans-serif`;
    const maxLines = Math.max(4, Math.floor((availableOutcomeH - 42) / outLineH));
    const collected: string[] = [];
    for (let pi = 0; pi < paragraphs.length; pi += 1) {
      const rem = maxLines - collected.length;
      if (rem <= 0) break;
      const pLines = wrapLines(ctx, paragraphs[pi], SAFE_W - 44, rem);
      collected.push(...pLines);
    }
    outLines = collected;
    if (outLines.length * outLineH + 42 <= availableOutcomeH || size === 18) {
      break;
    }
  }
  const actualOutcomeH = Math.min(availableOutcomeH, Math.max(120, outLines.length * outLineH + 46));
  roundRect(ctx, x, y, SAFE_W, actualOutcomeH, 12);
  ctx.fillStyle = 'rgba(16, 22, 19, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#c8a24b';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('HASIL & KONSEKUENSI DI LAPANGAN', x + 22, y + 14);
  ctx.fillStyle = '#eef2ee';
  ctx.font = `500 ${outFont}px "Plus Jakarta Sans", sans-serif`;
  outLines.forEach((line, idx) => {
    ctx.fillText(line, x + 22, y + 40 + idx * outLineH);
  });
  y += actualOutcomeH + 16;

  // 4-Column Stat Impact Grid
  ctx.fillStyle = '#b8c1b9';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DAMPAK 4 PILAR PENILAIAN', x, y);
  y += 24;

  const statGap = 12;
  const statW = (SAFE_W - statGap * 3) / 4;
  const statItems = [
    { label: 'INTEGRITAS', delta: data.deltas.integritas, total: data.newStats.integritas },
    { label: 'LOYALITAS', delta: data.deltas.loyalitas_pasukan, total: data.newStats.loyalitas_pasukan },
    { label: 'TAKTIS', delta: data.deltas.kemampuan_taktis, total: data.newStats.kemampuan_taktis },
    { label: 'POLITIK', delta: data.deltas.dukungan_politik, total: data.newStats.dukungan_politik },
  ];
  statItems.forEach((item, i) => {
    const sx = x + i * (statW + statGap);
    roundRect(ctx, sx, y, statW, 88, 10);
    ctx.fillStyle =
      item.delta > 0
        ? 'rgba(54, 166, 110, 0.14)'
        : item.delta < 0
          ? 'rgba(214, 69, 69, 0.14)'
          : 'rgba(16, 21, 19, 0.9)';
    ctx.fill();
    ctx.strokeStyle =
      item.delta > 0
        ? 'rgba(123, 224, 171, 0.45)'
        : item.delta < 0
          ? 'rgba(242, 155, 155, 0.45)'
          : 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#aeb7af';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, sx + statW / 2, y + 12);

    ctx.fillStyle =
      item.delta > 0 ? '#7be0ab' : item.delta < 0 ? '#f29b9b' : '#cfd6d0';
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.fillText(fmtSigned(item.delta), sx + statW / 2, y + 31);

    ctx.fillStyle = '#8e9890';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(`Total ${item.total}`, sx + statW / 2, y + 66);
  });
  ctx.textAlign = 'left';
  y += 88 + 16;

  // 3-Column Relation Impact Grid
  ctx.fillStyle = '#b8c1b9';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('RESPON RELASI KOMANDO', x, y);
  y += 24;

  const relGap = 12;
  const relW = (SAFE_W - relGap * 2) / 3;
  const relItems = [
    { label: 'Atasan Langsung', delta: data.relasiDeltas.atasan, total: data.newRelasi.atasan },
    { label: 'Teman Sejawat', delta: data.relasiDeltas.sejawat, total: data.newRelasi.sejawat },
    { label: 'Bawahan', delta: data.relasiDeltas.bawahan, total: data.newRelasi.bawahan },
  ];
  relItems.forEach((item, i) => {
    const rx = x + i * (relW + relGap);
    roundRect(ctx, rx, y, relW, 84, 10);
    ctx.fillStyle = 'rgba(16, 21, 19, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#aeb7af';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, rx + 16, y + 14);

    ctx.fillStyle =
      item.delta > 0 ? '#7be0ab' : item.delta < 0 ? '#f29b9b' : '#cfd6d0';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(fmtSigned(item.delta), rx + 16, y + 40);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#cfd6d0';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`${item.total}/100`, rx + relW - 16, y + 48);
    ctx.textAlign = 'left';
  });
  y += 84 + 16;

  // Optional Financial Summary
  if (includeFinance) {
    ctx.fillStyle = '#b8c1b9';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PERUBAHAN KEUANGAN (SIMULASI)', x, y);
    y += 24;

    const finW = (SAFE_W - relGap * 2) / 3;
    const finItems = [
      {
        label: 'Gaji Bersih',
        val: formatRupiah(data.gajiAkumulasi, true),
        color: '#7be0ab',
      },
      {
        label: 'Proyek / Hidup',
        val:
          data.proyekSaldoDelta === 0
            ? 'Rp 0'
            : formatRupiah(data.proyekSaldoDelta, true),
        color:
          data.proyekSaldoDelta > 0
            ? '#e4c26f'
            : data.proyekSaldoDelta < 0
              ? '#f29b9b'
              : '#cfd6d0',
      },
      {
        label: 'Tabungan Akhir',
        val: formatRupiah(data.newSaldo),
        color: data.newSaldo < 0 ? '#f29b9b' : '#f5f6f2',
      },
    ];
    finItems.forEach((item, i) => {
      const fx = x + i * (finW + relGap);
      roundRect(ctx, fx, y, finW, 78, 10);
      ctx.fillStyle = 'rgba(16, 21, 19, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#9ea8a0';
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.label, fx + 14, y + 14);

      ctx.fillStyle = item.color;
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillText(truncateText(ctx, item.val, finW - 28), fx + 14, y + 40);
    });
    y += 78 + 16;
  }

  // Optional Mutasi notice
  if (hasMutasi && data.mutasiLokasi) {
    roundRect(ctx, x, y, SAFE_W, 56, 10);
    ctx.fillStyle = 'rgba(54, 166, 110, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(123, 224, 171, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#7be0ab';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('MUTASI:', x + 18, y + 19);
    ctx.fillStyle = '#f5f6f2';
    ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, data.mutasiLokasi, SAFE_W - 118), x + 98, y + 18);
    y += 56 + 14;
  }

  // Optional Promotion status card
  if (hasPromo) {
    const promoBg =
      data.promotionStatus === 'ACCELERATED'
        ? 'rgba(54, 166, 110, 0.15)'
        : data.promotionStatus === 'PROMOTED'
          ? 'rgba(200, 162, 75, 0.15)'
          : data.promotionStatus === 'BLOCKED'
            ? 'rgba(217, 130, 43, 0.16)'
            : 'rgba(16, 21, 19, 0.9)';
    const promoBorder =
      data.promotionStatus === 'ACCELERATED'
        ? 'rgba(123, 224, 171, 0.55)'
        : data.promotionStatus === 'PROMOTED'
          ? 'rgba(228, 194, 111, 0.55)'
          : data.promotionStatus === 'BLOCKED'
            ? 'rgba(245, 199, 148, 0.55)'
            : 'rgba(255, 255, 255, 0.14)';
    const promoColor =
      data.promotionStatus === 'ACCELERATED'
        ? '#a7f0cb'
        : data.promotionStatus === 'PROMOTED'
          ? '#f5e3b0'
          : data.promotionStatus === 'BLOCKED'
            ? '#f5c794'
            : '#cfd6d0';
    const promoTitle =
      data.promotionStatus === 'ACCELERATED'
        ? `JALUR PERCEPATAN — NAIK KE ${data.nextRankName.toUpperCase()}`
        : data.promotionStatus === 'PROMOTED'
          ? `NAIK PANGKAT KE ${data.nextRankName.toUpperCase()}`
          : data.promotionStatus === 'BLOCKED'
            ? 'STATUS KEPANGKATAN: PROMOSI TERTAHAN'
            : 'STATUS KEPANGKATAN: EVALUASI BERJALAN';

    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    const pLines = wrapLines(ctx, data.promotionMessage, SAFE_W - 36, 3);
    const pCardH = 44 + pLines.length * 24;
    roundRect(ctx, x, y, SAFE_W, pCardH, 10);
    ctx.fillStyle = promoBg;
    ctx.fill();
    ctx.strokeStyle = promoBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = promoColor;
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, promoTitle, SAFE_W - 36), x + 18, y + 13);

    ctx.fillStyle = '#e6ece7';
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    pLines.forEach((line, idx) => {
      ctx.fillText(line, x + 18, y + 36 + idx * 24);
    });
    y += pCardH + 14;
  }

  // Optional Newly Earned Awards
  if (hasAwards && y + 76 <= maxBodyBottom) {
    const names = data.newlyEarnedAwards.map((a) => a.nama).join(' · ');
    roundRect(ctx, x, y, SAFE_W, 78, 10);
    ctx.fillStyle = 'rgba(200, 162, 75, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(228, 194, 111, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const first = data.newlyEarnedAwards[0];
    if (first && first.pitaWarna.length > 0) {
      const rx = x + 18;
      const ry = y + 25;
      const rw = 52;
      const rh = 24;
      const sw = rw / first.pitaWarna.length;
      first.pitaWarna.forEach((c, si) => {
        ctx.fillStyle = c;
        ctx.fillRect(rx + si * sw, ry, sw + 0.5, rh);
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx, ry, rw, rh);
    }

    ctx.fillStyle = '#f5e3b0';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `PENGANUGERAHAN BARU (${data.newlyEarnedAwards.length})`,
      x + 86,
      y + 15,
    );
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(truncateText(ctx, names, SAFE_W - 104), x + 86, y + 38);
  }

  drawSectionFooter(
    ctx,
    x,
    footerY,
    'Setuju dengan langkah ini? Tulis komentarmu & ikuti kelanjutannya!',
  );
}

export function buildPayloadCaption(payload: TikTokExportPayload): string {
  const matraTag = payload.matra.replace(/\s+/g, '');
  if (payload.kind === 'question') {
    const choices = payload.opsiKeputusan
      .map((o) => `${o.kode}. ${o.teks}`)
      .join('\n');
    return [
      `[${payload.matra} · Tahun ${payload.tahunDinas} · Babak ${payload.turn}]`,
      payload.judulAdegan,
      '',
      payload.laporanSituasi,
      '',
      'Pilihan Komando:',
      choices,
      '',
      'Kalau kamu jadi perwira ini, pilih A, B, C, atau D? Tulis di komentar!',
      `#JejakBintangEmpat #${matraTag} #TNI #Polri #SimulasiKarier #DilemaPemimpin`,
    ].join('\n');
  }
  if (payload.kind === 'outcome') {
    const promoLine = payload.promotionMessage
      ? `Status Kepangkatan: ${payload.promotionMessage}`
      : '';
    const awardLine =
      payload.newlyEarnedAwards.length > 0
        ? `Penghargaan baru: ${payload.newlyEarnedAwards.map((a) => a.nama).join(', ')}`
        : '';
    return [
      `[Respon & Dampak Keputusan · ${payload.matra} · Babak ${payload.turn}]`,
      `${payload.judulAdegan} (${payload.pangkat})`,
      '',
      `Keputusan: ${payload.decisionLabel}`,
      payload.outcomeText,
      '',
      `Dampak: INT ${fmtSigned(payload.deltas.integritas)} · LOY ${fmtSigned(payload.deltas.loyalitas_pasukan)} · TAK ${fmtSigned(payload.deltas.kemampuan_taktis)} · POL ${fmtSigned(payload.deltas.dukungan_politik)}`,
      `Relasi: Atasan ${fmtSigned(payload.relasiDeltas.atasan)} · Sejawat ${fmtSigned(payload.relasiDeltas.sejawat)} · Bawahan ${fmtSigned(payload.relasiDeltas.bawahan)}`,
      promoLine,
      awardLine,
      '',
      'Setuju sama keputusan ini, atau punya langkah yang lebih mantap? Tulis di komentar!',
      `#JejakBintangEmpat #${matraTag} #TNI #Polri #SimulasiKarier #HasilKeputusan`,
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');
  }
  if (payload.kind === 'profile') {
    const honors = payload.earnedHonors.map((h) => h.singkat).join(', ');
    return [
      `[Profil Perwira ${payload.matra}]`,
      `${payload.profil.nama} — ${payload.profil.pangkat}`,
      `Jabatan: ${payload.profil.jabatan}`,
      `Lokasi: ${payload.profil.lokasi_kerja}`,
      `INT ${payload.statistik.integritas} · LOY ${payload.statistik.loyalitas_pasukan} · TAK ${payload.statistik.kemampuan_taktis} · POL ${payload.statistik.dukungan_politik}`,
      `Tanda Kehormatan: ${payload.earnedHonors.length}/${payload.totalHonorsCatalog}${honors ? ` (${honors})` : ''}`,
      '',
      'Kira-kira bisa tembus bintang empat sebelum pensiun nggak nih?',
      `#JejakBintangEmpat #${matraTag} #TNI #Polri #SimulasiKarier`,
    ].join('\n');
  }
  if (payload.kind === 'structure') {
    return [
      `[Struktur & Dinamika Jabatan ${payload.matra}]`,
      `${payload.structure.kesatuan} — ${payload.profil.nama} (${payload.profil.pangkat})`,
      `Kesukaan: Atasan ${payload.relasi.atasan}/100 · Sejawat ${payload.relasi.sejawat}/100 · Bawahan ${payload.relasi.bawahan}/100`,
      '',
      'Dinamika rantai komando di game Jejak Bintang Empat!',
      `#JejakBintangEmpat #${matraTag} #TNI #Polri #StrukturKomando`,
    ].join('\n');
  }
  if (payload.kind === 'roadmap') {
    return [
      `[Peta Target Promosi ${payload.matra}]`,
      `${payload.jalurLabel}`,
      `Posisi saat ini: ${payload.profil.pangkat} — ${payload.profil.jabatan}`,
      `Target puncak: ${payload.jabatanPuncak}`,
      '',
      'Simpan buat panduan naik pangkat sampai puncak!',
      `#JejakBintangEmpat #${matraTag} #TNI #Polri #KarierMiliter`,
    ].join('\n');
  }
  // ranks — strictly NO salary!
  return [
    `[Hierarki Kepangkatan ${payload.matra}]`,
    `Jenjang lengkap perwira dari tingkat Taruna hingga ${payload.bintangEmpatTitle} Bintang Empat.`,
    `Posisi saat ini: ${payload.currentRank}`,
    '',
    'Simpan buat referensi kepangkatan TNI & Polri!',
    `#JejakBintangEmpat #${matraTag} #Kepangkatan #TNI #Polri`,
  ].join('\n');
}

export function buildPayloadFilename(payload: TikTokExportPayload): string {
  const matraSlug = payload.matra.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (payload.kind === 'question') {
    const titleSlug = payload.judulAdegan
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);
    return `komando-${matraSlug}-babak-${payload.turn}-${titleSlug || 'soal'}-tiktok-9x16.png`;
  }
  if (payload.kind === 'outcome') {
    const titleSlug = payload.judulAdegan
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 28);
    return `komando-${matraSlug}-babak-${payload.turn}-dampak-${titleSlug || 'keputusan'}-tiktok-9x16.png`;
  }
  if (payload.kind === 'profile') {
    return `komando-${matraSlug}-profil-penghargaan-tiktok-9x16.png`;
  }
  if (payload.kind === 'structure') {
    return `komando-${matraSlug}-struktur-jabatan-tiktok-9x16.png`;
  }
  if (payload.kind === 'roadmap') {
    return `komando-${matraSlug}-peta-target-promosi-tiktok-9x16.png`;
  }
  return `komando-${matraSlug}-hierarki-kepangkatan-tiktok-9x16.png`;
}
