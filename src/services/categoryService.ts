import { StorageService } from './storageService';
import { DEFAULT_CATEGORIES, type Category, type Subcategory } from '../models/category.model';

const STORAGE_KEY = 'finance_categories';

export const CategoryService = {
  getCategories(): Category[] {
    const categories = StorageService.get<Category[]>(STORAGE_KEY);
    if (!categories) {
      // Initialize with default categories if empty
      StorageService.set(STORAGE_KEY, DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }
    return categories;
  },

  addSubcategory(categoryId: string, name: string): Category[] {
    const categories = this.getCategories();
    const updatedCategories = categories.map(cat => {
      if (cat.id === categoryId) {
        const newSub: Subcategory = {
          id: Date.now().toString(),
          name
        };
        return {
          ...cat,
          subcategories: [...cat.subcategories, newSub]
        };
      }
      return cat;
    });
    StorageService.set(STORAGE_KEY, updatedCategories);
    return updatedCategories;
  },

  resetToDefault(): void {
    StorageService.set(STORAGE_KEY, DEFAULT_CATEGORIES);
  }
};
