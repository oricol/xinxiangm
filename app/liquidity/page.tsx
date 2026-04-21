'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Wallet, TrendingUp, TrendingDown, Lock, Unlock, Plus, Loader2, CheckCircle2 } from 'lucide-react';

type LiquidityAction = 'add' | 'remove' | 'lock';

export default function LiquidityPage() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<LiquidityAction>('add');
  const [tokenA, setTokenA] = useState('');
  const [tokenB, setTokenB] = useState('');
  const [amountA, setAmountA] = useState('');
  const [amountB, setAmountB] = useState('');
  const [lockDuration, setLockDuration] = useState('30');
  const [lpAmount, setLpAmount] = useState('');

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <Wallet className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
        <h1 className="text-3xl font-bold mb-4">流动性管理</h1>
        <p className="text-gray-400 mb-8">请先连接钱包以管理流动性</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">流动性管理</h1>
        <p className="text-gray-400">添加、移除和锁定流动性</p>
      </div>

      {/* 标签页 */}
      <div className="flex justify-center gap-2 bg-slate-900/50 border border-slate-800 rounded-xl p-2">
        <button
          onClick={() => setActiveTab('add')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'add'
              ? 'bg-yellow-500 text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Plus className="h-4 w-4" />
          添加流动性
        </button>
        <button
          onClick={() => setActiveTab('remove')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'remove'
              ? 'bg-yellow-500 text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <TrendingDown className="h-4 w-4" />
          移除流动性
        </button>
        <button
          onClick={() => setActiveTab('lock')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'lock'
              ? 'bg-yellow-500 text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Lock className="h-4 w-4" />
          锁定LP
        </button>
      </div>

      {/* 添加流动性 */}
      {activeTab === 'add' && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Plus className="h-5 w-5 text-yellow-500" />
            添加流动性
          </h3>

          <div className="space-y-6">
            {/* 代币选择 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">代币 A</label>
                <input
                  type="text"
                  value={tokenA}
                  onChange={(e) => setTokenA(e.target.value)}
                  placeholder="代币合约地址"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">代币 B</label>
                <input
                  type="text"
                  value={tokenB}
                  onChange={(e) => setTokenB(e.target.value)}
                  placeholder="代币合约地址"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>

            {/* 数量输入 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">数量 A</label>
                <input
                  type="number"
                  value={amountA}
                  onChange={(e) => setAmountA(e.target.value)}
                  placeholder="0.0"
                  step="0.0001"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">数量 B</label>
                <input
                  type="number"
                  value={amountB}
                  onChange={(e) => setAmountB(e.target.value)}
                  placeholder="0.0"
                  step="0.0001"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>

            {/* 价格预览 */}
            {amountA && amountB && (
              <div className="bg-slate-800 rounded-lg p-4">
                <h4 className="font-medium mb-2">价格预览</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">1 A = </span>
                    <span className="font-mono">{(parseFloat(amountB) / parseFloat(amountA)).toFixed(6)}</span>
                    <span className="text-gray-400"> B</span>
                  </div>
                  <div>
                    <span className="text-gray-400">1 B = </span>
                    <span className="font-mono">{(parseFloat(amountA) / parseFloat(amountB)).toFixed(6)}</span>
                    <span className="text-gray-400"> A</span>
                  </div>
                </div>
              </div>
            )}

            {/* 提交按钮 */}
            <button
              disabled={!tokenA || !tokenB || !amountA || !amountB}
              className="w-full px-8 py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              确认添加流动性
            </button>
          </div>
        </div>
      )}

      {/* 移除流动性 */}
      {activeTab === 'remove' && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-yellow-500" />
            移除流动性
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">LP 代币数量</label>
              <input
                type="number"
                value={lpAmount}
                onChange={(e) => setLpAmount(e.target.value)}
                placeholder="0.0"
                step="0.0001"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div className="flex gap-2">
              {[25, 50, 75, 100].map((percent) => (
                <button
                  key={percent}
                  onClick={() => setLpAmount((parseFloat(lpAmount || '0') * (percent / 100)).toString())}
                  className="flex-1 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                >
                  {percent}%
                </button>
              ))}
            </div>

            <button
              disabled={!lpAmount || parseFloat(lpAmount) <= 0}
              className="w-full px-8 py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              确认移除流动性
            </button>
          </div>
        </div>
      )}

      {/* 锁定LP */}
      {activeTab === 'lock' && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Lock className="h-5 w-5 text-yellow-500" />
            锁定流动性
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">LP 代币数量</label>
              <input
                type="number"
                value={lpAmount}
                onChange={(e) => setLpAmount(e.target.value)}
                placeholder="0.0"
                step="0.0001"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">锁定时长（天）</label>
              <input
                type="number"
                value={lockDuration}
                onChange={(e) => setLockDuration(e.target.value)}
                placeholder="30"
                min="1"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div className="flex gap-2">
              {[7, 30, 90, 180, 365].map((days) => (
                <button
                  key={days}
                  onClick={() => setLockDuration(days.toString())}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                    lockDuration === days.toString()
                      ? 'bg-yellow-500 text-black'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {days}天
                </button>
              ))}
            </div>

            <div className="bg-slate-800 rounded-lg p-4">
              <h4 className="font-medium mb-2">锁仓预览</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">解锁时间:</span>
                  <span className="font-mono">
                    {new Date(Date.now() + parseInt(lockDuration) * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">锁定数量:</span>
                  <span className="font-mono">{lpAmount || '0'} LP</span>
                </div>
              </div>
            </div>

            <button
              disabled={!lpAmount || parseFloat(lpAmount) <= 0 || !lockDuration}
              className="w-full px-8 py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              确认锁定 LP
            </button>
          </div>
        </div>
      )}

      {/* 我的流动性 */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Wallet className="h-5 w-5 text-yellow-500" />
          我的流动性
        </h3>
        <div className="text-center py-12 text-gray-500">
          <p>暂无流动性数据</p>
          <p className="text-sm mt-2">连接钱包后查看您的流动性</p>
        </div>
      </div>
    </div>
  );
}
