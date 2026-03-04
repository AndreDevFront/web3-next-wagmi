"use client";

import { WalletCard } from "@/components/ui/WalletCard";
import { useWalletConnection } from "@/hooks/useWalletConnection";
import { shortenAddress } from "@/lib/utils";
import type { Connector } from "wagmi";

export default function WalletSmart() {
  const {
    address,
    isConnected,
    ensName,
    error,
    isPending,
    connectors,
    connect,
    disconnect,
  } = useWalletConnection();

  const displayAddress = ensName || (address ? shortenAddress(address) : "");

  return (
    <WalletCard
      isConnected={isConnected}
      address={displayAddress}
      isPending={isPending}
      error={error?.message}
      connectors={connectors}
      onConnect={(connector: Connector) => connect({ connector })}
      onDisconnect={disconnect}
    />
  );
}
