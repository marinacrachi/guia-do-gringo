import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useWakeLock } from "./useWakeLock";

describe("useWakeLock", () => {
  let request: ReturnType<typeof vi.fn>;
  let release: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    release = vi.fn().mockResolvedValue(undefined);
    request = vi.fn().mockResolvedValue({ release });
    Object.defineProperty(navigator, "wakeLock", {
      value: { request },
      configurable: true, // so afterEach can remove it
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(navigator, "wakeLock");
  });

  it("asks to keep the screen on when active", () => {
    renderHook(() => useWakeLock(true));

    expect(request).toHaveBeenCalledWith("screen");
  });

  it("doesn't ask when inactive", () => {
    renderHook(() => useWakeLock(false));

    expect(request).not.toHaveBeenCalled();
  });

  it("releases the lock on unmount, even before the request resolves", async () => {
    const { unmount } = renderHook(() => useWakeLock(true));

    unmount();

    await waitFor(() => expect(release).toHaveBeenCalled());
  });

  it("doesn't break when the browser has no wake lock", () => {
    Reflect.deleteProperty(navigator, "wakeLock");

    expect(() => renderHook(() => useWakeLock(true))).not.toThrow();
  });
});
