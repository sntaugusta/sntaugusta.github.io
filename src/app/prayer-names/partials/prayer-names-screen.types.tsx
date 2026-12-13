export interface IPayerNamesItem {
  name: string;
  cause: string;
}

export interface IPayerNamesItemList {
  content: IPayerNamesItem[];
  direction: PayerNamesDirection;
}

export type PayerNamesDirection = 'left' | 'right' | 'header' | 'footer';

export type PayerNamesList = {
  [key in PayerNamesDirection]: IPayerNamesItem[];
};
