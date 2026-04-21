'use client';

import Link from 'next/link';

export default function MarketCap() {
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
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>市值管理</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>支持多链的市值管理工具</p>
        </div>

        <div className="card">
          <div className="space-y-6">
            <div>
              <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>代币合约地址</label>
              <input
                type="text"
                placeholder="输入代币合约地址"
                className="w-full px-4 py-3 rounded-lg border"
                style={{ background: 'white', borderColor: '#e5e7eb', color: '#1f2937' }}
              />
            </div>

            <div>
              <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>选择公链</label>
              <div className="grid grid-cols-2 gap-4">
                {['BSC', 'ETH', 'Base', 'Polygon'].map((chain, i) => (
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

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>目标价格</label>
                <input
                  type="text"
                  placeholder="输入目标价格"
                  className="w-full px-4 py-3 rounded-lg border"
                  style={{ background: 'white', borderColor: '#e5e7eb', color: '#1f2937' }}
                />
              </div>
              <div>
                <label className="block mb-2 font-medium" style={{ color: '#1f2937' }}>交易金额</label>
                <input
                  type="text"
                  placeholder="输入每次交易金额"
                  className="w-full px-4 py-3 rounded-lg border"
                  style={{ background: 'white', borderColor: '#e5e7eb', color: '#1f2937' }}
                />
              </div>
            </div>

            <button className="w-full py-4 rounded-lg font-bold text-lg btn-primary">
              开始管理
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
