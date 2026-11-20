import type { ReactNode } from "react";
import type {
  SocialBadgesProps,
  SocialNetwork,
} from "@/features/launch/types/launch.types";

const icons: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M13.5 20v-7h2l.5-3h-2.5V8.5c0-1 .5-1.5 1.5-1.5h1V4.5h-2c-2.5 0-4 1.5-4 4V10H8v3h2v7" />
    </>
  ),
  twitter: (
    <path
      fill="currentColor"
      stroke="none"
      d="M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.81-2.27 8.2 8.2 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.65 11.65 0 0 1-8.46-4.29 4.1 4.1 0 0 0 1.27 5.48 4.1 4.1 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.41a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.35 8.35 0 0 0 22 5.92Z"
    />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M8 10v7M8 7h.01M12 17v-7M12 13a3 3 0 0 1 6 0v4" />
    </>
  ),
};

const badgeClassName =
  "inline-flex size-social-badge items-center justify-center " +
  "bg-ink text-inverse";

export function SocialBadges({ links }: SocialBadgesProps) {
  return (
    <nav aria-label="Redes sociais">
      <ul role="list" className="flex items-center gap-1">
        {links.map(({ network, label, href }) => {
          const icon = (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="size-3.5"
            >
              {icons[network]}
            </svg>
          );

          return (
            <li key={network}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} — abre em nova aba`}
                  className={badgeClassName}
                >
                  {icon}
                </a>
              ) : (
                <span
                  role="img"
                  aria-label={`${label} — link em breve`}
                  title={`${label} — link em breve`}
                  className={badgeClassName}
                >
                  {icon}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
