// Reusable document <head> for every page: title, description, canonical,
// Open Graph/Twitter cards, and JSON-LD. NEXT_PUBLIC_SITE_URL is optional;
// when unset, absolute URLs are omitted so dev never emits broken links.
import Head from "next/head";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_DESCRIPTION } from "@/lib/brand";
import { SITE_URL } from "@/lib/site-url";

// Escape <, >, & so a JSON-LD value can never break out of the script tag.
function safeJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  ogType?: "website" | "article" | "profile";
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function Seo({
  title,
  description = BRAND_DESCRIPTION,
  path,
  ogType = "website",
  noindex = false,
  jsonLd,
}: SeoProps) {
  const fullTitle = title ? `${title} - ${BRAND_NAME}` : `${BRAND_NAME} - ${BRAND_TAGLINE}`;
  const url = SITE_URL && path ? `${SITE_URL}${path}` : undefined;
  const image = SITE_URL ? `${SITE_URL}/og.svg` : undefined;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? (
        <meta name="robots" content="noindex,nofollow" />
      ) : (
        <meta name="robots" content="index,follow" />
      )}
      {url && <link rel="canonical" href={url} />}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={BRAND_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="en_US" />
      {url && <meta property="og:url" content={url} />}
      {image && <meta property="og:image" content={image} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      )}
    </Head>
  );
}
