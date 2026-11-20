import type {
  CountdownUnit,
  LaunchConfig,
  SocialLink,
} from "@/features/launch/types/launch.types";

export const launchConfig: LaunchConfig = {
  brandName: "ALMADA®",
  title: "COMING SOON",
  targetDate: "2027-01-06T13:29:46-03:00",
  subscriptionEndpoint: null,
};

export const countdownUnits = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const satisfies readonly CountdownUnit[];

export const socialLinks = [
  {
    network: "instagram",
    label: "Instagram",
    href: null,
  },
  {
    network: "facebook",
    label: "Facebook",
    href: null,
  },
  {
    network: "twitter",
    label: "X / Twitter",
    href: null,
  },
  {
    network: "linkedin",
    label: "LinkedIn",
    href: null,
  },
] as const satisfies readonly SocialLink[];
