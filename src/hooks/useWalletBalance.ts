"use client";

import { useEffect } from "react";
import { useAccount, useBalance, useBlockNumber } from "wagmi";

export function useWalletBalance() {
  const { address, isConnected } = useAccount();

  const { data: blockNumber } = useBlockNumber({ watch: true });

  const {
    data: ethBalance,
    isLoading,
    isError,
    refetch,
  } = useBalance({
    address,
    query: {
      enabled: isConnected && !!address,
    },
  });

  // Atualiza saldo a cada novo bloco (~12s no Ethereum)
  useEffect(() => {
    if (blockNumber) {
      refetch();
    }
  }, [blockNumber, refetch]);

  // Wagmi v2: ethBalance.value é bigint, formatamos manualmente
  const formatted = ethBalance
    ? (Number(ethBalance.value) / 1e18).toFixed(4)
    : "0.0000";

  const symbol = ethBalance?.symbol ?? "ETH";

  return {
    formatted,
    symbol,
    raw: ethBalance,
    blockNumber,
    isLoading,
    isError,
    isConnected,
  };
}
