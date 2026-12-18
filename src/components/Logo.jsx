import React, { useState } from 'react'

export default function Logo({ className = 'h-10 w-auto', alt = 'Streamline Global' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className={`flex items-center justify-center rounded-lg bg-indigo-600/10 border border-indigo-500/20 font-bold text-indigo-500 ${className.includes('h-') ? '' : 'h-10'}`}>
        <span className="text-xs px-1">SG</span>
      </span>
    )
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}sg-logo.png`}
      alt={alt}
      className={`object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
