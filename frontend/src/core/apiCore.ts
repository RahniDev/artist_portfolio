import type {
  IProduct,
  Category,
  IFilterParams,
  FilterResponse,
  ApiResponse
} from "../types";
import { API } from "../config";


// Add language parameter to url
const addLanguageParam = (
  url: string,
  language?: string
): string => {
  if (!language) return url;

  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}lang=${language}`;
};

async function fetchJSON<T>(
  url: string,
  options?: RequestInit,
  language?: string
): Promise<ApiResponse<T>> {
  try {
    const urlWithLang = addLanguageParam(url, language);

    const res = await fetch(urlWithLang, {
      ...options,
      credentials: "include",
    });

    if (!res.ok) {
      const text = await res.text();

      return {
        error: `API error: ${res.status} ${res.statusText} - ${text}`,
      };
    }

    const data = await res.json();
    return { data };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}

export async function getProducts(
  sortBy: string): Promise<ApiResponse<{ data: IProduct[] }>> {
  return fetchJSON<{ data: IProduct[] }>(
    `${API}/products?sortBy=${sortBy}&order=desc&limit=6`
  );
}

export async function getProduct(
  productId: string
): Promise<ApiResponse<IProduct>> {
  return fetchJSON<IProduct>(`${API}/products/${productId}`);
}

export async function listRelated(
  productId: string
): Promise<ApiResponse<{ data: IProduct[] }>> {
  return fetchJSON<{ data: IProduct[] }>(
    `${API}/products/related/${productId}`
  );
}

export function getCategories(): Promise<ApiResponse<Category[]>> {
  return fetchJSON<Category[]>(`${API}/categories`);
}

export async function getFilteredProducts(
  skip: number,
  limit: number,
  filters: IFilterParams = {}
): Promise<ApiResponse<FilterResponse>> {
  return fetchJSON<FilterResponse>(`${API}/products/by/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ skip, limit, filters }),
  });
}

export const listSearchedProducts = async (
  params: { search?: string; category?: string }
): Promise<ApiResponse<IProduct[]>> => {
  try {
    const searchParams = new URLSearchParams();
    if (params.search) {
      searchParams.set("search", params.search);
    }

    if (params.category) {
      searchParams.set("category", params.category);
    }

    const query = searchParams.toString();
    const baseUrl = `${API}/products/search?${query}`;
    const url = addLanguageParam(baseUrl);
    const res = await fetch(url);
    const data = await res.json();
    return { data: Array.isArray(data) ? data : [] };
  } catch {
    return { error: "Search failed" };
  }
};