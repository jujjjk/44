/**
 * 家属端留言服务
 * 负责与后端API交互，管理留言的创建、查询和删除
 */

const API_BASE_URL = 'http://localhost:8000/api';

export interface FamilyMessage {
  id: number;
  family_id: string;
  content: string;
  sender_name: string;
  sender_relation: string;
  scheduled_time: string;
  played: boolean;
  played_at?: string;
  liked: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateMessageData {
  family_id: string;
  content: string;
  sender_name: string;
  sender_relation: string;
  scheduled_time: string;
}

/**
 * 获取家庭所有留言
 */
export async function getFamilyMessages(familyId: string): Promise<FamilyMessage[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/family/messages?family_id=${familyId}`
    );

    if (!response.ok) {
      throw new Error(`获取留言失败: ${response.statusText}`);
    }

    const data = await response.json();
    return data.messages || [];
  } catch (error) {
    console.error('获取留言错误:', error);
    throw error;
  }
}

/**
 * 创建新留言
 */
export async function createMessage(messageData: CreateMessageData): Promise<number> {
  try {
    const response = await fetch(`${API_BASE_URL}/family/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messageData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `创建留言失败: ${response.statusText}`);
    }

    const data = await response.json();
    return data.message_id;
  } catch (error) {
    console.error('创建留言错误:', error);
    throw error;
  }
}

/**
 * 删除留言
 */
export async function deleteMessage(messageId: number): Promise<boolean> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/family/messages/${messageId}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      throw new Error(`删除留言失败: ${response.statusText}`);
    }

    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error('删除留言错误:', error);
    throw error;
  }
}

/**
 * 格式化日期时间为本地格式
 */
export function formatDateTime(dateTimeStr: string): string {
  try {
    const date = new Date(dateTimeStr);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

    if (messageDate.getTime() === today.getTime()) {
      return `今天 ${timeStr}`;
    } else if (messageDate.getTime() === yesterday.getTime()) {
      return `昨天 ${timeStr}`;
    } else {
      return `${date.getMonth() + 1}/${date.getDate()} ${timeStr}`;
    }
  } catch {
    return dateTimeStr;
  }
}
