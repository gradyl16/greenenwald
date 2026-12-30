const IGNORED = ["with", "from", "into"];

const person = (name: string) => {
  const parts = name.split(" ");
  return `${parts.at(-1)}, ${parts.slice(0, -1).join(" ")}`;
};

const escape = (text: string) => text.replace(/&/g, "\\&");

export const toBibtex = ({ title, authors, venue }: Publication) => {
  const lastName = authors[0]!.split(" ").at(-1)!.toLowerCase();
  const year = new Date(venue.date).getFullYear();
  const word =
    title
      .toLowerCase()
      .split(/\W+/)
      .find((w) => w.length > 3 && !IGNORED.includes(w)) ?? "paper";
  return [
    `@inproceedings{${lastName}${year}${word},`,
    `  title     = {${escape(title)}},`,
    `  author    = {${authors.map(person).join(" and ")}},`,
    `  booktitle = {${escape(venue.name)}},`,
    `  year      = {${year}},`,
    `}`,
  ].join("\n");
};
