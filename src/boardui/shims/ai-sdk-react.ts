import { useState } from 'react'

export function useChat(opts?: any) {
  const [messages, setMessages] = useState<any[]>(opts?.messages || [])
  const [status, setStatus] = useState<'ready' | 'submitted' | 'streaming'>('ready')

  const sendMessage = async (msg: any, _opts?: any) => {
    const text = typeof msg === 'string' ? msg : msg?.text || ''
    const userMsg = { id: String(Date.now()), role: 'user', parts: [{ type: 'text', text }] }
    const assistantMsg = {
      id: String(Date.now() + 1),
      role: 'assistant',
      parts: [{ type: 'text', text: `BoardUI Demo Reply: "${text}"` }],
    }
    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setStatus('ready')
  }

  return {
    messages,
    setMessages,
    sendMessage,
    status,
    stop: () => setStatus('ready'),
    regenerate: () => {},
    error: undefined,
  }
}
