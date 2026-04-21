'use client';

import Link from 'next/link';

export default function Presale() {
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
            <Link href="/presale" className="nav-link" style={{ color: '#f97316' }}>预售</Link>
            <Link href="/multisend" className="nav-link">批量转账</Link>
            <Link href="/liquidity" className="nav-link">流动性管理</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>预售管理</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>转账即预售、链上可查、100%去中心化</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/presale/create"
            className="card hover:scale-105 transition-all cursor-pointer text-center"
          >
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>创建预售</h3>
            <p style={{ color: '#6b7280' }}>设置预售价格、预售份额，开始您的代币预售</p>
          </Link>

          <Link
            href="/presale/list"
            className="card hover:scale-105 transition-all cursor-pointer text-center"
          >
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>预售控制台</h3>
            <p style={{ color: '#6b7280' }}>修改预售价格、查看实时预售数据</p>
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
