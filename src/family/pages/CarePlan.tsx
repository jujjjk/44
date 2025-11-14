import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Clock,
  AlertCircle,
  Pill,
  Heart,
  Activity,
  Utensils,
  Droplets,
  Moon,
} from 'lucide-react';

type CareType = 'medication' | 'exercise' | 'meal' | 'hydration' | 'sleep' | 'checkup';

interface CareTask {
  id: string;
  type: CareType;
  name: string;
  description?: string;
  times: string[];
  active: boolean;
  autoRemind: boolean; // 数字人自动提醒
  // 用药专用字段
  dosage?: string;
  route?: string;
  withFood?: boolean;
  gracePeriod?: number;
}

/**
 * 家属端护理计划界面
 * 管理老人的用药、饮食、运动等护理任务
 */
export const CarePlan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | CareType>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<CareTask | null>(null);
  const [formType, setFormType] = useState<CareType>('medication');

  // 模拟数据
  const careTasks: CareTask[] = [
    // 用药计划
    {
      id: '1',
      type: 'medication',
      name: '氯沙坦',
      dosage: '50mg',
      route: '口服',
      times: ['08:00', '20:00'],
      withFood: true,
      gracePeriod: 30,
      active: true,
      autoRemind: true,
    },
    {
      id: '2',
      type: 'medication',
      name: '二甲双胍',
      dosage: '500mg',
      route: '口服',
      times: ['08:00', '12:00', '18:00'],
      withFood: true,
      gracePeriod: 30,
      active: true,
      autoRemind: true,
    },
    {
      id: '3',
      type: 'medication',
      name: '阿司匹林',
      dosage: '100mg',
      route: '口服',
      times: ['21:00'],
      withFood: false,
      gracePeriod: 60,
      active: true,
      autoRemind: true,
    },
    // 运动计划
    {
      id: '4',
      type: 'exercise',
      name: '晨间散步',
      description: '小区公园散步30分钟',
      times: ['07:00'],
      active: true,
      autoRemind: true,
    },
    {
      id: '5',
      type: 'exercise',
      name: '午后活动',
      description: '太极拳或轻度拉伸',
      times: ['15:00'],
      active: true,
      autoRemind: false,
    },
    // 饮食计划
    {
      id: '6',
      type: 'meal',
      name: '早餐',
      description: '低盐低糖，营养均衡',
      times: ['07:30'],
      active: true,
      autoRemind: true,
    },
    {
      id: '7',
      type: 'meal',
      name: '午餐',
      description: '主食+蔬菜+适量蛋白质',
      times: ['12:00'],
      active: true,
      autoRemind: true,
    },
    {
      id: '8',
      type: 'meal',
      name: '晚餐',
      description: '清淡易消化',
      times: ['18:00'],
      active: true,
      autoRemind: true,
    },
    // 饮水提醒
    {
      id: '9',
      type: 'hydration',
      name: '饮水提醒',
      description: '每次200ml左右',
      times: ['09:00', '11:00', '14:00', '16:00', '19:00'],
      active: true,
      autoRemind: true,
    },
    // 睡眠
    {
      id: '10',
      type: 'sleep',
      name: '午休',
      description: '30-60分钟',
      times: ['13:00'],
      active: true,
      autoRemind: false,
    },
    {
      id: '11',
      type: 'sleep',
      name: '就寝',
      description: '保证8小时睡眠',
      times: ['21:30'],
      active: true,
      autoRemind: true,
    },
    // 健康检查
    {
      id: '12',
      type: 'checkup',
      name: '血压测量',
      description: '记录并上传数据',
      times: ['08:30', '20:30'],
      active: true,
      autoRemind: true,
    },
  ];

  const careTypeConfig = {
    medication: { label: '用药', icon: Pill, color: 'blue' },
    exercise: { label: '运动', icon: Activity, color: 'green' },
    meal: { label: '饮食', icon: Utensils, color: 'orange' },
    hydration: { label: '饮水', icon: Droplets, color: 'cyan' },
    sleep: { label: '睡眠', icon: Moon, color: 'purple' },
    checkup: { label: '检查', icon: Heart, color: 'red' },
  };

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200',
      green: 'bg-green-50 text-green-700 border-green-200',
      orange: 'bg-orange-50 text-orange-700 border-orange-200',
      cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
      red: 'bg-red-50 text-red-700 border-red-200',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const filteredTasks =
    activeTab === 'all'
      ? careTasks
      : careTasks.filter((task) => task.type === activeTab);

  const handleEdit = (task: CareTask) => {
    setEditingTask(task);
    setFormType(task.type);
    setShowForm(true);
  };

  const handleDelete = (taskId: string) => {
    if (confirm('确定要删除这个护理计划吗？')) {
      console.log('Delete task:', taskId);
    }
  };

  const handleAddNew = (type: CareType) => {
    setEditingTask(null);
    setFormType(type);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold text-gray-900">护理计划</h1>
            <button
              onClick={() => handleAddNew('medication')}
              className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Plus size={18} />
              添加
            </button>
          </div>

          {/* 标签栏 */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'all'
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              全部 ({careTasks.length})
            </button>
            {(Object.entries(careTypeConfig) as [CareType, any][]).map(
              ([type, config]) => {
                const count = careTasks.filter((t) => t.type === type).length;
                const Icon = config.icon;
                return (
                  <button
                    key={type}
                    onClick={() => setActiveTab(type)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                      activeTab === type
                        ? getColorClasses(config.color)
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon size={16} />
                    {config.label} ({count})
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* 主要内容区 - 手机优化列表 */}
      <div className="px-4 py-4">
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const config = careTypeConfig[task.type];
            const Icon = config.icon;

            return (
              <div
                key={task.id}
                className="card p-4 hover:shadow-md transition-shadow"
              >
                {/* 头部 */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div
                      className={`p-2 rounded-lg ${getColorClasses(
                        config.color
                      )}`}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-bold text-gray-900">
                          {task.name}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            task.active
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {task.active ? '启用' : '暂停'}
                        </span>
                        {task.autoRemind && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                            🤖 自动提醒
                          </span>
                        )}
                      </div>

                      {/* 用药专用信息 */}
                      {task.type === 'medication' && (
                        <div className="text-sm text-gray-600 mb-2">
                          {task.dosage} · {task.route}
                          {task.withFood && ' · 随餐'}
                        </div>
                      )}

                      {/* 其他描述 */}
                      {task.description && (
                        <p className="text-sm text-gray-600 mb-2">
                          {task.description}
                        </p>
                      )}

                      {/* 时间标签 */}
                      <div className="flex flex-wrap gap-2">
                        {task.times.map((time, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded flex items-center gap-1"
                          >
                            <Clock size={12} />
                            {time}
                          </span>
                        ))}
                      </div>

                      {/* 用药宽限期 */}
                      {task.type === 'medication' && task.gracePeriod && (
                        <div className="text-xs text-gray-500 mt-2">
                          宽限期：{task.gracePeriod} 分钟
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(task)}
                      className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="编辑"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="删除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 空状态 */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无护理计划</p>
            <button
              onClick={() => handleAddNew(activeTab as CareType)}
              className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
            >
              添加第一个计划
            </button>
          </div>
        )}

        {/* 提示信息 */}
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
          <div className="flex items-start">
            <AlertCircle
              className="text-blue-600 mt-0.5 mr-3 flex-shrink-0"
              size={20}
            />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">护理计划提示</p>
              <ul className="list-disc list-inside space-y-1 text-blue-700">
                <li>护理计划会在设定时间提醒老人执行</li>
                <li>用药计划超时未确认将自动通知家属</li>
                <li>如需调整护理方案请咨询专业医护人员</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 编辑/添加表单弹窗 */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col">
            {/* 头部 */}
            <div className="p-6 border-b flex items-center justify-between flex-shrink-0">
              <h2 className="text-xl font-bold text-gray-900">
                {editingTask ? '编辑' : '添加'}
                {careTypeConfig[formType].label}计划
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* 表单内容 - 可滚动 */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* 类型选择 */}
              {!editingTask && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    计划类型
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.entries(careTypeConfig) as [CareType, any][]).map(
                      ([type, config]) => {
                        const Icon = config.icon;
                        return (
                          <button
                            key={type}
                            onClick={() => setFormType(type)}
                            className={`p-3 rounded-lg border-2 transition-colors ${
                              formType === type
                                ? `${getColorClasses(config.color)} border-current`
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <Icon size={24} className="mx-auto mb-1" />
                            <div className="text-xs font-medium">
                              {config.label}
                            </div>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              )}

              {/* 名称 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {formType === 'medication' ? '药品名称' : '计划名称'}{' '}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder={
                    formType === 'medication'
                      ? '例如：氯沙坦'
                      : '例如：晨间散步'
                  }
                  defaultValue={editingTask?.name}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* 用药专用字段 */}
              {formType === 'medication' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      剂量 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="例如：50mg"
                      defaultValue={editingTask?.dosage}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      给药途径
                    </label>
                    <select
                      defaultValue={editingTask?.route}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option>口服</option>
                      <option>外用</option>
                      <option>注射</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={editingTask?.withFood}
                        className="rounded"
                      />
                      <span className="text-sm text-gray-700">
                        需要随餐服用
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      宽限期（分钟）
                    </label>
                    <select
                      defaultValue={editingTask?.gracePeriod}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="15">15 分钟</option>
                      <option value="30">30 分钟</option>
                      <option value="60">60 分钟</option>
                      <option value="120">120 分钟</option>
                    </select>
                  </div>
                </>
              )}

              {/* 非用药的描述字段 */}
              {formType !== 'medication' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    描述说明
                  </label>
                  <textarea
                    placeholder="详细描述护理内容"
                    defaultValue={editingTask?.description}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  />
                </div>
              )}

              {/* 执行时间 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  执行时间 <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {(editingTask?.times || ['08:00']).map((time, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="time"
                        defaultValue={time}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                      />
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                    <Plus size={16} />
                    添加时间点
                  </button>
                </div>
              </div>

              {/* 数字人自动提醒 */}
              <div className="pt-4 border-t">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={editingTask?.autoRemind ?? true}
                    className="mt-1 rounded"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-700">
                      数字人自动提醒老人
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      启用后，数字人会在设定时间主动提醒老人执行此护理任务
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="p-4 border-t flex gap-3 flex-shrink-0">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
