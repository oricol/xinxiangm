'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from '@/lib/theme-context'

// 代币类型（完整列表）
const tokenTypes = [
  { id: 'standard', name: '标准代币', href: '/token/Standard' },
  { id: 'reflow', name: '营销回流', href: '/token/Reflow' },
  { id: 'reflow-burn', name: '营销回流+底池燃烧', href: '/token/ReflowBurn' },
  { id: 'hold-div', name: '持币分红', href: '/token/HoldDiv' },
  { id: 'hold-burn', name: '持币分红+底池燃烧', href: '/token/HoldBurn' },
  { id: 'lp-div', name: '加池分红（LP分红）', href: '/token/LpDiv' },
  { id: 'lp-div-burn', name: '加池分红+底池燃烧', href: '/token/LpDivBurn' },
  { id: 'inters', name: '持币生息（复利）代币', href: '/token/Inters' },
  { id: 'nft-div', name: 'NFT分红', href: '/token/NFTDiv' },
  { id: 'erc314', name: '314代币', href: '/token/erc314' },
  { id: 'token-list', name: '代币控制台', href: '/token/list' },
  { id: 'token-list-old', name: '代币控制台(旧)', href: '/token/listold' },
  { id: 'solana', name: 'Solana 链发币', href: 'https://sol.bananatool.org/' },
  { id: 'sui', name: 'Sui 链发币', href: 'https://sui.bananatool.org/' },
  { id: 'tron', name: '波场链 发币', href: 'https://tron.bananatool.org/' },
  { id: 'ton', name: 'Ton链 发币', href: 'https://ton.bananatool.org/' },
]

const menuItems = [
  { name: '发行预售', href: '/presale' },
  { name: '创建代币', href: '/create-token', subItems: tokenTypes },
  { name: '代币模板', href: '/token-templates' },
  { name: '流动性管理', href: '/liquidity' },
  { name: '批量发送、归集', href: '/multisend' },
  { name: '钱包管理', href: '/tools' },
  { name: '多链支持', href: '/multichain' },
  { name: '教程文档', href: '/docs' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>(['创建代币'])
  const pathname = usePathname()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  // 保存状态到localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved !== null) {
      setCollapsed(saved === 'true')
    }
  }, [])

  const toggleSidebar = () => {
    const newState = !collapsed
    setCollapsed(newState)
    localStorage.setItem('sidebar-collapsed', String(newState))
    // 触发自定义事件
    window.dispatchEvent(new CustomEvent('sidebar-toggle'))
  }

  const toggleExpand = (name: string) => {
    setExpandedItems(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name)
        : [...prev, name]
    )
  }

  const isExpanded = (name: string) => expandedItems.includes(name)

  return (
    <>
      {/* Sidebar */}
      <aside
        style={{
          position: 'fixed',
          left: '0',
          top: '0',
          width: collapsed ? '70px' : '240px',
          height: '100vh',
          background: isDark ? '#0f0f0f' : '#ffffff',
          borderRight: `1px solid ${isDark ? '#2a2a2a' : '#e5e7eb'}`,
          padding: '20px 0',
          overflowY: 'auto',
          zIndex: '1000',
          transition: 'width 0.3s ease, background 0.3s ease',
        }}
      >
        {/* Logo */}
        <div style={{
          padding: '0 16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
        }}>
          {!collapsed && (
            <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: isDark 
                  ? 'linear-gradient(135deg, #666 0%, #333 100%)' 
                  : 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 'bold',
                color: isDark ? '#fff' : '#374151',
              }}>
                C
              </div>
              <span style={{
                fontSize: '18px',
                fontWeight: '700',
                color: isDark ? '#fff' : '#1f2937',
              }}>
                Coinblast
              </span>
            </Link>
          )}
          {collapsed && (
            <Link href="/" style={{ textDecoration: 'none' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: isDark 
                  ? 'linear-gradient(135deg, #666 0%, #333 100%)' 
                  : 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 'bold',
                color: isDark ? '#fff' : '#374151',
              }}>
                C
              </div>
            </Link>
          )}
          
          {/* Toggle Button */}
          <button
            onClick={toggleSidebar}
            style={{
              background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px',
              cursor: 'pointer',
              color: isDark ? '#aaa' : '#666',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}
            title={collapsed ? '展开侧边栏' : '收起侧边栏'}
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Menu Items */}
        <nav>
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href || (item.subItems && pathname === '/create-token')
            const hasSubItems = item.subItems && item.subItems.length > 0

            return (
              <div key={index}>
                {/* Main Item */}
                {hasSubItems ? (
                  <button
                    onClick={() => toggleExpand(item.name)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: collapsed ? '0' : '12px',
                      padding: '12px 16px',
                      color: isActive 
                        ? (isDark ? '#fff' : '#1f2937') 
                        : (isDark ? '#888' : '#6b7280'),
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: isActive ? '600' : '400',
                      background: isActive 
                        ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)') 
                        : 'transparent',
                      borderLeft: isActive 
                        ? `3px solid ${isDark ? '#fff' : '#1f2937'}` 
                        : '3px solid transparent',
                      justifyContent: collapsed ? 'center' : 'space-between',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      transition: 'all 0.2s',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                        e.currentTarget.style.color = isDark ? '#fff' : '#1f2937'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = isDark ? '#888' : '#6b7280'
                      }
                    }}
                    title={collapsed ? item.name : ''}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: collapsed ? '0' : '12px' }}>
                      {collapsed ? item.name.charAt(0) : item.name}
                    </div>
                    {!collapsed && (
                      <span style={{ transition: 'transform 0.2s', transform: isExpanded(item.name) ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                        ›
                      </span>
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: collapsed ? '0' : '12px',
                      padding: '12px 16px',
                      color: isActive 
                        ? (isDark ? '#fff' : '#1f2937') 
                        : (isDark ? '#888' : '#6b7280'),
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: isActive ? '600' : '400',
                      background: isActive 
                        ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)') 
                        : 'transparent',
                      borderLeft: isActive 
                        ? `3px solid ${isDark ? '#fff' : '#1f2937'}` 
                        : '3px solid transparent',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                        e.currentTarget.style.color = isDark ? '#fff' : '#1f2937'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = isDark ? '#888' : '#6b7280'
                      }
                    }}
                    title={collapsed ? item.name : ''}
                  >
                    {collapsed ? item.name.charAt(0) : item.name}
                  </Link>
                )}

                {/* Sub Items */}
                {hasSubItems && isExpanded(item.name) && !collapsed && (
                  <div style={{ background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)' }}>
                    {item.subItems!.map((subItem, subIndex) => {
                      const isSubActive = pathname === '/create-token'
                      return (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 16px 10px 32px',
                            color: isSubActive 
                              ? (isDark ? '#fff' : '#1f2937') 
                              : (isDark ? '#888' : '#6b7280'),
                            textDecoration: 'none',
                            fontSize: '13px',
                            fontWeight: isSubActive ? '500' : '400',
                            background: 'transparent',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            transition: 'all 0.2s',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                            e.currentTarget.style.color = isDark ? '#fff' : '#1f2937'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent'
                            e.currentTarget.style.color = isDark ? '#888' : '#6b7280'
                          }}
                        >
                          {subItem.name}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
