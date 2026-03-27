import { NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { getState, setAccounts } from "@/lib/store/inMemoryStore";
import { mapPlaidAccounts } from "@/lib/plaid/mapAccounts";
import { successResponse, errorResponse } from "@/types/api";
import type { AccountsResponse } from "@/types/account";

export async function GET() {
  try {
    const store = getState();

    if (store.accessTokens.length === 0) {
      return NextResponse.json(
        errorResponse("No accounts connected."),
        { status: 400 }
      );
    }

    const allAccounts = await Promise.all(
      store.accessTokens.map(async (accessToken) => {
        const response = await getPlaidClient().accountsGet({
          access_token: accessToken,
        });
        // Use institution ID or fallback name
        const institutionName = "Connected Bank";
        return mapPlaidAccounts(response.data.accounts, institutionName);
      })
    );

    const accounts = allAccounts.flat();
    setAccounts(accounts);

    const netWorth = accounts.reduce((sum, acct) => {
      const balance = acct.balanceCurrent ?? 0;
      // Credit balances are liabilities (subtract)
      return acct.type === "credit" ? sum - balance : sum + balance;
    }, 0);

    const data: AccountsResponse = { accounts, netWorth };
    return NextResponse.json(successResponse(data));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch accounts";
    return NextResponse.json(errorResponse(message), { status: 500 });
  }
}
