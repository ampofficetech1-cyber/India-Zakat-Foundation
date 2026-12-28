import { causes, getCauseBySlug, getCausesByCategory, getFeaturedCauses, getSimilarCauses } from "@/lib/data/causes";
import { Cause } from "@/types";

// Each function is already async so swapping the body for a real
// `apiClient.get<Cause[]>("/causes")` call later requires no changes
// in the Server Components that call these.

export async function fetchCauses(): Promise<Cause[]> {
  return causes;
}

export async function fetchFeaturedCauses(): Promise<Cause[]> {
  return getFeaturedCauses();
}

export async function fetchCauseBySlug(slug: string): Promise<Cause | undefined> {
  return getCauseBySlug(slug);
}

export async function fetchCausesByCategory(category: string): Promise<Cause[]> {
  return getCausesByCategory(category);
}

export async function fetchSimilarCauses(cause: Cause): Promise<Cause[]> {
  return getSimilarCauses(cause);
}
