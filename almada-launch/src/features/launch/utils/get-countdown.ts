import type { CountdownValues } from "@/features/launch/types/launch.types";

export function getCountdown(
  targetDate: string,
  now: number,
): CountdownValues | null {
  const target = Date.parse(targetDate);

  if (!Number.isFinite(target)) {
    return null;
  }

  const totalSeconds = Math.max(0, Math.ceil((target - now) / 1000));

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
