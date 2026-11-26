import type { IconName } from "@/lib/site";

const paths: Record<IconName, React.ReactNode> = {
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" opacity=".5" /></>,
  factory: <><path d="M3 21V10l5 3v-3l5 3v-3l5 3V4h3v17z" /><path d="M7 17h2M12 17h2" /></>,
  badge: <><circle cx="12" cy="9" r="6" /><path d="M8.5 13.8 7 22l5-3 5 3-1.5-8.2" /><path d="M9.5 9l1.8 1.8L15 7.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5" /><circle cx="17" cy="9" r="2.7" /><path d="M17 14c2.6 0 4.2 1.7 4.6 4.5" /></>,
  tools: <><path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5" /><path d="M4 4l5 5M3 8l1-5 5-1" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  phone: <path d="M5 3.5h3.5l2 5-2.5 1.6a11 11 0 0 0 5.9 5.9l1.6-2.5 5 2V19a2 2 0 0 1-2 2A17.5 17.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" />,
  chat: <><path d="M4 20.5l1.3-4A8.5 8.5 0 1 1 8.4 19.3z" /><path d="M9 9.2c0 3 2.6 5.6 5.6 5.6l1.2-1.5-1.8-1-.9.8a4 4 0 0 1-2.4-2.4l.8-.9-1-1.8z" fill="currentColor" stroke="none" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></>,
  pin: <><path d="M12 21.5s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9.5" r="2.6" /></>,
  arrow: <path d="M4 12h16M13 5l7 7-7 7" />,
  down: <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></>,
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  download: <><path d="M12 4v11M7 10.5l5 5 5-5" /><path d="M4 18.5V20h16v-1.5" /></>,
  upload: <><path d="M12 16V5M7 9.5l5-5 5 5" /><path d="M4 18.5V20h16v-1.5" /></>,
};

/**
 * Line icon. `flip` mirrors directional icons (arrows) on right-to-left pages.
 */
export function Icon({ name, className = "size-5", flip = false }: { name: IconName; className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${className} shrink-0 ${flip ? "rtl:-scale-x-100" : ""}`}
    >
      {paths[name]}
    </svg>
  );
}
