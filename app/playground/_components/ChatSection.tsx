import React, { useState, useRef, useEffect } from 'react'
import { Messages } from '../[projectId]/page'
import { Spinner } from '@/components/ui/spinner'

type Props = {
  messages: Messages[]
  onSend: (input: string) => void
}

function ChatSection({ messages, onSend }: Props) {
  const [input, setInput] = useState<string>('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const handleSend = () => {
    if (!input?.trim()) return
    onSend(input)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div
      className="win-window flex flex-col"
      style={{
        width: '100%',
        maxWidth: 320,
        minWidth: 220,
        height: 'calc(100vh - 34px)',
        margin: 4,
        flexShrink: 0,
        fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
        fontSize: 11,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Window Title Bar */}
      <div className="win-titlebar" style={{ flexShrink: 0 }}>
        <span style={{ fontSize: 12 }}>💬</span>
        <span>AI Chat Assistant</span>
        <div style={{ flex: 1 }} />
        {/* Win2K window controls */}
        <button
          className="win-btn"
          style={{ minWidth: 16, width: 16, height: 14, padding: '0 0', fontSize: 9, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title="Minimize"
        >_</button>
        <button
          className="win-btn"
          style={{ minWidth: 16, width: 16, height: 14, padding: '0 0', fontSize: 9, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 2 }}
          title="Maximize"
        >□</button>
        <button
          className="win-btn"
          style={{ minWidth: 16, width: 16, height: 14, padding: '0 0', fontSize: 9, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 2, color: '#AA0000', fontWeight: 'bold' }}
          title="Close"
        >✕</button>
      </div>

      {/* Menu Bar */}
      <div
        style={{
          background: '#D4D0C8',
          borderBottom: '1px solid #808080',
          padding: '1px 4px',
          display: 'flex',
          gap: 8,
          flexShrink: 0,
        }}
      >
        {['File', 'Edit', 'View', 'Help'].map((item) => (
          <span
            key={item}
            style={{ fontSize: 11, padding: '1px 4px', cursor: 'default' }}
            className="hover:bg-[#0A246A] hover:text-white"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Messages area */}
      <div
        className="win-sunken"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 6,
          margin: 4,
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {messages?.length === 0 ? (
          <div style={{ color: '#808080', textAlign: 'center', marginTop: 20, fontSize: 11 }}>
            <div style={{ fontSize: 24 }}>💬</div>
            <div>No messages yet.</div>
            <div style={{ marginTop: 4, color: '#A0A0A0' }}>Describe your website idea below.</div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {msg.role === 'assistant' && (
                <div
                  style={{
                    width: 18,
                    height: 18,
                    background: '#0A246A',
                    color: '#FFFFFF',
                    fontSize: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 4,
                    flexShrink: 0,
                    alignSelf: 'flex-start',
                    marginTop: 2,
                  }}
                >
                  AI
                </div>
              )}
              <div
                className={msg.role === 'user' ? 'win-raised' : 'win-sunken'}
                style={{
                  maxWidth: '78%',
                  padding: '4px 8px',
                  fontSize: 11,
                  lineHeight: 1.5,
                  background: msg.role === 'user' ? '#0A246A' : '#FFFFFF',
                  color: msg.role === 'user' ? '#FFFFFF' : '#000000',
                  wordBreak: 'break-word',
                }}
              >
                {msg.role === 'user' ? (
                  <span style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</span>
                ) : (
                  <span style={{ whiteSpace: 'pre-wrap' }}>
                    {msg.loading && msg.content === '' ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#808080' }}>
                        <Spinner />
                        <span style={{ fontStyle: 'italic' }}>Processing request...</span>
                      </span>
                    ) : msg.content.includes('```html') ? (
                      <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span>{msg.content.split('```html')[0]}</span>
                        <span
                          style={{
                            background: '#E8F0E8',
                            border: '1px solid #008080',
                            padding: '3px 6px',
                            color: '#006600',
                            fontSize: 11,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          {!msg.loading ? (
                            <span>✔ Code generation complete.</span>
                          ) : (
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <Spinner />
                              <span>Generating code...</span>
                            </span>
                          )}
                        </span>
                      </span>
                    ) : (
                      msg.content
                    )}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Status bar style label */}
      <div style={{ padding: '1px 6px', fontSize: 10, color: '#444', borderTop: '1px solid #808080', flexShrink: 0, background: '#D4D0C8' }}>
        Type your message and press Enter or click Send
      </div>

      {/* Input area */}
      <div
        style={{
          padding: 4,
          background: '#D4D0C8',
          borderTop: '1px solid #808080',
          display: 'flex',
          gap: 4,
          flexShrink: 0,
        }}
      >
        <textarea
          value={input}
          className="win-sunken"
          style={{
            flex: 1,
            resize: 'none',
            padding: '3px 5px',
            fontSize: 11,
            fontFamily: 'Tahoma, Arial, sans-serif',
            background: '#FFFFFF',
            color: '#000000',
            outline: 'none',
            height: 48,
            lineHeight: 1.4,
          }}
          placeholder="Describe your website design idea..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <button
            className="win-btn"
            onClick={handleSend}
            style={{ minWidth: 52, height: 22 }}
          >
            Send
          </button>
          <button
            className="win-btn"
            onClick={() => setInput('')}
            style={{ minWidth: 52, height: 22, color: '#444' }}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatSection
