'use client';

import Link from 'next/link';

const chains = [
  { id: 'solana', name: 'Solana', desc: '全网最强的Solana一键发币平台，快速稳定有保障', icon: '🔷' },
  { id: 'ton', name: 'TON', desc: '支持在电报链创建代币，全网最强的TON一键发币平台', icon: '💎' },
  { id: 'sui', name: 'SUI', desc: '全网最强的Sui一键发币平台，支持快速创建代币', icon: '🟣' },
  { id: 'tron', name: 'TRON', desc: '全网最强的波场一键发币工具', icon: '🔴' },
];

export default function MultiChain() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <Link href="/" className="logo">
            <div className="logo-icon">🪙</div>
            <span>Coinblast</span>
          </Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">首页</Link>
            <Link href="/create-token" className="nav-link">创建代币</Link>
            <Link href="/multichain" className="nav-link" style={{ color: '#f97316' }}>多链支持</Link>
            <Link href="/multisend" className="nav-link">批量转账</Link>
            <Link href="/liquidity" className="nav-link">流动性管理</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>多链支持</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>支持 BSC、ETH、Base、Solana、TON、SUI、TRON 等主流公链</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chains.map((chain) => (
            <Link
              key={chain.id}
              href={`/multichain/${chain.id}`}
              className="card hover:scale-105 transition-all cursor-pointer"
            >
              <div className="text-5xl mb-4">{chain.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>{chain.name} 一键发币</h3>
              <p style={{ color: '#6b7280' }}>{chain.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Coinblast. All rights reserved.</p>
      </footer>
    </div>
  );
}
