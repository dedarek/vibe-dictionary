export type UIMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  parts: Array<{ type: string; text?: string; [k: string]: any }>
  [k: string]: any
}

export type UIMessageChunk = any
export type ChatTransport<T = UIMessage> = any

export class DefaultChatTransport {
  constructor(_opts?: any) {}
}
