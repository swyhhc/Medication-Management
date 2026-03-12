import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Smartphone as SmartToy, Percent as Person, Mic, Keyboard, Phone } from 'lucide-react'

const ElderlySymptomReport = () => {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [hasSpoken, setHasSpoken] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // 开始30秒倒计时
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // 30秒无语音输入，跳转到紧急呼叫页面
          if (!hasSpoken) {
            navigate('/elderly/emergency-call');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasSpoken, navigate]);

  const handleVoiceInput = () => {
    setIsListening(true);
    setHasSpoken(true);
    
    // 模拟用户说话
    setTimeout(() => {
      setIsListening(false);
      const userMessage = {
        type: 'user',
        content: '我感觉胸口很痛，头也很晕，还有点恶心',
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      // 模拟AI回复
      setTimeout(() => {
        const aiResponse = {
          type: 'ai',
          content: '我已经记录下您的症状：胸痛、头晕和恶心。这些症状比较严重，我建议立即联系您的家人。正在为您呼叫家人...',
          timestamp: new Date().toLocaleTimeString()
        };
        
        setMessages(prev => [...prev, aiResponse]);
        
        // 3秒后自动跳转到紧急呼叫页面
        setTimeout(() => {
          navigate('/elderly/emergency-call');
        }, 3000);
      }, 2000);
    }, 3000);
  };

  const handleCallFamily = () => {
    navigate('/elderly/emergency-call');
  };

  const handleFeelingBetter = () => {
    navigate('/elderly');
  };

  const handleKeyboardInput = () => {
    alert('键盘输入功能');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FF] font-sans">
      {/* 顶部导航栏 */}
      <div className="flex items-center justify-between p-6 shrink-0">
        <button 
          onClick={() => navigate('/elderly')}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-md text-gray-800 active:scale-95 transition-transform hover:bg-gray-50"
        >
          <X className="text-4xl font-bold" />
        </button>
        <h2 className="text-3xl font-black text-gray-800">紧急求助</h2>
        <div className="w-14"></div>
      </div>

      {/* 对话内容区 */}
      <div className="flex-1 px-6 py-4 flex flex-col gap-8 overflow-y-auto">
        {/* AI助手消息 */}
        <div className="flex flex-col items-start max-w-[90%]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-[#8E74FF] flex items-center justify-center">
              <SmartToy className="text-white text-2xl" />
            </div>
            <span className="text-gray-500 text-xl font-bold">智能助手</span>
          </div>
          <div className="bg-white p-6 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
            <p className="text-gray-900 text-3xl font-bold leading-snug">
              正在为您记录不适症状，请继续说...
            </p>
          </div>
        </div>

        {/* 显示消息历史 */}
        {messages.map((message, index) => (
          <div key={index} className={`flex flex-col items-${message.type === 'user' ? 'end self-end' : 'start'} max-w-[90%]`}>
            <div className={`flex items-center gap-3 mb-2 flex-${message.type === 'user' ? 'row-reverse' : 'row'}`}>
              <div className={`w-10 h-10 rounded-full ${message.type === 'user' ? 'bg-gray-200' : 'bg-[#8E74FF]'} flex items-center justify-center`}>
                {message.type === 'user' ? 
                  <Person className="text-gray-600 text-2xl" /> : 
                  <SmartToy className="text-white text-2xl" />
                }
              </div>
              <span className="text-gray-500 text-xl font-bold">{message.type === 'user' ? '我' : '智能助手'}</span>
            </div>
            <div className={`${message.type === 'user' ? 'bg-[#E8EBFF] rounded-tr-none' : 'bg-white rounded-tl-none'} p-6 rounded-2xl shadow-sm border ${message.type === 'user' ? 'border-[#8E74FF]/10' : 'border-gray-100'}`}>
              <p className="text-gray-900 text-3xl font-bold leading-relaxed">
                {message.content}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[#8E74FF] text-lg font-black tracking-widest uppercase">{message.timestamp}</span>
              </div>
            </div>
          </div>
        ))}

        {/* 用户消息输入动画 */}
        {isListening && (
          <div className="flex flex-col items-end self-end max-w-[90%]">
            <div className="flex items-center gap-3 mb-2 flex-row-reverse">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <Person className="text-gray-600 text-2xl" />
              </div>
              <span className="text-gray-500 text-xl font-bold">我</span>
            </div>
            <div className="bg-[#E8EBFF] p-6 rounded-2xl rounded-tr-none shadow-sm border border-[#8E74FF]/10">
              <p className="text-gray-900 text-3xl font-bold leading-relaxed">
                "我感觉胸口很痛，头也很晕..."
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[#8E74FF] text-lg font-black tracking-widest uppercase">正在转写</span>
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-[#8E74FF] rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-[#8E74FF] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                  <span className="w-1.5 h-1.5 bg-[#8E74FF] rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部操作区 */}
      <div className="px-6 pt-2 pb-10 space-y-6 bg-gradient-to-t from-[#F4F7FF] via-[#F4F7FF] to-transparent shrink-0">
        {/* 倒计时显示 */}
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 shadow-sm">
            <span className="text-[#8E74FF] text-xl font-bold">
              {countdown > 0 ? `请在 ${countdown} 秒内描述症状` : '正在为您呼叫家人...'}
            </span>
          </div>
        </div>

        {/* 语音输入区域 */}
        <div className="flex flex-col items-center justify-center relative py-4">
          <div className={`absolute w-48 h-48 bg-[#8E74FF]/10 rounded-full ${isListening ? 'animate-pulse' : ''}`}></div>
          <div className={`absolute w-36 h-36 bg-[#8E74FF]/20 rounded-full ${isListening ? 'animate-pulse' : ''}`}></div>
          <div className="relative flex items-center gap-8">
            <button 
              className="w-14 h-14 rounded-full bg-white shadow-md text-gray-500 flex items-center justify-center active:scale-95 transition-transform hover:bg-gray-50"
              onClick={handleKeyboardInput}
            >
              <Keyboard className="text-3xl" />
            </button>
            <button 
              onClick={handleVoiceInput}
              className="w-32 h-32 bg-gradient-to-br from-[#A78BFF] to-[#6C47FF] rounded-full flex items-center justify-center shadow-2xl shadow-[#8E74FF]/40 active:scale-95 transition-transform hover:from-[#9A7EFD] hover:to-[#5C3EDD]"
            >
              <Mic className="text-white text-6xl font-bold" />
            </button>
            <div className="w-14"></div>
          </div>
        </div>

        {/* 呼叫家人按钮 */}
        <button 
          onClick={handleCallFamily}
          className="w-full bg-gradient-to-br from-[#A78BFF] to-[#6C47FF] active:scale-95 transition-transform text-white rounded-3xl py-8 px-6 flex items-center justify-center gap-6 shadow-2xl shadow-[#8E74FF]/50 hover:from-[#9A7EFD] hover:to-[#5C3EDD]"
        >
          <div className="bg-white/20 p-4 rounded-2xl">
            <Phone className="text-6xl" />
          </div>
          <div className="text-left">
            <span className="block text-5xl font-black leading-tight">呼叫家人</span>
            <span className="block text-xl font-bold opacity-90 mt-1">立即联系您的子女</span>
          </div>
        </button>

        {/* 感觉好多了按钮 */}
        <button 
          onClick={handleFeelingBetter}
          className="w-full py-2 text-gray-400 text-2xl font-black tracking-widest bg-transparent active:scale-95 transition-transform hover:text-gray-600"
        >
          我感觉好多了
        </button>
      </div>
    </div>
  );
};

export default ElderlySymptomReport;
