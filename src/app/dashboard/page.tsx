import { BalanceDashboard } from "@/components/dynamic/BalanceDashboard.lazy";
import { NetworkDashboard } from "@/components/dynamic/NetworkDashboard.lazy";
import { SendEthDashboard } from "@/components/dynamic/SendEthDashboard.lazy";
import { WalletDashboard } from "@/components/dynamic/WalletDashboard.lazy";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Token Dashboard
          </h1>
          <p className="text-xl text-gray-500">
            Next.js + Wagmi + TypeScript Enterprise 🚀
          </p>
        </div>

        <Suspense fallback={null}>
          <div className="grid md:grid-cols-2 gap-8">
            <WalletDashboard />
            <BalanceDashboard />
            <NetworkDashboard />
            <SendEthDashboard />
          </div>
        </Suspense>
      </div>
    </main>
  );
}
