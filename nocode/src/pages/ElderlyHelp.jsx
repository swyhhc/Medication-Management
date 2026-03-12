import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Pill, ContactRound as Help, ChevronLeft, Phone, MessageCircle, Heart, Users } from 'lucide-react'

const ElderlyHelp = () => {
  const navigate = useNavigate();

  const handleEmergencyCall = () => {
    window.location.href = 'tel:120';
  };

  const handleFamilyCall = () => {
    navigate('/elderly/emergency-call');
  };

  const handleUnwellReport = () => {
    navigate('/elderly/symptom-report');
  };

  const handleVoiceMessage = () => {
    alert('语音留言功能');
  };

  const handleVideoCall = () => {
    alert('视频通话功能');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-indigo-50 font-sans text-gray-900">
      {/* 顶部导航栏 */}
      <div className="w-full pt-10 pb-6 px-6 relative">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/elderly')}
            className="bg-white/80 backdrop-blur-sm border border-gray-200 p-3 rounded-full shadow-sm hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-gray-600" />
          </button>
          
          <h1 className="text-4xl font-black tracking-tight text-gray-900">
            紧急求助
          </h1>
          
          <div className="w-14"></div> {/* 占位符保持居中 */}
        </div>
      </div>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col p-6 gap-6">
        {/* 紧急联系人 */}
        <div className="w-full bg-white rounded-[2rem] shadow-xl shadow-red-100/50 border-2 border-red-100 p-8">
          <h2 className="text-3xl font-black text-red-600 mb-6 text-center">紧急联系</h2>
          
          <div className="space-y-4">
            {/* 120急救 */}
            <button 
              className="w-full bg-red-500 border-4 border-red-600 rounded-2xl p-8 flex items-center gap-6 active:scale-95 transition-transform hover:bg-red-600"
              onClick={handleEmergencyCall}
            >
              <Phone className="text-6xl text-white" />
              <div className="text-left">
                <h3 className="text-4xl font-black text-white">120</h3>
                <p className="text-2xl text-red-100">急救电话</p>
              </div>
            </button>

            {/* 家人联系 */}
            <button 
              className="w-full bg-blue-500 border-4 border-blue-600 rounded-2xl p-8 flex items-center gap-6 active:scale-95 transition-transform hover:bg-blue-600"
              onClick={handleFamilyCall}
            >
              <Users className="text-6xl text-white" />
              <div className="text-left">
                <h3 className="text-4xl font-black text-white">小明</h3>
                <p className="text-2xl text-blue-100">联系家人</p>
              </div>
            </button>
          </div>
        </div>

        {/* 身体状况报告 */}
        <div className="w-full bg-white rounded-[2rem] shadow-xl shadow-indigo-100/50 border-2 border-indigo-100 p-8">
          <h2 className="text-3xl font-black text-gray-800 mb-6 text-center">身体状况</h2>
          
          <div className="grid grid-cols-1 gap-4">
            <button 
              className="bg-orange-100 border-2 border-orange-300 rounded-2xl p-6 flex items-center gap-4 active:scale-95 transition-transform hover:bg-orange-200"
              onClick={handleUnwellReport}
            >
              <Heart className="text-5xl text-orange-500" />
              <div className="text-left">
                <h3 className="text-2xl font-bold text-orange-800">感觉不舒服</h3>
                <p className="text-xl text-orange-600">报告身体不适</p>
              </div>
            </button>

            <button 
              className="bg-yellow-100 border-2 border-yellow-300 rounded-2xl p-6 flex items-center gap-4 active:scale-95 transition-transform hover:bg-yellow-200"
              onClick={handleVoiceMessage}
            >
              <MessageCircle className="text-5xl text-yellow-500" />
              <div className="text-left">
                <h3 className="text-2xl font-bold text-yellow-800">语音留言</h3>
                <p className="text-xl text-yellow-600">录制语音消息</p>
              </div>
            </button>

            <button 
              className="bg-green-100 border-2 border-green-300 rounded-2xl p-6 flex items-center gap-4 active:scale-95 transition-transform hover:bg-green-200"
              onClick={handleVideoCall}
            >
              <Phone className="text-5xl text-green-500" />
              <div className="text-left">
                <h3 className="text-2xl font-bold text-green-800">视频通话</h3>
                <p className="text-xl text-green-600">与家人视频</p>
              </div>
            </button>
          </div>
        </div>

        {/* 使用说明 */}
        <div className="w-full bg-white rounded-[2rem] shadow-xl shadow-gray-100/50 border-2 border-gray-100 p-8">
          <h2 className="text-3xl font-black text-gray-800 mb-6 text-center">使用说明</h2>
          
          <div className="space-y-4 text-xl text-gray-600 leading-relaxed">
            <p>• 紧急情况请直接拨打120</p>
            <p>• 身体不适可联系家人</p>
            <p>• 可以录制语音留言</p>
            <p>• 支持视频通话功能</p>
          </div>
        </div>
      </main>

      {/* 底部导航栏 */}
      <nav className="w-full bg-white border-t border-gray-100 px-6 pt-4 pb-8 flex justify-around items-center rounded-t-[2rem] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => navigate('/elderly')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-indigo-500 transition-colors"
        >
          <Home className="text-4xl" />
          <span className="text-lg font-black">首页</span>
        </button>
        <button 
          onClick={() => navigate('/elderly/medicine-box')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-indigo-500 transition-colors"
        >
          <Pill className="text-4xl" />
          <span className="text-lg font-black">药箱</span>
        </button>
        <button 
          onClick={() => navigate('/elderly/help')}
          className="flex flex-col items-center gap-1 text-indigo-500"
        >
          <Help className="text-4xl" />
          <span className="text-lg font-black">求助</span>
        </button>
      </nav>
      
      <div className="h-4 bg-white w-full"></div>
    </div>
  );
};

export default ElderlyHelp;
