import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Video, X } from 'lucide-react';

interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  tags: string[];
  uploadedAt: string;
  policies: {
    timeWindows: string[];
    moods: string[];
    occasions: string[];
    cooldown: number;
  };
}

/**
 * 家属端媒体库界面
 * 上传、打标、配置触发策略
 */
export const MediaLibrary: React.FC = () => {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [showUploader, setShowUploader] = useState(false);

  // 模拟数据
  const mediaItems: MediaItem[] = [
    {
      id: '1',
      type: 'video',
      title: '小米生日视频',
      tags: ['孙女小米', '生日', '2023'],
      uploadedAt: '2023-11-10',
      policies: {
        timeWindows: ['19:00-21:00'],
        moods: ['sad', 'anxious'],
        occasions: ['生日'],
        cooldown: 120,
      },
    },
    {
      id: '2',
      type: 'photo',
      title: '秋游合影',
      tags: ['全家福', '旅行', '秋天'],
      uploadedAt: '2023-11-08',
      policies: {
        timeWindows: ['14:00-17:00'],
        moods: ['neutral', 'calm'],
        occasions: [],
        cooldown: 60,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">媒体库</h1>
            <button
              onClick={() => setShowUploader(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
            >
              <Upload size={18} />
              上传媒体
            </button>
          </div>
        </div>
      </div>

      {/* 主要内容区 */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 步骤提示 */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {['上传', '打标', '触发策略'].map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <span className="text-sm mt-2 text-gray-700">{step}</span>
                </div>
                {index < 2 && (
                  <div className="w-32 h-1 bg-primary-200 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 媒体网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="card p-0 overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedMedia(item)}
            >
              {/* 缩略图 */}
              <div className="bg-gray-200 aspect-video flex items-center justify-center relative">
                {item.type === 'photo' ? (
                  <ImageIcon size={48} className="text-gray-400" />
                ) : (
                  <Video size={48} className="text-gray-400" />
                )}
                <div className="absolute top-2 right-2 px-2 py-1 bg-black bg-opacity-60 text-white text-xs rounded">
                  {item.type === 'photo' ? '照片' : '视频'}
                </div>
              </div>

              {/* 信息区 */}
              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-2">{item.title}</h3>
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  上传于 {item.uploadedAt}
                </p>
              </div>
            </div>
          ))}

          {/* 上传占位卡 */}
          <div
            onClick={() => setShowUploader(true)}
            className="card p-0 overflow-hidden cursor-pointer hover:shadow-xl transition-shadow border-2 border-dashed border-gray-300 hover:border-primary-400"
          >
            <div className="aspect-video flex flex-col items-center justify-center text-gray-400 hover:text-primary-600 transition-colors">
              <Upload size={48} />
              <span className="mt-2 text-sm font-medium">点击上传</span>
            </div>
          </div>
        </div>
      </div>

      {/* 媒体详情侧边栏 */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end animate-fade-in">
          <div className="bg-white w-full max-w-2xl h-full overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">媒体详情与策略</h2>
              <button
                onClick={() => setSelectedMedia(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* 基本信息 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  标题
                </label>
                <input
                  type="text"
                  value={selectedMedia.title}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* 人物标签 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  人物/场景标签
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedMedia.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-1"
                    >
                      {tag}
                      <button className="hover:text-blue-900">×</button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="添加标签..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* 触发策略 */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">触发策略</h3>

                {/* 时段选择 */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    播放时段
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['早餐后 (07:00-09:00)', '午后 (14:00-17:00)', '晚间 (19:00-21:00)', '睡前 (21:00-22:00)'].map(
                      (time, index) => (
                        <label key={index} className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{time}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>

                {/* 心境选择 */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    适合心境
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['开心', '平静', '难过', '焦虑'].map((mood, index) => (
                      <label key={index} className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{mood}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 特殊场合 */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    特殊场合
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>无</option>
                    <option>生日</option>
                    <option>纪念日</option>
                    <option>服药后奖励</option>
                  </select>
                </div>

                {/* 冷却时间 */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    冷却时间（避免重复打扰）
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="30">30 分钟</option>
                    <option value="60">1 小时</option>
                    <option value="120">2 小时</option>
                    <option value="1440">1 天</option>
                  </select>
                </div>
              </div>

              {/* 保存按钮 */}
              <button className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                保存策略
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 上传对话框 */}
      {showUploader && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">上传媒体</h2>
              <button
                onClick={() => setShowUploader(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary-400 transition-colors cursor-pointer">
              <Upload size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-700 font-medium mb-1">
                拖拽文件到此处，或点击选择
              </p>
              <p className="text-sm text-gray-500">
                支持 JPG、PNG、MP4 格式，单个文件不超过 100MB
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowUploader(false)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                开始上传
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
