import type { AccountBase } from "plaid";
import type { Account, AccountType } from "@/types/account";

function mapAccountType(type: string, subtype: string | null): AccountType {
  switch (type) {
    case "depository":
      return subtype === "savings" ? "savings" : "checking";
    case "investment":
    case "brokerage":
      return "investment";
    case "credit":
      return "credit";
    default:
      return "other";
  }
}

export function mapPlaidAccounts(
  plaidAccounts: readonly AccountBase[],
  institutionName: string
): readonly Account[] {
  return plaidAccounts.map((acct) => ({
    id: acct.account_id,
    name: acct.name,
    officialName: acct.official_name ?? null,
    type: mapAccountType(acct.type, acct.subtype ?? null),
    subtype: acct.subtype ?? null,
    balanceCurrent: acct.balances.current ?? null,
    balanceAvailable: acct.balances.available ?? null,
    mask: acct.mask ?? null,
    institutionName,
  }));
}
