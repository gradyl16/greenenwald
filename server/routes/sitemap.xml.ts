import { queryCollection } from "@nuxt/content/nitro";

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public;
  const posts = await queryCollection(event, "blog")
    .where("draft", "=", false)
    .select("path", "date", "updated")
    .all();

  const latest = posts
    .map((p) => p.updated ?? p.date)
    .sort()
    .at(-1);

  const urls = [
    { loc: siteUrl, lastmod: undefined },
    { loc: `${siteUrl}/blog`, lastmod: latest },
    { loc: `${siteUrl}/blog/archive`, lastmod: latest },
    ...posts.map((post) => ({
      loc: `${siteUrl}${post.path}`,
      lastmod: post.updated ?? post.date,
    })),
  ];

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, lastmod }) =>
      `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
  )
  .join("\n")}
</urlset>
`;
});
