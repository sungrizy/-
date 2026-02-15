
export interface StatItem {
  id: string;
  label: string;
  value: number;
  delta?: number;
  critical?: boolean;
}

export enum DashboardLayout {
  DESKTOP = 'desktop',
  MOBILE = 'mobile'
}
