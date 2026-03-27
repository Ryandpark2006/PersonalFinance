import { Category } from "@/types/category";
import { getCachedCategory, setCachedCategory } from "./cache";

const HF_API_URL =
  "https://api-inference.huggingface.co/models/facebook/bart-large-mnli";

const CANDIDATE_LABELS: readonly string[] = Object.values(Category).filter(
  (label) => label !== Category.Uncategorized
);

type HFZeroShotResponse = {
  readonly labels: readonly string[];
  readonly scores: readonly number[];
};

const CONFIDENCE_THRESHOLD = 0.35;
const MAX_CONCURRENT = 5;

function getApiToken(): string {
  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (!token) {
    throw new Error(
      "HUGGINGFACE_API_TOKEN is required. Get a free token at https://huggingface.co/settings/tokens"
    );
  }
  return token;
}

async function classifySingle(
  transactionName: string
): Promise<Category> {
  const response = await fetch(HF_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getApiToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      inputs: transactionName,
      parameters: { candidate_labels: CANDIDATE_LABELS },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`HF API error for "${transactionName}": ${errorText}`);
    return Category.Uncategorized;
  }

  const result = (await response.json()) as HFZeroShotResponse;

  if (
    !result.labels ||
    !result.scores ||
    result.scores[0] < CONFIDENCE_THRESHOLD
  ) {
    return Category.Uncategorized;
  }

  const topLabel = result.labels[0];
  const matched = Object.values(Category).find((cat) => cat === topLabel);
  return matched ?? Category.Uncategorized;
}

/**
 * Classify a batch of transaction names using HF zero-shot classification.
 * Uses cache to avoid redundant API calls and limits concurrency.
 */
export async function classifyTransactions(
  names: readonly string[]
): Promise<ReadonlyMap<string, Category>> {
  const results = new Map<string, Category>();

  // Separate cached from uncached
  const uncached: string[] = [];
  for (const name of names) {
    const cached = getCachedCategory(name);
    if (cached) {
      results.set(name, cached);
    } else {
      uncached.push(name);
    }
  }

  // Deduplicate uncached names
  const uniqueUncached = Array.from(new Set(uncached));

  // Process in batches with concurrency limit
  for (let i = 0; i < uniqueUncached.length; i += MAX_CONCURRENT) {
    const batch = uniqueUncached.slice(i, i + MAX_CONCURRENT);
    const classifications = await Promise.all(
      batch.map(async (name) => {
        const category = await classifySingle(name);
        return { name, category };
      })
    );

    for (const { name, category } of classifications) {
      setCachedCategory(name, category);
      results.set(name, category);
    }
  }

  // Fill in deduplicated entries
  for (const name of uncached) {
    if (!results.has(name)) {
      const cached = getCachedCategory(name);
      if (cached) {
        results.set(name, cached);
      }
    }
  }

  return results;
}
