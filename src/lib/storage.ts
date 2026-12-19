export const STORAGE_KEY = "careerpath:v1:progress";
const STORAGE_VERSION = 1;

interface StoragePayload {
  version: number;
  checkedByRoadmap: Record<string, string[]>;
  updatedAt: string;
}

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface ProgressStorage {
  getCheckedSkillIds(
    roadmapId: string,
    validSkillIds?: ReadonlySet<string>
  ): Set<string>;
  toggleSkill(roadmapId: string, skillId: string): Set<string>;
  resetRoadmap(roadmapId: string): void;
  getAllProgress(): Record<string, string[]>;
}

function emptyPayload(): StoragePayload {
  return {
    version: STORAGE_VERSION,
    checkedByRoadmap: {},
    updatedAt: new Date().toISOString(),
  };
}

function parsePayload(raw: string | null): StoragePayload {
  if (!raw) return emptyPayload();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      (parsed as { version?: unknown }).version !== STORAGE_VERSION
    ) {
      return emptyPayload();
    }
    const candidate = (parsed as { checkedByRoadmap?: unknown }).checkedByRoadmap;
    if (typeof candidate !== "object" || candidate === null || Array.isArray(candidate)) {
      return emptyPayload();
    }
    const cleaned: Record<string, string[]> = {};
    for (const [roadmapId, value] of Object.entries(candidate)) {
      if (Array.isArray(value)) {
        const unique = new Set<string>();
        for (const item of value) {
          if (typeof item === "string" && item.length > 0) unique.add(item);
        }
        if (unique.size > 0) cleaned[roadmapId] = Array.from(unique);
      }
    }
    return {
      version: STORAGE_VERSION,
      checkedByRoadmap: cleaned,
      updatedAt:
        typeof (parsed as { updatedAt?: unknown }).updatedAt === "string"
          ? ((parsed as { updatedAt: string }).updatedAt)
          : new Date().toISOString(),
    };
  } catch {
    return emptyPayload();
  }
}

export function createLocalStorageAdapter(
  backing?: KeyValueStorage | null
): ProgressStorage {
  let memoryFallback = emptyPayload();
  let writeFailed = false;

  const resolveBacking = (): KeyValueStorage | null => {
    if (backing !== undefined) return backing;
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  };

  const readPayload = (): StoragePayload => {
    if (writeFailed) return memoryFallback;
    const store = resolveBacking();
    if (!store) return memoryFallback;
    try {
      const payload = parsePayload(store.getItem(STORAGE_KEY));
      memoryFallback = payload;
      return payload;
    } catch {
      return memoryFallback;
    }
  };

  const writePayload = (payload: StoragePayload): void => {
    const next: StoragePayload = {
      ...payload,
      version: STORAGE_VERSION,
      updatedAt: new Date().toISOString(),
    };
    memoryFallback = next;
    const store = resolveBacking();
    if (!store) return;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(next));
      writeFailed = false;
    } catch {
      // Lock reads to in-memory state once writes fail so stale persisted data
      // never overwrites newer toggles in this session.
      writeFailed = true;
    }
  };

  return {
    getCheckedSkillIds(roadmapId, validSkillIds) {
      const payload = readPayload();
      const rawIds = payload.checkedByRoadmap[roadmapId] ?? [];
      const result = new Set<string>();
      for (const id of rawIds) {
        if (!validSkillIds || validSkillIds.has(id)) {
          result.add(id);
        }
      }
      return result;
    },

    toggleSkill(roadmapId, skillId) {
      const payload = readPayload();
      const current = new Set<string>(payload.checkedByRoadmap[roadmapId] ?? []);
      if (current.has(skillId)) {
        current.delete(skillId);
      } else {
        current.add(skillId);
      }
      const nextMap = { ...payload.checkedByRoadmap };
      if (current.size > 0) {
        nextMap[roadmapId] = Array.from(current);
      } else {
        delete nextMap[roadmapId];
      }
      writePayload({ ...payload, checkedByRoadmap: nextMap });
      return current;
    },

    resetRoadmap(roadmapId) {
      const payload = readPayload();
      if (!(roadmapId in payload.checkedByRoadmap)) return;
      const nextMap = { ...payload.checkedByRoadmap };
      delete nextMap[roadmapId];
      writePayload({ ...payload, checkedByRoadmap: nextMap });
    },

    getAllProgress() {
      const payload = readPayload();
      const copy: Record<string, string[]> = {};
      for (const [roadmapId, ids] of Object.entries(payload.checkedByRoadmap)) {
        copy[roadmapId] = [...ids];
      }
      return copy;
    },
  };
}

let browserAdapter: ProgressStorage | null = null;

export function getBrowserProgressStorage(): ProgressStorage {
  if (!browserAdapter) {
    browserAdapter = createLocalStorageAdapter();
  }
  return browserAdapter;
}
