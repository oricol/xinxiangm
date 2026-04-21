'use client'

import { useAccount, useDisconnect } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useState, useEffect } from 'react'
import { useTheme } from '@/lib/theme-context'

export function TopNav() {
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  const isDark = theme === 'dark'

  // 监听滚动
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header style={{
      position: 'sticky',
      top: '0',
      background: isDark ? '#0f0f0f' : '#ffffff',
      borderBottom: `1px solid ${isDark ? '#2a2a2a' : '#e5e7eb'}`,
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: '100',
      transition: 'background 0.3s ease, box-shadow 0.3s ease',
      boxShadow: scrolled 
        ? (isDark ? '0 4px 12px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)') 
        : 'none',
    }}>
      {/* Left: Network Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
          padding: '8px 16px',
          borderRadius: '24px',
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            background: 'linear-gradient(135deg, #627eea 0%, #0052ff 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: 'bold',
            color: '#fff',
          }}>
            Ξ
          </div>
          <span style={{
            fontSize: '14px',
            fontWeight: '500',
            color: isDark ? '#ccc' : '#374151',
          }}>
            Base Sepolia
          </span>
        </div>
      </div>

      {/* Right: Theme Toggle & Wallet */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        {/* Theme Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          padding: '4px',
          borderRadius: '20px',
        }}>
          <button
            onClick={() => setTheme('light')}
            style={{
              padding: '8px 16px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              background: !isDark 
                ? '#1f2937'
                : 'transparent',
              color: !isDark 
                ? '#fff'
                : (isDark ? '#888' : '#6b7280'),
              transition: 'all 0.2s',
            }}
          >
            白
          </button>
          <button
            onClick={() => setTheme('dark')}
            style={{
              padding: '8px 16px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              background: isDark 
                ? '#fff'
                : 'transparent',
              color: isDark 
                ? '#000'
                : (isDark ? '#888' : '#6b7280'),
              transition: 'all 0.2s',
            }}
          >
            黑
          </button>
        </div>

        {/* Wallet */}
        <ConnectButton />
      </div>
    </header>
  )
}
