'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { Send, Upload, FileText, Trash2, Plus, Loader2, CheckCircle2 } from 'lucide-react';

interface TransferItem {
  address: string;
  amount: string;
}

export default function MultisendPage() {
  const { address, isConnected } = useAccount();
  const [tokenAddress, setTokenAddress] = useState('');
  const [transfers, setTransfers] = useState<TransferItem[]>([]);
  const [newAddress, setNewAddress] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const { data: hash, writeContract, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  });

  const handleAddTransfer = () => {
    if (newAddress && newAmount) {
      setTransfers([...transfers, { address: newAddress, amount: newAmount }]);
      setNewAddress('');
      setNewAmount('');
    }
  };

  const handleRemoveTransfer = (index: number) => {
    setTransfers(transfers.filter((_, i) => i !== index));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        const lines = content.split('\n').filter((line) => line.trim());
        const newTransfers: TransferItem[] = lines.map((line) => {
          const [addr, amt] = line.split(/[,|\t\s]+/);
          return { address: addr.trim(), amount: amt?.trim() || '0' };
        });
        setTransfers(newTransfers);
      };
      reader.readAsText(file);
    }
  };

  const totalAmount = transfers.reduce((sum, t) => sum + parseFloat(t.amount || '0'), 0);

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <Send className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
        <h1 className="text-3xl font-bold mb-4">批量转账</h1>
        <p className="text-gray-400 mb-8">请先连接钱包以开始批量转账</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">批量转账</h1>
        <p className="text-gray-400">支持CSV/文本文件导入，高效完成多地址转账</p>
      </div>

      {/* 代币选择 */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h3 className="font-bold mb-4">选择代币</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">代币合约地址</label>
            <input
              type="text"
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              placeholder="0x..."
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
            />
          </div>
          <p className="text-sm text-gray-400">
            留空则转账原生代币（BNB/ETH等）
          </p>
        </div>
      </div>

      {/* 文件导入 */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h3 className="font-bold mb-4">导入地址列表</h3>
        <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
          <input
            type="file"
            accept=".csv,.txt"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center"
          >
            <Upload className="h-12 w-12 text-gray-500 mb-3" />
            <span className="text-gray-400 mb-2">点击选择文件或拖拽到此处</span>
            <span className="text-xs text-gray-500">
              支持 CSV 或 TXT 格式，每行：地址,数量
            </span>
          </label>
        </div>
      </div>

      {/* 手动添加 */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h3 className="font-bold mb-4">手动添加地址</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <input
              type="text"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              placeholder="接收地址"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <input
              type="number"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              placeholder="数量"
              step="0.0001"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
            />
          </div>
          <button
            onClick={handleAddTransfer}
            disabled={!newAddress || !newAmount}
            className="px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" />
            添加
          </button>
        </div>
      </div>

      {/* 转账列表 */}
      {transfers.length > 0 && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">转账列表 ({transfers.length})</h3>
            <div className="text-yellow-400 font-bold">
              总计: {totalAmount.toFixed(4)}
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto space-y-2">
            {transfers.map((transfer, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-sm truncate">{transfer.address}</p>
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <span className="font-medium">{transfer.amount}</span>
                  <button
                    onClick={() => handleRemoveTransfer(index)}
                    className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 确认转账 */}
      {transfers.length > 0 && (
        <div className="text-center">
          {error && (
            <div className="max-w-md mx-auto mb-4 p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-400">
              转账失败: {error.message}
            </div>
          )}
          {isConfirmed && (
            <div className="max-w-md mx-auto mb-4 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-400">
              <CheckCircle2 className="h-6 w-6 inline mr-2" />
              批量转账成功！
            </div>
          )}
          <button
            disabled={isPending || isConfirming}
            className="px-12 py-4 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 mx-auto"
          >
            {isPending || isConfirming ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {isPending ? '确认交易...' : '处理中...'}
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                确认批量转账
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
