type SendEthCardProps = {
  to: string;
  amount: string;
  txHash?: string;
  isSending: boolean;
  isConfirming: boolean;
  isConfirmed: boolean;
  validationError?: string;
  sendError?: string;
  isConnected: boolean;
  onChangeTo: (v: string) => void;
  onChangeAmount: (v: string) => void;
  onSend: () => void;
  onReset: () => void;
};

export function SendEthCard({
  to,
  amount,
  txHash,
  isSending,
  isConfirming,
  isConfirmed,
  validationError,
  sendError,
  isConnected,
  onChangeTo,
  onChangeAmount,
  onSend,
  onReset,
}: SendEthCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-4 text-center">
        📤 Enviar ETH
      </h2>

      {/* Não conectado */}
      {!isConnected && (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <span className="text-4xl">🔒</span>
          <p className="text-gray-400 text-sm text-center">
            Conecte sua wallet para enviar ETH
          </p>
        </div>
      )}

      {/* Transação confirmada */}
      {isConnected && isConfirmed && txHash && (
        <div className="flex flex-col items-center gap-4">
          <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center w-full">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-emerald-600 font-bold text-lg">
              Transação Confirmada!
            </p>
            <p className="text-gray-500 text-xs mt-1 font-mono break-all">
              {txHash.slice(0, 20)}...{txHash.slice(-8)}
            </p>
          </div>
          <a
            href={`https://sepolia.etherscan.io/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-700 text-sm flex items-center gap-1 underline"
          >
            🔗 Ver no Etherscan
          </a>
          <button
            onClick={onReset}
            className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-all"
          >
            Nova transação
          </button>
        </div>
      )}

      {/* Formulário */}
      {isConnected && !isConfirmed && (
        <div className="flex flex-col gap-4">
          {/* Campo endereço */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="destiny"
              className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
            >
              Endereço destino
            </label>
            <input
              name="destiny"
              type="text"
              placeholder="0x742d35Cc..."
              value={to}
              onChange={(e) => onChangeTo(e.target.value)}
              disabled={isSending || isConfirming}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-mono text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 disabled:opacity-50 transition-all"
            />
          </div>

          {/* Campo valor */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Valor (ETH)
            </label>
            <div className="relative">
              <input
                type="number"
                placeholder="0.001"
                value={amount}
                onChange={(e) => onChangeAmount(e.target.value)}
                disabled={isSending || isConfirming}
                step="0.001"
                min="0"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 disabled:opacity-50 transition-all pr-14"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-semibold">
                ETH
              </span>
            </div>
          </div>

          {/* Erros de validação */}
          {validationError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-sm text-center">
              ⚠️ {validationError}
            </div>
          )}

          {/* Erro de envio */}
          {sendError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-sm text-center">
              ❌ {sendError}
            </div>
          )}

          {/* Status TX */}
          {isSending && (
            <div className="flex items-center justify-center gap-2 p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-blue-600 text-sm font-medium">
                Aguardando assinatura na MetaMask...
              </span>
            </div>
          )}

          {isConfirming && (
            <div className="flex items-center justify-center gap-2 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
              <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-amber-600 text-sm font-medium">
                Confirmando na blockchain...
              </span>
            </div>
          )}

          {/* Botão enviar */}
          <button
            onClick={onSend}
            disabled={isSending || isConfirming}
            className="w-full px-4 py-3 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSending || isConfirming ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processando...
              </>
            ) : (
              "📤 Enviar ETH"
            )}
          </button>
        </div>
      )}
    </div>
  );
}
