'use client'

import { useEffect, useState } from 'react'
import { useTheme } from '@/lib/theme-context'
import { useRouter } from 'next/navigation'

interface Stat {
  value: string
  label: string
}

interface Feature {
  icon: string
  title: string
  description: string
}

const stats: Stat[] = [
  { value: '10,000+', label: '已创建代币' },
  { value: '100M+', label: '总市值' },
  { value: '5,000+', label: '活跃用户' },
]

const features: Feature[] = [
  {
    icon: '🚀',
    title: '一键发币',
    description: '简单几步即可创建您的代币，无需编码知识',
  },
  {
    icon: '🔒',
    title: '安全可靠',
    description: '智能合约经过严格审计，保障您的资产安全',
  },
  {
    icon: '🌐',
    title: '多链支持',
    description: '支持以太坊、BSC、Polygon等多条主流公链',
  },
  {
    icon: '💎',
    title: '流动性管理',
    description: '一键添加流动性，LP自动锁仓',
  },
  {
    icon: '📊',
    title: '实时监控',
    description: '代币价格、交易量、持有者实时追踪',
  },
  {
    icon: '🛠️',
    title: '丰富工具',
    description: '批量转账、代币快照、多签钱包等实用工具',
  },
]

export default function Home() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const router = useRouter()

  return (
    <main className="page-content">
      {/* Hero Section */}
      <section style={{
        padding: '60px 0',
        textAlign: 'center',
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            marginBottom: '20px',
            background: isDark 
              ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
              : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            专业的 Web3 一键发币平台
          </h1>
          <p style={{
            fontSize: '18px',
            color: isDark ? '#aaa' : '#6b7280',
            marginBottom: '40px',
            lineHeight: '1.6',
          }}>
            无需编码，简单几步即可创建您的专属代币。
            支持多链部署，安全可靠，让您的创意快速落地！
          </p>
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            <button style={{
              background: isDark 
                ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
                : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
              color: isDark ? '#000' : '#fff',
              border: 'none',
              padding: '16px 40px',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: isDark 
                ? '0 4px 15px rgba(255,255,255,0.2)' 
                : '0 4px 15px rgba(31,41,55,0.3)',
            }}
            onClick={() => router.push('/create-token')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = isDark 
                ? '0 6px 20px rgba(255,255,255,0.25)' 
                : '0 6px 20px rgba(31,41,55,0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = isDark 
                ? '0 4px 15px rgba(255,255,255,0.2)' 
                : '0 4px 15px rgba(31,41,55,0.3)'
            }}
            >
              开始创建
            </button>
            <button style={{
              background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              color: isDark ? '#fff' : '#1f2937',
              border: `2px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
              padding: '16px 40px',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
              e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
              e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
            }}
            >
              查看文档
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '40px 0',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
        }}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card"
              style={{
                textAlign: 'center',
              }}
            >
              <div style={{
                fontSize: '36px',
                fontWeight: '800',
                color: isDark ? '#fff' : '#1f2937',
                marginBottom: '8px',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '14px',
                color: isDark ? '#888' : '#6b7280',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '60px 0',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '12px',
            color: isDark ? '#fff' : '#1f2937',
          }}>
            强大功能
          </h2>
          <p style={{
            fontSize: '16px',
            color: isDark ? '#aaa' : '#6b7280',
          }}>
            一站式满足您的所有需求
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="card"
              style={{
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = isDark 
                  ? '0 8px 25px rgba(0,0,0,0.4)' 
                  : '0 8px 25px rgba(0,0,0,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                fontSize: '40px',
                marginBottom: '16px',
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '8px',
                color: isDark ? '#fff' : '#1f2937',
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: '14px',
                color: isDark ? '#888' : '#6b7280',
                lineHeight: '1.6',
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '60px 0',
      }}>
        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: '48px',
            background: isDark 
              ? 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' 
              : 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
          }}
        >
          <h2 style={{
            fontSize: '28px',
            fontWeight: '700',
            marginBottom: '12px',
            color: isDark ? '#fff' : '#1f2937',
          }}>
            准备好开始了吗？
          </h2>
          <p style={{
            fontSize: '16px',
            color: isDark ? '#aaa' : '#6b7280',
            marginBottom: '28px',
          }}>
            加入数千名用户，立即创建您的第一个代币！
          </p>
          <button style={{
            background: isDark 
              ? 'linear-gradient(135deg, #fff 0%, #ccc 100%)' 
              : 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
            color: isDark ? '#000' : '#fff',
            border: 'none',
            padding: '14px 36px',
            borderRadius: '24px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: isDark 
              ? '0 4px 15px rgba(255,255,255,0.2)' 
              : '0 4px 15px rgba(31,41,55,0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = isDark 
              ? '0 6px 20px rgba(255,255,255,0.25)' 
              : '0 6px 20px rgba(31,41,55,0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = isDark 
              ? '0 4px 15px rgba(255,255,255,0.2)' 
              : '0 4px 15px rgba(31,41,55,0.3)'
          }}
          >
            免费开始
          </button>
        </div>
      </section>
    </main>
  )
}
