// Public origin of the landing site. NEXT_PUBLIC_SITE_URL wins in every
// deployment; the fallback is the production domain so generated files stay
// absolute even when the env var is missing.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zeezee-polar.onrender.com"
).replace(/\/$/, "");
