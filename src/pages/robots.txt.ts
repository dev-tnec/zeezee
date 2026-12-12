import type { GetServerSideProps } from "next";
import { SITE_URL } from "@/lib/site-url";

// Rendered per request so the sitemap reference is always absolute.

const ROBOTS = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.write(ROBOTS);
  res.end();
  return { props: {} };
};

export default function RobotsTxt() {
  return null;
}
