export type AccentColor = "pink" | "blue" | "teal" | "yellow" | "peach";

export interface MenuItem {
  label: string;
  to: string;
  icon: string;
  color: AccentColor;
}
