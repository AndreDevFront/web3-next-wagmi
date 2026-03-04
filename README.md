# 🚀 Web3 Token Dashboard

dApp enterprise-grade construída com Next.js 15, Wagmi v2 e TypeScript.

![Token Dashboard](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Wagmi](https://img.shields.io/badge/Wagmi-v2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

## ✨ Funcionalidades

- 🔐 **Connect Wallet** — MetaMask com shortening de endereço e ENS resolution
- 💰 **Saldo ETH em tempo real** — atualização automática a cada bloco (~12s)
- 🌐 **Multi-chain** — Ethereum, Sepolia, Polygon e Base com troca de rede
- 📤 **Send ETH** — formulário com validação, estados de loading e link Etherscan
- ⚡ **Block number ao vivo** — conexão em tempo real com a blockchain

## 🛠️ Stack

| Tecnologia     | Versão | Função                         |
| -------------- | ------ | ------------------------------ |
| Next.js        | 15     | Framework React com App Router |
| Wagmi          | v2     | Hooks React para blockchain    |
| Viem           | v2     | Cliente RPC type-safe          |
| TanStack Query | v5     | Cache e estado assíncrono      |
| TypeScript     | 5      | Tipagem estática               |
| Tailwind CSS   | 3      | Estilização utilitária         |

## 🏗️ Arquitetura

```
src/
├── app/                    # Next.js App Router
│   ├── providers.tsx       # WagmiProvider + QueryClientProvider
│   └── dashboard/          # Página principal
├── components/
│   ├── web3/               # Smart Components (lógica Web3)
│   └── ui/                 # Dumb Components (UI pura)
├── components/dynamic/     # Lazy loading (ssr: false)
├── hooks/                  # Custom hooks Web3
└── lib/
    └── web3/               # Config Wagmi, chains, metadados
```

**Padrão Smart/Dumb Components:**

- `hooks/` → lógica Web3 isolada e reutilizável
- `components/web3/` → orquestração (Smart)
- `components/ui/` → UI pura e testável (Dumb)

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/andredevfront/web3-next-wagmi

# Instale as dependências
cd web3-next-wagmi
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Rode o projeto
npm run dev
```

Acesse `http://localhost:3000`

## 🔗 Redes suportadas

| Rede             | Chain ID | Tipo     |
| ---------------- | -------- | -------- |
| Ethereum Mainnet | 1        | Produção |
| Sepolia          | 11155111 | Testnet  |
| Polygon          | 137      | Produção |
| Base             | 8453     | Produção |

## 📚 Aprendizados técnicos

- `useBalance` + `useBlockNumber` para dados on-chain em tempo real
- `useSendTransaction` + `useWaitForTransactionReceipt` para UX completa de transação
- `useChainId` + `useSwitchChain` para multi-chain UX
- `dynamic` + `ssr: false` para componentes Web3 no App Router
- Tipos nativos do Wagmi (`Connector`, `readonly`) evitando conflitos de tipagem

## 👨‍💻 Autor

**André Luz da Silva**  
Frontend Developer | Web3 Developer  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?logo=linkedin)](https://linkedin.com/in/andre-luz-da-silva-front-end/)
[![GitHub](https://img.shields.io/badge/GitHub-black?logo=github)](https://github.com/andredevfront)
