import { useState } from 'react'
import type { UIMessage } from './ai'

export function useChat(opts?: { messages?: UIMessage[]; transport?: unknown }) {
  const [messages, setMessages] = useState<UIMessage[]>(opts?.messages || [])
  const [status, setStatus] = useState<'ready' | 'submitted' | 'streaming'>('ready')

  const sendMessage = async (msg: any, _opts?: any) => {
    const text = typeof msg === 'string' ? msg : msg?.text || ''
    const userMsg: UIMessage = { id: String(Date.now()), role: 'user', parts: [{ type: 'text', text }] }
    const assistantMsg: UIMessage = {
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
