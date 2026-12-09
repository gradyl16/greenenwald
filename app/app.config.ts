export default defineAppConfig({
  icon: {
    mode: "css",
    cssLayer: "base",
  },
  ui: {
    colors: {
      primary: "ctp-mauve",
      secondary: "ctp-blue",
      success: "ctp-green",
      info: "ctp-sky",
      warning: "ctp-yellow",
      error: "ctp-red",
      neutral: "gray",
    },
    accordion: {
      slots: {
        trigger: "text-xl text-ctp-text hover:text-ctp-mauve",
        body: "text-base text-ctp-subtext1",
        trailingIcon: "text-ctp-overlay1",
        leadingIcon: "text-ctp-mauve",
        item: "border-ctp-surface0",
      },
    },
  },
});
