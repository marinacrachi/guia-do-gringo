import { useEffect } from "react";

export const useWakeLock = (active: boolean) => {
  useEffect(() => {
    if (!active || !("wakeLock" in navigator)) return;

    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    navigator.wakeLock
      .request("screen")
      .then((s) => {
        if (cancelled) {
          s.release();
          return;
        }
        sentinel = s;
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      sentinel?.release();
    };
  }, [active]);
};
