import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileText,
  Briefcase,
  UserCheck,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../../data/demoData';

export const ProfessionalOnboardingComplete: React.FC = () => {
  const navigate = useNavigate();
  const { professionalData } = useRegistration();

  const selectedProfInfo = PHASE_1_PROFESSIONS.find((p) => p.id === professionalData.profession);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Top Banner */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200">
          {DEMO_BADGE_TEXT}
        </span>
        <div className="w-16 h-16 rounded-full bg-teal-100 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          ลงทะเบียนบัญชีบุคลากรสุขภาพสำเร็จ!
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
          ขอบคุณสำหรับการยื่นข้อมูลและหลักฐานรับรองวิชาชีพในระบบ Medimatch ข้อมูลของคุณถูกเข้าสู่กระบวนการคัดกรองแล้ว
        </p>
      </div>

      {/* Verification Status Card */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              สถานะตรวจสอบเอกสาร
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              อยู่ระหว่างการตรวจสอบความถูกต้องของข้อมูลและเอกสาร
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              ทีมงานและระบบคัดกรองกำลังดำเนินการตรวจสอบความถูกต้องของ {selectedProfInfo?.credentialLabel || 'ใบอนุญาตประกอบวิชาชีพ'} (ระยะเวลาการยืนยันในโหมดจริงประมาณ 24-48 ชั่วโมง)
            </p>
          </div>
        </div>
      </div>

      {/* Submitted Details Summary Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-teal-600" />
            <h3 className="text-base font-bold text-slate-900">สรุปข้อมูลการลงทะเบียนของคุณ</h3>
          </div>
          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            บุคลากรสุขภาพ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">ชื่อ-นามสกุล</p>
              <p className="font-bold text-slate-900">{professionalData.fullName || 'คุณกิตติยา สุขเจริญ (ตัวอย่าง)'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">อีเมลติดต่อ</p>
              <p className="font-semibold text-slate-800">{professionalData.email || 'user@medimatch.demo'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">สาขาวิชาชีพ</p>
              <p className="font-bold text-teal-800">{selectedProfInfo?.titleTh || 'พยาบาลวิชาชีพ'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">เลขที่หลักฐานรับรองวิชาชีพ</p>
              <p className="font-semibold text-slate-800 font-mono">{professionalData.licenseNumber || 'RN-55412/2566'}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">พื้นที่สะดวกปฏิบัติงาน</p>
              <p className="font-semibold text-slate-800">
                {professionalData.primaryProvince} ({professionalData.districtsServed || 'ทุกเขตใกล้เคียง'})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">ประสบการณ์ทำงาน</p>
              <p className="font-semibold text-slate-800">{professionalData.experienceYears} ปี</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">สถานะเอกสารยื่นจำลอง</p>
              <div className="space-y-1 pt-1">
                <p className="text-xs text-slate-700 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-teal-600" />
                  <span>บัตรประชาชน: {professionalData.idCardDoc?.fileName || 'id_card_sim.pdf'}</span>
                </p>
                <p className="text-xs text-slate-700 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-teal-600" />
                  <span>หลักฐานวิชาชีพ: {professionalData.licenseDoc?.fileName || 'license_certificate_sim.pdf'}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Tag Footer */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <p className="font-bold text-slate-800">📌 หมายเหตุสำหรับต้นแบบสาธิต</p>
          <p>
            ข้อมูลนี้บันทึกในเซสชันเบราว์เซอร์ชั่วคราวเพื่อแสดงภาพรวมของระบบ Medimatch และติดป้ายกำกับ{' '}
            <strong className="text-slate-900 font-semibold font-mono">"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"</strong>
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          to="/jobs"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-xs transition-colors inline-flex items-center justify-center gap-2"
        >
          <Briefcase className="w-4 h-4" />
          <span>ค้นหาและเรียกดูประกาศงานในระบบ</span>
        </Link>

        <Link
          to="/professionals"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-slate-300 hover:border-teal-500 bg-white text-slate-800 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <UserCheck className="w-4 h-4 text-teal-600" />
          <span>ดูทำเนียบบุคลากรสุขภาพ</span>
        </Link>

        <Link
          to="/protected"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>ทดลองดูหน้าแดชบอร์ดตัวอย่าง</span>
        </Link>
      </div>
    </div>
  );
};
