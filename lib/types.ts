export type StockStatus = "in_stock" | "on_order" | "out_of_stock";

export interface Product {
  id: string | number;
  title: string;
  category: string;
  base_price: number;
  description: string | null;
  show_description: boolean;
  stock_status: StockStatus;
  image_url: string | null;
  created_at?: string;
}

export type ProductInput = {
  title: string;
  category: string;
  base_price: number;
  description: string | null;
  show_description: boolean;
  stock_status: StockStatus;
  image_url: string | null;
};

export interface Review {
  id: string | number;
  author_name: string;
  model_name: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

export type ReviewInput = {
  author_name: string;
  model_name: string | null;
  rating: number;
  comment: string;
};

export interface ShopSettings {
  id?: string | number | null;
  shop_name: string;
  phone: string;
  telegram: string;
  whatsapp: string;
  instagram: string;
  address: string;
  hours: string;
}

export type SettingsInput = Omit<ShopSettings, "id">;

export type DataError = string | null;
