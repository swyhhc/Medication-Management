import { useNavigate } from 'react-router-dom';
import { MonitorSpeaker as MonitorHeart, Percent as Person, Activity, Heart, Airplay, Moon, TrendingUp, Lightbulb, ChevronLeft, VoicemailIcon as Notifications, Settings, Home, Pill } from 'lucide-react';
import React from 'react';
const ChildHealthStats = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 pb-24">
      {/* 顶部导航栏 */}
      <div className="sticky top-0 z-50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => navigate('/child')}
              className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">关怀计划</h1>
              <p className="text-xs text-slate-500 font-medium">健康监控</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
              <Notifications className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
              <Settings className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
        </div>
        
        {/* 标签导航 */}
        <div className="px-4 pt-2">
          <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-2" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child');
              }}
            >
              <p className="text-sm font-bold">用药计划</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-2" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child/overview');
              }}
            >
              <p className="text-sm font-bold">概览</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-indigo-600 text-indigo-600 pb-3 pt-2" 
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
      <main className="max-w-md mx-auto p-4 space-y-4">
        {/* 摔倒监测卡片 */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white">
              <Activity className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-900 dark:text-emerald-100">摔倒监测</h3>
              <p className="text-xs text-emerald-700/70 dark:text-emerald-400">实时守护中</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-white dark:bg-emerald-800/50 px-3 py-1.5 rounded-full shadow-sm">
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">状态正常</span>
          </div>
        </div>

        {/* 心率监测卡片 */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700/50">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 text-red-500 mb-1">
                <Heart className="w-5 h-5 fill-current" />
                <span className="text-xs font-bold uppercase tracking-wider">心率</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold">72</span>
                <span className="text-sm text-gray-400 font-medium">次/分</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-gray-400 uppercase">静息心率</span>
              <p className="text-sm font-bold text-gray-600 dark:text-gray-300">65 bpm</p>
            </div>
          </div>
          <div className="h-24 flex items-end gap-1 w-full relative">
            <div className="absolute inset-0 chart-gradient rounded-lg opacity-50"></div>
            <div className="flex-1 bg-purple-500/20 h-1/2 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/30 h-3/5 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/40 h-2/3 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/50 h-3/4 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/60 h-4/5 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/80 h-[90%] rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500 h-full rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/70 h-3/4 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/50 h-2/3 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/40 h-1/2 rounded-t-sm"></div>
            <div className="flex-1 bg-purple-500/30 h-2/5 rounded-t-sm"></div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-bold uppercase">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
          </div>
        </div>

        {/* 血氧和睡眠卡片 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-2 text-blue-500 mb-2">
              <Airplay className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase">血氧浓度</span>
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold">98</span>
              <span className="text-xs text-gray-400 font-medium">%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[98%] rounded-full"></div>
            </div>
            <p className="text-[10px] mt-2 text-gray-400">平均值: 97%</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-2 text-indigo-500 mb-2">
              <Moon className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase">睡眠分析</span>
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold">7.5</span>
              <span className="text-xs text-gray-400 font-medium">小时</span>
            </div>
            <div className="flex gap-1 h-1.5">
              <div className="flex-[3] bg-indigo-300 rounded-full"></div>
              <div className="flex-[2] bg-indigo-500 rounded-full"></div>
              <div className="flex-[5] bg-indigo-700 rounded-full"></div>
            </div>
            <p className="text-[10px] mt-2 text-gray-400">深度睡眠: 2h 15m</p>
          </div>
        </div>

        {/* 健康摘要卡片 */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700/50">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">健康摘要</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/10 flex items-center justify-center text-indigo-600 shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  心率较上周平均水平<span className="text-indigo-600 font-bold">保持平稳</span>。夜间心率规律，睡眠质量有所提升。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  今日步数已达标（<span className="text-orange-600 font-bold">3,420</span> 步），建议保持适量室内活动。
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-2 flex justify-between items-center z-50">
        <button 
          onClick={() => navigate('/child')}
          className="flex flex-col items-center gap-1 text-indigo-600"
        >
          <Home className="w-6 h-6 fill-current" />
          <span className="text-[10px] font-bold">首页</span>
        </button>
        <button 
          onClick={() => navigate('/child/medicine-box')}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-600"
        >
          <Pill className="w-6 h-6" />
          <span className="text-[10px] font-medium">药品</span>
        </button>
        <button 
          onClick={() => navigate('/child/health-monitor')}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-600"
        >
          <MonitorHeart className="w-6 h-6" />
          <span className="text-[10px] font-medium">监测</span>
        </button>
        <button 
          onClick={() => navigate('/child/profile')}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-600"
        >
          <Person className="w-6 h-6" />
          <span className="text-[10px] font-medium">个人中心</span>
        </button>
      </div>
    </div>
  );
};

export default ChildHealthStats;
