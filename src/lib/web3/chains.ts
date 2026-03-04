import { base, mainnet, polygon, sepolia } from "wagmi/chains";

export const supportedChains = [mainnet, sepolia, polygon, base] as const;
