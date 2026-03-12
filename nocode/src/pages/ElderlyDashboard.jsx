import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Pill, User, Camera, CheckCircle, AlertTriangle, SunSnow as WbSunny, X } from 'lucide-react'

const ElderlyDashboard = () => {
  const navigate = useNavigate();
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [currentMedicineIndex, setCurrentMedicineIndex] = useState(0);
  const [medicinesTaken, setMedicinesTaken] = useState(0);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const medicines = [
    { name: '阿司匹林 81mg', instruction: '随餐温水服用' },
    { name: '二甲双胍 500mg', instruction: '餐后服用' },
    { name: '维生素D3 2000IU', instruction: '晨间服用' }
  ];

  const handleUnwellClick = () => {
    navigate('/elderly/symptom-report');
  };

  const handleTakeMedicineClick = () => {
    // 直接记录服药，不拍照
    if (medicinesTaken < medicines.length - 1) {
      setMedicinesTaken(medicinesTaken + 1);
      setCurrentMedicineIndex(currentMedicineIndex + 1);
    } else {
      // 所有药品已服用
      setShowCompletionModal(true);
    }
  };

  const handlePhotoConfirmClick = () => {
    // 显示拍照模态框
    setShowCameraModal(true);
  };

  const handleCameraCapture = () => {
    // 拍照确认逻辑
    setShowCameraModal(false);
    if (medicinesTaken < medicines.length - 1) {
      setMedicinesTaken(medicinesTaken + 1);
      setCurrentMedicineIndex(currentMedicineIndex + 1);
    } else {
      // 所有药品已服用
      setShowCompletionModal(true);
    }
  };

  const handleCompletionClose = () => {
    setShowCompletionModal(false);
    // 重置状态
    setMedicinesTaken(0);
    setCurrentMedicineIndex(0);
    // 导航到主界面
    navigate('/elderly');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-indigo-50 font-sans text-gray-900">
      {/* 顶部状态栏 */}
      <div className="w-full pt-10 pb-6 px-6 relative">
        <div className="absolute top-4 right-6">
          <button 
            className="bg-white/80 backdrop-blur-sm border border-gray-200 px-4 py-1 rounded-full text-sm font-bold text-gray-600 flex items-center gap-1 hover:bg-white transition-colors"
            onClick={() => alert('语言切换')}
          >
            <span className="text-sm">🌐</span>
            <span>中文 / EN</span>
          </button>
        </div>
        
        <div className="flex flex-col items-center text-center gap-2">
          <h1 className="text-4xl font-black tracking-tight text-gray-900">
            10月24日 星期一
          </h1>
          <div className="flex items-center gap-3 text-2xl font-bold text-gray-500">
            <WbSunny className="text-4xl text-orange-400" />
            <span>22°C 晴朗</span>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col items-center justify-start p-6 gap-6">
        {/* 服药提醒卡片 */}
        <div className="w-full bg-white rounded-[2rem] shadow-xl shadow-indigo-100/50 border-2 border-indigo-100 p-8 flex flex-col items-center gap-6">
          <div className="bg-indigo-50 p-10 rounded-full relative">
            <Pill className="text-[100px] text-indigo-500" />
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold text-indigo-500 tracking-[0.2em] mb-2">下一次服药</p>
            <p className="text-7xl font-black text-gray-900">12:00</p>
          </div>
          
          <div className="w-full bg-slate-100 p-8 rounded-2xl text-center border border-indigo-50">
            <p className="text-4xl font-black text-gray-800">阿司匹林 81mg</p>
            <p className="text-2xl font-medium text-gray-500 mt-2">随餐温水服用</p>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="w-full flex flex-col gap-5 mt-auto mb-4">
          <button 
            className="w-full h-24 bg-white border-4 border-indigo-500/30 flex items-center justify-center gap-4 rounded-3xl shadow-lg active:scale-95 transition-transform hover:bg-indigo-50"
            onClick={handlePhotoConfirmClick}
          >
            <Camera className="text-5xl text-indigo-500" />
            <span className="text-3xl font-black text-indigo-500">拍照确认</span>
          </button>
          
          <button 
            className="w-full h-32 bg-gradient-to-r from-indigo-400 to-indigo-500 flex items-center justify-center gap-6 rounded-3xl shadow-xl active:scale-95 transition-transform border-b-[10px] border-indigo-800 hover:from-indigo-500 hover:to-indigo-600"
            onClick={handleTakeMedicineClick}
          >
            <CheckCircle className="text-6xl text-white" />
            <span className="text-5xl font-black text-white">我已服药</span>
          </button>
          
          <button 
            onClick={handleUnwellClick}
            className="w-full h-24 bg-red-500 flex items-center justify-center gap-4 rounded-3xl shadow-lg active:scale-95 transition-transform border-b-[8px] border-red-800 hover:bg-red-600"
          >
            <AlertTriangle className="text-4xl text-white" />
            <span className="text-3xl font-black text-white">身体不舒服</span>
          </button>
        </div>
      </main>

      {/* 底部导航栏 */}
      <nav className="w-full bg-white border-t border-gray-100 px-6 pt-4 pb-8 flex justify-around items-center rounded-t-[2rem] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => navigate('/elderly')}
          className="flex flex-col items-center gap-1 text-indigo-500"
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
          onClick={() => navigate('/elderly/profile')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-indigo-500 transition-colors"
        >
          <User className="text-4xl" />
          <span className="text-lg font-black">个人中心</span>
        </button>
      </nav>
      
      <div className="h-4 bg-white w-full"></div>

      {/* 拍照模态框 */}
      {showCameraModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">拍照确认</h3>
              <button onClick={() => setShowCameraModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-lg p-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">将药品放入框内</p>
                  <p className="text-sm text-gray-500 mt-1">点击拍照确认</p>
                </div>
              </div>
              <button 
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                onClick={handleCameraCapture}
              >
                <Camera className="w-5 h-5" />
                拍照
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 完成模态框 */}
      {showCompletionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">服药完成</h3>
              <p className="text-gray-600 mb-6">所有药品已确认服用</p>
              <button 
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
                onClick={handleCompletionClose}
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ElderlyDashboard;
