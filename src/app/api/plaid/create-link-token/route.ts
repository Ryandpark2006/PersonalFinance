import { NextResponse } from "next/server";
import { CountryCode, Products } from "plaid";
import { getPlaidClient } from "@/lib/plaid/client";
import { successResponse, errorResponse } from "@/types/api";

export async function POST() {
  try {
    const response = await getPlaidClient().linkTokenCreate({
      user: { client_user_id: "user-sandbox" },
      client_name: "Personal Finance",
      products: [Products.Transactions, Products.Investments],
      country_codes: [CountryCode.Us],
      language: "en",
    });

    return NextResponse.json(
      successResponse({ linkToken: response.data.link_token })
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create link token";
    return NextResponse.json(errorResponse(message), { status: 500 });
  }
}
