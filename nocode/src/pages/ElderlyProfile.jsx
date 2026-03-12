import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Pill, User, ChevronRight, LogOut, Volume2, Type } from 'lucide-react'

const ElderlyProfile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5FF] font-sans text-gray-900">
      {/* 用户信息区 */}
      <div className="pt-8 px-6 flex flex-col items-center">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-[#E6E6FA] flex items-center justify-center">
            <User className="text-[#8A65C5] text-3xl" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        </div>
        <h1 className="text-2xl font-bold mt-3">奶奶</h1>
        <p className="text-gray-500 text-sm">智慧康养守护中</p>
      </div>

      {/* 绑定子女功能区 */}
      <div className="mt-6 mx-4 bg-white rounded-xl p-5 shadow-sm">
        <div className="flex items-center mb-4">
          <User className="text-[#8A65C5] mr-2" />
          <span className="font-medium">绑定子女</span>
        </div>
        
        <div className="bg-[#EEF0FF] rounded-lg p-4 mb-4 text-center">
          <p className="text-[#8A65C5] text-sm mb-1">您的家庭码</p>
          <div className="text-[#8A65C5] text-5xl font-bold leading-tight">
            <div>829</div>
            <div>104</div>
          </div>
          <p className="text-gray-500 text-xs mt-2">请将此码告诉您的孩子</p>
        </div>
        
        <div>
          <p className="text-gray-600 text-sm mb-2">或输入子女的邀请码</p>
          <div className="flex">
            <input 
              type="text" 
              className="flex-grow border border-gray-200 rounded-l-lg py-2 px-3 focus:outline-none"
            />
            <button className="bg-gray-100 text-gray-700 px-4 rounded-r-lg">输入</button>
          </div>
        </div>
      </div>

      {/* 设置功能区 */}
      <div className="mx-4 mt-4 space-y-3 pb-20">
        <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
              <Volume2 className="text-blue-500" />
            </div>
            <span className="font-medium">音量调节</span>
          </div>
          <ChevronRight className="text-gray-300" />
        </div>
        
        <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <Type className="text-purple-500" />
            </div>
            <span className="font-medium">字体大小</span>
          </div>
          <ChevronRight className="text-gray-300" />
        </div>
        
        <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-3">
              <LogOut className="text-red-500" />
            </div>
            <span className="font-medium">退出</span>
          </div>
          <button 
            onClick={handleLogout}
            className="text-red-500 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
          >
            点击退出
          </button>
        </div>
      </div>

      {/* 底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3">
        <button 
          onClick={() => navigate('/elderly')}
          className="flex flex-col items-center"
        >
          <Home className="text-gray-400 text-xl" />
          <span className="text-gray-400 text-xs mt-1">首页</span>
        </button>
        <button 
          onClick={() => navigate('/elderly/medicine-box')}
          className="flex flex-col items-center"
        >
          <Pill className="text-gray-400 text-xl" />
          <span className="text-gray-400 text-xs mt-1">药箱</span>
        </button>
        <button className="flex flex-col items-center">
          <User className="text-[#8A65C5] text-xl" />
          <span className="text-[#8A65C5] text-xs mt-1">个人中心</span>
        </button>
      </div>
    </div>
  );
};

export default ElderlyProfile;
