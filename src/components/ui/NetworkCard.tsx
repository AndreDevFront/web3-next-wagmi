import type { ChainMeta } from "@/lib/web3/chainConfig";
import { Button } from "./Button";

type SupportedChain = {
  id: number;
  name: string;
};

type NetworkCardProps = {
  isConnected: boolean;
  currentChainId: number;
  currentMeta: ChainMeta;
  supportedChains: readonly SupportedChain[];
  getChainMeta: (id: number) => ChainMeta;
  isPending: boolean;
  error?: string;
  onSwitch: (chainId: number) => void;
};

export function NetworkCard({
  isConnected,
  currentChainId,
  currentMeta,
  supportedChains,
  getChainMeta,
  isPending,
  error,
  onSwitch,
}: NetworkCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-4 text-center">
        🌐 Rede Conectada
      </h2>

      {/* Não conectado */}
      {!isConnected && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <span className="text-4xl">🔒</span>
          <p className="text-gray-400 text-sm text-center">
            Conecte sua wallet para ver a rede
          </p>
        </div>
      )}

      {/* Conectado */}
      {isConnected && (
        <div className="flex flex-col gap-4">
          {/* Rede atual */}
          <div
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border ${currentMeta.bg}`}
          >
            <span className="text-2xl">{currentMeta.emoji}</span>
            <span className={`font-bold text-lg ${currentMeta.color}`}>
              {currentMeta.label}
            </span>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse ml-1" />
          </div>

          {/* Trocar rede */}
          <p className="text-xs text-gray-400 text-center">Trocar para:</p>

          <div className="grid grid-cols-2 gap-2">
            {supportedChains
              .filter((c) => c.id !== currentChainId)
              .map((chain) => {
                const meta = getChainMeta(chain.id);
                return (
                  <Button
                    key={chain.id}
                    variant="outline"
                    onClick={() => onSwitch(chain.id)}
                    disabled={isPending}
                    className={`text-sm flex items-center gap-1 ${meta.color}`}
                  >
                    {meta.emoji} {meta.label}
                  </Button>
                );
              })}
          </div>

          {/* Loading */}
          {isPending && (
            <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              Trocando rede...
            </div>
          )}

          {/* Erro */}
          {error && (
            <div className="p-2 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-xs text-center">
              ⚠️ {error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
