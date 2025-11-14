import React, { useState } from 'react';
import {
  Plus,
  X,
  Send,
  Mic,
  Image as ImageIcon,
  Video,
  Heart,
  Smile,
  Trash2,
  Edit2,
  Play,
  User,
} from 'lucide-react';

type MessageType = 'text' | 'voice' | 'image' | 'video';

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
 * 家属可以给老人留语音、视频、文字或图片留言
 * 老人端会播放这些留言
 */
export const FamilyMessages: React.FC = () => {
  const [showComposer, setShowComposer] = useState(false);
  const [messageType, setMessageType] = useState<MessageType>('text');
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
      type: 'voice',
      content: '/audio/voice_message_1.mp3',
      sender: '李美华',
      timestamp: '今天 08:15',
      played: true,
      liked: false,
    },
    {
      id: '3',
      type: 'video',
      content: '/video/birthday_greeting.mp4',
      sender: '张小米',
      timestamp: '昨天 20:30',
      played: true,
      liked: true,
    },
    {
      id: '4',
      type: 'text',
      content: '奶奶，我考试得了第一名！老师表扬我了！',
      sender: '张小米',
      timestamp: '昨天 16:20',
      played: true,
      liked: true,
    },
    {
      id: '5',
      type: 'image',
      content: '/images/family_photo.jpg',
      sender: '张晓明',
      timestamp: '11/12 14:00',
      played: false,
      liked: false,
    },
    {
      id: '6',
      type: 'text',
      content: '妈妈，周末我们回去看您，给您带了您爱吃的桂花糕！',
      sender: '李美华',
      timestamp: '11/11 18:45',
      played: true,
      liked: true,
    },
  ];

  const messageTypeConfig = {
    text: { label: '文字留言', icon: Smile, color: 'blue' },
    voice: { label: '语音留言', icon: Mic, color: 'green' },
    image: { label: '图片留言', icon: ImageIcon, color: 'orange' },
    video: { label: '视频留言', icon: Video, color: 'purple' },
  };

  const getTypeIcon = (type: MessageType) => {
    const Icon = messageTypeConfig[type].icon;
    return Icon;
  };

  const getTypeColor = (type: MessageType) => {
    const colors = {
      text: 'bg-blue-50 text-blue-600',
      voice: 'bg-green-50 text-green-600',
      image: 'bg-orange-50 text-orange-600',
      video: 'bg-purple-50 text-purple-600',
    };
    return colors[type];
  };

  const handleSendMessage = () => {
    if (!messageContent.trim()) return;
    console.log('发送留言:', { type: messageType, content: messageContent });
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
          {messages.map((msg) => {
            const TypeIcon = getTypeIcon(msg.type);

            return (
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
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg ${getTypeColor(msg.type)}`}
                    >
                      <TypeIcon size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      {msg.type === 'text' && (
                        <p className="text-gray-900">{msg.content}</p>
                      )}

                      {msg.type === 'voice' && (
                        <div className="flex items-center gap-3">
                          <button className="p-3 bg-green-100 hover:bg-green-200 rounded-full transition-colors">
                            <Play size={20} className="text-green-600" />
                          </button>
                          <div className="flex-1">
                            <div className="h-2 bg-green-100 rounded-full overflow-hidden">
                              <div className="h-full w-2/3 bg-green-500 rounded-full"></div>
                            </div>
                          </div>
                          <span className="text-sm text-gray-600">1:23</span>
                        </div>
                      )}

                      {msg.type === 'image' && (
                        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                          <ImageIcon size={48} className="text-gray-400" />
                        </div>
                      )}

                      {msg.type === 'video' && (
                        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center relative">
                          <Video size={48} className="text-gray-400" />
                          <button className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors">
                              <Play
                                size={32}
                                className="text-white ml-1"
                                fill="white"
                              />
                            </div>
                          </button>
                        </div>
                      )}
                    </div>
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
            );
          })}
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
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* 留言类型选择 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  选择留言类型
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.entries(messageTypeConfig) as [
                    MessageType,
                    any
                  ][]).map(([type, config]) => {
                    const Icon = config.icon;
                    return (
                      <button
                        key={type}
                        onClick={() => setMessageType(type)}
                        className={`p-4 rounded-xl border-2 transition-colors ${
                          messageType === type
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon
                          size={32}
                          className={`mx-auto mb-2 ${
                            messageType === type
                              ? 'text-primary-600'
                              : 'text-gray-400'
                          }`}
                        />
                        <div className="text-sm font-medium text-gray-900">
                          {config.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 文字输入 */}
              {messageType === 'text' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    留言内容
                  </label>
                  <textarea
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="输入您想对老人说的话..."
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {messageContent.length} / 500 字
                  </p>
                </div>
              )}

              {/* 语音录制 */}
              {messageType === 'voice' && (
                <div className="text-center py-8">
                  <button className="w-24 h-24 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors">
                    <Mic size={48} className="text-white" />
                  </button>
                  <p className="text-sm text-gray-600 mb-2">
                    点击按钮开始录音
                  </p>
                  <p className="text-xs text-gray-500">最长 60 秒</p>
                </div>
              )}

              {/* 图片上传 */}
              {messageType === 'image' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择图片
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                    <ImageIcon
                      size={48}
                      className="mx-auto text-gray-400 mb-3"
                    />
                    <p className="text-sm text-gray-600 mb-1">
                      点击上传图片
                    </p>
                    <p className="text-xs text-gray-500">支持 JPG、PNG 格式</p>
                  </div>
                </div>
              )}

              {/* 视频上传 */}
              {messageType === 'video' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    选择视频
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                    <Video size={48} className="mx-auto text-gray-400 mb-3" />
                    <p className="text-sm text-gray-600 mb-1">
                      点击上传视频
                    </p>
                    <p className="text-xs text-gray-500">
                      支持 MP4 格式，最大 100MB
                    </p>
                  </div>
                </div>
              )}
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
                disabled={messageType === 'text' && !messageContent.trim()}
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
