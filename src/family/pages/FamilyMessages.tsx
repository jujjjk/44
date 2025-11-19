import React, { useState } from 'react';
import {
  Plus,
  X,
  Send,
  Heart,
  Trash2,
  User,
} from 'lucide-react';

type MessageType = 'text';

interface FamilyMessage {
  id: string;
  type: MessageType;
  content: string;
  sender: string;
  senderAvatar?: string;
  timestamp: string;
  played: boolean;
  liked: boolean;
}

/**
 * 家属留言页面
 * 家属可以给老人留文字留言
 * 老人端会播放这些留言
 */
export const FamilyMessages: React.FC = () => {
  const [showComposer, setShowComposer] = useState(false);
  const [messageContent, setMessageContent] = useState('');

  // 模拟留言数据
  const messages: FamilyMessage[] = [
    {
      id: '1',
      type: 'text',
      content: '妈，今天天气不错，记得出去散散步哦！',
      sender: '张晓明',
      timestamp: '今天 09:30',
      played: true,
      liked: true,
    },
    {
      id: '2',
      type: 'text',
      content: '奶奶，我考试得了第一名！老师表扬我了！',
      sender: '张小米',
      timestamp: '昨天 16:20',
      played: true,
      liked: true,
    },
    {
      id: '3',
      type: 'text',
      content: '妈妈，周末我们回去看您，给您带了您爱吃的桂花糕！',
      sender: '李美华',
      timestamp: '11/11 18:45',
      played: true,
      liked: true,
    },
  ];

  const handleSendMessage = () => {
    if (!messageContent.trim()) return;
    console.log('发送留言:', { content: messageContent });
    setMessageContent('');
    setShowComposer(false);
  };

  const handleDelete = (msgId: string) => {
    if (confirm('确定要删除这条留言吗？')) {
      console.log('删除留言:', msgId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">家属留言</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                给老人发送温馨留言
              </p>
            </div>
            <button
              onClick={() => setShowComposer(true)}
              className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus size={18} />
              留言
            </button>
          </div>
        </div>
      </div>

      {/* 留言列表 */}
      <div className="px-4 py-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-primary-600">
              {messages.length}
            </div>
            <div className="text-xs text-gray-600 mt-1">总留言</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-green-600">
              {messages.filter((m) => m.played).length}
            </div>
            <div className="text-xs text-gray-600 mt-1">已播放</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-red-600">
              {messages.filter((m) => m.liked).length}
            </div>
            <div className="text-xs text-gray-600 mt-1">老人点赞</div>
          </div>
        </div>

        {/* 留言卡片列表 */}
        <div className="space-y-3">
          {messages.map((msg) => (
              <div
                key={msg.id}
                className="card p-4 hover:shadow-md transition-shadow"
              >
                {/* 头部：发件人信息 */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User size={20} className="text-primary-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {msg.sender}
                      </div>
                      <div className="text-xs text-gray-500">
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* 留言内容 */}
                <div className="mb-3">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-gray-900 leading-relaxed">{msg.content}</p>
                  </div>
                </div>

                {/* 底部：状态标签 */}
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      msg.played
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {msg.played ? '✓ 已播放' : '未播放'}
                  </span>
                  {msg.liked && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 flex items-center gap-1">
                      <Heart size={12} fill="currentColor" />
                      老人喜欢
                    </span>
                  )}
                </div>
              </div>
          ))}
        </div>

        {/* 空状态 */}
        {messages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">还没有留言</p>
            <button
              onClick={() => setShowComposer(true)}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              发送第一条留言
            </button>
          </div>
        )}
      </div>

      {/* 留言编辑器弹窗 */}
      {showComposer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col">
            {/* 头部 */}
            <div className="p-6 border-b flex items-center justify-between flex-shrink-0">
              <h2 className="text-xl font-bold text-gray-900">发送留言</h2>
              <button
                onClick={() => setShowComposer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* 内容区 */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* 文字输入 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  留言内容
                </label>
                <textarea
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  placeholder="输入您想对老人说的话..."
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
                  maxLength={500}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {messageContent.length} / 500 字
                </p>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="p-4 border-t flex gap-3 flex-shrink-0">
              <button
                onClick={() => setShowComposer(false)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!messageContent.trim()}
                className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send size={18} />
                发送
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
