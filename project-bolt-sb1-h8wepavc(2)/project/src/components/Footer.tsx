import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gray-900/80 backdrop-blur-md border-t border-gray-700/50 py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          {/* Copyright Notice */}
          <div>
            <p className="text-gray-500 text-sm" style={{ fontFamily: 'Cairo, sans-serif' }}>
              © {new Date().getFullYear()} جميع الحقوق محفوظة - Mohamed Atef
            </p>
            <p className="text-gray-600 text-xs mt-2" style={{ fontFamily: 'Amiri, serif' }}>
              منصة تعليمية للأستاذ سامح الفايدي - صانع الأوائل
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;