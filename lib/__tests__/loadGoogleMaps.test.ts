import { describe, it, expect, beforeEach, vi } from "vitest";

// モジュールキャッシュをリセットするため動的インポートを使う
const loadModule = () => import("../loadGoogleMaps");

beforeEach(() => {
  vi.resetModules();
  // window.google をリセット
  Object.defineProperty(window, "google", {
    value: undefined,
    writable: true,
    configurable: true,
  });
  // 追加済みのscriptタグを削除
  document.querySelectorAll("#google-maps-script").forEach((el) => el.remove());
});

describe("loadGoogleMaps", () => {
  it("scriptタグをdocument.headに追加する", async () => {
    const { loadGoogleMaps } = await loadModule();

    // script.onloadを即時発火させるモック
    vi.spyOn(document.head, "appendChild").mockImplementation((el) => {
      if (el instanceof HTMLScriptElement) {
        setTimeout(() => el.onload?.(new Event("load")), 0);
      }
      return el;
    });

    await loadGoogleMaps();
    expect(document.head.appendChild).toHaveBeenCalled();
  });

  it("window.google.mapsが存在する場合は即resolveする", async () => {
    Object.defineProperty(window, "google", {
      value: { maps: {} },
      writable: true,
      configurable: true,
    });

    const { loadGoogleMaps } = await loadModule();
    await expect(loadGoogleMaps()).resolves.toBeUndefined();
  });

  it("複数回呼び出しても同じPromiseを返す（idempotent）", async () => {
    const { loadGoogleMaps } = await loadModule();

    vi.spyOn(document.head, "appendChild").mockImplementation((el) => {
      if (el instanceof HTMLScriptElement) {
        setTimeout(() => el.onload?.(new Event("load")), 0);
      }
      return el;
    });

    const p1 = loadGoogleMaps();
    const p2 = loadGoogleMaps();
    expect(p1).toBe(p2);
    await p1;
  });

  it("scriptの読み込みに失敗した場合はrejectする", async () => {
    const { loadGoogleMaps } = await loadModule();

    vi.spyOn(document.head, "appendChild").mockImplementation((el) => {
      if (el instanceof HTMLScriptElement) {
        setTimeout(() => el.onerror?.(new Event("error")), 0);
      }
      return el;
    });

    await expect(loadGoogleMaps()).rejects.toThrow("Failed to load Google Maps script");
  });
});
