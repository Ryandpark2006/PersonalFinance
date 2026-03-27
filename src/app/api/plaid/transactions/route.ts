import { NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { getState, setTransactions } from "@/lib/store/inMemoryStore";
import { mapPlaidTransactions, groupByCategory } from "@/lib/plaid/mapTransactions";
import { sumAmounts } from "@/lib/utils/currency";
import { successResponse, errorResponse } from "@/types/api";
import type { TransactionsResponse } from "@/types/plaid";

function getDateRange(): { readonly startDate: string; readonly endDate: string } {
  const now = new Date();
  const end = now.toISOString().split("T")[0];
  const start = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
  const startDate = start.toISOString().split("T")[0];
  return { startDate, endDate: end };
}

export async function GET() {
  try {
    const store = getState();

    if (store.accessTokens.length === 0) {
      return NextResponse.json(
        errorResponse("No accounts connected. Please connect an account first."),
        { status: 400 }
      );
    }

    const { startDate, endDate } = getDateRange();

    // Fetch transactions from all connected accounts (90 days)
    const allTransactions = await Promise.all(
      store.accessTokens.map(async (accessToken) => {
        const response = await getPlaidClient().transactionsGet({
          access_token: accessToken,
          start_date: startDate,
          end_date: endDate,
        });
        return response.data.transactions;
      })
    );

    const flatTransactions = allTransactions.flat();
    const categorized = await mapPlaidTransactions(flatTransactions);
    setTransactions(categorized);

    const categories = groupByCategory(categorized);
    const totalSpent = sumAmounts(
      categories.map((c) => c.total)
    );

    const data: TransactionsResponse = {
      categories,
      totalSpent,
    };

    return NextResponse.json(successResponse(data));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch transactions";
    return NextResponse.json(errorResponse(message), { status: 500 });
  }
}
