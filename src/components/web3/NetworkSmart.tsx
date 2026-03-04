"use client";

import { NetworkCard } from "@/components/ui/NetworkCard";
import { useNetwork } from "@/hooks/useNetwork";
import { chainMeta, defaultChainMeta } from "@/lib/web3/chainConfig";

export default function NetworkSmart() {
  const {
    chainId,
    supportedChains,
    isConnected,
    isPending,
    error,
    switchChain,
  } = useNetwork();

  const currentMeta = chainMeta[chainId] ?? defaultChainMeta;

  const getChainMeta = (id: number) => chainMeta[id] ?? defaultChainMeta;

  return (
    <NetworkCard
      isConnected={isConnected}
      currentChainId={chainId}
      currentMeta={currentMeta}
      supportedChains={supportedChains}
      getChainMeta={getChainMeta}
      isPending={isPending}
      error={error?.message}
      onSwitch={(id) => switchChain({ chainId: id })}
    />
  );
}
