export type ProductImage = {
  id: string;
  image_url: string;
  sort_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category_id: string | null;
  price: number;
  compare_price: number | null;
  sku: string | null;
  stock: number;
  status: "active" | "draft" | "archived";
  featured: boolean;
  bestseller: boolean;
  product_images?: ProductImage[];
};