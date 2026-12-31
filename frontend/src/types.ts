import type { ReactNode } from "react";

export interface CategoryData {
  products: IProduct[];
  _id: string;
  name: string;
}

export interface ProductPhoto {
  url: string;
  sizes?: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export interface ShowImageProps {
  item: {
    _id: string;
    name?: string;
    photos?: ProductPhoto[];
    photoCount?: number;
  };
  url: string;
  sizes?: string;
  width?: number | string;
  height?: number | string;
  showAll?: boolean;
  lightingMode?: LightingMode;
  onImageClick?: (src: string) => void;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
  loading: boolean;
  success: boolean | null;
  error: string | null;
}

export interface ListProductsProps {
  products: IProduct[];
  loadMore?: () => void;
  hasMore?: boolean;
}

export interface AuthCardProps {
  title: string;
  children: React.ReactNode;
}

export interface ManageProductRowProps {
  product: Product;
  onDelete: (id: string) => void;
}

export type ProductFormField =
  | "name"
  | "description"
  | "category"
  | "photo"
  | "size"
  | "framing"
  | "additionalDetails"
  | "medium"
  | "material";

export interface ProductFormBase {
  name: string;
  price: string;
  size: string;
  categories: Category[];
  category: string;
  material: string;
  framing: string;
  medium: string;
  loading: boolean;
  error: string;
  additionalDetails?: string;
}

export interface AddProductValues extends ProductFormBase {
  photos: File[] | [];
  createdProduct: boolean;
  createdProductName?: string;
  createdProductId: string;
}

export interface UpdateProductValues extends ProductFormBase {
  photos: File[] | [];
  updatedProduct: boolean;
  updatedProductName?: string;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
}

export interface Category {
  subcategories?: Category[];
  slug: string;
  _id: string;
  name: string;
  level: number;
  parentCategory?: string | Category | null;
}

export interface CategoryInput {
  name: string;
}

export interface Product {
  [key: string]: any;
}

export interface LocalizedDescriptionOptions {
  fallbackToEnglish?: boolean;
  fallbackString?: string;
}

export interface IProduct {
  _id: string;
  name: string;
  nameEn: string;
  description:
  | string
  | {
    en?: string;
    fr?: string;
    [key: string]: string | undefined;
  };
  price: number;
  category: any;
  photos?: any;
  photoCount?: number;
  count?: number;
  material?: string;
  medium?: string;
  size: string;
  framing?: string;
  additionalDetails?: string;
}

export interface IPriceRange {
  _id: number;
  name: string;
  array: number[];
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput extends SignInInput {
  name: string;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: number;
  history?: any[];
  password?: string;
}

export interface IAuthData {
  token: string;
  user: IUser;
}

export interface IFilterParams {
  category?: string[];
  price?: number[];
  [key: string]: any;
}

export interface SearchState {
  categories: Category[];
  category: string;
  search: string;
  results: IProduct[];
  searched: boolean;
}

export interface FilterState {
  filters: {
    category: string[];
    price: number[];
  };
}

export interface SigninState {
  email: string;
  password: string;
  loading: boolean;
  redirectToReferrer: boolean;
}

export interface SignupFormState {
  name: string;
  email: string;
  password: string;
  error: string;
  success: boolean;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  createdAt?: string;
}


export interface ProfileState {
  name: string;
  email: string;
  password: string;
  error: boolean;
  success: boolean;
}

export type LightingMode = "daylight" | "evening" | "gallery";

export interface ProductImageProps {
  item: {
    _id: string;
    name?: string;
    photos?: any[];
    photoCount?: number;
  };
  sizes?: string;
  url: string;
  width?: number | string;
  height?: number | string;
  showAll?: boolean;
  lightingMode?: LightingMode;
  onImageClick?: (src: string) => void;
}
export interface RadioBoxProps {
  prices: IPriceRange[];
  handleFilters: (value: number) => void;
}

export interface LayoutProps {
  title?: string;
  description?: string;
  className?: string;
  children: ReactNode;
  backgroundColor?: string;
  textColor?: string;
}

export interface FooterData {
  categories: Category[];
  category?: string;
}

export interface CheckboxProps {
  categories: Category[];
  handleFilters: (selected: string[]) => void;
}

export interface NavbarProps {
  backgroundColor?: string;
  textColor?: string;
};

export interface FooterProps {
  backgroundColor?: string;
  textColor?: string;
};

export interface CardProps {
  product: IProduct;
  showViewProductButton?: boolean;
  showAddToCartButton?: boolean;
  cartUpdate?: boolean;
  showRemoveProductButton?: boolean;
  setRun?: (value: boolean) => void;
  run?: boolean;
  redirect?: boolean;
  textColor?: string;
  secondaryColor?: string;
}


export interface PrivateRouteProps {
  children: React.ReactElement;
}

export interface AdminRouteProps {
  children: React.ReactElement;
}

export interface FilterResponse {
  size: number;
  data: IProduct[];
}