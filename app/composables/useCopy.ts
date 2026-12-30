export const useCopy = () => {
  const copied = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      copied.value = true;
      clearTimeout(timer);
      timer = setTimeout(() => (copied.value = false), 1500);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  onBeforeUnmount(() => clearTimeout(timer));

  return { copied, copy };
};
