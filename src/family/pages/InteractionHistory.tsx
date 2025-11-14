import React from 'react';
import {
  Bot,
  User,
  Clock,
  Smile,
  Frown,
  Meh,
} from 'lucide-react';

/**
 * 交互记录页面
 * 展示老人与数字人的聊天对话内容
 */

interface Message {
  id: string;
  sender: 'elder' | 'avatar';
  content: string;
  timestamp: string;
  emotion?: 'happy' | 'sad' | 'neutral';
}

interface Conversation {
  id: string;
  date: string;
  dateLabel: string;
  duration: string;
  messageCount: number;
  messages: Message[];
}

export const InteractionHistory: React.FC = () => {
  // 模拟对话数据
  const conversations: Conversation[] = [
    {
      id: '1',
      date: '2025-11-14',
      dateLabel: '今天',
      duration: '15分钟',
      messageCount: 12,
      messages: [
        {
          id: '1-1',
          sender: 'avatar',
          content: '张奶奶早上好！今天天气很不错呢，您休息得怎么样？',
          timestamp: '09:15',
        },
        {
          id: '1-2',
          sender: 'elder',
          content: '嗯，睡得还可以，就是早上起来有点头晕。',
          timestamp: '09:16',
          emotion: 'neutral',
        },
        {
          id: '1-3',
          sender: 'avatar',
          content: '您是不是起床太快了？以后要慢慢起来，先在床上坐一会儿再站起来哦。',
          timestamp: '09:16',
        },
        {
          id: '1-4',
          sender: 'elder',
          content: '好的好的，我记住了。',
          timestamp: '09:17',
          emotion: 'happy',
        },
        {
          id: '1-5',
          sender: 'avatar',
          content: '今天中午想吃点什么呢？要不要给您看看小米发来的照片？',
          timestamp: '09:18',
        },
        {
          id: '1-6',
          sender: 'elder',
          content: '好啊！小米最近怎么样？有没有新照片？',
          timestamp: '09:18',
          emotion: 'happy',
        },
        {
          id: '1-7',
          sender: 'avatar',
          content: '有的有的！小米昨天参加学校运动会，得了第一名呢！您看这照片里小米笑得多开心。',
          timestamp: '09:19',
        },
        {
          id: '1-8',
          sender: 'elder',
          content: '哎呀，我们小米真棒！长得越来越高了，都快认不出来了。',
          timestamp: '09:20',
          emotion: 'happy',
        },
        {
          id: '1-9',
          sender: 'avatar',
          content: '是啊，孩子长得可快了。对了奶奶，您今天的降压药吃了吗？',
          timestamp: '09:21',
        },
        {
          id: '1-10',
          sender: 'elder',
          content: '还没呢，我这就去吃。',
          timestamp: '09:22',
        },
        {
          id: '1-11',
          sender: 'avatar',
          content: '好的，记得吃完药要喝点温水。一会儿我们继续聊天好不好？',
          timestamp: '09:23',
        },
        {
          id: '1-12',
          sender: 'elder',
          content: '好的，谢谢你啊！',
          timestamp: '09:24',
          emotion: 'happy',
        },
      ],
    },
    {
      id: '2',
      date: '2025-11-14',
      dateLabel: '今天',
      duration: '8分钟',
      messageCount: 6,
      messages: [
        {
          id: '2-1',
          sender: 'avatar',
          content: '奶奶，现在是下午2点了，该起来活动活动了。',
          timestamp: '14:00',
        },
        {
          id: '2-2',
          sender: 'elder',
          content: '我刚睡醒，还有点迷糊。',
          timestamp: '14:02',
          emotion: 'neutral',
        },
        {
          id: '2-3',
          sender: 'avatar',
          content: '没关系，慢慢来。要不要我给您放点音乐听？您最喜欢的黄梅戏？',
          timestamp: '14:03',
        },
        {
          id: '2-4',
          sender: 'elder',
          content: '好啊，放《天仙配》吧，我喜欢听。',
          timestamp: '14:04',
          emotion: 'happy',
        },
        {
          id: '2-5',
          sender: 'avatar',
          content: '好的，马上给您放。听完音乐我们出去散散步好不好？',
          timestamp: '14:05',
        },
        {
          id: '2-6',
          sender: 'elder',
          content: '行，听完就去。',
          timestamp: '14:06',
          emotion: 'happy',
        },
      ],
    },
    {
      id: '3',
      date: '2025-11-13',
      dateLabel: '昨天',
      duration: '20分钟',
      messageCount: 15,
      messages: [
        {
          id: '3-1',
          sender: 'avatar',
          content: '奶奶晚上好！今天过得怎么样？',
          timestamp: '19:30',
        },
        {
          id: '3-2',
          sender: 'elder',
          content: '还不错，就是有点想孩子们了。',
          timestamp: '19:31',
          emotion: 'sad',
        },
        {
          id: '3-3',
          sender: 'avatar',
          content: '我能理解您的心情。要不要我给您看看他们发来的视频？',
          timestamp: '19:32',
        },
        {
          id: '3-4',
          sender: 'elder',
          content: '好啊好啊！有什么新视频吗？',
          timestamp: '19:33',
          emotion: 'happy',
        },
        {
          id: '3-5',
          sender: 'avatar',
          content: '有的！小明发来了他们一家三口去公园的视频，您看看。',
          timestamp: '19:34',
        },
        {
          id: '3-6',
          sender: 'elder',
          content: '哎呀，小孙子又长高了！他们玩得真开心啊。',
          timestamp: '19:36',
          emotion: 'happy',
        },
        {
          id: '3-7',
          sender: 'avatar',
          content: '是啊，看到他们幸福您是不是也很高兴？',
          timestamp: '19:37',
        },
        {
          id: '3-8',
          sender: 'elder',
          content: '高兴高兴，只要他们过得好我就放心了。',
          timestamp: '19:38',
          emotion: 'happy',
        },
        {
          id: '3-9',
          sender: 'avatar',
          content: '奶奶您真好！对了，今天晚上想吃什么呀？',
          timestamp: '19:39',
        },
        {
          id: '3-10',
          sender: 'elder',
          content: '随便吃点就行，不要太油腻的。',
          timestamp: '19:40',
        },
        {
          id: '3-11',
          sender: 'avatar',
          content: '那给您准备清淡的小米粥和青菜怎么样？',
          timestamp: '19:41',
        },
        {
          id: '3-12',
          sender: 'elder',
          content: '好的，就这样吧。',
          timestamp: '19:42',
          emotion: 'happy',
        },
        {
          id: '3-13',
          sender: 'avatar',
          content: '好的。吃完饭要不要一起看看电视？',
          timestamp: '19:43',
        },
        {
          id: '3-14',
          sender: 'elder',
          content: '行啊，看什么好呢？',
          timestamp: '19:44',
        },
        {
          id: '3-15',
          sender: 'avatar',
          content: '有个养生节目挺好的，或者看看老电影也行，您选吧。',
          timestamp: '19:45',
        },
      ],
    },
    {
      id: '4',
      date: '2025-11-12',
      dateLabel: '11/12',
      duration: '12分钟',
      messageCount: 10,
      messages: [
        {
          id: '4-1',
          sender: 'avatar',
          content: '奶奶早上好！您今天气色看起来不错呢！',
          timestamp: '08:30',
        },
        {
          id: '4-2',
          sender: 'elder',
          content: '是吗？昨晚睡得挺好的。',
          timestamp: '08:31',
          emotion: 'happy',
        },
        {
          id: '4-3',
          sender: 'avatar',
          content: '那就好！今天是个好天气，要不要出去晒晒太阳？',
          timestamp: '08:32',
        },
        {
          id: '4-4',
          sender: 'elder',
          content: '好啊，我最喜欢晒太阳了，暖和。',
          timestamp: '08:33',
          emotion: 'happy',
        },
        {
          id: '4-5',
          sender: 'avatar',
          content: '那您先吃早饭，然后我们就出去。记得穿暖和点哦。',
          timestamp: '08:34',
        },
        {
          id: '4-6',
          sender: 'elder',
          content: '好的好的，我知道了。',
          timestamp: '08:35',
        },
        {
          id: '4-7',
          sender: 'avatar',
          content: '对了奶奶，您还记得今天是什么日子吗？',
          timestamp: '08:36',
        },
        {
          id: '4-8',
          sender: 'elder',
          content: '什么日子啊？我想不起来了。',
          timestamp: '08:37',
          emotion: 'neutral',
        },
        {
          id: '4-9',
          sender: 'avatar',
          content: '今天是您老伴的生日哦！要不要我们一起看看他的照片？',
          timestamp: '08:38',
        },
        {
          id: '4-10',
          sender: 'elder',
          content: '哎呀，我都忘了！好，拿来看看吧。',
          timestamp: '08:39',
          emotion: 'sad',
        },
      ],
    },
  ];

  const [expandedConversationId, setExpandedConversationId] = React.useState<string | null>(null);

  const getEmotionIcon = (emotion?: string) => {
    switch (emotion) {
      case 'happy':
        return <Smile size={14} className="text-green-600" />;
      case 'sad':
        return <Frown size={14} className="text-red-600" />;
      case 'neutral':
        return <Meh size={14} className="text-gray-600" />;
      default:
        return null;
    }
  };

  // 按日期标签分组
  const groupedConversations = conversations.reduce((acc, conv) => {
    const dateKey = conv.dateLabel;
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(conv);
    return acc;
  }, {} as Record<string, Conversation[]>);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 py-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-primary-600">4</div>
            <div className="text-xs text-gray-600 mt-1">对话次数</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-green-600">55分</div>
            <div className="text-xs text-gray-600 mt-1">总时长</div>
          </div>
          <div className="card p-3 text-center">
            <div className="text-2xl font-bold text-orange-600">43</div>
            <div className="text-xs text-gray-600 mt-1">消息数</div>
          </div>
        </div>

        {/* 对话记录列表 */}
        {Object.entries(groupedConversations).map(([dateKey, convs]) => (
          <div key={dateKey} className="mb-4">
            <h3 className="text-sm font-bold text-gray-700 mb-2 px-1">
              {dateKey}
            </h3>
            <div className="space-y-2">
              {convs.map((conv) => (
                <div key={conv.id} className="card overflow-hidden">
                  {/* 对话摘要 */}
                  <button
                    onClick={() =>
                      setExpandedConversationId(
                        expandedConversationId === conv.id ? null : conv.id
                      )
                    }
                    className="w-full p-4 text-left active:bg-primary-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-gray-500" />
                        <span className="text-sm font-medium text-gray-900">
                          对话记录
                        </span>
                        <span className="text-xs text-gray-500">
                          {conv.duration}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {conv.messageCount} 条消息
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {conv.messages[0].content}
                    </p>
                  </button>

                  {/* 展开的对话内容 */}
                  {expandedConversationId === conv.id && (
                    <div className="border-t border-gray-100 bg-gray-50 p-4 space-y-3">
                      {conv.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-2 ${
                            msg.sender === 'elder' ? 'flex-row-reverse' : ''
                          }`}
                        >
                          {/* 头像 */}
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                              msg.sender === 'avatar'
                                ? 'bg-primary-100'
                                : 'bg-green-100'
                            }`}
                          >
                            {msg.sender === 'avatar' ? (
                              <Bot size={18} className="text-primary-600" />
                            ) : (
                              <User size={18} className="text-green-600" />
                            )}
                          </div>

                          {/* 消息气泡 */}
                          <div
                            className={`flex-1 ${
                              msg.sender === 'elder' ? 'flex justify-end' : ''
                            }`}
                          >
                            <div
                              className={`inline-block max-w-[85%] rounded-2xl px-4 py-2 ${
                                msg.sender === 'avatar'
                                  ? 'bg-white border border-gray-200'
                                  : 'bg-primary-600 text-white'
                              }`}
                            >
                              <p
                                className={`text-sm leading-relaxed ${
                                  msg.sender === 'avatar'
                                    ? 'text-gray-800'
                                    : 'text-white'
                                }`}
                              >
                                {msg.content}
                              </p>
                            </div>
                            <div
                              className={`flex items-center gap-1 mt-1 px-2 ${
                                msg.sender === 'elder' ? 'justify-end' : ''
                              }`}
                            >
                              <span className="text-xs text-gray-500">
                                {msg.timestamp}
                              </span>
                              {msg.emotion && getEmotionIcon(msg.emotion)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* 加载更多 */}
        <button className="w-full py-3 text-sm text-primary-600 hover:text-primary-700 font-medium">
          加载更多记录
        </button>
      </div>
    </div>
  );
};
