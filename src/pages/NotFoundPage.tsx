import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
      <div className="w-16 h-16 bg-slate-100 text-slate-500 rounded-3xl flex items-center justify-center mx-auto">
        <FileQuestion className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">404 - ไม่พบหน้าที่ต้องการ</h1>
        <p className="text-sm text-slate-600">
          ขออภัย หน้าที่คุณพยายามเข้าถึงไม่มีอยู่ในระบบ หรือถูกย้ายไปยังที่อยู่อื่นแล้ว
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>กลับไปยังหน้าแรก</span>
        </Link>
        <Link
          to="/jobs"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
        >
          <span>ค้นหางาน</span>
        </Link>
      </div>
    </div>
  );
};
