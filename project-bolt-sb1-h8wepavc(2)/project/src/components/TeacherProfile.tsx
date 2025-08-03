import React from 'react';
import { Award, BookOpen, Users } from 'lucide-react';

const TeacherProfile: React.FC = () => {
  return (
    <div className="relative mb-12">
      <div className="text-center">
        {/* Teacher Image */}
        <div className="relative inline-block mb-6">
          <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 animate-pulse">
            <img
              src="/WhatsApp Image 2025-08-02 at 19.18.11_abe91135.jpg"
              alt="Mr. Sameh Al-Faidi"
              className="w-full h-full rounded-full object-cover border-4 border-gray-800"
              onError={(e) => {
                // Fallback to a placeholder if image doesn't load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
          </div>
          
          {/* Animated ring */}
          <div className="absolute inset-0 w-48 h-48 mx-auto rounded-full border-2 border-blue-400/30 animate-spin" style={{ animationDuration: '8s' }} />
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-glow-pulse animate-float mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            🎓 صانع الأوائل – الأستاذ سامح الفايدي 🎓
          </h1>
          
          <div className="bg-gray-800/40 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 max-w-4xl mx-auto">
            <p className="text-lg text-gray-300 text-glow-purple mb-4 leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
              خبرة 25 سنة في تعليم اللغة العربية وصناعة الأوائل على مستوى الجمهورية.
            </p>
            <p className="text-lg text-gray-300 text-glow-purple mb-4 leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
              إذا كان حلمك التفوق والتميز في اللغة العربية، فأنت في المكان الصحيح!
            </p>
            <p className="text-lg text-gray-300 text-glow-purple leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
              أسلوب تعليمي مبتكر يجمع بين الشرح المبسط، التدريب العملي، والمراجعات النهائية.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-center space-x-8 mb-8">
          <div className="text-center group hover:scale-110 transition-transform duration-300">
            <div className="w-16 h-16 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-600/30 transition-colors duration-300">
              <Award className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-sm text-gray-400">التميز</p>
          </div>
          
          <div className="text-center group hover:scale-110 transition-transform duration-300">
            <div className="w-16 h-16 mx-auto bg-purple-600/20 rounded-full flex items-center justify-center mb-2 group-hover:bg-purple-600/30 transition-colors duration-300">
              <BookOpen className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-sm text-gray-400">التعليم</p>
          </div>
          
          <div className="text-center group hover:scale-110 transition-transform duration-300">
            <div className="w-16 h-16 mx-auto bg-green-600/20 rounded-full flex items-center justify-center mb-2 group-hover:bg-green-600/30 transition-colors duration-300">
              <Users className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-sm text-gray-400">الطلاب</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;