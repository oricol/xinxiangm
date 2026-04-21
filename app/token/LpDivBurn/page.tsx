'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function CreateSpecificToken() {
  const router = useRouter()
  
  useEffect(() => {
    router.replace('/create-token?type=lp-div-burn')
  }, [router])
  
  return (
    <main className="page-content">
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '24px' }}>⏳</div>
        <p>正在跳转到创建页面...</p>
      </div>
    </main>
  )
}
