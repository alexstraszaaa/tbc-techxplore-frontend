export interface Template {
  id: number;
  name: string;
  recurring: boolean;
  active: boolean;
  totalDeclarations?: number;
}

export interface TemplateStat {
  label: string;
  value: number;
  icon: string;
  color: string;
}