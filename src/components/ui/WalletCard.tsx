import type { Connector } from "wagmi";
import { AddressDisplay } from "./AddressDisplay";
import { Button } from "./Button";

type WalletCardProps = {
  isConnected: boolean;
  address?: string;
  isPending: boolean;
  error?: string;
  connectors: readonly Connector[];
  onConnect: (connector: Connector) => void;
  onDisconnect: () => void;
};

export function WalletCard({
  isConnected,
  address,
  isPending,
  error,
  connectors,
  onConnect,
  onDisconnect,
}: WalletCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-4 text-center">
        🔐 Sua Wallet
      </h2>

      {isConnected ? (
        <>
          <AddressDisplay address={address!} />
          <Button
            variant="destructive"
            onClick={onDisconnect}
            disabled={isPending}
            className="mt-2 w-full"
          >
            {isPending ? "Aguarde..." : "Desconectar"}
          </Button>
        </>
      ) : (
        <div className="space-y-3">
          <p className="text-center text-gray-500 text-sm mb-4">
            Escolha sua carteira para conectar:
          </p>
          {connectors.map((connector) => (
            <Button
              key={connector.id}
              variant="default"
              onClick={() => onConnect(connector)}
              disabled={isPending}
              className="w-full"
            >
              {isPending ? "Conectando..." : `🔗 ${connector.name}`}
            </Button>
          ))}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-sm text-center">
              ⚠️ {error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
