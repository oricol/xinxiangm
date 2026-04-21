'use client'

import { Sidebar } from '@/components/Sidebar'
import { TopNav } from '@/components/TopNav'
import { useTheme } from '@/lib/theme-context'
import { useState, useEffect } from 'react'

export function AppContent({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { theme } = useTheme()

  // 监听侧边栏状态变化
  useEffect(() => {
    const checkSidebarState = () => {
      const saved = localStorage.getItem('sidebar-collapsed')
      if (saved !== null) {
        setSidebarCollapsed(saved === 'true')
      }
    }

    checkSidebarState()

    // 监听storage变化
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'sidebar-collapsed') {
        setSidebarCollapsed(e.newValue === 'true')
      }
    }

    window.addEventListener('storage', handleStorage)
    
    // 自定义事件监听
    const handleSidebarToggle = () => {
      checkSidebarState()
    }
    
    window.addEventListener('sidebar-toggle', handleSidebarToggle)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('sidebar-toggle', handleSidebarToggle)
    }
  }, [])

  // 设置body的class
  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-dark')
    document.body.classList.add(`theme-${theme}`)
  }, [theme])

  return (
    <>
      <Sidebar />
      <div className={`page-wrapper ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <TopNav />
        {children}
      </div>
    </>
  )
}
