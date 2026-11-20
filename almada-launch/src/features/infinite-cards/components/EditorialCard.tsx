import type { EditorialCardProps } from "@/features/infinite-cards/types/infinite-cards.types";

export function EditorialCard({
  card,
  priority = false,
  loading,
}: EditorialCardProps) {
  return (
    <figure
      data-hover-image=""
      data-hover-shader=""
      data-hover-src={card.src}
      className="h-full w-full overflow-hidden rounded-card bg-surface data-[hover-active=true]:[&_[data-hover-media]]:invisible"
    >
      <img
        data-hover-media=""
        src={card.src}
        alt={card.alt}
        loading={loading ?? (priority ? "eager" : "lazy")}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className="block h-full w-full object-cover object-center"
      />
    </figure>
  );
}
