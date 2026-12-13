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
    modal: {
      slots: {
        overlay: "bg-ctp-crust/70 backdrop-blur-sm",
        content: "bg-ctp-mantle ring-ctp-surface0 divide-ctp-surface0",
      },
    },
    accordion: {
      slots: {
        label: "flex flex-1 items-baseline justify-between gap-3",
        trigger:
          "text-base sm:text-xl text-ctp-text transition-colors duration-300 hover:text-ctp-lavender",
        body: "text-sm sm:text-base text-ctp-subtext0",
        trailingIcon:
          "text-ctp-overlay1 transition-[color,transform,rotate] duration-300 group-hover:text-ctp-lavender",
        leadingIcon: "text-ctp-overlay1",
        item: "border-ctp-surface0",
      },
    },
  },
});
