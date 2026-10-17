export type StorefrontSectionType = 'PRODUCT_SLIDER' | 'HTML';
export type ContainerBgType = 'transparent' | 'solid' | 'gradient';

export interface ProductSummary {
  id: string;
  store_id: string;
  store_name: string;
  store_category_id?: string;
  category_name?: string;
  platform_category_id?: string;
  platform_category_name?: string;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  unit_type: string;
  status: string;
  is_featured: boolean;
  base_price?: number;
  images: string[];
  created_at: string;
  updated_at: string;
}

export interface StorefrontSection {
  id: string;
  title: string;
  section_type: StorefrontSectionType;
  is_enabled: boolean;
  position: number;
  html_content?: string;
  product_ids: string[];
  products?: ProductSummary[];
  container_bg_type: ContainerBgType;
  container_bg_color?: string;
  container_gradient_colors: string[];
  container_gradient_direction?: string;
  container_is_rounded: boolean;
  created_by?: string;
  updated_by?: string;
  created_at: string;
  updated_at: string;
}

export interface TopBar {
  id: number;
  html: string;
  is_enabled: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface HomeLayoutData {
  top_bar: TopBar | null;
  sections: StorefrontSection[];
}
