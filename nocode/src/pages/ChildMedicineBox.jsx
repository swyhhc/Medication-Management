import { useNavigate } from 'react-router-dom';
import { Clover as Close, Shuffle as Schedule, CheckCircle, BluetoothConnected as BluetoothConnected, SaveAll as DoneAll, PanelBottomInactive as NotificationsActive, Award as Add, Activity, User, Home, Pill, CalendarX2 as CalendarX, ShoppingCart, BellRing, FileText, Search, Bell, ChevronLeft, Camera, MailWarning as Warning, Phone, Heart, Activity as ActivityIcon } from 'lucide-react';
import React, { useState } from 'react';
const ChildMedicineBox = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('medicine-management');
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showQuickRecordModal, setShowQuickRecordModal] = useState(false);
  const [showMedicineInfoModal, setShowMedicineInfoModal] = useState(false);
  const [showExpiryModal, setShowExpiryModal] = useState(false);
  const [showVitalSignsModal, setShowVitalSignsModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [medicationStatus, setMedicationStatus] = useState({
    '维生素 D3': 'pending', // 'taken', 'skipped', 'pending'
    '阿托伐他汀': 'pending'
  });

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

  // 药品管理组件
  const MedicineManagement = () => (
    <>
      {/* 搜索栏 */}
      <div className="mb-6 mt-2">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            className="w-full bg-white dark:bg-gray-800 border-none rounded-xl py-3 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-blue-500/20 placeholder:text-gray-400 text-base" 
            placeholder="搜索药品库存" 
            type="text"
          />
        </div>
      </div>

      {/* 药品列表 */}
      <div className="space-y-4">
        {/* 阿托伐他汀 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 flex gap-4">
            <div 
              className="w-24 h-24 rounded-lg bg-center bg-cover flex-shrink-0"
              style={{ backgroundImage: "url('https://nocode.meituan.com/photo/search?keyword=medicine,pill&width=96&height=96')" }}
            ></div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">阿托伐他汀</h3>
                  <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider">有库存</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">每日晚餐后</p>
              </div>
              <div className="flex flex-col gap-0.5 mt-2">
                <p className="text-sm font-medium"><span className="text-gray-500 dark:text-gray-400">库存:</span> 14 片</p>
                <p className="text-xs text-gray-400">过期时间: 12/2025</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 border-t border-gray-50 dark:border-gray-700/50 py-2">
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('阿托伐他汀');
                setShowMedicineInfoModal(true);
              }}
            >
              <FileText className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">信息</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => setShowReminderModal(true)}
            >
              <BellRing className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">提醒</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('阿托伐他汀');
                setShowExpiryModal(true);
              }}
            >
              <CalendarX className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">有效期</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => window.open('https://www.meituan.com', '_blank')}
            >
              <ShoppingCart className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">购买</span>
            </button>
          </div>
        </div>

        {/* 万托林 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 flex gap-4">
            <div 
              className="w-24 h-24 rounded-lg bg-center bg-cover flex-shrink-0"
              style={{ backgroundImage: "url('https://nocode.meituan.com/photo/search?keyword=inhaler,medicine&width=96&height=96')" }}
            ></div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">万托林</h3>
                  <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider">库存低</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">呼吸困难时按需使用</p>
              </div>
              <div className="flex flex-col gap-0.5 mt-2">
                <p className="text-sm font-medium text-red-600 dark:text-red-400"><span className="text-gray-500 dark:text-gray-400">库存:</span> 3 剂量剩余</p>
                <p className="text-xs text-gray-400">过期时间: 08/2024</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 border-t border-gray-50 dark:border-gray-700/50 py-2">
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('万托林');
                setShowMedicineInfoModal(true);
              }}
            >
              <FileText className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">信息</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => setShowReminderModal(true)}
            >
              <BellRing className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">提醒</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('万托林');
                setShowExpiryModal(true);
              }}
            >
              <CalendarX className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">有效期</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => window.open('https://www.meituan.com', '_blank')}
            >
              <ShoppingCart className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">购买</span>
            </button>
          </div>
        </div>

        {/* 维生素 D3 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 flex gap-4">
            <div 
              className="w-24 h-24 rounded-lg bg-center bg-cover flex-shrink-0"
              style={{ backgroundImage: "url('https://nocode.meituan.com/photo/search?keyword=vitamin,supplement&width=96&height=96')" }}
            ></div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">维生素 D3</h3>
                  <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider">有库存</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">晨间补剂</p>
              </div>
              <div className="flex flex-col gap-0.5 mt-2">
                <p className="text-sm font-medium"><span className="text-gray-500 dark:text-gray-400">库存:</span> 60 粒</p>
                <p className="text-xs text-gray-400">过期时间: 05/2026</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 border-t border-gray-50 dark:border-gray-700/50 py-2">
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('维生素 D3');
                setShowMedicineInfoModal(true);
              }}
            >
              <FileText className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">信息</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => setShowReminderModal(true)}
            >
              <BellRing className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">提醒</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => {
                setSelectedMedicine('维生素 D3');
                setShowExpiryModal(true);
              }}
            >
              <CalendarX className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">有效期</span>
            </button>
            <button 
              className="flex flex-col items-center gap-1 group"
              onClick={() => window.open('https://www.meituan.com', '_blank')}
            >
              <ShoppingCart className="text-gray-400 group-hover:text-blue-600 w-5 h-5" />
              <span className="text-[10px] font-medium text-gray-500">购买</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );

  // 用药计划组件
  const MedicationPlan = () => (
    <>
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
              <button 
                className="ml-auto flex items-center gap-1 text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full"
                onClick={() => setShowReminderModal(true)}
              >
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
            onClick={() => setShowQuickRecordModal(true)}
          >
            <Add className="w-4 h-4" />
            快速记录
          </button>
        </div>
      </div>
    </>
  );

  // 提醒模态框
  const ReminderModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-xl font-bold mb-2">已提醒长辈端</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">已成功发送用药提醒</p>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
            onClick={() => setShowReminderModal(false)}
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );

  // 快速记录模态框
  const QuickRecordModal = () => {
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
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">快速记录</h3>
            <button onClick={() => setShowQuickRecordModal(false)}>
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
                  onClick={() => setMedicationStatus(prev => ({...prev, '维生素 D3': 'taken'}))}
                >
                  已服用
                </button>
                <button 
                  className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('维生素 D3', 'skipped')}`}
                  onClick={() => setMedicationStatus(prev => ({...prev, '维生素 D3': 'skipped'}))}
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
                  onClick={() => setMedicationStatus(prev => ({...prev, '阿托伐他汀': 'taken'}))}
                >
                  已服用
                </button>
                <button 
                  className={`px-3 py-1 text-sm font-bold rounded ${getButtonStyle('阿托伐他汀', 'skipped')}`}
                  onClick={() => setMedicationStatus(prev => ({...prev, '阿托伐他汀': 'skipped'}))}
                >
                  未服用
                </button>
              </div>
            </div>
          </div>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
            onClick={() => setShowQuickRecordModal(false)}
          >
            完成
          </button>
        </div>
      </div>
    );
  };

  // 药品信息模态框
  const MedicineInfoModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">{selectedMedicine}</h3>
          <button onClick={() => setShowMedicineInfoModal(false)}>
            <Close className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-2">药品说明书</h4>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span className="font-medium">成分:</span> 每片含阿托伐他汀钙20mg
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span className="font-medium">适应症:</span> 用于治疗高胆固醇血症和混合型高脂血症
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span className="font-medium">用法用量:</span> 口服，一次10-20mg，一日一次
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium">注意事项:</span> 孕妇及哺乳期妇女禁用，肝功能不全者慎用
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // 有效期模态框
  const ExpiryModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">{selectedMedicine} 有效期</h3>
          <button onClick={() => setShowExpiryModal(false)}>
            <Close className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <CalendarX className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              <span className="font-bold text-yellow-800 dark:text-yellow-300">有效期提醒</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              该药品将于 <span className="font-bold text-yellow-600 dark:text-yellow-400">2025年12月</span> 过期
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              建议在过期前1个月进行更换
            </p>
          </div>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
            onClick={() => setShowExpiryModal(false)}
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );

  // 生命体征模态框
  const VitalSignsModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">生命体征</h3>
          <button onClick={() => setShowVitalSignsModal(false)}>
            <Close className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">心率</p>
              <p className="text-2xl font-bold">72 <span className="text-sm font-normal">bpm</span></p>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <ActivityIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">血氧</p>
              <p className="text-2xl font-bold">98 <span className="text-sm font-normal">%</span></p>
            </div>
          </div>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
            onClick={() => setShowVitalSignsModal(false)}
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );

  // 拨号模态框
  const CallModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">拨号界面</h3>
          <button onClick={() => setShowCallModal(false)}>
            <Close className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold">138****8888</p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">奶奶</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">1</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">2</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">3</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">4</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">5</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">6</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">7</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">8</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">9</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">*</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">0</button>
            <button className="bg-gray-200 dark:bg-gray-600 rounded-lg py-3 text-xl font-bold">#</button>
          </div>
          <button 
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
            onClick={() => {
              setShowCallModal(false);
              alert('正在呼叫...');
            }}
          >
            <Phone className="w-5 h-5" />
            呼叫
          </button>
        </div>
      </div>
    </div>
  );

  // 扫描模态框
  const ScanModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">扫描药品</h3>
          <button onClick={() => setShowScanModal(false)}>
            <Close className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 h-48 flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 dark:text-gray-400">将药品包装放入框内</p>
              <p className="text-sm text-gray-500 mt-1">支持OCR文字识别</p>
            </div>
          </div>
          <button 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
            onClick={() => {
              setShowScanModal(false);
              alert('扫描完成！');
            }}
          >
            开始扫描
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 dark:text-white pb-24">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate('/child')}
              className="text-blue-600 dark:text-blue-400"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight">药箱管理</h1>
          </div>
          <button 
            className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            onClick={() => alert('查看通知')}
          >
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white dark:border-gray-900"></span>
            </span>
          </button>
        </div>
        
        {/* 标签导航 */}
        <div className="flex h-11 w-full items-center justify-center rounded-xl bg-gray-200/50 dark:bg-gray-800/50 p-1">
          <button 
            className={`flex h-full grow items-center justify-center rounded-lg text-sm font-medium transition-all ${
              activeTab === 'medicine-management' 
                ? 'bg-white dark:bg-gray-700 shadow-sm font-semibold' 
                : 'text-gray-500 dark:text-gray-400'
            }`}
            onClick={() => setActiveTab('medicine-management')}
          >
            药品管理
          </button>
          <button 
            className={`flex h-full grow items-center justify-center rounded-lg text-sm font-medium transition-all ${
              activeTab === 'medication-plan' 
                ? 'bg-white dark:bg-gray-700 shadow-sm font-semibold' 
                : 'text-gray-500 dark:text-gray-400'
            }`}
            onClick={() => setActiveTab('medication-plan')}
          >
            用药计划
          </button>
        </div>
      </header>

      <main className="px-4">
        {activeTab === 'medicine-management' ? <MedicineManagement /> : <MedicationPlan />}
      </main>

      {/* 浮动按钮 - 只在药品管理页面显示 */}
      {activeTab === 'medicine-management' && (
        <button 
          className="fixed bottom-24 right-4 bg-gradient-to-r from-purple-500 to-blue-600 h-14 px-5 rounded-full flex items-center gap-2.5 text-white shadow-lg active:scale-95 transition-transform z-50"
          onClick={() => setShowScanModal(true)}
        >
          <Camera className="w-6 h-6" />
          <span className="font-bold text-base">添加药品</span>
        </button>
      )}

      {/* 底部导航栏 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 px-6 py-2 pb-6 flex justify-between items-center z-40">
        <button 
          onClick={() => navigate('/child')}
          className="flex flex-col items-center gap-0.5 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">首页</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 text-blue-600">
          <Pill className="w-6 h-6" />
          <span className="text-[10px] font-bold">药品</span>
        </button>
        <button 
          onClick={() => navigate('/child/health-monitor')}
          className="flex flex-col items-center gap-0.5 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <Activity className="w-6 h-6" />
          <span className="text-[10px] font-medium">监测</span>
        </button>
        <button 
          onClick={() => navigate('/child/profile')}
          className="flex flex-col items-center gap-0.5 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">个人中心</span>
        </button>
      </nav>

      {/* 模态框 */}
      {showReminderModal && <ReminderModal />}
      {showQuickRecordModal && <QuickRecordModal />}
      {showMedicineInfoModal && <MedicineInfoModal />}
      {showExpiryModal && <ExpiryModal />}
      {showVitalSignsModal && <VitalSignsModal />}
      {showCallModal && <CallModal />}
      {showScanModal && <ScanModal />}
    </div>
  );
};

export default ChildMedicineBox;
