import type { User } from 'firebase/auth';
import {
  collection,
  collectionGroup,
  getDocs,
  limit,
  query,
  type Timestamp,
} from 'firebase/firestore';
import type { CampaignState } from '../data/campaignEngine';
import { normalizeMatra } from '../data/matraProfile';
import type { CareerLogEntry, MatraTNI, StatistikPemain } from '../types/game';
import type { CareerArchiveRecord } from './careerCloudSync';
import { db, handleFirestoreError, OperationType } from './firebase';

export const ADMIN_EMAIL = 'muhamadiqbalsyachjaya@gmail.com';

export function isAdminUser(user: User | null | undefined): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return user.email.trim().toLowerCase() === ADMIN_EMAIL;
}

export interface AdminUserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AdminActiveCareerSummary {
  careerId: string;
  playerName: string;
  matra: MatraTNI;
  jalurKarier: string;
  rank: string;
  rankIndex: number;
  jabatan: string;
  turn: number;
  tahunDinas: string;
  usia: number;
  saldoTabungan: number;
  statusGame: 'BERJALAN' | 'MENANG' | 'GAME_OVER';
  honorsCount: number;
  korupsiCount: number;
  nepotismeCount: number;
  statistik: StatistikPemain;
  recentHistory: CareerLogEntry[];
  updatedAt?: Timestamp;
  createdAt?: Timestamp;
}

export interface AdminPlayerRow {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  registeredAtMs: number;
  lastActiveMs: number;
  activeCareer: AdminActiveCareerSummary | null;
  archives: CareerArchiveRecord[];
}

export interface AdminDashboardData {
  players: AdminPlayerRow[];
  stats: {
    totalUsers: number;
    playingCount: number;
    wonCount: number;
    gameOverCount: number;
    notStartedCount: number;
    totalArchives: number;
  };
  fetchedAtMs: number;
}

function tsToMs(ts?: Timestamp): number {
  if (!ts || typeof ts.toMillis !== 'function') return 0;
  return ts.toMillis();
}

export async function loadAdminDashboardData(): Promise<AdminDashboardData> {
  // 1. Fetch registered Google user profiles (bounded for quota efficiency)
  let userDocs: AdminUserProfile[] = [];
  try {
    const snap = await getDocs(query(collection(db, 'users'), limit(200)));
    userDocs = snap.docs.map((d) => {
      const data = d.data() as Partial<AdminUserProfile>;
      return {
        uid: data.uid || d.id,
        displayName: data.displayName || 'Perwira Google',
        email: data.email || '(tanpa email)',
        photoURL: data.photoURL,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }

  // 2. Fetch active career saves across all users in a single bounded query
  const careersByOwner = new Map<string, AdminActiveCareerSummary>();
  try {
    const snap = await getDocs(query(collectionGroup(db, 'careers'), limit(200)));
    for (const d of snap.docs) {
      const data = d.data() as Record<string, unknown>;
      const ownerId =
        typeof data.ownerId === 'string' && data.ownerId.length > 0
          ? data.ownerId
          : d.ref.parent.parent?.id || '';
      if (!ownerId) continue;

      const campaign = data.campaign as CampaignState | undefined;
      const payload = campaign?.payload;
      const profil = payload?.profil_pemain;
      const rawHistory = Array.isArray(data.history)
        ? (data.history as CareerLogEntry[])
        : [];
      const rawStats = payload?.statistik;

      const statusGame =
        data.statusGame === 'MENANG' || data.statusGame === 'GAME_OVER'
          ? data.statusGame
          : 'BERJALAN';

      const summary: AdminActiveCareerSummary = {
        careerId: typeof data.careerId === 'string' ? data.careerId : d.id,
        playerName:
          typeof data.playerName === 'string'
            ? data.playerName
            : profil?.nama || '-',
        matra: normalizeMatra(profil?.matra ?? campaign?.matra),
        jalurKarier:
          profil?.jalur_karier || campaign?.jalurKarierLabel || 'Jalur Reguler',
        rank:
          typeof data.rank === 'string'
            ? data.rank
            : profil?.pangkat || '-',
        rankIndex: typeof campaign?.rankIndex === 'number' ? campaign.rankIndex : 0,
        jabatan: profil?.jabatan || '-',
        turn:
          typeof data.turn === 'number'
            ? data.turn
            : typeof payload?.turn === 'number'
              ? payload.turn
              : 1,
        tahunDinas:
          payload?.tahun_dinas !== undefined && payload?.tahun_dinas !== null
            ? String(payload.tahun_dinas)
            : '1',
        usia: typeof profil?.usia === 'number' ? profil.usia : 22,
        saldoTabungan:
          typeof profil?.saldo_tabungan === 'number' ? profil.saldo_tabungan : 0,
        statusGame,
        honorsCount: Array.isArray(profil?.penghargaan)
          ? profil.penghargaan.length
          : 0,
        korupsiCount:
          typeof campaign?.korupsiCount === 'number' ? campaign.korupsiCount : 0,
        nepotismeCount:
          typeof campaign?.nepotismeCount === 'number'
            ? campaign.nepotismeCount
            : 0,
        statistik: {
          integritas: rawStats?.integritas ?? 0,
          loyalitas_pasukan: rawStats?.loyalitas_pasukan ?? 0,
          kemampuan_taktis: rawStats?.kemampuan_taktis ?? 0,
          dukungan_politik: rawStats?.dukungan_politik ?? 0,
        },
        recentHistory: rawHistory.slice(-5).reverse(),
        createdAt: data.createdAt as Timestamp | undefined,
        updatedAt: data.updatedAt as Timestamp | undefined,
      };

      const existing = careersByOwner.get(ownerId);
      if (!existing || tsToMs(summary.updatedAt) >= tsToMs(existing.updatedAt)) {
        careersByOwner.set(ownerId, summary);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'collectionGroup/careers');
  }

  // 3. Fetch completed career archives across all users in a single bounded query
  const archivesByOwner = new Map<string, CareerArchiveRecord[]>();
  let totalArchives = 0;
  try {
    const snap = await getDocs(query(collectionGroup(db, 'archives'), limit(200)));
    for (const d of snap.docs) {
      const rec = d.data() as CareerArchiveRecord;
      const ownerId = rec.ownerId || d.ref.parent.parent?.id || '';
      if (!ownerId) continue;
      const list = archivesByOwner.get(ownerId) ?? [];
      list.push(rec);
      archivesByOwner.set(ownerId, list);
      totalArchives += 1;
    }
    for (const list of archivesByOwner.values()) {
      list.sort((a, b) => tsToMs(b.createdAt) - tsToMs(a.createdAt));
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'collectionGroup/archives');
  }

  // 4. Merge by UID so even users who haven't started a career yet are visible
  const allUids = new Set<string>();
  const usersById = new Map<string, AdminUserProfile>();
  for (const u of userDocs) {
    allUids.add(u.uid);
    usersById.set(u.uid, u);
  }
  for (const uid of careersByOwner.keys()) allUids.add(uid);
  for (const uid of archivesByOwner.keys()) allUids.add(uid);

  const players: AdminPlayerRow[] = [];
  let playingCount = 0;
  let wonCount = 0;
  let gameOverCount = 0;
  let notStartedCount = 0;

  for (const uid of allUids) {
    const profile = usersById.get(uid);
    const activeCareer = careersByOwner.get(uid) ?? null;
    const archives = archivesByOwner.get(uid) ?? [];

    if (!activeCareer) {
      notStartedCount += 1;
    } else if (activeCareer.statusGame === 'MENANG') {
      wonCount += 1;
    } else if (activeCareer.statusGame === 'GAME_OVER') {
      gameOverCount += 1;
    } else {
      playingCount += 1;
    }

    const lastActiveMs = Math.max(
      tsToMs(profile?.updatedAt),
      tsToMs(activeCareer?.updatedAt),
      archives.length > 0 ? tsToMs(archives[0].createdAt) : 0,
    );

    players.push({
      uid,
      displayName: profile?.displayName || activeCareer?.playerName || 'Pengguna Google',
      email: profile?.email || '(email tidak tersedia)',
      photoURL: profile?.photoURL,
      registeredAtMs: tsToMs(profile?.createdAt),
      lastActiveMs,
      activeCareer,
      archives,
    });
  }

  players.sort((a, b) => b.lastActiveMs - a.lastActiveMs);

  return {
    players,
    stats: {
      totalUsers: players.length,
      playingCount,
      wonCount,
      gameOverCount,
      notStartedCount,
      totalArchives,
    },
    fetchedAtMs: Date.now(),
  };
}
