import type { APIRoute } from "astro";
import { SITE_URL } from "@/lib/seo";

export const GET: APIRoute = async () => {
  const txt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(txt, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
