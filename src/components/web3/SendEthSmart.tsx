"use client";

import { SendEthCard } from "@/components/ui/SendEthCard";
import { useSendEth } from "@/hooks/useSendEth";

export default function SendEthSmart() {
  const {
    to,
    setTo,
    amount,
    setAmount,
    txHash,
    isSending,
    isConfirming,
    isConfirmed,
    validationError,
    sendError,
    isConnected,
    handleSend,
    handleReset,
  } = useSendEth();

  return (
    <SendEthCard
      to={to}
      amount={amount}
      txHash={txHash}
      isSending={isSending}
      isConfirming={isConfirming}
      isConfirmed={isConfirmed}
      validationError={validationError}
      sendError={sendError?.message}
      isConnected={isConnected}
      onChangeTo={setTo}
      onChangeAmount={setAmount}
      onSend={handleSend}
      onReset={handleReset}
    />
  );
}
