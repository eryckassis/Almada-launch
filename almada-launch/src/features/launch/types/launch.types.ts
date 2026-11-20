export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CountdownUnit {
  key: keyof CountdownValues;
  label: string;
}

export interface CountdownProps {
  targetDate: string;
}

export interface BrandNameProps {
  name: string;
}

export interface ComingSoonProps {
  title: string;
}

export interface NotifyFormProps {
  onSubscribe: (email: string) => Promise<void>;
}

export type NotifyStatus = "idle" | "submitting" | "success" | "error";

export type SocialNetwork = "instagram" | "facebook" | "twitter" | "linkedin";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string | null;
}

export interface SocialBadgesProps {
  links: readonly SocialLink[];
}

export interface LaunchConfig {
  brandName: string;
  title: string;
  targetDate: string;
  subscriptionEndpoint: string | null;
}
