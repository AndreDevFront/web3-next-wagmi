"use client";

import { BalanceCard } from "@/components/ui/BalanceCard";
import { useWalletBalance } from "@/hooks/useWalletBalance";

export default function BalanceSmart() {
  const { formatted, symbol, blockNumber, isLoading, isError, isConnected } =
    useWalletBalance();

  return (
    <BalanceCard
      balance={formatted}
      symbol={symbol}
      blockNumber={blockNumber}
      isLoading={isLoading}
      isError={isError}
      isConnected={isConnected}
    />
  );
}
