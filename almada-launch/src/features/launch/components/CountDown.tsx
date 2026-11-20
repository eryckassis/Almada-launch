import { Fragment } from "react";
import { countdownUnits } from "@/features/launch/data/launch.data";
import { useCountDown } from "@/features/launch/hooks/use-countdown";
import type { CountdownProps } from "@/features/launch/types/launch.types";

export function Countdown({ targetDate }: CountdownProps) {
  const countdown = useCountDown(targetDate);

  const description = countdown
    ? `${countdown.days} dias, ${countdown.hours} horas, ${
        countdown.minutes
      } minutos e ${countdown.seconds} segundos para o lançamento`
    : "Contagem regressiva indisponível";

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={description}
      className="w-full"
    >
      <div
        aria-hidden="true"
        className="
          flex select-none items-center justify-center
          gap-2.5 compact:gap-countdown-gap
        "
      >
        {countdownUnits.map(({ key, label }, index) => {
          const value = countdown
            ? String(countdown[key]).padStart(2, "0")
            : "--";

          return (
            <Fragment key={key}>
              <div
                className="
                  flex min-w-countdown-unit
                  flex-col items-center gap-1
                "
              >
                <span
                  className="
                    block whitespace-nowrap
                    text-countdown-mobile font-normal
                    lining-nums tabular-nums
                    compact:text-countdown
                  "
                >
                  {Array.from(value, (digit, digitIndex) => (
                    <span
                      key={digitIndex}
                      className="inline-block w-[1ch] text-center"
                    >
                      {digit}
                    </span>
                  ))}
                </span>

                <span
                  className="
                    block text-xs leading-[1.2]
                    compact:text-sm compact:leading-[1.2]
                  "
                >
                  {label}
                </span>
              </div>

              {index < countdownUnits.length - 1 && (
                <span
                  className="
                    block text-countdown-mobile text-separator
                    compact:text-countdown
                  "
                >
                  :
                </span>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
