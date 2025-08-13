export enum FIELD_TYPES {
  DROPDOWN = 'dropdown',
  TITLE = 'label',
  QUESTION = 'question',
}

export enum FIELD_NAMES {
  GENERAL = 'general_info',
  INCOME = 'income',
  ASSET = 'asset',
  MEDICAL = 'medical',
  EDUCATION = 'education',
  MEMBER = 'member_info',
  DEFAULT = '',
  ALL = 'ALL',
}

export type FIELDTYPE = FIELD_TYPES.DROPDOWN | FIELD_TYPES.TITLE | FIELD_TYPES.QUESTION;
export type FIELDNAMETYPE =
  | FIELD_NAMES.GENERAL
  | FIELD_NAMES.INCOME
  | FIELD_NAMES.ASSET
  | FIELD_NAMES.MEDICAL
  | FIELD_NAMES.EDUCATION
  | FIELD_NAMES.DEFAULT
  | FIELD_NAMES.ALL;

export interface IFormInput {
  comment: string;
}
