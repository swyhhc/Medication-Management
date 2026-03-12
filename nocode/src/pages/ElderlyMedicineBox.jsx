import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Pill, User, ChevronLeft, Plus } from 'lucide-react'

const ElderlyMedicineBox = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-indigo-50 font-sans text-gray-900">
      {/* 顶部导航栏 */}
      <header className="w-full pt-12 pb-6 px-6 sticky top-0 bg-white/70 backdrop-blur-md z-10 border-b border-indigo-50">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black text-gray-900">我的药箱</h1>
          <button className="bg-indigo-50 px-4 py-2 rounded-full text-lg font-bold text-indigo-500 flex items-center gap-1">
            <Plus className="text-2xl" />
            添加
          </button>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
        {/* 阿莫西林 */}
        <div className="w-full bg-white rounded-3xl p-8 border-2 border-indigo-100 shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-indigo-50 rounded-2xl flex items-center justify-center">
              <Pill className="text-6xl text-indigo-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-black text-gray-900 mb-1">阿莫西林</h2>
              <p className="text-2xl font-bold text-indigo-500">每次 1 片</p>
            </div>
          </div>
          <div className="bg-slate-100 p-6 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl text-gray-600">🕒</span>
              <p className="text-2xl font-black text-gray-700">每日三次, 随餐服用</p>
            </div>
          </div>
        </div>

        {/* 阿司匹林 */}
        <div className="w-full bg-white rounded-3xl p-8 border-2 border-indigo-100 shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center">
              <Pill className="text-6xl text-blue-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-black text-gray-900 mb-1">阿司匹林</h2>
              <p className="text-2xl font-bold text-indigo-500">每次 1 片 (81mg)</p>
            </div>
          </div>
          <div className="bg-slate-100 p-6 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl text-gray-600">ℹ️</span>
              <p className="text-2xl font-black text-gray-700">每日一次, 睡前服用</p>
            </div>
          </div>
        </div>

        {/* 二甲双胍 */}
        <div className="w-full bg-white rounded-3xl p-8 border-2 border-indigo-100 shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-purple-50 rounded-2xl flex items-center justify-center">
              <Pill className="text-6xl text-purple-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-4xl font-black text-gray-900 mb-1">二甲双胍</h2>
              <p className="text-2xl font-bold text-indigo-500">每次 2 片</p>
            </div>
          </div>
          <div className="bg-slate-100 p-6 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl text-gray-600">☀️</span>
              <p className="text-2xl font-black text-gray-700">每日二次, 早晚随餐</p>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-xl font-bold py-6">共 3 种药物正在服用中</p>
      </main>

      {/* 底部导航栏 */}
      <nav className="w-full bg-white border-t border-gray-100 px-6 pt-4 pb-10 flex justify-around items-center rounded-t-[2.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => navigate('/elderly')}
          className="flex flex-col items-center gap-1 text-gray-400"
        >
          <Home className="text-4xl" />
          <span className="text-lg font-black">首页</span>
        </button>
        <button 
          onClick={() => navigate('/elderly/medicine-box')}
          className="flex flex-col items-center gap-1 text-indigo-500"
        >
          <Pill className="text-4xl" />
          <span className="text-lg font-black">药箱</span>
        </button>
        <button 
          onClick={() => navigate('/elderly/profile')}
          className="flex flex-col items-center gap-1 text-gray-400"
        >
          <User className="text-4xl" />
          <span className="text-lg font-black">个人中心</span>
        </button>
      </nav>
      
      <div className="h-2 bg-white w-full"></div>
    </div>
  );
};

export default ElderlyMedicineBox;
