export interface NavigationIcon {
  name: string;
  size?: string;
  mode?: "css" | "svg";
  class?: string;
}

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

export interface LinkItem extends NavigationItem {
  icon?: NavigationIcon;
  ariaLabel?: string;
}
