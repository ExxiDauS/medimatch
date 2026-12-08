import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  CheckCircle2,
  Heart,
  UserCheck,
  Sparkles,
  MapPin,
  Clock,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const FamilyOnboardingComplete: React.FC = () => {
  const { familyData } = useRegistration();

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
          ลงทะเบียนบัญชีครอบครัวสำเร็จ!
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
          ขอบคุณสำหรับการระบุความต้องการดูแลสุขภาพที่บ้าน บัญชีของคุณพร้อมสำหรับเริ่มต้นยื่น{' '}
          <strong className="text-slate-900 font-bold">"ขอรับบริการดูแลสุขภาพที่บ้าน"</strong>
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-teal-600" />
            <h3 className="text-base font-bold text-slate-900">สรุปข้อมูลความต้องการโฮมแคร์</h3>
          </div>
          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            บุคคลทั่วไป / ครอบครัว
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">ผู้ติดต่อหลัก</p>
              <p className="font-bold text-slate-900">
                {familyData.contactName || 'คุณกมลวรรณ วงศ์สวัสดิ์'} ({familyData.relationship || 'บุตร'})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">อีเมลติดต่อ</p>
              <p className="font-semibold text-slate-800">{familyData.email || 'family@medimatch.demo'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">ชื่อเรียกผู้รับบริการ</p>
              <p className="font-bold text-teal-800">
                {familyData.recipientName || 'คุณยายสมศรี'} {familyData.recipientAge && `(${familyData.recipientAge})`}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">พื้นที่รับบริการ</p>
              <p className="font-semibold text-slate-800">
                {familyData.province} ({familyData.district || 'เขตปทุมวัน'})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">รายละเอียดลักษณะงานดูแล</p>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {familyData.careNeedsDescription || 'พลิกตัว ป้อนอาหารทางสายยาง ดูแลความสะอาด และทำกายภาพบำบัดเบื้องต้น'}
              </p>
            </div>
          </div>
        </div>

        {/* Demo Tag Footer */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <p className="font-bold text-slate-800">📌 หมายเหตุสำหรับต้นแบบสาธิต</p>
          <p>
            คุณสามารถเลือกดูทำเนียบบุคลากรที่มีหลักฐานรับรองวิชาชีพที่ผ่านการตรวจสอบแล้วในระบบ เพื่อติดต่อขอรับบริการดูแลที่บ้าน
          </p>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          to="/professionals"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-xs transition-colors inline-flex items-center justify-center gap-2"
        >
          <UserCheck className="w-4 h-4" />
          <span>ค้นหาผู้ดูแลและนักกายภาพบำบัดที่มีหลักฐานรับรอง</span>
        </Link>

        <Link
          to="/jobs"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-slate-300 hover:border-teal-500 bg-white text-slate-800 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <Heart className="w-4 h-4 text-teal-600" />
          <span>สร้างคำขอ "บริการดูแลสุขภาพที่บ้าน"</span>
        </Link>

        <Link
          to="/protected"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>แดชบอร์ดตัวอย่าง</span>
        </Link>
      </div>
    </div>
  );
};
