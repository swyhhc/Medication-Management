import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Phone, ChevronLeft } from 'lucide-react';

const EmergencyCall = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);
  const [selectedContact, setSelectedContact] = useState('son');

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // 这里可以添加实际呼叫逻辑
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCancelCall = () => {
    navigate('/elderly/symptom-report');
  };

  const handleGoBack = () => {
    navigate('/elderly/symptom-report');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-white overflow-hidden">
      {/* 背景地图纹理 */}
      <div className="fixed inset-0 -z-10 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-transparent to-[#121212]"></div>
        <img 
          className="w-full h-full object-cover grayscale" 
          src="https://nocode.meituan.com/photo/search?keyword=map,texture&width=400&height=800" 
          alt="地图背景"
        />
      </div>

      <div className="relative flex h-screen w-full flex-col p-6 items-center justify-between">
        {/* 顶部警告区域 */}
        <div className="w-full pt-10 text-center">
          <div className="flex justify-center mb-4">
            <div className="text-[#6c63ff] bg-[#6c63ff]/20 p-4 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                <path d="M12 9v4"/>
                <path d="M12 17h.01"/>
              </svg>
            </div>
          </div>
          <h1 className="text-white text-3xl md:text-4xl font-extrabold leading-tight tracking-tight px-2">
            检测到身体异常
          </h1>
          <p className="text-white/80 text-xl md:text-2xl mt-4 font-medium">
            正在紧急呼叫子女...
          </p>
        </div>

        {/* 倒计时区域 */}
        <div className="relative flex items-center justify-center w-full">
          <div className="absolute w-[280px] h-[280px] rounded-full border-2 border-[#6c63ff]/20 scale-150"></div>
          <div className="absolute w-[280px] h-[280px] rounded-full border-4 border-[#6c63ff]/40 scale-125"></div>
          <div className="relative flex items-center justify-center w-[220px] h-[220px] bg-gradient-to-br from-[#6c63ff] to-[#8a84ff] rounded-full shadow-[0_0_60px_rgba(107,102,255,0.5)]">
            <span className="text-white text-[120px] font-black leading-none select-none">{countdown}</span>
          </div>
        </div>

        {/* 呼叫对象选择 */}
        <div className="w-full space-y-6">
          <div className="flex flex-col items-center gap-4">
            <p className="text-white/60 text-lg font-bold tracking-widest uppercase">呼叫对象</p>
            <div className="flex items-center gap-8">
              {/* 儿子选项 */}
              <div 
                className={`flex flex-col items-center gap-2 cursor-pointer ${selectedContact === 'son' ? 'opacity-100' : 'opacity-60'}`}
                onClick={() => setSelectedContact('son')}
              >
                <div className="relative">
                  <img 
                    alt="儿子头像" 
                    className="size-20 rounded-full border-4 border-[#6c63ff] object-cover" 
                    src="https://nocode.meituan.com/photo/search?keyword=elderly,son,avatar&width=80&height=80"
                  />
                  {selectedContact === 'son' && (
                    <div className="absolute -bottom-1 -right-1 bg-green-500 size-6 rounded-full border-4 border-[#121212]"></div>
                  )}
                </div>
                <span className="text-xl font-bold">儿子 (小明)</span>
              </div>

              {/* 女儿选项 */}
              <div 
                className={`flex flex-col items-center gap-2 cursor-pointer ${selectedContact === 'daughter' ? 'opacity-100' : 'opacity-60'}`}
                onClick={() => setSelectedContact('daughter')}
              >
                <div className="relative">
                  <img 
                    alt="女儿头像" 
                    className="size-20 rounded-full border-4 border-[#6c63ff] object-cover" 
                    src="https://nocode.meituan.com/photo/search?keyword=elderly,daughter,avatar&width=80&height=80"
                  />
                  {selectedContact === 'daughter' && (
                    <div className="absolute -bottom-1 -right-1 bg-green-500 size-6 rounded-full border-4 border-[#121212]"></div>
                  )}
                </div>
                <span className="text-xl font-bold">女儿 (小红)</span>
              </div>
            </div>
          </div>

          {/* 取消呼叫按钮 */}
          <div className="pt-4 pb-8">
            <button 
              onClick={handleCancelCall}
              className="w-full py-6 bg-white/10 hover:bg-white/20 active:scale-95 transition-all rounded-full flex items-center justify-center gap-3 border-2 border-white/10"
            >
              <X className="text-3xl" />
              <span className="text-2xl font-bold">取消呼叫</span>
            </button>
            <p className="text-center text-white/40 mt-4 text-base font-medium">
              长按 1 秒或点击按钮取消
            </p>
          </div>
        </div>
      </div>
      
      {/* 左上角返回按钮 */}
      <button 
        onClick={handleGoBack}
        className="fixed top-6 left-6 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all flex items-center justify-center border-2 border-white/10"
      >
        <ChevronLeft className="text-2xl" />
      </button>
    </div>
  );
};

export default EmergencyCall;
