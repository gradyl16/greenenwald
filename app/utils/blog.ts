export const queryPosts = () => {
  const query = queryCollection("blog");
  return import.meta.dev ? query : query.where("draft", "=", false);
};

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
