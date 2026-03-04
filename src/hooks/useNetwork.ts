"use client";

import { supportedChains } from "@/lib/web3/chains";
import { useAccount, useChainId, useSwitchChain } from "wagmi";

export function useNetwork() {
  const chainId = useChainId();
  const { isConnected } = useAccount();
  const { switchChain, isPending, error } = useSwitchChain();

  const currentChain = supportedChains.find((c) => c.id === chainId);

  return {
    chainId,
    currentChain,
    supportedChains,
    isConnected,
    isPending,
    error,
    switchChain,
  };
}
