"use client";

import dynamic from "next/dynamic";

export const WalletDashboard = dynamic(
  () => import("@/components/web3/WalletSmart"),
  {
    loading: () => (
      <div className="flex flex-col items-center justify-center p-12 bg-white/50 backdrop-blur-sm rounded-2xl">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-400">Carregando wallet...</p>
      </div>
    ),
    ssr: false,
  },
);
