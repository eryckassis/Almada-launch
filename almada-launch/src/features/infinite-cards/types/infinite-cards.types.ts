export interface EditorialCardData {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
}

export interface EditorialCardProps {
  card: EditorialCardData;
  priority?: boolean;
  loading?: "eager" | "lazy";
}

export interface InfiniteCardsProps {
  items: readonly EditorialCardData[];
  label: string;
}
