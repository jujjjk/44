import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Dashboard } from './pages/Dashboard';
import { MediaLibrary } from './pages/MediaLibrary';
import { CarePlan } from './pages/CarePlan';
import { AlertsAndCare } from './pages/AlertsAndCare';
import { InteractionHistory } from './pages/InteractionHistory';
import { FamilyMessages } from './pages/FamilyMessages';
import { ElderProfile } from './components/ElderProfile';
import {
  LayoutDashboard,
  MessageSquare,
  HeartPulse,
  Bell,
  MessageCircle,
  Image,
} from 'lucide-react';
import '../index.css';

type Page = 'dashboard' | 'messages' | 'care' | 'alerts' | 'interaction' | 'media';

/**
 * 家属端应用
 * 优化为手机浏览器使用 - 底部标签栏导航
 */
function FamilyApp() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [showElderProfile, setShowElderProfile] = useState(false);

  // 老人信息数据
  const [elderInfo, setElderInfo] = useState({
    name: '张奶奶',
    age: 82,
    cognitive_status: 'mild' as const,
    hearing_vision: {
      hearing: 'mild_loss' as const,
      vision: 'ok' as const,
    },
    preferences: {
      music: ['老歌', '评弹', '京剧'],
      avoid_topics: ['医院', '去世的老伴'],
    },
  });

  // 保存老人信息
  const handleSaveElderInfo = (updatedInfo: typeof elderInfo) => {
    setElderInfo(updatedInfo);
    // TODO: 这里可以添加API调用，将数据保存到后端
    console.log('保存老人信息:', updatedInfo);
  };

  const navigation = [
    { id: 'dashboard' as const, label: '概览', shortLabel: '概览', icon: LayoutDashboard },
    { id: 'messages' as const, label: '家属留言', shortLabel: '留言', icon: MessageSquare },
    { id: 'media' as const, label: '媒体库', shortLabel: '媒体', icon: Image },
    { id: 'care' as const, label: '护理计划', shortLabel: '护理', icon: HeartPulse },
    { id: 'alerts' as const, label: '告警', shortLabel: '告警', icon: Bell },
    { id: 'interaction' as const, label: '交互记录', shortLabel: '交互', icon: MessageCircle },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'messages':
        return <FamilyMessages />;
      case 'media':
        return <MediaLibrary />;
      case 'care':
        return <CarePlan />;
      case 'alerts':
        return <AlertsAndCare />;
      case 'interaction':
        return <InteractionHistory />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* 顶部标题栏 - 手机优化 */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between flex-shrink-0 safe-area-top">
        <div>
          <div className="flex items-baseline gap-2">
            <h1 className="text-lg font-bold text-primary-600">KinEcho</h1>
            <span className="text-xs text-gray-500 font-medium">亲情回声</span>
          </div>
          <p className="text-xs text-gray-400 italic mt-0.5">
            Bring family moments to life. / 把家人的声音带到眼前。
          </p>
        </div>
        <button
          onClick={() => setShowElderProfile(true)}
          className="px-3 py-1.5 bg-primary-50 hover:bg-primary-100 rounded-full transition-colors flex items-center gap-2"
        >
          <span className="text-primary-700 text-sm font-bold">
            {elderInfo.name}
          </span>
        </button>
      </div>

      {/* 主要内容区 - 可滚动 */}
      <div className="flex-1 overflow-y-auto pb-safe">{renderPage()}</div>

      {/* 底部标签栏导航 - 手机原生风格 */}
      <nav className="bg-white border-t flex items-center justify-around flex-shrink-0 safe-area-bottom">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`
                flex-1 flex flex-col items-center justify-center py-2 px-1 transition-colors
                ${isActive ? 'text-primary-600' : 'text-gray-500'}
              `}
            >
              <Icon
                size={24}
                strokeWidth={isActive ? 2.5 : 2}
                className="mb-1"
              />
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-normal'}`}>
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* 老人信息弹窗 */}
      {showElderProfile && (
        <ElderProfile
          elderInfo={elderInfo}
          onClose={() => setShowElderProfile(false)}
          onSave={handleSaveElderInfo}
        />
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FamilyApp />
  </React.StrictMode>
);
