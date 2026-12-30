export interface NewsItem {
  label: string;
  icon: string;
  date?: string;
  content: string;
}

export interface AccentedNewsItem extends NewsItem {
  accent: string;
}
