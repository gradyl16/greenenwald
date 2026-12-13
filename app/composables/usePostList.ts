export const usePostList = () =>
  useAsyncData("blog-posts", () =>
    queryPosts()
      .select("path", "title", "description", "date", "tags", "draft")
      .order("date", "DESC")
      .all(),
  );
