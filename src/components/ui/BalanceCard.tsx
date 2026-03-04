type BalanceCardProps = {
  balance: string;
  symbol: string;
  blockNumber?: bigint;
  isLoading: boolean;
  isError: boolean;
  isConnected: boolean;
};

export function BalanceCard({
  balance,
  symbol,
  blockNumber,
  isLoading,
  isError,
  isConnected,
}: BalanceCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-4 text-center">
        💰 Saldo da Wallet
      </h2>

      {/* Não conectado */}
      {!isConnected && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <span className="text-4xl">🔒</span>
          <p className="text-gray-400 text-sm text-center">
            Conecte sua wallet para ver o saldo
          </p>
        </div>
      )}

      {/* Loading */}
      {isConnected && isLoading && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Buscando saldo...</p>
        </div>
      )}

      {/* Erro */}
      {isConnected && isError && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <span className="text-4xl">⚠️</span>
          <p className="text-red-400 text-sm text-center">
            Erro ao buscar saldo. Tente novamente.
          </p>
        </div>
      )}

      {/* Saldo */}
      {isConnected && !isLoading && !isError && (
        <div className="flex flex-col items-center gap-4">
          {/* Valor principal */}
          <div className="flex flex-col items-center p-6 bg-linear-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl w-full">
            <span className="text-4xl font-black text-emerald-600">
              {balance}
            </span>
            <span className="text-lg font-semibold text-emerald-500 mt-1">
              {symbol}
            </span>
          </div>

          {/* Block number (real-time indicator) */}
          {blockNumber && (
            <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Bloco #{blockNumber.toString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
