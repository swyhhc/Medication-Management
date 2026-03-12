import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MoreHorizontal as MoreHoriz, Home, Pill, MonitorSpeaker as MonitorHeart, User, Phone, MapPin, Volume2, Smartphone as SmartToy, Percent as Person, AudioWaveform as AutoAwesome } from 'lucide-react'

const ChildHealthMonitor = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-[430px] mx-auto min-h-screen flex flex-col bg-[#F8F9FE] relative overflow-hidden pb-[160px]">
      {/* 状态栏 */}
      <div className="h-11 flex justify-between items-end px-8 pb-1.5 z-50 bg-[#F8F9FE]/80 backdrop-blur-md sticky top-0">
        <span className="text-[15px] font-bold">9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="text-[18px]">📶</span>
          <span className="text-[18px]">📶</span>
          <span className="text-[20px]">🔋</span>
        </div>
      </div>

      {/* 顶部导航栏 */}
      <header className="flex items-center px-4 py-3 bg-[#F8F9FE]/80 backdrop-blur-md sticky top-11 z-40">
        <button 
          onClick={() => navigate('/child')}
          className="p-2"
        >
          <ChevronLeft className="text-[#6D5DF1] font-bold" />
        </button>
        <div className="flex-1 flex flex-col items-center">
          <h1 className="text-[19px] font-bold leading-tight">健康监控</h1>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5252]"></span>
            <span className="text-xs text-[#FF5252] font-medium">AI 实时分析中</span>
          </div>
        </div>
        <button 
          className="p-2"
          onClick={() => alert('更多选项')}
        >
          <MoreHoriz className="text-gray-400" />
        </button>
      </header>

      {/* 主内容区 */}
      <div className="flex-1 p-4 space-y-6">
        {/* AI健康摘要卡片 */}
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-white mb-4">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#6D5DF1]/10 flex items-center justify-center">
              <AutoAwesome className="text-[#6D5DF1] text-2xl" />
            </div>
            <h2 className="text-[20px] font-bold text-gray-900">AI 健康摘要</h2>
          </div>
          <div className="space-y-4">
            <div className="bg-[#F9FAFB] rounded-2xl p-4 border-l-[3px] border-[#FF5252]">
              <p className="text-[13px] text-gray-500 mb-1.5">状况总结</p>
              <p className="text-[17px] font-bold text-gray-800 leading-relaxed">奶奶报告感到胸痛、头晕和恶心。</p>
            </div>
            <div className="bg-[#F9FAFB] rounded-2xl p-4 border-l-[3px] border-[#6D5DF1]">
              <p className="text-[13px] text-gray-500 mb-1.5">健康建议</p>
              <p className="text-[17px] font-bold text-gray-800 leading-relaxed">建议立即进行身体检查或重新评估当前用药。请关注血压变化。</p>
            </div>
          </div>
        </div>

        {/* 时间戳 */}
        <div className="text-center">
          <span className="text-[13px] text-gray-400 font-medium">10:05 AM 记录</span>
        </div>

        {/* 用户消息 */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E5E0FF] flex items-center justify-center flex-shrink-0">
            <Person className="text-[#6D5DF1]" />
          </div>
          <div className="flex flex-col gap-3 max-w-[80%]">
            <div className="bg-white p-4 px-5 rounded-[24px] rounded-tl-none shadow-sm">
              <p className="text-[18px] font-bold text-gray-900">我不舒服</p>
            </div>
            <div className="bg-white p-4 px-5 rounded-[24px] rounded-tl-none shadow-sm flex items-center justify-between w-56">
              <Volume2 className="text-[#6D5DF1]" />
              <div className="flex items-end gap-[3px] h-6">
                <div className="w-[3px] h-2 bg-[#6D5DF1]/30 rounded-full"></div>
                <div className="w-[3px] h-5 bg-[#6D5DF1]/60 rounded-full"></div>
                <div className="w-[3px] h-3 bg-[#6D5DF1] rounded-full"></div>
                <div className="w-[3px] h-6 bg-[#6D5DF1]/80 rounded-full"></div>
                <div className="w-[3px] h-4 bg-[#6D5DF1]/40 rounded-full"></div>
                <div className="w-[3px] h-5 bg-[#6D5DF1] rounded-full"></div>
              </div>
              <span className="text-[15px] font-medium text-gray-400">8"</span>
            </div>
            <div className="bg-white/40 p-4 px-5 rounded-[20px] rounded-tl-none border border-white/60">
              <p className="text-[16px] text-gray-600 italic leading-relaxed">
                "我感觉胸口很痛，头也很晕，还有点恶心"
              </p>
            </div>
          </div>
        </div>

        {/* AI回复 */}
        <div className="flex items-start gap-3 flex-row-reverse">
          <div className="w-10 h-10 rounded-full bg-[#6D5DF1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#6D5DF1]/20">
            <SmartToy className="text-white text-[22px]" />
          </div>
          <div className="flex flex-col items-end gap-1.5 max-w-[80%]">
            <div className="bg-[#F3F2FF] p-5 px-6 rounded-[24px] rounded-tr-none border border-[#6D5DF1]/5">
              <p className="text-[16px] text-[#6D5DF1]/90 font-medium leading-[1.6]">
                您好，已经为您记录不适症状：胸痛、头晕和恶心。我已经通知您的家人，并为您整理了当前的身体反馈。请保持坐姿，喝少量温水。
              </p>
            </div>
            <span className="text-[11px] text-gray-400 pr-1">AI 助理</span>
          </div>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto z-50">
        <div className="bg-gradient-to-t from-white via-white/95 to-transparent px-5 pt-10 pb-4 space-y-4">
          <div className="flex gap-4">
            <button 
              className="flex-[1.2] bg-[#FF5252] text-white py-[18px] rounded-[24px] flex items-center justify-center gap-2 font-bold text-[17px] shadow-lg shadow-[#FF5252]/20 active:scale-95 transition-transform"
              onClick={() => alert('立即回拨')}
            >
              <Phone />
              立即回拨
            </button>
            <button 
              className="flex-1 bg-white border border-gray-200 text-gray-800 py-[18px] rounded-[24px] flex items-center justify-center gap-2 font-bold text-[17px] shadow-sm active:scale-95 transition-transform"
              onClick={() => alert('查看位置')}
            >
              <MapPin />
              查看位置
            </button>
          </div>
        </div>

        {/* 底部导航栏 */}
        <nav className="bg-white/90 backdrop-blur-md border-t border-gray-100 flex justify-around items-center px-4 py-3 shadow-sm">
          <button 
            onClick={() => navigate('/child')}
            className="flex flex-col items-center gap-1 flex-1 text-gray-400 hover:text-[#6D5DF1] transition-colors"
          >
            <Home className="text-[26px]" />
            <span className="text-[10px] font-medium">首页</span>
          </button>
          <button 
            onClick={() => navigate('/child/medicine-box')}
            className="flex flex-col items-center gap-1 flex-1 text-gray-400 hover:text-[#6D5DF1] transition-colors"
          >
            <Pill className="text-[26px]" />
            <span className="text-[10px] font-medium">药品</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 text-[#6D5DF1]">
            <MonitorHeart className="text-[26px] fill-current" />
            <span className="text-[10px] font-bold">监测</span>
          </button>
          <button 
            onClick={() => navigate('/child/profile')}
            className="flex flex-col items-center gap-1 flex-1 text-gray-400 hover:text-[#6D5DF1] transition-colors"
          >
            <User className="text-[26px]" />
            <span className="text-[10px] font-medium">个人中心</span>
          </button>
        </nav>

        {/* 底部指示器 */}
        <div className="bg-white h-6 flex justify-center items-center">
          <div className="w-32 h-1.5 bg-black/10 rounded-full"></div>
        </div>
      </div>

      {/* 背景装饰 */}
      <div className="fixed top-0 left-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[-20%] w-[400px] h-[400px] rounded-full bg-[#6D5DF1]/5 blur-[80px]"></div>
        <div className="absolute bottom-[15%] left-[-20%] w-[400px] h-[400px] rounded-full bg-[#FF5252]/5 blur-[80px]"></div>
      </div>
    </div>
  );
};

export default ChildHealthMonitor;
