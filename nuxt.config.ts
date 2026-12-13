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
  },
  modules: [
    "@nuxt/ui",
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/content",
    "@nuxthub/core",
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
