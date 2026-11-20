import { InfiniteCards, launchCards } from "@/features/infinite-cards";
import { LaunchSection } from "@/features/launch";

export function LaunchPage() {
  return (
    <div
      className="
        relative flex min-h-svh flex-col gap-launch-mobile p-gutter
        compact:h-svh compact:gap-section
      "
    >
      <div
        className="
          -mx-gutter h-gallery-mobile shrink-0
          compact:h-auto compact:min-h-0 compact:flex-1
        "
      >
        <InfiniteCards
          items={launchCards}
          label="Editorial da coleção Almada"
        />
      </div>

      <LaunchSection />
    </div>
  );
}
