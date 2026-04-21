'use client';

import Link from 'next/link';

export default function CreateWallet() {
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

      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>批量生成钱包</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>1分钟生成几千个钱包，支持多链</p>
        </div>

        <div className="card">
          <div className="space-y-6">
            <div>
              <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>生成数量</label>
              <input
                type="number"
                placeholder="输入要生成的钱包数量"
                className="w-full px-4 py-3 rounded-lg border"
                style={{ background: 'white', borderColor: '#e5e7eb', color: '#1f2937' }}
              />
            </div>

            <div>
              <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>选择区块链</label>
              <div className="grid grid-cols-2 gap-4">
                {['ETH/BSC/Base', 'TRON', 'Solana'].map((chain, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg border-2 cursor-pointer"
                    style={{ borderColor: i === 0 ? '#f97316' : '#e5e7eb', background: i === 0 ? 'rgba(249, 115, 22, 0.1)' : 'white' }}
                  >
                    <div className="font-medium" style={{ color: '#1f2937' }}>{chain}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-4 rounded-lg font-bold text-lg btn-primary">
              生成钱包
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Coinblast. All rights reserved.</p>
      </footer>
    </div>
  );
}
