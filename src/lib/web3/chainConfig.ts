export type ChainMeta = {
  label: string;
  color: string;
  bg: string;
  emoji: string;
};

export const chainMeta: Record<number, ChainMeta> = {
  1: {
    label: "Ethereum",
    color: "text-blue-600",
    bg: "bg-blue-500/10 border-blue-500/30",
    emoji: "🔵",
  },
  11155111: {
    label: "Sepolia",
    color: "text-purple-600",
    bg: "bg-purple-500/10 border-purple-500/30",
    emoji: "🧪",
  },
  137: {
    label: "Polygon",
    color: "text-violet-600",
    bg: "bg-violet-500/10 border-violet-500/30",
    emoji: "🟣",
  },
  8453: {
    label: "Base",
    color: "text-sky-600",
    bg: "bg-sky-500/10 border-sky-500/30",
    emoji: "⚡",
  },
};

export const defaultChainMeta: ChainMeta = {
  label: "Desconhecida",
  color: "text-gray-600",
  bg: "bg-gray-500/10 border-gray-500/30",
  emoji: "❓",
};
