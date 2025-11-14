import React from 'react';

interface AvatarStageProps {
  isActive?: boolean;
}

/**
 * 数字人画面组件 - 承载 xmovsdk 渲染流
 * 占据主要屏幕空间，支持 9:16 竖屏
 */
export const AvatarStage: React.FC<AvatarStageProps> = ({ isActive = false }) => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 flex items-center justify-center overflow-hidden">
      {/* 呼吸式光效 */}
      {isActive && (
        <div className="absolute inset-0 bg-primary-200 animate-breathe" />
      )}

      {/* 模拟数字人画面 - 更大更居中 */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-8">
        <div className="w-64 h-64 bg-gradient-to-br from-primary-400 to-primary-300 rounded-full mb-8 flex items-center justify-center shadow-2xl">
          <div className="text-8xl">👤</div>
        </div>
        <p className="text-2xl text-gray-700 font-medium mb-2">
          数字人画面区域
        </p>
        <p className="text-base text-gray-500">
          (xmovsdk 渲染流将在此显示)
        </p>
      </div>

      {/* 激活提示音效动画 */}
      {isActive && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2.5 h-10 bg-primary-500 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
