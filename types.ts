// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
}

// Image file metafield
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Category object
export interface Category extends CosmicObject {
  metadata: {
    name: string;
    description?: string;
    image?: CosmicImage;
  };
}

// Product object
export interface Product extends CosmicObject {
  metadata: {
    description?: string;
    price: number;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    scent_profile?: string;
    burn_time?: string;
    weight?: string;
    in_stock?: boolean;
    category?: Category | string;
  };
}

// Rating select-dropdown value
export interface RatingValue {
  key: string;
  value: string;
}

// Review object
export interface Review extends CosmicObject {
  metadata: {
    reviewer_name: string;
    rating: RatingValue | string;
    comment: string;
    product?: Product | string;
  };
}

// Helper to safely extract rating number
export function getRatingNumber(rating: RatingValue | string | unknown): number {
  if (!rating) return 0;
  if (typeof rating === 'string') return parseInt(rating, 10) || 0;
  if (typeof rating === 'object' && rating !== null && 'key' in rating) {
    return parseInt((rating as RatingValue).key, 10) || 0;
  }
  return 0;
}

// Helper to safely extract metafield value from select-dropdown
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

// Helper to check if category is a full object or just an ID string
export function isCategoryObject(cat: Category | string | undefined): cat is Category {
  return typeof cat === 'object' && cat !== null && 'title' in cat;
}