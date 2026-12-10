import { SITE_NAME } from "../constant";

export function Header() {
  return (
    <header className="tw:sticky tw:top-0 tw:z-10 tw:h-12 tw:w-full tw:border-b tw:border-keyColor-200 tw:bg-keyColor-50/85 tw:backdrop-blur">
      <div className="tw:mx-auto tw:flex tw:h-full tw:max-w-screen-lg tw:items-center tw:justify-between tw:px-4">
        <a
          className="tw:text-lg tw:font-semibold tw:tracking-tight tw:text-ink tw:no-underline tw:hover:text-keyColor-600"
          href="/"
        >
          {SITE_NAME}
        </a>
        <a
          href="https://berlysia.net"
          className="tw:block tw:rounded-md tw:transition tw:hover:opacity-80"
        >
          <img
            src="/static/avatar/avatar-128.webp"
            alt="berlysia.net へ"
            width={32}
            height={32}
            decoding="async"
            className="tw:block tw:rounded-md tw:border tw:border-keyColor-100"
          />
        </a>
      </div>
    </header>
  );
}
