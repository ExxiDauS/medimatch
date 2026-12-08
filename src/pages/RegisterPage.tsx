import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCheck, Building2, Home, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AccountType } from '../types';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const RegisterPage: React.FC = () => {
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const handleSelectType = (type: AccountType) => {
    setRole(type);
    navigate(`/register/${type}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
          {DEMO_BADGE_TEXT}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          เลือกประเภทบัญชีผู้ใช้ Medimatch
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          โปรดเลือกประเภทบัญชีที่ตรงกับวัตถุประสงค์การใช้งานของคุณเพื่อรับบริการที่เหมาะสมที่สุด
        </p>
      </div>

      {/* 3 Account Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Healthcare Professional */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 hover:border-teal-500 hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">บุคลากรสุขภาพ</h2>
              <p className="text-xs font-semibold text-teal-700">Healthcare Professional</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              สำหรับนักกิจกรรมบำบัด นักกายภาพบำบัด นักแก้ไขความผิดปกติของการสื่อความหมาย นักเทคนิคการแพทย์ พยาบาลวิชาชีพ และผู้ช่วยพยาบาล
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>ค้นหางานตามเวร ตารางเวลา หรือพื้นที่สะดวก</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>ยื่นอัปโหลดหลักฐานรับรองวิชาชีพ</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectType('professional')}
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <span>เลือกบัญชีบุคลากร</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 2: Organization Employer */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 hover:border-teal-500 hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">ผู้ว่าจ้างองค์กร</h2>
              <p className="text-xs font-semibold text-teal-700">Healthcare Organization</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              สำหรับโรงพยาบาล คลินิก ศูนย์ดูแลผู้สูงอายุ และสถานพยาบาลที่ต้องการสรรหากำลังคนด้านสุขภาพ
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>สร้างรายการ <strong className="font-semibold text-slate-800">"ประกาศงาน"</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>คัดกรองบุคลากรที่ผ่านการตรวจสอบเอกสารแล้ว</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectType('organization')}
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <span>เลือกบัญชีองค์กร</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 3: Family / Individual */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 hover:border-teal-500 hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">บุคคลทั่วไป / ครอบครัว</h2>
              <p className="text-xs font-semibold text-teal-700">Family & Individual Care</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              สำหรับครอบครัวที่ต้องการค้นหาผู้ดูแล ผู้ป่วย เฝ้าไข้ หรือฟื้นฟูกายภาพที่บ้านตามความต้องการของผู้รับบริการ
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>เริ่มต้นจาก <strong className="font-semibold text-slate-800">"ความต้องการของผู้รับบริการ"</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>ได้รับคำเสนอโฮมแคร์จากผู้มีหลักฐานรับรอง</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectType('family')}
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <span>เลือกบัญชีครอบครัว</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="text-center pt-4">
        <p className="text-xs text-slate-500">
          มีบัญชีอยู่แล้วใช่หรือไม่?{' '}
          <Link to="/login" className="font-bold text-teal-700 hover:underline">
            เข้าสู่ระบบที่นี่
          </Link>
        </p>
      </div>
    </div>
  );
};
