'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, FileText, ExternalLink } from 'lucide-react';

const docsNav = [
  {
    title: '快速开始',
    items: [
      { name: '平台介绍', href: '/docs' },
      { name: '费用说明', href: '/docs/fee' },
      { name: '工具导航', href: '/docs/tools' },
    ],
  },
  {
    title: '代币创建',
    items: [
      { name: '标准代币', href: '/docs/token/standard' },
      { name: '营销回流', href: '/docs/token/reflow' },
      { name: '持币分红', href: '/docs/token/holddiv' },
      { name: 'TP钱包发币', href: '/docs/token/tp' },
    ],
  },
  {
    title: '链教程',
    items: [
      { name: 'BSC/ETH', href: '/docs/chain/evm' },
      { name: 'Solana', href: '/docs/chain/solana' },
      { name: 'TON', href: '/docs/chain/ton' },
      { name: 'Sui', href: '/docs/chain/sui' },
      { name: 'TRON', href: '/docs/chain/tron' },
    ],
  },
  {
    title: '功能模块',
    items: [
      { name: '创建预售', href: '/docs/presale' },
      { name: '锁仓', href: '/docs/lock' },
      { name: '挖矿', href: '/docs/mining' },
      { name: 'IDO', href: '/docs/ido' },
      { name: '批量转账', href: '/docs/multisend' },
    ],
  },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* 移动端侧边栏切换 */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-20 left-4 z-50 md:hidden p-2 bg-slate-800 rounded-lg"
      >
        <BookOpen className="h-5 w-5" />
      </button>

      {/* 侧边栏 */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 pt-20 transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:block ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-6 overflow-y-auto h-full">
          {docsNav.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {section.title}
              </h3>
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="flex items-center px-3 py-2 text-sm rounded-lg hover:bg-slate-800 text-slate-300 hover:text-yellow-400 transition-colors"
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      <ChevronRight className="h-4 w-4 mr-2" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 md:ml-64 pt-16">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
