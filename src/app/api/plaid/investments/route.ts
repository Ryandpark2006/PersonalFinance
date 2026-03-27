import { NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { getState, setHoldings } from "@/lib/store/inMemoryStore";
import { mapPlaidHoldings, buildPortfolioSummary } from "@/lib/plaid/mapInvestments";
import { successResponse, errorResponse } from "@/types/api";
import type { InvestmentsResponse } from "@/types/account";

export async function GET() {
  try {
    const store = getState();

    if (store.accessTokens.length === 0) {
      return NextResponse.json(
        errorResponse("No accounts connected."),
        { status: 400 }
      );
    }

    const allHoldings = await Promise.all(
      store.accessTokens.map(async (accessToken) => {
        try {
          const response = await getPlaidClient().investmentsHoldingsGet({
            access_token: accessToken,
          });
          return mapPlaidHoldings(
            response.data.holdings,
            response.data.securities
          );
        } catch {
          // Not all accounts have investments - skip those
          return [];
        }
      })
    );

    const holdings = allHoldings.flat();
    setHoldings(holdings);

    const portfolio = buildPortfolioSummary(holdings);
    const data: InvestmentsResponse = { portfolio };

    return NextResponse.json(successResponse(data));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch investments";
    return NextResponse.json(errorResponse(message), { status: 500 });
  }
}
