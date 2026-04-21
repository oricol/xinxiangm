'use client';

import Link from 'next/link';

const tokenTemplates = [
  { id: 'standard', name: '标准代币', desc: '干净合约、方便上手、无税无功能、Ave检测全绿', icon: '🪙' },
  { id: 'reflow', name: '营销回流代币', desc: '获取营销手续费，营销代币', icon: '📈' },
  { id: 'hold-div', name: '持币分红', desc: '用户持有代币获得分红，增加用户粘性', icon: '💰' },
  { id: 'blackhold', name: '黑洞分红', desc: '销毁代币，获取分红，减少代币总量', icon: '🕳️' },
  { id: 'lp-div', name: 'LP分红代币', desc: '加池参与分红、池子越来越厚，币价螺旋上涨', icon: '💧' },
  { id: 'div-self', name: '分红本币', desc: '简单干净合约,无黑白名单,无权限,加池自动开盘,持币即可获益', icon: '🎯' },
  { id: 'recom-lp', name: 'LP分红+推荐奖励', desc: '下级交易、上级奖励、持续裂变、壮大规模', icon: '👥' },
  { id: 'nft-div', name: 'NFT分红', desc: '持有NFT，获得分红，提高NFT价值', icon: '🎨' },
  { id: 'erc314', name: '314协议', desc: '席卷全球创新314玩法、无需swap即可兑换、交易冷却防夹子', icon: '🔄' },
  { id: 'inters', name: '持币复利+推荐奖励', desc: '持币自动生息、代币资产累积、打造去中心化银行', icon: '🏦' },
];

export default function TokenTemplates() {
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
            <Link href="/token-templates" className="nav-link" style={{ color: '#f97316' }}>代币模板</Link>
            <Link href="/multisend" className="nav-link">批量转账</Link>
            <Link href="/liquidity" className="nav-link">流动性管理</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#1f2937' }}>代币模板</h1>
          <p className="text-lg" style={{ color: '#6b7280' }}>选择适合您的代币模板，一键部署</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tokenTemplates.map((template) => (
            <Link
              key={template.id}
              href={`/token-templates/${template.id}`}
              className="card hover:scale-105 transition-all cursor-pointer"
            >
              <div className="text-4xl mb-4">{template.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#1f2937' }}>{template.name}</h3>
              <p style={{ color: '#6b7280' }}>{template.desc}</p>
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
