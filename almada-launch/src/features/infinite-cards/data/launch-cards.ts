import type { EditorialCardData } from "@/features/infinite-cards/types/infinite-cards.types";

export const launchCards = [
  {
    id: "editorial-01",
    src: "/images/collection-right.png",
    alt: "Editorial de moda, look 01",
  },
  {
    id: "editorial-02",
    src: "/images/Principal-right.jpg",
    alt: "Editorial de moda, look 01",
  },
  {
    id: "editorial-03",
    src: "/images/Hero-right.png",
    alt: "Editorial de moda, look 01",
  },
  {
    id: "editorial-04",
    src: "/images/white-coat-01.png",
    alt: "Editorial de moda, look 01",
  },
  {
    id: "editorial-05",
    src: "/images/blazer-white 1.png",
    alt: "Editorial de moda, look 01",
  },
  {
    id: "editorial-06",
    src: "/images/white-shirt.png",
    alt: "Editorial de moda, look 01",
  },
] as const satisfies readonly EditorialCardData[];
