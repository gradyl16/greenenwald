import Fuse from "fuse.js";

export interface SearchResult {
  path: string;
  title: TextPart[];
  excerpt: TextPart[];
}

const LIMIT = 12;
const EXCERPT_LENGTH = 120;

export const useBlogSearch = () => {
  const term = ref("");

  const { data: posts } = usePostList();
  const {
    data: sections,
    status,
    execute,
  } = useLazyAsyncData(
    "blog-search",
    () => queryCollectionSearchSections("blog"),
    { server: false, immediate: false },
  );

  const load = () => {
    if (!sections.value) execute();
  };

  const entries = computed(() => {
    const published = new Set((posts.value ?? []).map((post) => post.path));
    return (sections.value ?? [])
      .filter((section) => published.has(section.id.split("#")[0]!))
      .map((section) => ({
        path: section.id,
        title: [...section.titles, section.title].join(" › "),
        content: section.content,
      }));
  });

  const fuse = computed(
    () =>
      new Fuse(entries.value, {
        keys: ["title", "content"],
        ignoreLocation: true,
        includeMatches: true,
        threshold: 0.1,
      }),
  );

  const results = computed<SearchResult[]>(() => {
    const query = term.value.trim();
    if (!query)
      return entries.value
        .filter((entry) => !entry.path.includes("#"))
        .slice(0, LIMIT)
        .map(({ path, title, content }) => ({
          path,
          title: highlight(title, []),
          excerpt: highlight(content, [], EXCERPT_LENGTH),
        }));

    return fuse.value
      .search(query, { limit: LIMIT })
      .map(({ item, matches }) => {
        const ranges = (key: string) =>
          (matches?.find((match) => match.key === key)?.indices ?? []).filter(
            ([from, to]) => to - from + 1 >= query.length,
          );
        return {
          path: item.path,
          title: highlight(item.title, ranges("title")),
          excerpt: highlight(item.content, ranges("content"), EXCERPT_LENGTH),
        };
      });
  });

  const loading = computed(
    () => status.value === "idle" || status.value === "pending",
  );

  return { term, results, loading, load };
};
