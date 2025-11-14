import React from 'react';
import { Smile, Meh, Frown, Zap } from 'lucide-react';

interface MoodBoardProps {
  onMoodSelect?: (mood: 'happy' | 'calm' | 'sad' | 'anxious') => void;
  onClose?: () => void;
}

/**
 * 心情选择组件 - 四象限设计
 * 用于情绪记录和触发回忆疗法
 */
export const MoodBoard: React.FC<MoodBoardProps> = ({ onMoodSelect, onClose }) => {
  const moods = [
    {
      id: 'happy' as const,
      icon: Smile,
      label: '开心',
      color: 'bg-green-400 hover:bg-green-500',
      emoji: '😊',
    },
    {
      id: 'calm' as const,
      icon: Meh,
      label: '平静',
      color: 'bg-blue-400 hover:bg-blue-500',
      emoji: '😌',
    },
    {
      id: 'sad' as const,
      icon: Frown,
      label: '有点难过',
      color: 'bg-yellow-400 hover:bg-yellow-500',
      emoji: '😔',
    },
    {
      id: 'anxious' as const,
      icon: Zap,
      label: '焦虑',
      color: 'bg-orange-400 hover:bg-orange-500',
      emoji: '😰',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-6">
      <div className="card-elderly max-w-4xl w-full space-y-8">
        <h2 className="text-elderly-xl font-bold text-gray-900 text-center">
          您现在感觉怎么样？
        </h2>

        {/* 四宫格心情选择 */}
        <div className="grid grid-cols-2 gap-6">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => {
                onMoodSelect?.(mood.id);
                onClose?.();
              }}
              className={`
                ${mood.color}
                text-white
                rounded-3xl
                p-8
                flex flex-col items-center justify-center
                gap-4
                min-h-[200px]
                transition-all
                active:scale-95
                shadow-lg
                hover:shadow-xl
              `}
            >
              <span className="text-7xl">{mood.emoji}</span>
              <span className="text-elderly-lg font-bold">{mood.label}</span>
            </button>
          ))}
        </div>

        {/* 关闭按钮 */}
        {onClose && (
          <button
            onClick={onClose}
            className="w-full btn-elderly bg-gray-300 hover:bg-gray-400 text-gray-800"
          >
            暂时不说
          </button>
        )}
      </div>
    </div>
  );
};
