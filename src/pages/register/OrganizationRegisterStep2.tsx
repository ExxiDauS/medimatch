import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, MapPin, Award, FileText, Globe, AlertCircle } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const OrganizationRegisterStep2: React.FC = () => {
  const navigate = useNavigate();
  const { organizationData, updateOrganizationData } = useRegistration();

  const [formData, setFormData] = useState({
    orgName: organizationData.orgName || '',
    orgType: organizationData.orgType || 'clinic',
    licenseNo: organizationData.licenseNo || '',
    address: organizationData.address || '',
    province: organizationData.province || 'กรุงเทพมหานคร',
    district: organizationData.district || '',
    bedCapacity: organizationData.bedCapacity || '',
    staffingNeeds: organizationData.staffingNeeds || '',
    website: organizationData.website || '',
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const steps = [
    { title: 'ผู้ติดต่อ', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ข้อมูลองค์กร', description: 'สถานพยาบาล/ใบอนุญาต' },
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

    if (!formData.orgName.trim()) {
      setLocalError('กรุณาระบุชื่อองค์กร หรือสถานพยาบาล');
      return;
    }
    if (!formData.licenseNo.trim()) {
      setLocalError('กรุณาระบุเลขที่ใบอนุญาตประกอบกิจการสถานพยาบาล หรือเลขทะเบียนนิติบุคคล');
      return;
    }
    if (!formData.district.trim()) {
      setLocalError('กรุณาระบุเขต/อำเภอที่ตั้ง');
      return;
    }

    updateOrganizationData(formData);
    navigate('/organization/onboarding-complete');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate('/register/organization')}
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
            <Building2 className="w-4 h-4" />
            <span>ขั้นตอนที่ 2 จาก 2 • ข้อมูลสถานพยาบาลและใบอนุญาตประกอบการ</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            รายละเอียดสถานพยาบาล / ผู้ว่าจ้างองค์กร
          </h1>
          <p className="text-sm text-slate-600">
            ระบุชื่อองค์กร ประเภทสถานพยาบาล และเลขที่ใบอนุญาตเพื่อใช้สร้างความน่าเชื่อถือในการประกาศรับสมัครบุคลากร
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
          {/* Organization Name */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              ชื่อองค์กร / โรงพยาบาล / คลินิก / ศูนย์ดูแล <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Building2 className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="orgName"
                value={formData.orgName}
                onChange={handleChange}
                placeholder="เช่น คลินิกฟื้นฟูกายภาพสุขสบาย / ศูนย์ดูแลผู้สูงอายุใจดี"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Org Type & License No */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ประเภทสถานพยาบาล/บริการ <span className="text-rose-500">*</span>
              </label>
              <select
                name="orgType"
                value={formData.orgType}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
              >
                <option value="clinic">คลินิกเวชกรรม / กายภาพบำบัด / แล็บ</option>
                <option value="care_center">ศูนย์ดูแลผู้สูงอายุ / ศูนย์ฟื้นฟู</option>
                <option value="hospital">โรงพยาบาลเอกชน / รพ.สต.</option>
                <option value="agency">ศูนย์จัดส่งผู้ดูแล / บริการโฮมแคร์</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                เลขที่ใบอนุญาตประกอบกิจการ <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Award className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="licenseNo"
                  value={formData.licenseNo}
                  onChange={handleChange}
                  placeholder="เช่น 10101004566 หรือ เลขทะเบียนนิติบุคคล"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {/* Location: Province & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                จังหวัดที่ตั้งสถานพยาบาล <span className="text-rose-500">*</span>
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
                  placeholder="เช่น จตุจักร / บางนา / เมืองนนทบุรี"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {/* Bed Capacity & Staffing Needs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ขนาดการบริการ / จำนวนเตียง
              </label>
              <input
                type="text"
                name="bedCapacity"
                value={formData.bedCapacity}
                onChange={handleChange}
                placeholder="เช่น 20 เตียง / 5 ห้องตรวจ"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                เว็บไซต์ / เพจขององค์กร
              </label>
              <div className="relative">
                <Globe className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://www.example-hospital.com"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Primary Staffing Needs */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              วิชาชีพหลักที่ต้องการสรรหาประจำหรือขึ้นเวร
            </label>
            <textarea
              name="staffingNeeds"
              rows={3}
              value={formData.staffingNeeds}
              onChange={handleChange}
              placeholder="เช่น ต้องการพยาบาลวิชาชีพเวรเช้า/บ่าย และนักกายภาพบำบัดพาร์ทไทม์สัปดาห์ละ 3 วัน..."
              className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm resize-none"
            />
          </div>

          {/* Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/register/organization')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              ย้อนกลับ
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <span>เสร็จสิ้นการลงทะเบียนองค์กร</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
