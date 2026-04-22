'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useTheme } from '@/lib/theme-context'
import { POPULAR_CHAINS, TOKEN_TYPES } from '@/lib/contracts'
import { useTokenDeployment, type TokenFormData } from '@/lib/useTokenDeployment'

function CreateTokenContent() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const searchParams = useSearchParams()
  const typeFromUrl = searchParams.get('type')
  
  const {
    isLoading,
    isSuccess,
    isError,
    error,
    tokenAddress,
    txHash,
    deployToken,
    resetState,
    isConnected,
    currentChainId,
  } = useTokenDeployment()

  // 初始状态
  const getInitialStep = () => {
    return typeFromUrl ? 2 : 1
  }

  const getInitialTokenType = () => {
    if (typeFromUrl && TOKEN_TYPES.find(t => t.id === typeFromUrl)) {
      return typeFromUrl
    }
    return 'standard'
  }

  const getInitialChainId = () => {
    // 如果当前钱包已连接，使用当前链
    if (currentChainId && POPULAR_CHAINS.find(c => c.id === currentChainId)) {
      return currentChainId
    }
    // 默认用 BSC
    const bscChain = POPULAR_CHAINS.find(c => c.name.includes('BSC') && !c.name.includes('Testnet'))
    if (bscChain) return bscChain.id
    return POPULAR_CHAINS[0].id
  }

  const [formData, setFormData] = useState<TokenFormData>({
    name: '',
    symbol: '',
    decimals: 18,
    totalSupply: '1000000',
    chainId: getInitialChainId(),
    tokenType: getInitialTokenType(),
  })

  const [step, setStep] = useState(getInitialStep())

  // 当 URL 参数变化时更新
  useEffect(() => {
    if (typeFromUrl) {
      const tokenType = TOKEN_TYPES.find(t => t.id === typeFromUrl)
      if (tokenType) {
        setFormData(prev => ({ ...prev, tokenType: typeFromUrl }))
        setStep(2)
      }
    }
  }, [typeFromUrl])

  const handleInputChange = (field: keyof TokenFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      deployToken(formData)
    }
  }

  const resetForm = () => {
    resetState()
    setStep(1)
    setFormData({
      name: '',
      symbol: '',
      decimals: 18,
      totalSupply: '1000000',
      chainId: getInitialChainId(),
      tokenType: 'standard',
    })
  }

  const goBack = () => {
    if (step === 2 && typeFromUrl) {
      // 如果是从侧边栏进来的，返回首页
      window.location.href = '/'
    } else if (step === 2) {
      setStep(1)
    }
  }

  const selectedChain = POPULAR_CHAINS.find(c => c.id === formData.chainId)
  const selectedTokenType = TOKEN_TYPES.find(t => t.id === formData.tokenType)

  if (isSuccess && tokenAddress) {
    return (
      <main className="page-content">
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ 
            fontSize: '64px', 
            marginBottom: '24px',
            animation: 'bounce 1s ease-in-out'
          }}>
            🎉
          </div>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            marginBottom: '16px',
            color: isDark ? '#fff' : '#1f2937'
          }}>
            代币部署成功！
          </h1>
          <p style={{ 
            color: isDark ? '#aaa' : '#6b7280', 
            marginBottom: '32px',
            fontSize: '16px'
          }}>
            您的代币已成功部署到区块链上
          </p>

          <div 
            className="card"
            style={{ 
              textAlign: 'left', 
              marginBottom: '24px',
              background: isDark ? '#1a1a1a' : '#fff'
            }}
          >
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', color: isDark ? '#888' : '#6b7280', marginBottom: '4px' }}>
                代币名称
              </div>
              <div style={{ fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#1f2937' }}>
                {formData.name}
              </div>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', color: isDark ? '#888' : '#6b7280', marginBottom: '4px' }}>
                代币符号
              </div>
              <div style={{ fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#1f2937' }}>
                {formData.symbol}
              </div>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', color: isDark ? '#888' : '#6b7280', marginBottom: '4px' }}>
                合约地址
              </div>
              <div style={{ 
                fontSize: '14px', 
                fontFamily: 'monospace', 
                color: isDark ? '#fff' : '#1f2937',
                wordBreak: 'break-all',
                background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                padding: '12px',
                borderRadius: '8px'
              }}>
                {tokenAddress}
              </div>
            </div>
            {txHash && (
              <div>
                <div style={{ fontSize: '14px', color: isDark ? '#888' : '#6b7280', marginBottom: '4px' }}>
                  交易哈希
                </div>
                <div style={{ 
                  fontSize: '12px', 
                  fontFamily: 'monospace', 
                  color: isDark ? '#aaa' : '#6b7280',
                  wordBreak: 'break-all'
                }}>
                  {txHash}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              onClick={resetForm}
              style={{
                padding: '12px 24px',
                borderRadius: '24px',
                border: `2px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
                background: 'transparent',
                color: isDark ? '#fff' : '#1f2937',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              创建新代币
            </button>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <button
                style={{
                  padding: '12px 24px',
                  borderRadius: '24px',
                  border: 'none',
                  background: isDark 
                    ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
                    : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
                  color: isDark ? '#000' : '#fff',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                返回首页
              </button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page-content">
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <button 
            onClick={goBack}
            style={{
              background: 'transparent',
              border: 'none',
              color: isDark ? '#888' : '#6b7280',
              cursor: 'pointer',
              fontSize: '14px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            ← {step === 2 && typeFromUrl ? '返回首页' : '返回'}
          </button>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            marginBottom: '12px',
            color: isDark ? '#fff' : '#1f2937'
          }}>
            {typeFromUrl && selectedTokenType 
              ? `创建${selectedTokenType.name}`
              : '创建您的代币'
            }
          </h1>
          <p style={{ color: isDark ? '#aaa' : '#6b7280' }}>
            {typeFromUrl 
              ? '填写代币信息，即可部署您的专属代币'
              : '简单几步，即可部署您的专属代币'
            }
          </p>
        </div>

        {/* 进度条 - 只有在没有 type 参数时显示 */}
        {!typeFromUrl && (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '40px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: step >= 1 
                ? (isDark ? '#fff' : '#1f2937') 
                : (isDark ? '#333' : '#e5e7eb'),
              color: step >= 1 
                ? (isDark ? '#000' : '#fff') 
                : (isDark ? '#888' : '#6b7280'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              fontSize: '14px',
            }}>
              1
            </div>
            <div style={{
              width: '60px',
              height: '2px',
              background: step >= 2 
                ? (isDark ? '#fff' : '#1f2937') 
                : (isDark ? '#333' : '#e5e7eb'),
            }} />
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: step >= 2 
                ? (isDark ? '#fff' : '#1f2937') 
                : (isDark ? '#333' : '#e5e7eb'),
              color: step >= 2 
                ? (isDark ? '#000' : '#fff') 
                : (isDark ? '#888' : '#6b7280'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              fontSize: '14px',
            }}>
              2
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {step === 1 && !typeFromUrl && (
            <div className="card" style={{ background: isDark ? '#1a1a1a' : '#fff' }}>
              {/* 选择公链 */}
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  marginBottom: '16px',
                  color: isDark ? '#fff' : '#1f2937'
                }}>
                  选择公链
                </h2>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: '12px' 
                }}>
                  {POPULAR_CHAINS.map((chain) => (
                    <div
                      key={chain.id}
                      onClick={() => handleInputChange('chainId', chain.id)}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: `2px solid ${formData.chainId === chain.id 
                          ? (isDark ? '#fff' : '#1f2937') 
                          : (isDark ? '#333' : '#e5e7eb')}`,
                        background: formData.chainId === chain.id 
                          ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)') 
                          : 'transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '20px' }}>{chain.icon}</span>
                        <div style={{ fontWeight: 600, color: isDark ? '#fff' : '#1f2937' }}>
                          {chain.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 选择代币类型 */}
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  marginBottom: '16px',
                  color: isDark ? '#fff' : '#1f2937'
                }}>
                  选择代币类型
                </h2>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(1, 1fr)', 
                  gap: '12px' 
                }}>
                  {TOKEN_TYPES.slice(0, 5).map((tokenType) => (
                    <div
                      key={tokenType.id}
                      onClick={() => handleInputChange('tokenType', tokenType.id)}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: `2px solid ${formData.tokenType === tokenType.id 
                          ? (isDark ? '#fff' : '#1f2937') 
                          : (isDark ? '#333' : '#e5e7eb')}`,
                        background: formData.tokenType === tokenType.id 
                          ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)') 
                          : 'transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ fontWeight: 600, marginBottom: '4px', color: isDark ? '#fff' : '#1f2937' }}>
                        {tokenType.name}
                      </div>
                      <div style={{ fontSize: '13px', color: isDark ? '#888' : '#6b7280' }}>
                        {tokenType.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '16px 32px',
                  borderRadius: '28px',
                  border: 'none',
                  background: isDark 
                    ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
                    : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
                  color: isDark ? '#000' : '#fff',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                下一步 →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card" style={{ background: isDark ? '#1a1a1a' : '#fff' }}>
              {/* 显示已选的代币类型 - 从侧边栏进来时显示 */}
              {typeFromUrl && selectedTokenType && (
                <div style={{ 
                  marginBottom: '24px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                  border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`,
                }}>
                  <div style={{ fontSize: '14px', color: isDark ? '#888' : '#6b7280', marginBottom: '4px' }}>
                    代币类型
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: isDark ? '#fff' : '#1f2937' }}>
                    {selectedTokenType.name}
                  </div>
                  <div style={{ fontSize: '13px', color: isDark ? '#aaa' : '#6b7280', marginTop: '4px' }}>
                    {selectedTokenType.description}
                  </div>
                </div>
              )}

              {/* 代币信息 */}
              <h2 style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                marginBottom: '24px',
                color: isDark ? '#fff' : '#1f2937'
              }}>
                代币信息
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 500,
                    color: isDark ? '#fff' : '#1f2937'
                  }}>
                    代币名称
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="例如：My Awesome Token"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '14px 16px', 
                      borderRadius: '12px', 
                      background: isDark ? '#0f0f0f' : '#f9fafb', 
                      border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`, 
                      color: isDark ? '#fff' : '#1f2937', 
                      fontSize: '16px',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 500,
                    color: isDark ? '#fff' : '#1f2937'
                  }}>
                    代币符号
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="例如：MAT"
                    value={formData.symbol}
                    onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                    style={{ 
                      width: '100%', 
                      padding: '14px 16px', 
                      borderRadius: '12px', 
                      background: isDark ? '#0f0f0f' : '#f9fafb', 
                      border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`, 
                      color: isDark ? '#fff' : '#1f2937', 
                      fontSize: '16px',
                      outline: 'none',
                      textTransform: 'uppercase'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: 500,
                      color: isDark ? '#fff' : '#1f2937'
                    }}>
                      总供应量
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="例如：1000000"
                      value={formData.totalSupply}
                      onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                      style={{ 
                        width: '100%', 
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        background: isDark ? '#0f0f0f' : '#f9fafb', 
                        border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`, 
                        color: isDark ? '#fff' : '#1f2937', 
                        fontSize: '16px',
                        outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: 500,
                      color: isDark ? '#fff' : '#1f2937'
                    }}>
                      小数位数
                    </label>
                    <select
                      value={formData.decimals}
                      onChange={(e) => handleInputChange('decimals', parseInt(e.target.value))}
                      style={{ 
                        width: '100%', 
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        background: isDark ? '#0f0f0f' : '#f9fafb', 
                        border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`, 
                        color: isDark ? '#fff' : '#1f2937', 
                        fontSize: '16px',
                        outline: 'none'
                      }}
                    >
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 选择公链 - 从侧边栏进来时显示 */}
                {typeFromUrl && (
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: 500,
                      color: isDark ? '#fff' : '#1f2937'
                    }}>
                      选择公链
                    </label>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(2, 1fr)', 
                      gap: '12px' 
                    }}>
                      {POPULAR_CHAINS.map((chain) => (
                        <div
                          key={chain.id}
                          onClick={() => handleInputChange('chainId', chain.id)}
                          style={{
                            padding: '16px',
                            borderRadius: '12px',
                            border: `2px solid ${formData.chainId === chain.id 
                              ? (isDark ? '#fff' : '#1f2937') 
                              : (isDark ? '#333' : '#e5e7eb')}`,
                            background: formData.chainId === chain.id 
                              ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)') 
                              : 'transparent',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '20px' }}>{chain.icon}</span>
                            <div style={{ fontWeight: 600, color: isDark ? '#fff' : '#1f2937' }}>
                              {chain.name}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
                {!typeFromUrl && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      flex: 1,
                      padding: '16px 32px',
                      borderRadius: '28px',
                      border: `2px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
                      background: 'transparent',
                      color: isDark ? '#fff' : '#1f2937',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    ← 上一步
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    flex: typeFromUrl ? 1 : 2,
                    padding: '16px 32px',
                    borderRadius: '28px',
                    border: 'none',
                    background: isLoading
                      ? (isDark ? '#333' : '#ccc')
                      : (isDark 
                          ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
                          : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)'),
                    color: isDark ? '#000' : '#fff',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.5 : 1,
                  }}
                >
                  {isLoading ? '部署中...' : '部署代币'}
                </button>
              </div>
            </div>
          )}
        </form>

        {isError && (
          <div style={{ 
            marginTop: '24px',
            padding: '16px',
            borderRadius: '12px',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#ef4444',
          }}>
            <strong>部署失败：</strong> {error || '未知错误'}
          </div>
        )}
      </div>
    </main>
  )
}

export default function CreateToken() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <CreateTokenContent />
    </Suspense>
  )
}
