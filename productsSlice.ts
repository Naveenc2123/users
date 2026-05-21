// store/productsSlice.ts
export interface FilterState {
  searchQuery:      string;
  selectedCategory: string;
  minPrice:         number;
  maxPrice:         number;
  sortBy:           "default" | "price-low" | "price-high" | "rating";
}

export interface ProductsSlice {
  filters:        FilterState;
  setSearchQuery: (query: string) => void;
  setCategory:    (category: string) => void;
  setPriceRange:  (min: number, max: number) => void;
  setSortBy:      (sort: FilterState["sortBy"]) => void;
  resetFilters:   () => void;
}

const defaultFilters: FilterState = {
  searchQuery:      "",
  selectedCategory: "",
  minPrice:         0,
  maxPrice:         0,
  sortBy:           "default",
};

export const createProductsSlice = (set: any): ProductsSlice => ({
  filters: { ...defaultFilters },

  setSearchQuery: (query) =>
    set((state: any) => ({ filters: { ...state.filters, searchQuery: query } })),

  setCategory: (category) =>
    set((state: any) => ({ filters: { ...state.filters, selectedCategory: category } })),

  setPriceRange: (min, max) =>
    set((state: any) => ({ filters: { ...state.filters, minPrice: min, maxPrice: max } })),

  setSortBy: (sort) =>
    set((state: any) => ({ filters: { ...state.filters, sortBy: sort } })),

  resetFilters: () => set({ filters: { ...defaultFilters } }),
});
