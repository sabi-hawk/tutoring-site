/**
 * API Client for consuming admin-control API
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Generic API fetch function
 */
async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        error: `HTTP ${response.status}: ${response.statusText}`,
      }));
      return {
        success: false,
        error: errorData.error || `HTTP ${response.status}`,
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Page API
 */
export interface Page {
  _id: string;
  title: string;
  slug: string;
  content?: string;
  isPublished: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export async function getPageBySlug(slug: string): Promise<ApiResponse<Page>> {
  return fetchAPI<Page>(`/api/pages/${slug}`);
}

export async function getPageBySlugArray(
  slug: string[]
): Promise<ApiResponse<Page>> {
  const slugPath = slug.join('/');
  return fetchAPI<Page>(`/api/pages/by-slug/${slugPath}`);
}

export async function getPages(): Promise<ApiResponse<Page[]>> {
  return fetchAPI<Page[]>('/api/pages');
}

/**
 * Item API
 */
export interface Item {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  content?: string;
  isPublished: boolean;
  order: number;
  navOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export async function getItems(): Promise<ApiResponse<Item[]>> {
  return fetchAPI<Item[]>('/api/items');
}

export async function getItemById(id: string): Promise<ApiResponse<Item>> {
  return fetchAPI<Item>(`/api/items/id/${id}`);
}

export async function getItemBySlug(slug: string): Promise<ApiResponse<Item>> {
  const itemsResponse = await getItems();
  if (!itemsResponse.success || !itemsResponse.data) {
    return { success: false, error: 'Failed to fetch items' };
  }
  const item = itemsResponse.data.find((i) => i.slug === slug);
  if (!item) {
    return { success: false, error: 'Item not found' };
  }
  return { success: true, data: item };
}

/**
 * Category API
 */
export interface Category {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  content?: string;
  isPublished: boolean;
  order: number;
  navOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export async function getCategories(): Promise<ApiResponse<Category[]>> {
  return fetchAPI<Category[]>('/api/categories');
}

export async function getCategoryById(id: string): Promise<ApiResponse<Category>> {
  return fetchAPI<Category>(`/api/categories/id/${id}`);
}

export async function getCategoryBySlug(
  slug: string
): Promise<ApiResponse<Category>> {
  const categoriesResponse = await getCategories();
  if (!categoriesResponse.success || !categoriesResponse.data) {
    return { success: false, error: 'Failed to fetch categories' };
  }
  const category = categoriesResponse.data.find((c) => c.slug === slug);
  if (!category) {
    return { success: false, error: 'Category not found' };
  }
  return { success: true, data: category };
}

/**
 * Settings API
 */
export interface Settings {
  itemsLabel: string;
  categoriesLabel: string;
}

export async function getSettings(): Promise<ApiResponse<Settings>> {
  return fetchAPI<Settings>('/api/settings');
}

/**
 * Section API
 */
export interface Section {
  _id: string;
  pageId?: string;
  itemId?: string;
  categoryId?: string;
  type:
    | 'hero'
    | 'item-list'
    | 'category-list'
    | 'stats'
    | 'about'
    | 'highlights'
    | 'cta'
    | 'footer'
    | 'features'
    | 'cards'
    | 'portfolio'
    | 'tools'
    | 'blog'
    | 'process'
    | 'faq'
    | 'logos';
  content: Record<string, any>;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetSectionsParams {
  pageId?: string;
  itemId?: string;
  categoryId?: string;
}

export async function getSections(
  params: GetSectionsParams
): Promise<ApiResponse<Section[]>> {
  const queryParams = new URLSearchParams();
  if (params.pageId) queryParams.append('pageId', params.pageId);
  if (params.itemId) queryParams.append('itemId', params.itemId);
  if (params.categoryId) queryParams.append('categoryId', params.categoryId);

  return fetchAPI<Section[]>(`/api/sections?${queryParams.toString()}`);
}

