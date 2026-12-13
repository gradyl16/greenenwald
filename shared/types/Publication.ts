export interface Publication {
  title: string;
  authors: string[];
  pdf?: string;
  slides?: string;
  code?: string;
  bibtex?: string;
  venue: {
    name: string;
    date: string;
    loc: string;
    url: string;
  };
  published: boolean;
  award?: {
    title: string;
  };
}
