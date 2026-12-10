import type { MenuItem } from "~/types/NavigationItem";

export const useMenu = () => {
  const route = useRoute();
  const isBlog = computed(() => route.path.startsWith("/blog"));

  const staticItems: MenuItem[] = [
    { label: "Home", icon: "uil:home", iconClass: "text-ctp-pink", to: "/" },
    {
      label: "Blog",
      icon: "uil:laptop",
      iconClass: "text-ctp-blue",
      to: "/blog",
    },
    {
      label: "CV",
      icon: "uil:file-alt",
      iconClass: "text-ctp-teal",
      to: "/Greenenwald_CV_2026.pdf",
      target: "_blank",
      external: true,
    },
  ];

  const homeIntra: MenuItem[] = [
    {
      label: "About",
      icon: "uil:user",
      iconClass: "text-ctp-mauve",
      to: "#about",
    },
    {
      label: "News",
      icon: "uil:newspaper",
      iconClass: "text-ctp-peach",
      to: "#news",
    },
    {
      label: "Publications",
      icon: "uil:book-open",
      iconClass: "text-ctp-green",
      to: "#publications",
    },
  ];

  const blogIntra: MenuItem[] = [
    {
      label: "About",
      icon: "uil:document-info",
      iconClass: "text-ctp-mauve",
      to: "/blog#about",
    },
    {
      label: "Recent Posts",
      icon: "uil:bolt",
      iconClass: "text-ctp-yellow",
      to: "/blog#recent",
    },
  ];

  const menuItems = computed(() => ({
    intraItems: isBlog.value ? blogIntra : homeIntra,
    interItems: staticItems,
  }));

  return { menuItems };
};
