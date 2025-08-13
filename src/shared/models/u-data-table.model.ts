/* eslint-disable check-file/filename-naming-convention */
export interface Data {
  id: number;
  calories: number;
  carbs: number;
  fat: number;
  name: string;
  protein: number;
}
export interface HeadCell {
  disablePadding: boolean;
  id: any;
  // id: keyof Data;
  label: string;
  numeric: boolean;
}

export type Order = 'asc' | 'desc';
