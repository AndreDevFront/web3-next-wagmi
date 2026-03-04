type AddressDisplayProps = {
  address: string;
};

export function AddressDisplay({ address }: AddressDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-2 mb-4 p-4 bg-linear-to-r from-blue-500/10 to-purple-500/10 rounded-xl">
      <div className="flex items-center gap-2 text-sm font-mono text-blue-600">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        {address}
      </div>
      <div className="text-xs text-gray-500 px-2 py-1 bg-gray-100/50 rounded-full">
        ✅ Wallet Conectada
      </div>
    </div>
  );
}
