import React from 'react';
import { X } from 'lucide-react';

interface MediaItem {
  id: string;
  url: string;
  type: 'photo' | 'video';
  caption: string;
}

interface MediaLibraryGridProps {
  mediaList: MediaItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

/**
 * 媒体库网格视图
 * 类似手机相册的缩略图展示
 */
export const MediaLibraryGrid: React.FC<MediaLibraryGridProps> = ({
  mediaList,
  currentIndex,
  onSelect,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex flex-col">
      {/* 顶部标题栏 */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-b from-black/60 to-transparent">
        <h2 className="text-elderly-xl font-bold text-white">回忆相册</h2>
        <button
          onClick={onClose}
          className="w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          aria-label="关闭"
        >
          <X size={28} className="text-white" strokeWidth={2.5} />
        </button>
      </div>

      {/* 网格视图 */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
          {mediaList.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                onSelect(index);
                onClose();
              }}
              className={`
                relative aspect-square rounded-2xl overflow-hidden
                shadow-xl hover:scale-105 active:scale-95 transition-all
                ${index === currentIndex ? 'ring-4 ring-primary-500' : ''}
              `}
            >
              {/* 缩略图 */}
              {item.type === 'photo' ? (
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <span className="text-4xl">🎬</span>
                </div>
              )}

              {/* 当前选中标识 */}
              {index === currentIndex && (
                <div className="absolute top-2 right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">✓</span>
                </div>
              )}

              {/* 标题遮罩 */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <p className="text-sm font-bold text-white line-clamp-2">
                  {item.caption}
                </p>
              </div>

              {/* 序号 */}
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                {index + 1}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 底部信息 */}
      <div className="p-4 bg-gradient-to-t from-black/60 to-transparent">
        <p className="text-center text-white text-base">
          共 {mediaList.length} 张照片
        </p>
      </div>
    </div>
  );
};
