import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-black bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Web3 dApp
          </h1>
          <p className="text-xl text-gray-500">
            Boilerplate enterprise-grade 🚀
          </p>
          <p className="text-sm text-gray-400">
            Next.js 15 • Wagmi v2 • TypeScript • Tailwind
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-block px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-2xl text-lg font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
        >
          Abrir Dashboard →
        </Link>
      </div>
    </main>
  );
}
