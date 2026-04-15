export interface Subcategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food', subcategories: [] },
  { id: '2', name: 'Transport', subcategories: [] },
  { id: '3', name: 'Home', subcategories: [] },
  { id: '4', name: 'Entertainment', subcategories: [] },
  { id: '5', name: 'Health', subcategories: [] },
  { id: '6', name: 'Other', subcategories: [] },
];
