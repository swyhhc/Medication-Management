import { useNavigate } from 'react-router-dom';
import { LayoutList as Analytics, AudioWaveform as AutoAwesome, ChevronRight, Edit, Percent as Person, MonitorSpeaker as MonitorHeart, VoicemailIcon as Notifications, Home, Pill, ChevronLeft } from 'lucide-react';
import React from 'react';
const ChildOverview = () => {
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
              <p className="text-xs text-slate-500 font-medium">健康概览</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
              <Notifications className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
        </div>
        
        {/* 标签导航 */}
        <div className="px-4">
          <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-3" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child');
              }}
            >
              <p className="text-sm font-bold">用药计划</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-indigo-600 text-indigo-600 pb-3 pt-3" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/child/overview');
              }}
            >
              <p className="text-sm font-bold">概览</p>
            </a>
            <a 
              className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-3" 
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
        {/* 日历部分 */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white">2024年5月</h2>
            <div className="flex gap-4">
              <button className="text-slate-400">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="text-slate-400">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-y-4 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase">日</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">一</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">二</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">三</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">四</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">五</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">六</div>
            
            {/* 日历日期 */}
            <div className="flex flex-col items-center gap-1 opacity-20"><span className="text-sm">28</span></div>
            <div className="flex flex-col items-center gap-1 opacity-20"><span className="text-sm">29</span></div>
            <div className="flex flex-col items-center gap-1 opacity-20"><span className="text-sm">30</span></div>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">1</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">2</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">3</span>
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm font-bold text-indigo-600">4</span>
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg py-1">
              <span className="text-sm font-bold text-indigo-600">5</span>
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">6</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">7</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">8</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">9</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">10</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="text-sm">11</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </button>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[11px] text-slate-500">全部服用</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-[11px] text-slate-500">部分服用</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <span className="text-[11px] text-slate-500">未服用</span>
              </div>
            </div>
            <button className="text-xs font-bold text-indigo-600 flex items-center gap-1">
              <Edit className="w-3 h-3" />
              补记记录
            </button>
          </div>
        </section>

        {/* AI状况总结 */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AutoAwesome className="w-5 h-5 text-indigo-600" />
              AI 状况总结
            </h2>
            <span className="text-[11px] font-medium text-slate-400">更新于 2小时前</span>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-50 to-white dark:from-slate-800 dark:to-slate-900 p-5 rounded-2xl border border-indigo-100 dark:border-slate-700 shadow-sm">
            <div className="flex gap-3 mb-4">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm border border-indigo-50 dark:border-slate-700">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">近期症状</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[11px] font-bold rounded">头晕 (2次)</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[11px] font-bold rounded">嗜睡</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>根据过去 7 天的记录，用户在服用 <span className="font-bold text-slate-900 dark:text-white">阿莫西林</span> 后的 30 分钟内出现了两次轻微"头晕"报告。</p>
              
              <div className="bg-white/50 dark:bg-slate-800/50 p-3 rounded-lg border border-white dark:border-slate-700">
                <p className="font-bold text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1">
                  <Analytics className="w-4 h-4" />
                  分析建议
                </p>
                <p className="text-xs italic">这可能是药物的常见副作用。建议继续观察，如症状加重或伴随皮疹，请立即咨询医生。建议在下次复诊时与医生沟通该反应。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 症状记录历史 */}
        <section className="space-y-3">
          <h3 className="font-bold text-sm text-slate-400 px-1 uppercase">症状记录历史</h3>
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex flex-col items-center justify-center text-amber-600">
                <span className="text-[10px] font-bold">14</span>
                <span className="text-[10px] uppercase font-bold">MAY</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 dark:text-white">头晕</h4>
                  <span className="text-[10px] text-slate-400">08:45 AM</span>
                </div>
                <p className="text-xs text-slate-500">"服药后感觉天旋地转，持续约5分钟"</p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4 opacity-70">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 flex flex-col items-center justify-center text-slate-600">
                <span className="text-[10px] font-bold">12</span>
                <span className="text-[10px] uppercase font-bold">MAY</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 dark:text-white">轻微头痛</h4>
                  <span className="text-[10px] text-slate-400">09:15 AM</span>
                </div>
                <p className="text-xs text-slate-500">"感到太阳穴胀痛"</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-2 flex justify-between items-center z-50">
        <button 
          onClick={() => navigate('/child')}
          className="flex flex-col items-center gap-1 text-indigo-600"
        >
          <Home className="w-6 h-6" fill="currentColor" />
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

export default ChildOverview;
