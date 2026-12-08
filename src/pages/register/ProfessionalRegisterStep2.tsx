import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck, Briefcase, Award, MapPin, AlertCircle, FileText } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../../data/demoData';
import { ProfessionType } from '../../types';

export const ProfessionalRegisterStep2: React.FC = () => {
  const navigate = useNavigate();
  const { professionalData, updateProfessionalData } = useRegistration();

  const [formData, setFormData] = useState({
    profession: professionalData.profession || 'registered_nurse',
    licenseNumber: professionalData.licenseNumber || '',
    experienceYears: professionalData.experienceYears || 1,
    primaryProvince: professionalData.primaryProvince || 'กรุงเทพมหานคร',
    districtsServed: professionalData.districtsServed || '',
    bio: professionalData.bio || '',
    skills: professionalData.skills || '',
    education: professionalData.education || '',
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const steps = [
    { title: 'สร้างบัญชี', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ข้อมูลวิชาชีพ', description: 'ความเชี่ยวชาญ/พื้นที่' },
    { title: 'ตรวจสอบเอกสาร', description: 'หลักฐานรับรอง' },
  ];

  const selectedProfessionInfo = PHASE_1_PROFESSIONS.find((p) => p.id === formData.profession);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'experienceYears' ? Number(value) : value,
    }));
    setLocalError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.licenseNumber.trim()) {
      setLocalError(`กรุณาระบุเลขที่ ${selectedProfessionInfo?.credentialLabel || 'ใบอนุญาตประกอบวิชาชีพ'}`);
      return;
    }
    if (!formData.districtsServed.trim()) {
      setLocalError('กรุณาระบุเขต/อำเภอหรือพื้นที่ที่สะดวกให้บริการ');
      return;
    }
    if (!formData.education.trim()) {
      setLocalError('กรุณาระบุวุฒิการศึกษาหรือหลักสูตรที่สำเร็จการศึกษา');
      return;
    }

    updateProfessionalData(formData);
    navigate('/register/professional/documents');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Demo Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate('/register/professional')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปขั้นตอนที่ 1</span>
        </button>
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 self-start sm:self-auto">
          {DEMO_BADGE_TEXT}
        </span>
      </div>

      {/* Step Progress Bar */}
      <StepProgressBar steps={steps} currentStep={2} />

      {/* Form Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs bg-teal-50 px-3 py-1 rounded-md">
            <Briefcase className="w-4 h-4" />
            <span>ขั้นตอนที่ 2 จาก 3 • รายละเอียดวิชาชีพและความเชี่ยวชาญ</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            ข้อมูลสาขาวิชาชีพและประสบการณ์
          </h1>
          <p className="text-sm text-slate-600">
            ระบุสาขาวิชาชีพ เลขที่หลักฐานรับรอง และพื้นที่ให้บริการของคุณ เพื่อช่วยในการจับคู่งานที่ตรงสาย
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profession Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-800">
              เลือกสาขาวิชาชีพของคุณ <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PHASE_1_PROFESSIONS.map((p) => {
                const isSelected = formData.profession === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setFormData((prev) => ({ ...prev, profession: p.id as ProfessionType }))}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-200 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="profession"
                      value={p.id}
                      checked={isSelected}
                      onChange={handleChange}
                      className="mt-1 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-slate-900">{p.titleTh}</p>
                      <p className="text-[11px] text-slate-500 font-medium">{p.titleEn}</p>
                      <p className="text-[11px] text-teal-700 font-semibold pt-1">
                        {p.credentialLabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* License / Credential Number */}
          <div className="space-y-1.5 p-4 rounded-2xl bg-teal-50/50 border border-teal-100">
            <label className="block text-sm font-semibold text-teal-900">
              เลขที่ {selectedProfessionInfo?.credentialLabel || 'ใบอนุญาตประกอบวิชาชีพ'} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Award className="w-5 h-5 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                placeholder="เช่น 12345/2565 หรือ PT-89012"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
                required
              />
            </div>
            <p className="text-xs text-slate-500">
              เลขที่อ้างอิงนี้จะใช้สำหรับ <strong className="font-semibold text-slate-700">"การตรวจสอบความถูกต้องของข้อมูลและเอกสาร"</strong> ในขั้นตอนถัดไป
            </p>
          </div>

          {/* Experience Years & Primary Province */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ประสบการณ์ทำงาน (ปี) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="experienceYears"
                min={0}
                max={50}
                value={formData.experienceYears}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                จังหวัดหลักที่สะดวกรับงาน <span className="text-rose-500">*</span>
              </label>
              <select
                name="primaryProvince"
                value={formData.primaryProvince}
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
          </div>

          {/* Districts Served */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              เขต/อำเภอ หรือพื้นที่ที่สะดวกเดินทาง <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="districtsServed"
                value={formData.districtsServed}
                onChange={handleChange}
                placeholder="เช่น จตุจักร, พญาไท, ห้วยขวาง, วัฒนา"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Education */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              วุฒิการศึกษา/หลักสูตรที่สำเร็จ <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <FileText className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="เช่น ปริญญาตรี พยาบาลศาสตร์ / ปริญญาตรี กายภาพบำบัด"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Primary Skills */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              ทักษะและความเชี่ยวชาญพิเศษ
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="เช่น ดูแลผู้ป่วยติดเตียง, ฟื้นฟูผู้ป่วย Stroke, ทำแผลซับซ้อน, เจาะเลือดผู้สูงอายุ"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
            />
          </div>

          {/* Bio / Summary */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              แนะนำตัวเองสั้นๆ ประวัติและสไตล์การดูแล
            </label>
            <textarea
              name="bio"
              rows={3}
              value={formData.bio}
              onChange={handleChange}
              placeholder="ระบุประสบการณ์ จุดเด่น หรือแนวทางการดูแลผู้รับบริการ..."
              className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/register/professional')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              ย้อนกลับ
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <span>ขั้นตอนถัดไป (ตรวจสอบเอกสาร)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
