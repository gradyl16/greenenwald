import type { BlogCollectionItem } from "@nuxt/content";

export type PostSummary = Pick<
  BlogCollectionItem,
  "path" | "title" | "description" | "date" | "tags" | "draft"
>;

export const queryPosts = () => {
  const query = queryCollection("blog");
  return import.meta.dev ? query : query.where("draft", "=", false);
};
