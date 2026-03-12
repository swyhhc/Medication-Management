import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Pill, MonitorSpeaker as MonitorHeart, User, Settings, ChevronRight, XCircle as AddCircle, VoicemailIcon as Notifications, Triangle as Translate, VerifiedIcon as VerifiedUser, Hotel as Help, LogOut } from 'lucide-react'

const ChildProfile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f6f6f8] dark:bg-[#101122] font-sans text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      {/* Top Status Bar Area (iOS Style Spacer) */}
      <div className="h-12 w-full bg-[#f6f6f8] dark:bg-[#101122]"></div>
      
      {/* Top App Bar */}
      <div className="flex items-center px-4 py-3 justify-between sticky top-0 bg-[#f6f6f8]/80 dark:bg-[#101122]/80 backdrop-blur-md z-10">
        <div className="flex items-center justify-center size-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <Settings className="text-2xl" />
        </div>
        <h1 className="text-lg font-bold flex-1 text-center">个人中心</h1>
        <div className="size-10"></div> {/* Placeholder for symmetry */}
      </div>
      
      <main className="max-w-md mx-auto pb-24">
        {/* User Profile Card */}
        <div className="p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm flex items-center gap-4">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-20 w-20 border-2 border-[#2b34ee]/10"
              style={{ backgroundImage: 'url("https://nocode.meituan.com/photo/search?keyword=young,caregiver,avatar&width=80&height=80")' }}
            ></div>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold leading-tight">小明</h2>
              <div className="mt-1 flex items-center">
                <span className="bg-[#2b34ee]/10 text-[#2b34ee] text-xs font-semibold px-2 py-0.5 rounded-full">子女/照顾者</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Family Management Section */}
        <section className="mt-2">
          <div className="px-4 pb-2 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-500 dark:text-slate-400">家人管理</h3>
          </div>
          <div className="mx-4 bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm">
            {/* Member Item */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12"
                style={{ backgroundImage: 'url("https://nocode.meituan.com/photo/search?keyword=elderly,woman,grandma&width=48&height=48")' }}
              ></div>
              <div className="flex flex-col flex-1">
                <p className="text-base font-medium">奶奶</p>
                <p className="text-sm text-slate-400">已关联家人</p>
              </div>
              <button className="flex items-center justify-center rounded-lg h-8 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium">
                管理
              </button>
            </div>
            {/* Add Connection Button */}
            <button className="w-full flex items-center justify-center p-4 text-[#2b34ee] font-bold text-sm gap-2 hover:bg-[#2b34ee]/5 transition-colors">
              <AddCircle className="text-lg" />
              <span>添加关联</span>
            </button>
          </div>
        </section>
        
        {/* System Settings Section */}
        <section className="mt-6">
          <div className="px-4 pb-2">
            <h3 className="text-base font-bold text-slate-500 dark:text-slate-400">系统设置</h3>
          </div>
          <div className="mx-4 bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm">
            {/* Notifications */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <Notifications className="text-slate-400" />
              <span className="flex-1 text-base font-medium">通知设置</span>
              <ChevronRight className="text-slate-300" />
            </div>
            {/* Language */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <Translate className="text-slate-400" />
              <span className="flex-1 text-base font-medium">多语言切换</span>
              <span className="text-sm text-slate-400 mr-1">简体中文</span>
              <ChevronRight className="text-slate-300" />
            </div>
            {/* Privacy */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <VerifiedUser className="text-slate-400" />
              <span className="flex-1 text-base font-medium">隐私政策</span>
              <ChevronRight className="text-slate-300" />
            </div>
            {/* Help */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <Help className="text-slate-400" />
              <span className="flex-1 text-base font-medium">帮助中心</span>
              <ChevronRight className="text-slate-300" />
            </div>
            {/* Logout */}
            <div className="flex items-center gap-4 p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <LogOut className="text-slate-400" />
              <span className="flex-1 text-base font-medium">退出</span>
              <button 
                onClick={handleLogout}
                className="text-red-500 font-medium px-3 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
              >
                点击退出
              </button>
            </div>
          </div>
        </section>
      </main>
      
      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-2 pb-6 pt-3 z-50">
        <button 
          onClick={() => navigate('/child')}
          className="flex flex-col items-center gap-1 text-slate-400"
        >
          <Home className="text-2xl" />
          <span className="text-[10px] font-medium">首页</span>
        </button>
        <button 
          onClick={() => navigate('/child/medicine-box')}
          className="flex flex-col items-center gap-1 text-slate-400"
        >
          <Pill className="text-2xl" />
          <span className="text-[10px] font-medium">药品</span>
        </button>
        <button 
          onClick={() => navigate('/child/health-monitor')}
          className="flex flex-col items-center gap-1 text-slate-400"
        >
          <MonitorHeart className="text-2xl" />
          <span className="text-[10px] font-medium">监测</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-[#2b34ee]">
          <User className="text-2xl" />
          <span className="text-[10px] font-bold">个人中心</span>
        </button>
      </nav>
    </div>
  );
};

export default ChildProfile;
