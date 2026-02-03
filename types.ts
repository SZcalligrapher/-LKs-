
export interface Site {
  kind: string;
  id: number;
  title: string;
  href: string;
  slogan: string;
  kind_name: string;
  star: string | null;
  icon: string;
}

export interface GroupedSites {
  [key: string]: Site[];
}
