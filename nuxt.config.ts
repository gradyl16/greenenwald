import { execFileSync } from "node:child_process";

// Date of the last commit to a post, if it was edited after being published
const lastEdited = (path: string, published: string) => {
  try {
    const dates = execFileSync(
      "git",
      ["log", "--follow", "--format=%as", "--", path],
      { encoding: "utf8" },
    )
      .trim()
      .split("\n");
    const latest = dates[0]!;
    return latest > dates.at(-1)! && latest > published ? latest : undefined;
  } catch {
    return undefined;
  }
};

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      script: [
        {
          tagPosition: "head",
          innerHTML: `{
            const dark = localStorage.getItem("theme") !== "light";
            document.documentElement.classList.add(
              dark ? "dark" : "light",
              dark ? "frappe" : "latte",
            );
          }`,
        },
      ],
      link: [
        {
          rel: "preload",
          href: "/fonts/ProximaNovaRegular.woff2",
          as: "font",
          type: "font/woff2",
          crossorigin: "",
        },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
        {
          rel: "alternate",
          type: "application/rss+xml",
          title: "Mental Overflow",
          href: "/blog/rss.xml",
        },
      ],
    },
    pageTransition: {
      name: "page",
      mode: "out-in",
    },
    layoutTransition: {
      name: "layout",
      mode: "out-in",
    },
  },
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
  routeRules: {
    "/": { prerender: true },
    "/blog": { prerender: true },
    "/blog/**": { prerender: true },
  },
  nitro: {
    preset: "cloudflare_pages_static",
    prerender: {
      crawlLinks: true,
      routes: ["/sitemap.xml", "/blog/rss.xml"],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: "https://greenenwald.com",
    },
  },
  modules: [
    "@nuxt/ui",
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/content",
  ],
  content: {
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 3 },
        highlight: {
          theme: { default: "catppuccin-latte", dark: "catppuccin-frappe" },
          langs: [
            "bash",
            "shell",
            "python",
            "javascript",
            "typescript",
            "json",
            "vue",
            "html",
            "css",
          ],
        },
      },
    },
  },
  hooks: {
    "content:file:afterParse"({ file, content }) {
      if (!file.id.startsWith("blog/")) return;
      const words = file.body
        .replace(/^---[\s\S]*?---/, "")
        .replace(/```[\s\S]*?```/g, "")
        .split(/\s+/)
        .filter(Boolean).length;
      content.readingTime = Math.max(1, Math.round(words / 200));
      content.updated = lastEdited(
        `content/${file.id.replace(/^blog\//, "")}`,
        String(content.date),
      );
    },
  },
  icon: {
    fallbackToApi: false,
    clientBundle: {
      scan: true,
      // used inside Nuxt UI, so the scan of app/ misses them
      icons: [
        "lucide:arrow-down",
        "lucide:arrow-up",
        "lucide:check",
        "lucide:chevron-down",
        "lucide:chevron-right",
        "lucide:loader-circle",
        "lucide:refresh-cw",
        "lucide:search",
        "lucide:x",
      ],
    },
  },
  ui: {
    fonts: false,
    colorMode: false,
  },
  css: ["~/assets/css/main.css"],
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: "2024-11-27",
});
