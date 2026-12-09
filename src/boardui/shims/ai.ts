import { DemoTransport } from '../components/application/agent-chat/demo-transport'

export type UIMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  parts: Array<{ type: string; text?: string; [k: string]: any }>
  [k: string]: any
}

export type UIMessageChunk = any
export interface ChatTransport<T = UIMessage> {
  sendMessages(options: { messages: T[]; abortSignal: AbortSignal | undefined; body?: unknown }): Promise<ReadableStream<UIMessageChunk>>
  reconnectToStream(options: unknown): Promise<ReadableStream<UIMessageChunk> | null>
}

export class DefaultChatTransport extends DemoTransport {
  constructor(_opts?: { api: string }) { super() }
}
