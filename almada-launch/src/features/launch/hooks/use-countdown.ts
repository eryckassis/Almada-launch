import { useEffect, useState } from "react";
import { getCountdown } from "@/features/launch/utils/get-countdown";
import type { CountdownValues } from "@/features/launch/types/launch.types";

export function useCountDown(targetDate: string): CountdownValues | null {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);
  return getCountdown(targetDate, now);
}
