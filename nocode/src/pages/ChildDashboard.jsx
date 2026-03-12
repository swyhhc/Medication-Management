import { useNavigate } from 'react-router-dom';
import { Clover as Close, Award as Add, Shuffle as Schedule, CheckCircle, BluetoothConnected as BluetoothConnected, SaveAll as DoneAll, MonitorSpeaker as MonitorHeart, PanelBottomInactive as NotificationsActive, MailWarning as Warning, ChevronLeft, VoicemailIcon as Notifications, Settings, Home, Pill, Percent as Person } from 'lucide-react';
import React, { useState } from 'react';
const ChildDashboard = () => {
  const navigate = useNavigate();
  const [showQuickRecordModal, setShowQuickRecordModal] = useState(false);
  const [medicationStatus, setMedicationStatus] = useState({
    '维生素 D3': 'pending', // 'taken', 'skipped', 'pending'
    '阿托伐他汀': 'pending'
  });

  const handleQuickRecord = () => {
    setShowQuickRecordModal(true);
  };

  const closeModal = () => {
    setShowQuickRecordModal(false);
  };

  const handleMedicationStatusChange = (medication, status) => {
    setMedicationStatus(prev => ({
      ...prev,
      [medication]: status
    }));
  };

  // 添加立即联系处理函数 - 修改为拨打给奶奶
  const handleEmergencyContact = () => {
    // 拨打给奶奶
    alert('正在拨打给奶奶...');
    // 实际应用中可以使用: window.location.href = 'tel:奶奶的电话号码';
  };

  // 添加查看生命体征处理函数
  const handleViewVitalSigns = () => {
    // 导航到健康统计页面查看生命体征
    navigate('/child/health-stats');
  };

  // 根据状态获取按钮样式
  const getButtonStyle = (medication, status) => {
    if (medicationStatus[medication] === status) {
      return status === 'taken' 
        ? 'bg-green-500 text-white' 
        : 'bg-red-500 text-white';
    }
    return status === 'taken' 
      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 dark:text-white pb-24">
      {/* 顶部导航栏 */}
      <div className="sticky top-0 z-50 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => navigate('/')}
              className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">关怀计划</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">健康监控</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
              <Notifications className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
              <Settings className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
        
        {/* 标签导航 */}
        <div className="px-4 pt-2">
          <div className="flex gap-8 border-b border-gray-200 dark:border-gray-800">
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-blue-600 text-blue-600 pb-3 pt-2" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child');
              }}
            >
              <p className="text-sm font-bold">用药计划</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-gray-500 dark:text-gray-400 pb-3 pt-2" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child/overview');
              }}
            >
              <p className="text-sm font-bold">概览</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-gray-500 dark:text-gray-400 pb-3 pt-2" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child/health-stats');
              }}
            >
              <p className="text-sm font-bold">健康统计</p>
            </a>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <main className="max-w-md mx-auto p-4 space-y-6">
        {/* 紧急警告卡片 */}
        <div className="relative overflow-hidden rounded-xl border border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/20 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400">
              <Warning className="w-6 h-6" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-red-800 dark:text-red-300">紧急：报告副作用</p>
                <span className="text-[10px] font-medium text-red-600/70 uppercase">24分钟前</span>
              </div>
              <p className="text-sm text-red-700 dark:text-red-400 leading-normal">
                用户报告在服用 <span className="font-bold">08:30 的阿莫西林</span> 后感到中度头晕。
              </p>
              <div className="pt-2 flex gap-2">
                <button 
                  className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg shadow-sm"
                  onClick={handleEmergencyContact}
                >
                  立即联系
                </button>
                <button 
                  className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-bold rounded-lg shadow-sm"
                  onClick={handleViewVitalSigns}
                >
                  查看生命体征
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 日期选择器 */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
          <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-800">
            <span className="text-[10px] font-bold text-gray-400 uppercase">周一</span>
            <span className="text-lg font-bold">12</span>
          </div>
          <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-800">
            <span className="text-[10px] font-bold text-gray-400 uppercase">周二</span>
            <span className="text-lg font-bold">13</span>
          </div>
          <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-105 border border-blue-600">
            <span className="text-[10px] font-bold opacity-80 uppercase">周三</span>
            <span className="text-lg font-bold">14</span>
            <div className="w-1 h-1 bg-white rounded-full mt-1"></div>
          </div>
          <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-800 opacity-60">
            <span className="text-[10px] font-bold text-gray-400 uppercase">周四</span>
            <span className="text-lg font-bold">15</span>
          </div>
          <div className="flex flex-col items-center justify-center min-w-[56px] h-20 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-800 opacity-60">
            <span className="text-[10px] font-bold text-gray-400 uppercase">周五</span>
            <span className="text-lg font-bold">16</span>
          </div>
        </div>

        {/* 用药时间轴 */}
        <div className="space-y-0 relative">
          {/* 时间轴线 */}
          <div className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 z-0"></div>
          
          {/* 已服用药物 */}
          <div className="relative flex gap-4 pb-8 items-start group">
            <div className="z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-gray-50 dark:ring-gray-900">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-base">阿莫西林</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">500mg · 1 粒</p>
                </div>
                <span className="px-2 py-1 text-[10px] font-bold rounded uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">已服用</span>
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs font-medium text-gray-400">
                <Schedule className="w-4 h-4" />
                <span>计划时间: 08:00 AM</span>
                <span className="ml-auto flex items-center gap-1 text-emerald-600">
                  <DoneAll className="w-3 h-3" />
                  08:12 AM
                </span>
              </div>
            </div>
          </div>
          
          {/* 待处理药物 */}
          <div className="relative flex gap-4 pb-8 items-start group">
            <div className={`z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-gray-50 dark:ring-gray-900 ${
              medicationStatus['维生素 D3'] === 'taken' 
                ? 'bg-emerald-500 text-white' 
                : medicationStatus['维生素 D3'] === 'skipped'
                ? 'bg-red-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
            }`}>
              {medicationStatus['维生素 D3'] === 'taken' ? (
                <CheckCircle className="w-5 h-5" />
              ) : medicationStatus['维生素 D3'] === 'skipped' ? (
                <Close className="w-5 h-5" />
              ) : (
                <BluetoothConnected className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-base">维生素 D3</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">2000 IU · 1 粒</p>
                </div>
                <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                  medicationStatus['维生素 D3'] === 'taken'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : medicationStatus['维生素 D3'] === 'skipped'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                }`}>
                  {medicationStatus['维生素 D3'] === 'taken' 
                    ? '已服用' 
                    : medicationStatus['维生素 D3'] === 'skipped'
                    ? '未服用'
                    : '待处理'}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs font-medium text-gray-400">
                <Schedule className="w-4 h-4" />
                <span>计划时间: 12:00 PM</span>
                <button className="ml-auto flex items-center gap-1 text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                  <NotificationsActive className="w-3 h-3" />
                  提醒
                </button>
              </div>
            </div>
          </div>
          
          {/* 漏服药物 */}
          <div className="relative flex gap-4 pb-8 items-start group">
            <div className={`z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-gray-50 dark:ring-gray-900 ${
              medicationStatus['阿托伐他汀'] === 'taken' 
                ? 'bg-emerald-500 text-white' 
                : 'bg-red-500 text-white'
            }`}>
              {medicationStatus['阿托伐他汀'] === 'taken' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <Close className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-red-100 dark:border-red-900/20 ring-1 ring-red-50 dark:ring-red-900/10">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-base">阿托伐他汀</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">20mg · 1 片</p>
                </div>
                <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                  medicationStatus['阿托伐他汀'] === 'taken'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {medicationStatus['阿托伐他汀'] === 'taken' ? '已服用' : '漏服'}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs font-medium text-gray-400">
                <Schedule className="w-4 h-4" />
                <span>计划时间: 02:30 PM</span>
              </div>
              <div className="mt-3 bg-red-50 dark:bg-red-950/20 p-2 rounded-lg text-[11px] text-red-600 dark:text-red-400 italic">
                "因午睡未能按时服用"
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 底部进度统计卡片 */}
      <div className="fixed bottom-24 left-4 right-4 z-40">
        <div className="bg-blue-600/95 backdrop-blur-md text-white rounded-2xl p-4 shadow-xl flex items-center justify-between border border-white/20">
          <div className="flex gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase opacity-70">今日进度</span>
              <span className="text-lg font-bold">
                已服 {Object.values(medicationStatus).filter(status => status === 'taken').length + 1} / 4
              </span>
            </div>
            <div className="w-[1px] bg-white/20 h-full self-stretch"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase opacity-70">体征状态</span>
              <span className="text-lg font-bold">稳定</span>
            </div>
          </div>
          <button 
            className="bg-white text-blue-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2"
            onClick={handleQuickRecord}
          >
            <Add className="w-4 h-4" />
            快速记录
          </button>
        </div>
      </div>

      {/* 快速记录模态框 */}
      {showQuickRecordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">快速记录</h3>
              <button onClick={closeModal}>
                <Close className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">维生素 D3</p>
                  <p className="text-sm text-gray-500">12:00 PM</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('维生素 D3', 'taken')}`}
                    onClick={() => handleMedicationStatusChange('维生素 D3', 'taken')}
                  >
                    已服用
                  </button>
                  <button 
                    className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('维生素 D3', 'skipped')}`}
                    onClick={() => handleMedicationStatusChange('维生素 D3', 'skipped')}
                  >
                    未服用
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">阿托伐他汀</p>
                  <p className="text-sm text-gray-500">02:30 PM</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('阿托伐他汀', 'taken')}`}
                    onClick={() => handleMedicationStatusChange('阿托伐他汀', 'taken')}
                  >
                    已服用
                  </button>
                  <button 
                    className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('阿托伐他汀', 'skipped')}`}
                    onClick={() => handleMedicationStatusChange('阿托伐他汀', 'skipped')}
                  >
                    未服用
                  </button>
                </div>
              </div>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
              onClick={closeModal}
            >
              完成
            </button>
          </div>
        </div>
      )}

      {/* 底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-6 py-2 flex justify-between items-center z-50">
        <button className="flex flex-col items-center gap-1 text-blue-600">
          <Home className="w-6 h-6" fill="currentColor" />
          <span className="text-[10px] font-bold">首页</span>
        </button>
        <button 
          onClick={() => navigate('/child/medicine-box')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-blue-600"
        >
          <Pill className="w-6 h-6" />
          <span className="text-[10px] font-medium">药品</span>
        </button>
        <button 
          onClick={() => navigate('/child/health-monitor')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-blue-600"
        >
          <MonitorHeart className="w-6 h-6" />
          <span className="text-[10px] font-medium">监测</span>
        </button>
        <button 
          onClick={() => navigate('/child/profile')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-blue-600"
        >
          <Person className="w-6 h-6" />
          <span className="text-[10px] font-medium">个人中心</span>
        </button>
      </div>
    </div>
  );
};

export default ChildDashboard;
