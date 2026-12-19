import type { SlideSource } from "../lib/slides";

function BrowserIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.5" />
      <path d="M1.75 5.75h12.5" />
      <path d="M5.5 8.5 4 10l1.5 1.5M10.5 8.5 12 10l-1.5 1.5" />
    </svg>
  );
}

function SlidesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <rect x="1.75" y="2.25" width="12.5" height="8.5" rx="1" />
      <path d="M8 10.75v3M5.5 13.75h5" />
      <path
        d="M6.75 4.75 10 6.5l-3.25 1.75z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

const badges = {
  html: {
    label: "HTML",
    title: "このサイトの HTML スライド",
    Icon: BrowserIcon,
    className: "tw:bg-white tw:text-keyColor-700 tw:ring-keyColor-300",
  },
  speakerdeck: {
    label: "Speaker Deck",
    title: "Speaker Deck で公開しているスライド",
    Icon: SlidesIcon,
    className: "tw:bg-slate-100 tw:text-slate-700 tw:ring-slate-300",
  },
} as const;

export function SourceBadge({ source }: { readonly source: SlideSource }) {
  const { label, title, Icon, className } = badges[source];
  return (
    <span
      title={title}
      className={`tw:inline-flex tw:items-center tw:gap-1 tw:rounded-md tw:px-1.5 tw:py-0.5 tw:font-semibold tw:ring-1 ${className}`}
    >
      <Icon />
      {label}
    </span>
  );
}
