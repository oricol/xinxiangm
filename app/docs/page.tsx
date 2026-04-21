'use client';

import { ArrowRight, CheckCircle2, Zap, Globe, Users, Coins } from 'lucide-react';

export default function DocsHome() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          <span className="gradient-text">BananaTool 文档中心</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          零代码 · 1分钟发币 · 12+主流链支持，一站式Web3代币发行平台
        </p>
      </div>

      {/* 核心优势 */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center">
          <Zap className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
          <h3 className="text-lg font-bold mb-2">一键发币革命</h3>
          <p className="text-gray-400 text-sm">
            无需Solidity/Rust基础，3步创建代币
          </p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center">
          <Globe className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
          <h3 className="text-lg font-bold mb-2">最全链覆盖</h3>
          <p className="text-gray-400 text-sm">
            深度适配12+公链，创建代币无边界
          </p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center">
          <Users className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
          <h3 className="text-lg font-bold mb-2">批量操作</h3>
          <p className="text-gray-400 text-sm">
            批量空投、批量转账，效率提升10倍
          </p>
        </div>
      </div>

      {/* 功能列表 */}
      <div>
        <h2 className="text-2xl font-bold mb-6">五大核心功能</h2>
        <div className="space-y-4">
          {[
            {
              title: '一键发币',
              desc: '智能合约自动生成+LOGO链上刻录',
              scenario: '个人1分钟创建MEME币/社区币',
            },
            {
              title: '创建代币',
              desc: '自定义通缩模型/分红机制/防貔貅开关',
              scenario: '项目方设计代币经济体系',
            },
            {
              title: '支持多链',
              desc: '同一项目跨链部署（如Solana+BSC+Base三链同步）',
              scenario: '捕获多生态用户，避免链绑定风险',
            },
            {
              title: '批量空投',
              desc: '动态Gas优化，千地址空投成功率100%',
              scenario: 'NFT持有者奖励/社区空投活动',
            },
            {
              title: '批量转账',
              desc: '智能归并交易，手续费降低80%',
              scenario: '项目方财库管理/多签钱包分发',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-lg"
            >
              <CheckCircle2 className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-yellow-400">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
                <p className="text-sm text-gray-500 mt-1">→ {item.scenario}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 快速开始 */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4">三步极速操作</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: 1, title: '创建代币', desc: '选择链→设置代币参数→支付Gas→生成合约' },
            { num: 2, title: '准备空投', desc: '上传地址CSV→设置空投数量→预览Gas费' },
            { num: 3, title: '批量空投', desc: '确认→自动执行多签合并交易→链上实时验证' },
          ].map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold flex-shrink-0">
                {step.num}
              </div>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 支持的链 */}
      <div>
        <h2 className="text-2xl font-bold mb-6">支持的链</h2>
        <div className="flex flex-wrap gap-3">
          {[
            'Solana', 'BSC', 'Ethereum', 'Base', 'Tron', 'Sui', 'Ton',
            'Polygon', 'Arbitrum',
          ].map((chain, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm"
            >
              {chain}
            </span>
          ))}
        </div>
      </div>

      {/* 外部链接 */}
      <div className="grid md:grid-cols-2 gap-6">
        <a
          href="https://www.bananatool.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-yellow-500/50 transition-colors"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🍌</span>
          </div>
          <div>
            <h3 className="font-bold flex items-center gap-2">
              访问官网
              <ArrowRight className="h-4 w-4" />
            </h3>
            <p className="text-sm text-gray-400">bananatool.org</p>
          </div>
        </a>
        <a
          href="https://t.me/BananaTools"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-yellow-500/50 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-2xl">💬</span>
          </div>
          <div>
            <h3 className="font-bold flex items-center gap-2">
              加入社区
              <ArrowRight className="h-4 w-4" />
            </h3>
            <p className="text-sm text-gray-400">Telegram 交流群</p>
          </div>
        </a>
      </div>
    </div>
  );
}
