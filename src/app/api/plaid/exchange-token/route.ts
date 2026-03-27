import { NextRequest, NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { addAccessToken } from "@/lib/store/inMemoryStore";
import { successResponse, errorResponse } from "@/types/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const publicToken = body?.publicToken;

    if (!publicToken || typeof publicToken !== "string") {
      return NextResponse.json(
        errorResponse("Missing or invalid publicToken"),
        { status: 400 }
      );
    }

    const response = await getPlaidClient().itemPublicTokenExchange({
      public_token: publicToken,
    });

    addAccessToken(response.data.access_token);

    return NextResponse.json(successResponse({ connected: true }));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to exchange token";
    return NextResponse.json(errorResponse(message), { status: 500 });
  }
}
