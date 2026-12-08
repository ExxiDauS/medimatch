import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ShieldCheck, UserCheck, Building2, Home } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const PlaceholderRegisterPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  const getRoleTitle = () => {
    switch (type) {
      case 'professional':
        return {
          title: 'แบบฟอร์มสมัครบัญชี บุคลากรสุขภาพ',
          icon: <UserCheck className="w-8 h-8 text-teal-600" />,
          desc: 'ระบบยื่นเอกสารและหลักฐานรับรองวิชาชีพ',
        };
      case 'organization':
        return {
          title: 'แบบฟอร์มสมัครบัญชี ผู้ว่าจ้างองค์กร',
          icon: <Building2 className="w-8 h-8 text-teal-600" />,
          desc: 'ระบบยืนยันสถานพยาบาลและประกาศงาน',
        };
      case 'family':
        return {
          title: 'แบบฟอร์มสมัครบัญชี บุคคลทั่วไป/ครอบครัว',
          icon: <Home className="w-8 h-8 text-teal-600" />,
          desc: 'ระบบระบุความต้องการผู้รับบริการดูแลที่บ้าน',
        };
      default:
        return {
          title: 'แบบฟอร์มสมัครสมาชิก',
          icon: <Clock className="w-8 h-8 text-teal-600" />,
          desc: 'ระบบลงทะเบียนผู้ใช้งาน',
        };
    }
  };

  const roleInfo = getRoleTitle();

  return (
    <div className="max-w-xl mx-auto px-4 py-16 space-y-8 text-center">
      <div>
        <button
          onClick={() => navigate('/register')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ปุ่มย้อนกลับไปหน้าเลือกประเภทบัญชี</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-teal-50 border border-teal-100 flex items-center justify-center mx-auto">
          {roleInfo.icon}
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {DEMO_BADGE_TEXT}
          </span>
          <h1 className="text-2xl font-bold text-slate-900">{roleInfo.title}</h1>
          <p className="text-sm text-slate-500">{roleInfo.desc}</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <p className="text-base font-bold text-slate-800">จะดำเนินการในระยะถัดไป</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            ในระยะต้นแบบ Clickable Prototype นี้ ฟอร์มการลงทะเบียนเชิงลึกสำหรับประเภทบัญชีจะเปิดให้บริการในแผนพัฒนาเฟสถัดไป
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate('/register')}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
          >
            ย้อนกลับไปเปลี่ยนประเภทบัญชี
          </button>
          <Link
            to="/jobs"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors"
          >
            ไปเรียกดูงานตัวอย่าง
          </Link>
        </div>
      </div>
    </div>
  );
};
