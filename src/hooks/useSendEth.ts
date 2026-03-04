"use client";

import { useState } from "react";
import { isAddress, parseEther } from "viem";
import {
  useAccount,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";

export function useSendEth() {
  const { isConnected } = useAccount();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [validationError, setValidationError] = useState("");

  const {
    sendTransaction,
    data: txHash,
    isPending: isSending,
    error: sendError,
    reset,
  } = useSendTransaction();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    data: receipt,
  } = useWaitForTransactionReceipt({ hash: txHash });

  function validate(): boolean {
    if (!to) {
      setValidationError("Endereço obrigatório.");
      return false;
    }
    if (!isAddress(to)) {
      setValidationError("Endereço inválido.");
      return false;
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setValidationError("Valor inválido.");
      return false;
    }
    setValidationError("");
    return true;
  }

  function handleSend() {
    if (!validate()) return;
    sendTransaction({
      to: to as `0x${string}`,
      value: parseEther(amount),
    });
  }

  function handleReset() {
    reset();
    setTo("");
    setAmount("");
    setValidationError("");
  }

  return {
    // Form state
    to,
    setTo,
    amount,
    setAmount,

    // TX state
    txHash,
    isSending,
    isConfirming,
    isConfirmed,
    receipt,

    // Errors
    validationError,
    sendError,

    // Actions
    handleSend,
    handleReset,
    isConnected,
  };
}
