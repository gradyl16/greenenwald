export const isExternalUrl = (url: string) =>
  /^(?:[a-z]+:|\/\/)/i.test(url) || /^\/[^#?]*\.\w+$/.test(url);
