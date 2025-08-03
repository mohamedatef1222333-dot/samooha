import React from 'react';
import { Phone, Facebook, Instagram, MessageCircle } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 mb-8">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-glow-pulse mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
          📞 تواصل معنا 📞
        </h3>
        <p className="text-gray-300 text-glow-purple text-lg" style={{ fontFamily: 'Amiri, serif' }}>
          للاستفسارات والتواصل مع الأستاذ سامح الفايدي
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Phone */}
        <a
          href="tel:01069616550"
          className="group bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-green-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600/30 transition-colors duration-300">
            <Phone className="w-8 h-8 text-green-400" />
          </div>
          <h4 className="text-white font-bold mb-2 text-glow-green" style={{ fontFamily: 'Cairo, sans-serif' }}>
            الهاتف
          </h4>
          <p className="text-green-400 font-mono text-lg" dir="ltr">
            01069616550
          </p>
          <p className="text-gray-400 text-sm mt-2" style={{ fontFamily: 'Amiri, serif' }}>
            اتصل الآن
          </p>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/201069616550"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-green-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600/30 transition-colors duration-300">
            <MessageCircle className="w-8 h-8 text-green-400" />
          </div>
          <h4 className="text-white font-bold mb-2 text-glow-green" style={{ fontFamily: 'Cairo, sans-serif' }}>
            واتساب
          </h4>
          <p className="text-green-400 font-mono text-lg" dir="ltr">
            01069616550
          </p>
          <p className="text-gray-400 text-sm mt-2" style={{ fontFamily: 'Amiri, serif' }}>
            راسل الآن
          </p>
        </a>

        {/* Facebook 1 */}
        <a
          href="https://www.facebook.com/share/1CCQXMYLHV/"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600/30 transition-colors duration-300">
            <Facebook className="w-8 h-8 text-blue-400" />
          </div>
          <h4 className="text-white font-bold mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
            فيسبوك
          </h4>
          <p className="text-blue-400 text-sm">
            الصفحة الرسمية
          </p>
          <p className="text-gray-400 text-sm mt-2" style={{ fontFamily: 'Amiri, serif' }}>
            تابعنا الآن
          </p>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/sameh.mohamed.39982?igsh=MXVjM2I0N2MzY3hwcg=="
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/20 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-pink-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-pink-600/30 transition-colors duration-300">
            <Instagram className="w-8 h-8 text-pink-400" />
          </div>
          <h4 className="text-white font-bold mb-2 text-glow-purple" style={{ fontFamily: 'Cairo, sans-serif' }}>
            انستغرام
          </h4>
          <p className="text-pink-400 text-sm">
            @sameh.mohamed.39982
          </p>
          <p className="text-gray-400 text-sm mt-2" style={{ fontFamily: 'Amiri, serif' }}>
            تابعنا الآن
          </p>
        </a>
      </div>

      {/* Additional Facebook Link */}
      <div className="mt-6 text-center">
        <a
          href="https://www.facebook.com/share/19TguHeX58/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
        >
          <Facebook className="w-5 h-5 text-blue-400" />
          <span className="text-blue-400 font-medium text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
            صفحة فيسبوك إضافية
          </span>
        </a>
      </div>
    </div>
  );
};

export default ContactSection;