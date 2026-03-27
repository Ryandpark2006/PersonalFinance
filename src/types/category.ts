export enum Category {
  FoodAndDining = "Food & Dining",
  Shopping = "Shopping",
  Transportation = "Transportation",
  Housing = "Housing",
  Subscriptions = "Subscriptions",
  Health = "Health",
  Entertainment = "Entertainment",
  Education = "Education",
  PersonalCare = "Personal Care",
  Gifts = "Gifts",
  Income = "Income",
  Utilities = "Utilities",
  Travel = "Travel",
  Uncategorized = "Uncategorized",
}

export type CategorySummary = {
  readonly category: Category;
  readonly total: number;
  readonly transactions: readonly CategorizedTransaction[];
};

export type CategorizedTransaction = {
  readonly id: string;
  readonly name: string;
  readonly merchantName: string | null;
  readonly amount: number;
  readonly date: string;
  readonly category: Category;
  readonly accountId: string;
};
