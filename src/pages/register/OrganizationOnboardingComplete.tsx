import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  PlusCircle,
  UserCheck,
  Sparkles,
  MapPin,
  Award,
  Briefcase,
} from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const OrganizationOnboardingComplete: React.FC = () => {
  const { organizationData } = useRegistration();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200">
          {DEMO_BADGE_TEXT}
        </span>
        <div className="w-16 h-16 rounded-full bg-teal-100 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          ลงทะเบียนบัญชีผู้ว่าจ้างองค์กรสำเร็จ!
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
          ยินดีต้อนรับสู่ระบบ Medimatch บัญชีองค์กรของคุณพร้อมสำหรับเริ่มต้นสร้าง{' '}
          <strong className="text-slate-900 font-bold">"ประกาศงาน"</strong> และค้นหาบุคลากรสุขภาพ
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-teal-600" />
            <h3 className="text-base font-bold text-slate-900">สรุปข้อมูลองค์กรและสถานพยาบาล</h3>
          </div>
          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            ผู้ว่าจ้างองค์กร
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">ชื่อองค์กร / สถานพยาบาล</p>
              <p className="font-bold text-slate-900">
                {organizationData.orgName || 'ศูนย์ฟื้นฟูสุขภาพผู้สูงอายุสุขใจ (สาธิต)'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">ผู้ติดต่อหลัก</p>
              <p className="font-semibold text-slate-800">
                {organizationData.contactName || 'ดร. นพ. สมชาย ผู้บริหาร'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">อีเมลติดต่อองค์กร</p>
              <p className="font-semibold text-slate-800">{organizationData.email || 'hr@carecenter.demo'}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">เลขที่ใบอนุญาตประกอบกิจการ</p>
              <p className="font-semibold text-slate-800 font-mono">
                {organizationData.licenseNo || '10101004566'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">ที่ตั้งสถานพยาบาล</p>
              <p className="font-semibold text-slate-800">
                {organizationData.province} ({organizationData.district || 'เขตจตุจักร'})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">ความต้องการสรรหาหลัก</p>
              <p className="text-xs text-teal-800 font-semibold">
                {organizationData.staffingNeeds || 'พยาบาลวิชาชีพ, นักกายภาพบำบัด และผู้ช่วยพยาบาล'}
              </p>
            </div>
          </div>
        </div>

        {/* Demo Tag Footer */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <p className="font-bold text-slate-800">📌 หมายเหตุสำหรับต้นแบบสาธิต</p>
          <p>
            บัญชีองค์กรนี้พร้อมทดสอบระบบคัดกรองบุคลากรที่ผ่านการตรวจสอบหลักฐานรับรองวิชาชีพแล้วในระบบ Medimatch
          </p>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          to="/jobs"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-xs transition-colors inline-flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>เริ่มต้นสร้าง "ประกาศงาน" ใหม่</span>
        </Link>

        <Link
          to="/professionals"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-slate-300 hover:border-teal-500 bg-white text-slate-800 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <UserCheck className="w-4 h-4 text-teal-600" />
          <span>ค้นหาบุคลากรที่ผ่านการตรวจหลักฐานวิชาชีพ</span>
        </Link>

        <Link
          to="/protected"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>แดชบอร์ดจัดการขององค์กร</span>
        </Link>
      </div>
    </div>
  );
};
