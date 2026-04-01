'use client'
import React, { useEffect, useState } from 'react'
import ViewCodeBlog from './ViewCodeBlog'

interface WebPageToolsProps {
  selectedScreenSize?: string
  setSelectedScreenSize?: (size: string) => void
  generatedCode?: Record<string, string>
}

const WebPageTools = ({ selectedScreenSize, setSelectedScreenSize, generatedCode }: WebPageToolsProps) => {
  const [finalCode, setFinalCode] = useState<string>()

  useEffect(() => {
    if (!generatedCode) return
    const codeString = generatedCode['index.html'] || Object.values(generatedCode)[0] || ''
    const cleanCode = codeString.replace(/```html\n?/g, '').replace(/```\n?/g, '')
    setFinalCode(cleanCode)
  }, [generatedCode])

  const ViewInNewTab = () => {
    if (!finalCode) return
    const blob = new Blob([finalCode], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank')
  }

  const downloadCode = () => {
    if (!finalCode) return
    const blob = new Blob([finalCode], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'index.html'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div
      style={{
        background: '#D4D0C8',
        borderTop: '2px solid #808080',
        borderBottom: '1px solid #404040',
        padding: '3px 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 6,
        fontFamily: 'Tahoma, Arial, sans-serif',
        fontSize: 11,
        flexShrink: 0,
      }}
    >
      {/* Screen size selector — styled like Win2K toolbar buttons */}
      <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: '#444', marginRight: 4 }}>View:</span>
        <button
          className="win-btn"
          style={{
            minWidth: 28,
            padding: '2px 6px',
            background: selectedScreenSize === 'web' ? '#0A246A' : '#D4D0C8',
            color: selectedScreenSize === 'web' ? '#FFFFFF' : '#000000',
            fontSize: 10,
          }}
          onClick={() => setSelectedScreenSize?.('web')}
          title="Desktop View"
        >
          🖥
        </button>
        <button
          className="win-btn"
          style={{
            minWidth: 28,
            padding: '2px 6px',
            background: selectedScreenSize === 'mobile' ? '#0A246A' : '#D4D0C8',
            color: selectedScreenSize === 'mobile' ? '#FFFFFF' : '#000000',
            fontSize: 10,
          }}
          onClick={() => setSelectedScreenSize?.('mobile')}
          title="Mobile View"
        >
          📱
        </button>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        <button className="win-btn" style={{ padding: '2px 8px', fontSize: 11 }} onClick={ViewInNewTab}>
          🌐 View
        </button>
        <ViewCodeBlog code={finalCode}>
          <button className="win-btn" style={{ padding: '2px 8px', fontSize: 11 }}>
            📄 Code
          </button>
        </ViewCodeBlog>
        <button className="win-btn" style={{ padding: '2px 8px', fontSize: 11 }} onClick={downloadCode}>
          💾 Download
        </button>
      </div>
    </div>
  )
}

export default WebPageTools
