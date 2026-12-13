export const useBlogPost = () => {
  const route = useRoute();

  return useAsyncData(
    () => route.path,
    () => queryPosts().path(route.path).first(),
  );
};
