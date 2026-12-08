import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, MapPin, Award, Star, Calendar, Clock, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { DEMO_PROFESSIONALS, DEMO_BADGE_TEXT } from '../data/demoData';
import { useAuth } from '../context/AuthContext';

export const ProfessionalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showContactModal, setShowContactModal] = useState(false);

  const pro = DEMO_PROFESSIONALS.find((p) => p.id === id);

  if (!pro) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h1 className="text-2xl font-bold text-slate-900">ไม่พบโปรไฟล์บุคลากรที่ต้องการ</h1>
        <p className="text-slate-600 text-sm">ข้อมูลบุคลากรท่านนี้อาจถูกระงับการแสดงผลหรือไม่มีอยู่ในระบบสาธิต</p>
        <Link
          to="/professionals"
          className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปค้นหาบุคลากร</span>
        </Link>
      </div>
    );
  }

  const handleContactClick = () => {
    if (!user) {
      navigate('/login');
    } else {
      setShowContactModal(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back link */}
      <div>
        <Link
          to="/professionals"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปยังรายการบุคลากรทั้งหมด</span>
        </Link>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>ตรวจสอบหลักฐานรับรองวิชาชีพแล้ว</span>
          </div>

          <span className="text-xs font-medium px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
            {DEMO_BADGE_TEXT}
          </span>
        </div>

        {/* Profile Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{pro.displayName}</h1>
            <p className="text-base font-semibold text-teal-700">{pro.professionTitleTh}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 pt-1">
              <span className="flex items-center gap-1 font-medium text-slate-800">
                <Award className="w-4 h-4 text-slate-400" />
                ประสบการณ์ {pro.yearsOfExperience} ปี
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {pro.locationsServed.join(', ')}
              </span>
              {pro.rating && (
                <span className="flex items-center gap-1 font-semibold text-amber-700">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {pro.rating} ({pro.completedJobsCount} งานผ่านระบบ)
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleContactClick}
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-sm transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            ติดต่อส่งข้อเสนอการว่าจ้าง
          </button>
        </div>

        {/* Bio */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">แนะนำตัวและแนวทางการปฏิบัติงาน</h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">{pro.bio}</p>
        </div>

        {/* Education & Qualifications */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">ประวัติการศึกษาและวุฒิวิชาชีพ</h2>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">{pro.education}</p>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              ผ่านการตรวจยืนยันเอกสารประจำตัวและใบอนุญาตหรือหลักฐานรับรองวิชาชีพเรียบร้อยแล้ว
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">ทักษะความเชี่ยวชาญพิเศษ</h2>
          <div className="flex flex-wrap gap-2">
            {pro.skills.map((s, idx) => (
              <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold border border-teal-200/60">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">ช่วงเวลาและตารางการรับงาน</h2>
          <div className="flex items-center gap-2 text-sm text-slate-700 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <Clock className="w-5 h-5 text-teal-600 shrink-0" />
            <span>{pro.availability}</span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            เพื่อความเป็นส่วนตัว ชื่อและข้อมูลส่วนบุคคลได้รับการคุ้มครองในระบบสาธิต
          </div>
          <button
            onClick={handleContactClick}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-xs transition-colors"
          >
            ติดต่อส่งข้อเสนอการว่าจ้าง
          </button>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">การส่งข้อความและข้อเสนอว่าจ้าง</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              ระบบส่งคำขอให้ <span className="font-semibold text-slate-900">{pro.displayName}</span>
            </p>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
              สถานะ: นี่คือข้อความสาธิตใน Clickable Prototype สำหรับระยะนี้ ฟังก์ชันแชตและข้อตกลงจะดำเนินการในระยะถัดไป
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowContactModal(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
