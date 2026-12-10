const links = [
  { href: "https://berlysia.net", label: "berlysia.net" },
  { href: "https://blog.berlysia.net", label: "blog.berlysia.net" },
  {
    href: "https://github.com/berlysia/slides-for-vertical-writing",
    label: "GitHub",
  },
];

export function Footer() {
  return (
    <footer className="tw:mt-16 tw:border-t tw:border-keyColor-200">
      <div className="tw:mx-auto tw:flex tw:max-w-screen-lg tw:flex-col tw:gap-3 tw:px-4 tw:py-8 tw:text-sm tw:text-gray-500 tw:sm:flex-row tw:sm:items-center tw:sm:justify-between">
        <nav>
          <ul className="tw:flex tw:flex-wrap tw:gap-x-5 tw:gap-y-1">
            {links.map((link) => (
              <li>
                <a
                  href={link.href}
                  className="tw:underline-offset-4 tw:hover:text-keyColor-600 tw:hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>&copy; berlysia</p>
      </div>
    </footer>
  );
}
