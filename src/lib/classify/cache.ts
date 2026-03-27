import type { Category } from "@/types/category";

/**
 * In-memory cache mapping merchant/transaction names to their AI-classified category.
 * Prevents redundant HF API calls for repeat merchants.
 */
const categoryCache = new Map<string, Category>();

function normalizeKey(name: string): string {
  return name.trim().toLowerCase();
}

export function getCachedCategory(name: string): Category | null {
  return categoryCache.get(normalizeKey(name)) ?? null;
}

export function setCachedCategory(name: string, category: Category): void {
  categoryCache.set(normalizeKey(name), category);
}

export function getCacheSize(): number {
  return categoryCache.size;
}
