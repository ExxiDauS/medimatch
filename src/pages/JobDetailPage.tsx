import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Building2, Calendar, ShieldCheck, CheckCircle2, Clock, AlertCircle, Share2 } from 'lucide-react';
import { DEMO_JOBS, DEMO_BADGE_TEXT } from '../data/demoData';
import { useAuth } from '../context/AuthContext';

export const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showApplyModal, setShowApplyModal] = useState(false);

  const job = DEMO_JOBS.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h1 className="text-2xl font-bold text-slate-900">ไม่พบรายการงานที่ต้องการ</h1>
        <p className="text-slate-600 text-sm">รายการงานนี้อาจถูกปิดรับสมัครหรือไม่มีอยู่ในระบบสาธิต</p>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปค้นหางาน</span>
        </Link>
      </div>
    );
  }

  const handleApplyClick = () => {
    if (!user) {
      navigate('/login');
    } else {
      setShowApplyModal(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back link */}
      <div>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปยังรายการงานทั้งหมด</span>
        </Link>
      </div>

      {/* Main Job Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>{job.professionTitleTh}</span>
          </div>

          <span className="text-xs font-medium px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
            {DEMO_BADGE_TEXT}
          </span>
        </div>

        {/* Title & Organization */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {job.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span className="flex items-center gap-1.5 font-medium text-slate-800">
              <Building2 className="w-4 h-4 text-slate-400" />
              {job.organizationName}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              {job.location.province} ({job.location.district})
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Calendar className="w-4 h-4" />
              โพสต์เมื่อ {job.postedDate}
            </span>
          </div>
        </div>

        {/* Compensation Highlight */}
        <div className="p-4 sm:p-5 rounded-2xl bg-teal-50/80 border border-teal-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-teal-800 uppercase tracking-wider">ค่าตอบแทนเสนอแนะ</p>
            <p className="text-2xl font-extrabold text-teal-900 mt-0.5">
              ฿{job.compensation.rate} <span className="text-sm font-normal text-teal-700">{job.compensation.period}</span>
            </p>
          </div>
          <button
            onClick={handleApplyClick}
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            ยื่นสนใจสมัครงานนี้
          </button>
        </div>

        {/* Job Description */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">รายละเอียดงาน</h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">{job.description}</p>
        </div>

        {/* Responsibilities */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">หน้าที่และความรับผิดชอบ</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {job.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Qualifications */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">คุณสมบัติผู้สมัคร</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {job.qualifications.map((qual, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{qual}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">สวัสดิการและสิ่งสนับสนุน</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {job.benefits.map((ben, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{ben}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            หมายเหตุ: ข้อมูลงานเป็นตัวอย่างสาธิตเพื่อการทดสอบระบบ
          </div>
          <button
            onClick={handleApplyClick}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-xs transition-colors"
          >
            ยื่นสนใจสมัครงานนี้
          </button>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">ยืนยันความสนใจสมัครงาน</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              คุณกำลังส่งความสนใจสำหรับงาน <span className="font-semibold text-slate-900">{job.title}</span> ({job.organizationName})
            </p>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
              สถานะ: นี่คือข้อความสาธิตใน Clickable Prototype สำหรับระยะนี้ การส่งข้อมูลจริงจะดำเนินการในระยะถัดไป
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowApplyModal(false)}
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
