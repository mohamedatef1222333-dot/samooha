import React, { useState } from 'react';
import { Phone, Facebook, Instagram, MessageCircle, Trophy, User, X } from 'lucide-react';

interface NavigationBarProps {
  onNavigate?: (page: string) => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ onNavigate }) => {
  const [showAbout, setShowAbout] = useState(false);
  const [showHonorBoard, setShowHonorBoard] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-700/50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500/50">
                <img
                  src="/WhatsApp Image 2025-08-03 at 02.17.30_f3479305 copy.jpg"
                  alt="Mr. Sameh Al-Faidi"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">س</span>
                </div>
              </div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Cairo, sans-serif' }}>
                الأستاذ سامح الفايدي
              </span>
            </div>

            {/* Navigation Items */}
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setShowAbout(true)}
                className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
                style={{ fontFamily: 'Cairo, sans-serif' }}
              >
                من نحن
              </button>
              
              <button
                onClick={() => setShowHonorBoard(true)}
                className="text-gray-300 hover:text-white transition-colors duration-300 font-medium flex items-center space-x-1"
                style={{ fontFamily: 'Cairo, sans-serif' }}
              >
                <Trophy className="w-4 h-4" />
                <span>لوحة الشرف</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* About Us Modal */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                من نحن
              </h2>
              <button
                onClick={() => setShowAbout(false)}
                className="p-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition-colors duration-300"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Teacher Profile */}
            <div className="text-center mb-8">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 mb-4 overflow-hidden">
                <img
                  src="/WhatsApp Image 2025-08-03 at 02.17.30_f3479305 copy.jpg"
                  alt="Mr. Sameh Al-Faidi"
                  className="w-full h-full rounded-full object-cover border-4 border-gray-800"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="w-16 h-16 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                الأستاذ سامح الفايدي
              </h3>
              <p className="text-blue-400 font-medium mb-4">صانع الأوائل</p>
              
              <div className="bg-gray-700/30 rounded-lg p-4 text-right">
                <p className="text-gray-300 mb-3 leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
                  خبرة 25 سنة في تعليم اللغة العربية وصناعة الأوائل على مستوى الجمهورية.
                </p>
                <p className="text-gray-300 mb-3 leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
                  إذا كان حلمك التفوق والتميز في اللغة العربية، فأنت في المكان الصحيح!
                </p>
                <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
                  أسلوب تعليمي مبتكر يجمع بين الشرح المبسط، التدريب العملي، والمراجعات النهائية.
                </p>
              </div>
            </div>

            {/* Contact Icons */}
            <div className="border-t border-gray-700/50 pt-6">
              <h4 className="text-lg font-bold text-white mb-4 text-center" style={{ fontFamily: 'Cairo, sans-serif' }}>
                تواصل معنا
              </h4>
              
              <div className="flex justify-center space-x-4">
                <a
                  href="tel:01069616550"
                  className="group w-12 h-12 bg-green-600/20 hover:bg-green-600/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title="اتصل الآن"
                >
                  <Phone className="w-5 h-5 text-green-400" />
                </a>
                
                <a
                  href="https://wa.me/201069616550"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-green-600/20 hover:bg-green-600/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title="واتساب"
                >
                  <MessageCircle className="w-5 h-5 text-green-400" />
                </a>
                
                <a
                  href="https://www.facebook.com/share/1CCQXMYLHV/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-blue-600/20 hover:bg-blue-600/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title="فيسبوك"
                >
                  <Facebook className="w-5 h-5 text-blue-400" />
                </a>
                
                <a
                  href="https://www.facebook.com/share/19TguHeX58/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-blue-600/20 hover:bg-blue-600/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title="فيسبوك 2"
                >
                  <Facebook className="w-5 h-5 text-blue-400" />
                </a>
                
                <a
                  href="https://www.instagram.com/sameh.mohamed.39982?igsh=MXVjM2I0N2MzY3hwcg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-12 h-12 bg-pink-600/20 hover:bg-pink-600/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title="انستغرام"
                >
                  <Instagram className="w-5 h-5 text-pink-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Honor Board Modal */}
      {showHonorBoard && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 animate-glow-pulse flex items-center space-x-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <Trophy className="w-8 h-8 text-yellow-400" />
                <span>🏆 لوحة الشرف 🏆</span>
              </h2>
              <button
                onClick={() => setShowHonorBoard(false)}
                className="p-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition-colors duration-300"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="text-center">
              <div className="bg-gray-700/30 rounded-xl p-8 border border-yellow-500/30">
                <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  لوحة المتصدرين
                </h3>
                <p className="text-gray-300 mb-6" style={{ fontFamily: 'Amiri, serif' }}>
                  تابع أفضل الطلاب المتفوقين في كل مرحلة دراسية
                </p>
                <p className="text-yellow-400 text-sm" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  🌟 يتم تحديث الترتيب تلقائياً حسب المعدل العام للطلاب 🌟
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavigationBar;