export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  rating: number;
  searchQuery: string;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface AppState {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  filters: FilterState;
  loading: boolean;
  error: string | null;
  viewMode: 'grid' | 'list';
  theme: 'light' | 'dark';
}
