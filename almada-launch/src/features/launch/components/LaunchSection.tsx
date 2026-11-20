import { BrandName } from "@/features/launch/components/BrandName";
import { ComingSoon } from "@/features/launch/components/ComingSoon";
import { Countdown } from "@/features/launch/components/CountDown";
import { NotifyForm } from "@/features/launch/components/NotifyForm";
import { SocialBadges } from "@/features/launch/components/SocialBadges";
import { launchConfig, socialLinks } from "@/features/launch/data/launch.data";
import { subscribeToLaunch } from "@/features/launch/services/subscribe-to-launch";

export function LaunchSection() {
  return (
    <section
      aria-labelledby="launch-title"
      className="
        flex shrink-0 flex-col items-center
        gap-launch-mobile text-center
        compact:gap-section
      "
    >
      <div
        className="
          flex w-full flex-col items-center
          gap-launch-mobile compact:gap-launch-tight
        "
      >
        <BrandName name={launchConfig.brandName} />

        <div
          className="
            flex w-full flex-col items-center
            gap-2.5 compact:gap-launch-tight
          "
        >
          <Countdown targetDate={launchConfig.targetDate} />

          <ComingSoon title={launchConfig.title} />
        </div>
      </div>

      <NotifyForm onSubscribe={subscribeToLaunch} />

      <div
        className="
          compact:absolute compact:bottom-gutter
          compact:left-gutter
        "
      >
        <SocialBadges links={socialLinks} />
      </div>
    </section>
  );
}
