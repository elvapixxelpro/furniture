import type { APIRoute } from "astro";
import { ARTICLES, getAllProducts } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const GET: APIRoute = async () => {
  const now = new Date().toISOString();
  const products = getAllProducts();

  const staticPaths = [
    { path: "/", priority: "1.0", changefreq: "daily" },
    { path: "/produk", priority: "0.95", changefreq: "daily" },
    { path: "/paket-gift-set", priority: "0.9", changefreq: "weekly" },
    { path: "/portofolio", priority: "0.8", changefreq: "weekly" },
    { path: "/cara-pesan", priority: "0.75", changefreq: "monthly" },
    { path: "/artikel", priority: "0.8", changefreq: "weekly" },
    { path: "/rfq-cart", priority: "0.6", changefreq: "monthly" },
  ];

  const productUrls = products.map(
    (p) => `  <url>
    <loc>${SITE_URL}/produk/${p.slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
  );

  const articleUrls = ARTICLES.map(
    (a) => `  <url>
    <loc>${SITE_URL}/artikel/${a.slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>`
  );

  const staticUrls = staticPaths.map(
    (item) => `  <url>
    <loc>${SITE_URL}${item.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...productUrls, ...articleUrls].join("\n")}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
