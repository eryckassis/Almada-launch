import { useReducedMotion } from "framer-motion";
import { ShinyText } from "@/components/ui";
import type { ComingSoonProps } from "@/features/launch/types/launch.types";

export function ComingSoon({ title }: ComingSoonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <h1
      id="launch-title"
      className="
        w-full whitespace-nowrap text-display-fit
        font-normal uppercase wide:text-display
      "
    >
      <ShinyText
        text={title}
        color="#000000"
        shineColor="#888888"
        speed={4}
        shineWidth={40}
        softness={0.8}
        trigger="loop"
        delay={0}
        angle={120}
        bands={1}
        glow={0}
        direction="left"
        easing="smooth"
        yoyo={false}
        followPointer={false}
        pauseOnHover={false}
        disabled={Boolean(shouldReduceMotion)}
      />
    </h1>
  );
}
