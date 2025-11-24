'use client'

import { useEffect, useState } from 'react'

export default function Preloader({ children }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Temps minimal du preloader (1,5s)
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-[9999]">
        {/* Spinner simple */}
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-500 border-b-4 border-gray-200"></div>
      </div>
    )
  }

  // ⚠️ Fermer correctement le return
  return <>{children}</>
}
