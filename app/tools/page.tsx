'use client';

import Link from 'next/link';

export default function Tools() {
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
            <Link href="/tools" className="nav-link" style={{ color: '#f97316' }}>工具</Link>
            <Link href="/multisend" className="nav-link">批量转账</Link>
            <Link href="/liquidity" className="nav-link">流动性管理</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>工具箱</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>市值管理、批量钱包生成等实用工具</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/tools/market-cap"
            className="card hover:scale-105 transition-all cursor-pointer"
          >
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>市值管理</h3>
            <p style={{ color: '#6b7280' }}>支持BSC、ETH、Base、马蹄等链的市值管理工具</p>
          </Link>

          <Link
            href="/tools/create-wallet"
            className="card hover:scale-105 transition-all cursor-pointer"
          >
            <div className="text-5xl mb-4">💼</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>批量生成钱包</h3>
            <p style={{ color: '#6b7280' }}>1分钟生成几千个钱包，支持ETH、BSC、TRON、Solana</p>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Coinblast. All rights reserved.</p>
      </footer>
    </div>
  );
}
