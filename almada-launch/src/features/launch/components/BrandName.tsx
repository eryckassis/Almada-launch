import type { BrandNameProps } from "@/features/launch/types/launch.types";

export function BrandName({ name }: BrandNameProps) {
  return (
    <p
      className="
        text-brand font-normal leading-[0.8]
        compact:leading-[1.2]
      "
    >
      {name}
    </p>
  );
}
