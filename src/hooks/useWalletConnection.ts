"use client";

import { useAccount, useConnect, useDisconnect, useEnsName } from "wagmi";

export function useWalletConnection() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, error, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: ensName } = useEnsName({ address });

  return {
    address,
    isConnected,
    chain,
    ensName,
    error,
    isPending,
    connect,
    connectors,
    disconnect,
  };
}
