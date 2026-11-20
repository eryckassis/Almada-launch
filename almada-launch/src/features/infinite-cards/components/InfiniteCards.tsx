import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ImageHover } from "@/components/ui";
import { EditorialCard } from "@/features/infinite-cards/components/EditorialCard";
import type { InfiniteCardsProps } from "@/features/infinite-cards/types/infinite-cards.types";

const SPEED = 50;

export function InfiniteCards({ items, label }: InfiniteCardsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);
  const cycleWidthRef = useRef(0);

  const [copies, setCopies] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const x = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const firstGroup = firstGroupRef.current;

    if (!container || !firstGroup) {
      return;
    }

    cycleWidthRef.current = 0;

    const observer = new ResizeObserver(() => {
      const width = firstGroup.getBoundingClientRect().width;

      cycleWidthRef.current = width;

      if (width <= 0) {
        return;
      }

      setCopies(Math.max(2, Math.ceil(container.clientWidth / width) + 1));
    });

    observer.observe(container);
    observer.observe(firstGroup);

    return () => observer.disconnect();
  }, [items]);

  useAnimationFrame((_, delta) => {
    const width = cycleWidthRef.current;

    if (
      shouldReduceMotion !== false ||
      isPaused ||
      width <= 0 ||
      items.length === 0
    ) {
      return;
    }

    const distance = (SPEED * Math.min(delta, 64)) / 1000;

    x.set(-((-x.get() + distance) % width));
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <ImageHover>
      <section
        ref={containerRef}
        aria-label={label}
        tabIndex={shouldReduceMotion ? 0 : undefined}
        className={`
        relative h-full min-h-0 w-full
        focus-visible:-outline-offset-2
        ${
          shouldReduceMotion
            ? "overflow-x-auto overflow-y-hidden overscroll-x-contain"
            : "overflow-hidden"
        }
      `}
      >
        <motion.div
          style={{ x: shouldReduceMotion ? 0 : x }}
          className="flex h-full w-max"
        >
          {Array.from(
            { length: shouldReduceMotion ? 1 : copies },
            (_, copyIndex) => (
              <ul
                key={copyIndex}
                ref={copyIndex === 0 ? firstGroupRef : undefined}
                role="list"
                aria-hidden={copyIndex > 0 ? true : undefined}
                className="
                flex h-full w-max shrink-0
                gap-gallery-gap pr-gallery-gap
              "
              >
                {items.map((card, cardIndex) => (
                  <li
                    key={card.id}
                    className="aspect-editorial h-full shrink-0"
                  >
                    <EditorialCard
                      card={card}
                      priority={copyIndex === 0 && cardIndex === 0}
                      loading={shouldReduceMotion ? undefined : "eager"}
                    />
                  </li>
                ))}
              </ul>
            ),
          )}
        </motion.div>

        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={
              isPaused
                ? "Retomar movimento dos cards"
                : "Pausar movimento dos cards"
            }
          ></button>
        )}
      </section>
    </ImageHover>
  );
}
