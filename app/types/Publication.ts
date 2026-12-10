export interface Publication {
  title: string;
  authors: string[];
  pdf?: string;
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
