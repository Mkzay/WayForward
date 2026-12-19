import { describe, expect, it } from "vitest";
import { createLocalStorageAdapter, STORAGE_KEY } from "@/lib/storage";

function createMemoryBacking(initial?: Record<string, string>) {
  const map = new Map<string, string>(Object.entries(initial ?? {}));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
    dump: () => map,
  };
}

describe("LocalStorageAdapter", () => {
  it("toggles skills and persists across adapter instances", () => {
    const backing = createMemoryBacking();
    const first = createLocalStorageAdapter(backing);
    first.toggleSkill("data-analytics", "da-1");
    first.toggleSkill("data-analytics", "da-2");
    first.toggleSkill("data-analytics", "da-1"); // uncheck

    const second = createLocalStorageAdapter(backing);
    expect(Array.from(second.getCheckedSkillIds("data-analytics"))).toEqual(["da-2"]);
  });

  it("resets only the requested roadmap", () => {
    const backing = createMemoryBacking();
    const adapter = createLocalStorageAdapter(backing);
    adapter.toggleSkill("data-analytics", "da-1");
    adapter.toggleSkill("software-engineering", "se-1");
    adapter.resetRoadmap("data-analytics");

    expect(adapter.getCheckedSkillIds("data-analytics").size).toBe(0);
    expect(Array.from(adapter.getCheckedSkillIds("software-engineering"))).toEqual(["se-1"]);
  });

  it("recovers cleanly from malformed JSON or wrong schema version", () => {
    const corrupt = createMemoryBacking({ [STORAGE_KEY]: "{not-valid-json" });
    const a1 = createLocalStorageAdapter(corrupt);
    expect(a1.getAllProgress()).toEqual({});
    a1.toggleSkill("data-analytics", "da-1");
    expect(Array.from(a1.getCheckedSkillIds("data-analytics"))).toEqual(["da-1"]);

    const wrongVersion = createMemoryBacking({
      [STORAGE_KEY]: JSON.stringify({
        version: 99,
        checkedByRoadmap: { "data-analytics": ["da-1"] },
        updatedAt: "2026-01-01T00:00:00.000Z",
      }),
    });
    const a2 = createLocalStorageAdapter(wrongVersion);
    expect(a2.getCheckedSkillIds("data-analytics").size).toBe(0);
  });

  it("filters stale skillIds when validSkillIds are provided", () => {
    const backing = createMemoryBacking({
      [STORAGE_KEY]: JSON.stringify({
        version: 1,
        checkedByRoadmap: { "data-analytics": ["da-1", "deleted-skill"] },
        updatedAt: "2026-01-01T00:00:00.000Z",
      }),
    });
    const adapter = createLocalStorageAdapter(backing);
    const ids = adapter.getCheckedSkillIds("data-analytics", new Set(["da-1", "da-2"]));
    expect(Array.from(ids)).toEqual(["da-1"]);
  });

  it("falls back to in-memory storage when backing storage throws", () => {
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
      removeItem: () => {
        throw new Error("SecurityError");
      },
    };
    const adapter = createLocalStorageAdapter(blocked);
    expect(() => adapter.toggleSkill("data-analytics", "da-1")).not.toThrow();
    expect(Array.from(adapter.getCheckedSkillIds("data-analytics"))).toEqual(["da-1"]);
  });

  it("preserves in-memory toggles when getItem succeeds with stale data but setItem throws QuotaExceededError", () => {
    const staleStore = {
      getItem: () =>
        JSON.stringify({
          version: 1,
          checkedByRoadmap: { "data-analytics": ["da-1"] },
          updatedAt: "2026-01-01T00:00:00.000Z",
        }),
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
      removeItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    const adapter = createLocalStorageAdapter(staleStore);
    expect(Array.from(adapter.getCheckedSkillIds("data-analytics"))).toEqual(["da-1"]);
    adapter.toggleSkill("data-analytics", "da-2");
    expect(Array.from(adapter.getCheckedSkillIds("data-analytics")).sort()).toEqual([
      "da-1",
      "da-2",
    ]);
    adapter.toggleSkill("data-analytics", "da-3");
    expect(Array.from(adapter.getCheckedSkillIds("data-analytics")).sort()).toEqual([
      "da-1",
      "da-2",
      "da-3",
    ]);
  });

  it("returns defensive array copies from getAllProgress", () => {
    const backing = createMemoryBacking();
    const adapter = createLocalStorageAdapter(backing);
    adapter.toggleSkill("data-analytics", "da-1");
    const snapshot = adapter.getAllProgress();
    snapshot["data-analytics"].push("mutated");
    expect(Array.from(adapter.getCheckedSkillIds("data-analytics"))).toEqual(["da-1"]);
  });
});
