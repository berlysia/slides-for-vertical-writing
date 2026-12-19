import { Link } from "honox/server";
import { jsxRenderer } from "hono/jsx-renderer";
import { SITE_NAME, SITE_URL } from "../constant";
import { readClientManifest } from "../lib/manifest";

export default jsxRenderer(({ children, title, description }) => {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  return (
    <html lang="ja">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{pageTitle}</title>
        {description && <meta name="description" content={description} />}
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="ja_JP" />
        {description && (
          <meta property="og:description" content={description} />
        )}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@berlysia" />
        <meta name="theme-color" content="#fdf2f8" />
        <meta name="Hatena::Bookmark" content="nocomment" />
        <link rel="author" href="https://www.hatena.ne.jp/berlysia/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossorigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@100..900&family=Noto+Sans+JP:wght@100..900&family=Zen+Kaku+Gothic+New&display=swap"
          rel="stylesheet"
        />
        <Link
          href="/app/style.css"
          rel="stylesheet"
          manifest={readClientManifest()}
        />
      </head>
      <body>{children}</body>
    </html>
  );
});
