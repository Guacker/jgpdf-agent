/**
 * 共享类型定义
 */

// 会话类型
export interface Conversation {
  id: string;
  title: string;
  model_id: string;
  created_at: string;
  updated_at: string;
}

// 消息类型
export interface Message {
  id: string;
  conversation_id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  model_id?: string;
  created_at: string;
}

// 备忘录类型
export interface Memo {
  id: string;
  conversation_id: string;
  content: string;
  locked: boolean;
  version: number;
  created_at: string;
  updated_at: string;
}

// 搜索类型
export interface SearchRequest {
  query: string;
  limit?: number;
}

export interface SearchResult {
  content: string;
  source: string;
  timestamp: string;
}

// 角色类型
export interface Role {
  id: string;
  name: string;
  description: string;
  prompt_template: string;
  created_at: string;
  updated_at: string;
}