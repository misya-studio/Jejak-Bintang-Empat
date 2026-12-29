import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import type { CampaignState } from '../data/campaignEngine';
import type {
  CareerLogEntry,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { db, handleFirestoreError, OperationType } from './firebase';

export interface SavedCareerPayload {
  campaign: CampaignState;
  previousStats: StatistikPemain | null;
  previousRelasi?: RelasiKomando | null;
  history: CareerLogEntry[];
}

export interface CareerArchiveRecord {
  ownerId: string;
  archiveId: string;
  playerName: string;
  finalRank: string;
  finalJabatan: string;
  jalurKarier: string;
  finalUsia: number;
  totalTurns: number;
  statusGame: 'MENANG' | 'GAME_OVER';
  honorsCount: number;
  avgStat: number;
  createdAt?: Timestamp;
}

const ensuredProfiles = new Set<string>();
const knownCareerSaveExists = new Map<string, boolean>();

function sanitizeForFirestore<T>(value: T): T {
  if (value === null || value === undefined) {
    return null as T;
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => sanitizeForFirestore(item)) as T;
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = sanitizeForFirestore(v);
      }
    }
    return out as T;
  }
  return value;
}

function clampStr(value: string | null | undefined, max: number, fallback: string): string {
  const cleaned = (value ?? '').trim();
  const base = cleaned.length > 0 ? cleaned : fallback;
  return base.slice(0, max);
}

export async function syncUserProfile(user: User): Promise<void> {
  if (!user.uid || !user.email) return;
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);

  const displayName = clampStr(
    user.displayName ?? user.email.split('@')[0],
    100,
    'Perwira TNI',
  );
  const email = clampStr(user.email, 200, '');
  const photoURL = user.photoURL ? user.photoURL.slice(0, 500) : undefined;

  if (ensuredProfiles.has(user.uid)) {
    return;
  }

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!snap.exists()) {
    const createPayload: Record<string, unknown> = {
      uid: user.uid,
      displayName,
      email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (photoURL) {
      createPayload.photoURL = photoURL;
    }
    try {
      await setDoc(userRef, createPayload);
      ensuredProfiles.add(user.uid);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
    return;
  }

  const updatePayload: Record<string, unknown> = {
    displayName,
    email,
    updatedAt: serverTimestamp(),
  };
  if (photoURL) {
    updatePayload.photoURL = photoURL;
  }

  try {
    await updateDoc(userRef, updatePayload);
    ensuredProfiles.add(user.uid);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function loadCloudCareerSave(
  uid: string,
): Promise<SavedCareerPayload | null> {
  const path = `users/${uid}/careers/active`;
  const ref = doc(db, 'users', uid, 'careers', 'active');

  let snap;
  try {
    snap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!snap.exists()) {
    knownCareerSaveExists.set(uid, false);
    return null;
  }

  knownCareerSaveExists.set(uid, true);
  const data = snap.data() as Record<string, unknown>;
  const campaign = data.campaign as CampaignState | undefined;
  if (
    !campaign?.payload?.profil_pemain ||
    typeof campaign.rankIndex !== 'number' ||
    typeof campaign.korupsiCount !== 'number' ||
    typeof campaign.payload.kasus_tahun !== 'number'
  ) {
    return null;
  }

  return {
    campaign,
    previousStats: (data.previousStats as StatistikPemain | null | undefined) ?? null,
    previousRelasi: (data.previousRelasi as RelasiKomando | null | undefined) ?? null,
    history: Array.isArray(data.history) ? (data.history as CareerLogEntry[]) : [],
  };
}

export async function saveCloudCareer(
  user: User,
  data: SavedCareerPayload,
): Promise<void> {
  if (!user.uid || !user.emailVerified) return;

  await syncUserProfile(user);

  const careerId = 'active';
  const path = `users/${user.uid}/careers/${careerId}`;
  const ref = doc(db, 'users', user.uid, 'careers', careerId);

  const sanitizedCampaign = sanitizeForFirestore(data.campaign);
  if (sanitizedCampaign.nama) {
    sanitizedCampaign.nama = clampStr(sanitizedCampaign.nama, 80, 'Pratama Wijaya');
  }
  const boundedHistory = sanitizeForFirestore(data.history.slice(-100));
  const sanitizedPrevStats = data.previousStats
    ? sanitizeForFirestore(data.previousStats)
    : null;
  const sanitizedPrevRelasi = data.previousRelasi
    ? sanitizeForFirestore(data.previousRelasi)
    : null;

  const mutableFields = {
    playerName: clampStr(data.campaign.nama, 80, 'Pratama Wijaya'),
    rank: clampStr(data.campaign.payload.profil_pemain.pangkat, 80, 'Letnan Dua'),
    turn: Math.max(1, Math.min(200, Math.round(data.campaign.payload.turn || 1))),
    statusGame: data.campaign.payload.status_game,
    campaign: sanitizedCampaign,
    previousStats: sanitizedPrevStats,
    previousRelasi: sanitizedPrevRelasi,
    history: boundedHistory,
  };

  let exists = knownCareerSaveExists.get(user.uid);
  if (exists === undefined) {
    try {
      const snap = await getDoc(ref);
      exists = snap.exists();
      knownCareerSaveExists.set(user.uid, exists);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  if (!exists) {
    try {
      await setDoc(ref, {
        ownerId: user.uid,
        careerId,
        ...mutableFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      knownCareerSaveExists.set(user.uid, true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return;
  }

  try {
    await updateDoc(ref, {
      ...mutableFields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function clearCloudCareerSave(uid: string): Promise<void> {
  const path = `users/${uid}/careers/active`;
  const ref = doc(db, 'users', uid, 'careers', 'active');
  try {
    await deleteDoc(ref);
    knownCareerSaveExists.set(uid, false);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function archiveCompletedCareer(
  user: User,
  campaign: CampaignState,
  totalTurns: number,
): Promise<void> {
  if (!user.uid || !user.emailVerified) return;
  const p = campaign.payload;
  if (p.status_game !== 'MENANG' && p.status_game !== 'GAME_OVER') return;

  await syncUserProfile(user);

  const archiveId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `users/${user.uid}/archives/${archiveId}`;
  const ref = doc(db, 'users', user.uid, 'archives', archiveId);

  const st = p.statistik;
  const avgStat = Math.round(
    (st.integritas +
      st.loyalitas_pasukan +
      st.kemampuan_taktis +
      st.dukungan_politik) /
      4,
  );

  try {
    await setDoc(ref, {
      ownerId: user.uid,
      archiveId,
      playerName: clampStr(p.profil_pemain.nama, 80, 'Pratama Wijaya'),
      finalRank: clampStr(p.profil_pemain.pangkat, 80, 'Letnan Dua'),
      finalJabatan: clampStr(p.profil_pemain.jabatan, 140, 'Perwira TNI AD'),
      jalurKarier: clampStr(
        p.profil_pemain.jalur_karier || campaign.jalurKarierLabel || 'Jalur Reguler',
        120,
        'Jalur Reguler',
      ),
      finalUsia: Math.max(18, Math.min(100, Math.round(p.profil_pemain.usia ?? 58))),
      totalTurns: Math.max(1, Math.min(200, Math.round(totalTurns))),
      statusGame: p.status_game,
      honorsCount: Math.max(
        0,
        Math.min(100, (p.profil_pemain.penghargaan ?? []).length),
      ),
      avgStat: Math.max(0, Math.min(100, avgStat)),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadCareerArchives(
  uid: string,
): Promise<CareerArchiveRecord[]> {
  const path = `users/${uid}/archives`;
  try {
    const q = query(
      collection(db, 'users', uid, 'archives'),
      where('ownerId', '==', uid),
      limit(15),
    );
    const snap = await getDocs(q);
    const rows = snap.docs.map((d) => d.data() as CareerArchiveRecord);
    rows.sort((a, b) => {
      const aSec = a.createdAt?.seconds ?? 0;
      const bSec = b.createdAt?.seconds ?? 0;
      return bSec - aSec;
    });
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
