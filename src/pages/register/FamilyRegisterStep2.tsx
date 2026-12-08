import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Home, MapPin, Heart, Clock, AlertCircle, FileText } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const FamilyRegisterStep2: React.FC = () => {
  const navigate = useNavigate();
  const { familyData, updateFamilyData } = useRegistration();

  const [formData, setFormData] = useState({
    recipientName: familyData.recipientName || '',
    recipientAge: familyData.recipientAge || '',
    province: familyData.province || 'กรุงเทพมหานคร',
    district: familyData.district || '',
    careType: familyData.careType || 'elderly',
    careNeedsDescription: familyData.careNeedsDescription || '',
    preferredSchedule: familyData.preferredSchedule || 'daily_shift',
    specialRequirements: familyData.specialRequirements || '',
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const steps = [
    { title: 'ผู้ติดต่อหลัก', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ความต้องการดูแล', description: 'ผู้รับบริการ/พื้นที่' },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setLocalError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.recipientName.trim()) {
      setLocalError('กรุณาระบุชื่อเรียกผู้รับบริการ');
      return;
    }
    if (!formData.district.trim()) {
      setLocalError('กรุณาระบุเขต/อำเภอสถานที่ดูแล');
      return;
    }
    if (!formData.careNeedsDescription.trim()) {
      setLocalError('กรุณาระบุรายละเอียดลักษณะการดูแลที่ต้องการ');
      return;
    }

    updateFamilyData(formData);
    navigate('/family/onboarding-complete');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate('/register/family')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปแก้ไขข้อมูลผู้ติดต่อ</span>
        </button>
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 self-start sm:self-auto">
          {DEMO_BADGE_TEXT}
        </span>
      </div>

      {/* Progress Bar */}
      <StepProgressBar steps={steps} currentStep={2} />

      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs bg-teal-50 px-3 py-1 rounded-md">
            <Heart className="w-4 h-4" />
            <span>ขั้นตอนที่ 2 จาก 2 • รายละเอียดความต้องการดูแลสุขภาพที่บ้าน</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            ระบุความต้องการดูแลสุขภาพที่บ้าน
          </h1>
          <p className="text-sm text-slate-600">
            เริ่มต้นจากความต้องการของผู้รับบริการ เพื่อให้ระบบช่วยจับคู่กับบุคลากรและนักกายภาพบำบัดที่มีหลักฐานรับรองวิชาชีพ
          </p>
        </div>

        {localError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
            <div>
              <p className="font-semibold">ข้อผิดพลาดในการกรอกข้อมูล</p>
              <p className="text-xs text-rose-700 mt-0.5">{localError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Recipient Name & Age */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ชื่อหรือชื่อเรียกผู้รับบริการ <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
                placeholder="เช่น คุณยายสมศรี / คุณพ่อประกิต"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
              <p className="text-[11px] text-slate-500">สามารถใช้ชื่อเรียกเพื่อปกป้องความเป็นส่วนตัว</p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">ช่วงอายุ</label>
              <input
                type="text"
                name="recipientAge"
                value={formData.recipientAge}
                onChange={handleChange}
                placeholder="เช่น 78 ปี"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
              />
            </div>
          </div>

          {/* Location: Province & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                จังหวัดที่บ้านพักผู้รับบริการ <span className="text-rose-500">*</span>
              </label>
              <select
                name="province"
                value={formData.province}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
              >
                <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
                <option value="นนทบุรี">นนทบุรี</option>
                <option value="ปทุมธานี">ปทุมธานี</option>
                <option value="สมุทรปราการ">สมุทรปราการ</option>
                <option value="เชียงใหม่">เชียงใหม่</option>
                <option value="ชลบุรี">ชลบุรี</option>
                <option value="ขอนแก่น">ขอนแก่น</option>
                <option value="ภูเก็ต">ภูเก็ต</option>
                <option value="อื่นๆ">จังหวัดอื่นๆ</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                เขต / อำเภอที่ตั้ง <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="เช่น ปทุมวัน / วัฒนา / เมืองนนทบุรี"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {/* Care Type & Preferred Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ลักษณะการบริการที่ต้องการ <span className="text-rose-500">*</span>
              </label>
              <select
                name="careType"
                value={formData.careType}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
              >
                <option value="elderly">ดูแลผู้สูงอายุติดบ้าน/ติดเตียง</option>
                <option value="patient_rehab">ฟื้นฟูกายภาพบำบัดผู้ป่วย Stroke/อัมพฤกษ์</option>
                <option value="post_surgery">ดูแลผู้ป่วยหลังผ่าตัด/ทำแผล/สายอาหาร</option>
                <option value="special_care">บำบัดกิจกรรมและกระตุ้นพัฒนาการ</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                รูปแบบเวลาที่สะดวก <span className="text-rose-500">*</span>
              </label>
              <select
                name="preferredSchedule"
                value={formData.preferredSchedule}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
              >
                <option value="daily_shift">เข้าเวรไป-กลับ (8-12 ชั่วโมงต่อวัน)</option>
                <option value="live_in">กินนอนประจำบ้าน (24 ชั่วโมง)</option>
                <option value="hourly">ทำกายภาพ/บำบัดรายชั่วโมง (1-2 ชั่วโมง)</option>
                <option value="full_day">เฉพาะวันเสาร์-อาทิตย์</option>
              </select>
            </div>
          </div>

          {/* Care Needs Description */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              รายละเอียดความต้องการและการดูแลที่เน้นย้ำ <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="careNeedsDescription"
              rows={3}
              value={formData.careNeedsDescription}
              onChange={handleChange}
              placeholder="เช่น พลิกตัว ป้อนอาหารทางสายยาง ฝึกเดิน ทำกายภาพบำบัดแขนขา..."
              className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm resize-none"
              required
            />
          </div>

          {/* Special Requirements */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">เงื่อนไขเพิ่มเติม</label>
            <input
              type="text"
              name="specialRequirements"
              value={formData.specialRequirements}
              onChange={handleChange}
              placeholder="เช่น มีสัตว์เลี้ยงในบ้าน, ต้องการบุคลากรหญิงเท่านั้น"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
            />
          </div>

          {/* Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/register/family')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              ย้อนกลับ
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <span>ส่งคำขอและเสร็จสิ้นลงทะเบียน</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
