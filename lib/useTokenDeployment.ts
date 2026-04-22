'use client'

import { useState } from 'react'
import { useAccount, useChainId, useSwitchChain, useWaitForTransactionReceipt } from 'wagmi'
import { useDeployContract } from 'wagmi'
import { CHAIN_CONFIGS, TOKEN_TYPES } from './contracts'
import { STANDARD_TOKEN_ABI, STANDARD_TOKEN_BYTECODE } from './contractArtifacts'

export interface TokenFormData {
  name: string
  symbol: string
  decimals: number
  totalSupply: string
  chainId: number
  tokenType: string
}

export interface DeploymentState {
  isLoading: boolean
  isSuccess: boolean
  isError: boolean
  error: string | null
  tokenAddress: string | null
  txHash: string | null
}

export function useTokenDeployment() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  const [state, setState] = useState<DeploymentState>({
    isLoading: false,
    isSuccess: false,
    isError: false,
    error: null,
    tokenAddress: null,
    txHash: null,
  })

  // 使用 wagmi 的 deployContract
  const {
    data: hash,
    isPending: isDeploying,
    error: deployError,
    deployContract,
  } = useDeployContract()

  // 等待交易确认
  const { isLoading: isWaiting, isSuccess: txSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const resetState = () => {
    setState({
      isLoading: false,
      isSuccess: false,
      isError: false,
      error: null,
      tokenAddress: null,
      txHash: null,
    })
  }

  const deployToken = async (formData: TokenFormData) => {
    if (!isConnected || !address) {
      setState(prev => ({
        ...prev,
        isError: true,
        error: '请先连接钱包',
      }))
      return
    }

    if (chainId !== formData.chainId) {
      try {
        await switchChain({ chainId: formData.chainId })
      } catch (error) {
        setState(prev => ({
          ...prev,
          isError: true,
          error: '切换网络失败，请手动切换',
        }))
        return
      }
    }

    resetState()
    setState(prev => ({ ...prev, isLoading: true }))

    try {
      // 计算实际的供应量（考虑小数位数）
      // 使用乘法代替幂运算以兼容 TypeScript 配置
      let decimalsMultiplier = BigInt(1)
      for (let i = 0; i < formData.decimals; i++) {
        decimalsMultiplier *= BigInt(10)
      }
      const actualSupply = BigInt(formData.totalSupply) * decimalsMultiplier

      // 使用 wagmi 部署合约
      await deployContract({
        abi: STANDARD_TOKEN_ABI,
        bytecode: STANDARD_TOKEN_BYTECODE,
        args: [
          formData.name,
          formData.symbol,
          formData.decimals,
          actualSupply,
        ],
      })
    } catch (err: any) {
      console.error('部署失败:', err)
      setState(prev => ({
        ...prev,
        isLoading: false,
        isError: true,
        error: err?.message || '部署失败，请重试',
      }))
    }
  }

  // 监听部署状态变化
  if (hash && !state.txHash) {
    setState(prev => ({
      ...prev,
      txHash: hash,
    }))
  }

  if (isDeploying && !state.isLoading) {
    setState(prev => ({
      ...prev,
      isLoading: true,
    }))
  }

  if (deployError && !state.error) {
    setState(prev => ({
      ...prev,
      isLoading: false,
      isError: true,
      error: deployError?.message || '部署失败',
    }))
  }

  if (txSuccess && !state.isSuccess && hash) {
    // 交易成功，从交易收据中获取合约地址
    // 注意：在真实环境中，我们需要解析日志获取合约地址
    // 这里简化处理，实际应用中应该监听事件
    setState(prev => ({
      ...prev,
      isLoading: false,
      isSuccess: true,
      // 注意：实际部署后需要从交易收据中解析出合约地址
      // wagmi 的 deployContract 返回的是交易哈希
      // 要获取合约地址，需要等待交易确认后解析日志
      // 这里暂时留空，实际部署后会显示交易哈希
      tokenAddress: null,
    }))
  }

  return {
    ...state,
    isLoading: state.isLoading || isDeploying || isWaiting,
    deployToken,
    resetState,
    isConnected,
    address,
    currentChainId: chainId,
  }
}
