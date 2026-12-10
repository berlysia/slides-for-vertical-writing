import type { SlideEntry } from "../lib/slides";
import { SourceBadge } from "./SourceBadge";

function formatDate(date: string): string {
  return date.replaceAll("-", ".");
}

export function SlideCard({
  slide,
  featured = false,
}: {
  readonly slide: SlideEntry;
  readonly featured?: boolean;
}) {
  return (
    <article
      className={`tw:group tw:relative tw:flex tw:h-full tw:flex-col tw:overflow-hidden tw:rounded-2xl tw:bg-white tw:ring-1 tw:ring-keyColor-200 tw:transition tw:duration-200 tw:hover:-translate-y-0.5 tw:hover:shadow-lg tw:hover:shadow-keyColor-200/60 tw:hover:ring-keyColor-300 ${
        featured ? "tw:md:flex-row" : ""
      }`}
    >
      <div
        className={`tw:aspect-video tw:shrink-0 tw:overflow-hidden tw:bg-keyColor-100 ${
          featured ? "tw:md:w-3/5" : ""
        }`}
      >
        {slide.thumbnailUrl ? (
          <img
            src={slide.thumbnailUrl}
            alt=""
            width={1440}
            height={810}
            loading={featured ? "eager" : "lazy"}
            decoding="async"
            className="tw:h-full tw:w-full tw:object-cover tw:transition tw:duration-300 tw:group-hover:scale-[1.02]"
          />
        ) : (
          <div className="tw:flex tw:h-full tw:items-center tw:justify-center tw:p-6 tw:text-center tw:font-semibold tw:text-keyColor-700">
            {slide.talkTitle}
          </div>
        )}
      </div>
      <div className="tw:flex tw:grow tw:flex-col tw:gap-2 tw:p-5">
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-x-3 tw:gap-y-1 tw:text-xs">
          <SourceBadge source={slide.source} />
          <time
            dateTime={slide.date}
            className="tw:font-medium tw:tabular-nums tw:text-gray-500"
          >
            {formatDate(slide.date)}
          </time>
          {slide.eventTitle && (
            <span className="tw:rounded-full tw:bg-keyColor-100 tw:px-2.5 tw:py-0.5 tw:font-medium tw:text-keyColor-800">
              {slide.eventTitle}
            </span>
          )}
        </div>
        <h2
          className={`tw:font-bold tw:leading-snug tw:text-balance ${
            featured ? "tw:text-2xl" : "tw:text-lg"
          }`}
        >
          <a
            href={slide.href}
            className="tw:text-ink tw:no-underline tw:after:absolute tw:after:inset-0 tw:group-hover:text-keyColor-700"
            {...(slide.source === "speakerdeck"
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {slide.talkTitle}
          </a>
        </h2>
        {slide.description && (
          <p className="tw:text-sm tw:leading-relaxed tw:text-gray-600">
            {slide.description}
          </p>
        )}
      </div>
    </article>
  );
}
