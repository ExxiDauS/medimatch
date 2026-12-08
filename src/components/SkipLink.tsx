import React from 'react';

export const SkipLink: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-teal-700 focus:text-white focus:outline-none focus:ring-2 focus:ring-teal-400 focus:rounded-b-md focus:shadow-lg focus:left-4 focus:top-0 transition-all duration-200"
    >
      ข้ามไปที่เนื้อหาหลัก
    </a>
  );
};
