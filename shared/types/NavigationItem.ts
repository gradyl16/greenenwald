export interface NavigationItem {
  label?: string;
  to: string;
  target?: string;
  external?: boolean;
  class?: string;
}

export interface MenuItem extends NavigationItem {
  label: string;
  icon?: string;
  iconClass?: string;
}
