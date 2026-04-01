'use client'
import { OnSaveContext } from '@/app/context/OnSaveContext'
import Image from 'next/image'
import React, { useContext } from 'react'

function PlaygroundHeader() {
  const { onSaveData, setOnSaveData } = useContext(OnSaveContext)

  return (
    <header className="win-taskbar flex items-center justify-between px-2 py-1 select-none" style={{ minHeight: 32 }}>
      {/* Start-style logo area */}
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1 px-2 py-0.5 win-raised"
          style={{ background: '#1B7D1B', cursor: 'default' }}
        >
          <Image src={'/logo.svg'} alt='logo' width={16} height={16} style={{ imageRendering: 'pixelated' }} />
          <span className="text-white font-bold text-xs" style={{ fontFamily: 'Tahoma, Arial, sans-serif' }}>
            AI Web Builder
          </span>
        </div>

        {/* Separator */}
        <div className="mx-1 w-px h-5 bg-[#006666]" />

        {/* Window title chip */}
        <div
          className="win-raised flex items-center gap-1 px-2 py-0.5"
          style={{ background: '#D4D0C8', cursor: 'default' }}
        >
          <span className="text-[10px]" style={{ color: '#000', fontFamily: 'Tahoma, Arial, sans-serif' }}>
            🖥 Playground — AI Web Generator
          </span>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setOnSaveData(Date.now())}
          className="win-btn text-[11px]"
          style={{ fontFamily: 'Tahoma, Arial, sans-serif', minWidth: 60 }}
        >
          💾 Save
        </button>

        {/* Tray clock area */}
        <div
          className="win-sunken px-2 py-0.5 text-white text-[10px] flex items-center"
          style={{ background: '#006666', fontFamily: 'Tahoma, Arial, sans-serif', minWidth: 52, justifyContent: 'center' }}
        >
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </header>
  )
}

export default PlaygroundHeader
