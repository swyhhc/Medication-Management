import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Users, Shield, ArrowRight } from 'lucide-react';

const RoleSelection = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    if (role === '子女') {
      navigate('/child');
    } else if (role === '长辈') {
      navigate('/elderly');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Logo和标题区域 */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-600 p-4 rounded-full mr-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">家庭健康管家</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          连接长辈与子女的智能健康管理平台，让关爱无处不在
        </p>
      </div>

      {/* 角色选择卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        {/* 子女端卡片 */}
        <div 
          onClick={() => handleRoleSelect('子女')}
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-200 group"
        >
          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
              <Users className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">子女端</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              远程监控长辈健康状况<br/>
              管理用药计划，及时提醒<br/>
              接收异常预警，快速响应
            </p>
            <div className="flex items-center justify-center text-blue-600 font-medium group-hover:text-blue-700">
              <span>选择子女端</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* 长辈端卡片 */}
        <div 
          onClick={() => handleRoleSelect('长辈')}
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-green-200 group"
        >
          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
              <Shield className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">长辈端</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              简单操作，语音交互<br/>
              记录身体状况，用药提醒<br/>
              与子女保持紧密联系
            </p>
            <div className="flex items-center justify-center text-green-600 font-medium group-hover:text-green-700">
              <span>选择长辈端</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          选择您的身份开始使用家庭健康管家
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
