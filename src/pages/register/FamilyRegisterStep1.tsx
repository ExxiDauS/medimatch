import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Home, Mail, Phone, Lock, User, AlertCircle, Heart } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { useAuth } from '../../context/AuthContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const FamilyRegisterStep1: React.FC = () => {
  const navigate = useNavigate();
  const { familyData, updateFamilyData } = useRegistration();
  const { setRole, registerWithEmail, error: authError } = useAuth();

  const [formData, setFormData] = useState({
    contactName: familyData.contactName || '',
    phone: familyData.phone || '',
    email: familyData.email || '',
    password: familyData.password || '',
    confirmPassword: familyData.confirmPassword || '',
    relationship: familyData.relationship || 'บุตร/ธิดา',
    agreeTerms: familyData.agreeTerms || false,
  });

  const [localError, setLocalError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const steps = [
    { title: 'ผู้ติดต่อหลัก', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ความต้องการดูแล', description: 'ผู้รับบริการ/พื้นที่' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setLocalError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.contactName.trim()) {
      setLocalError('กรุณาระบุชื่อผู้ติดต่อหลัก');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setLocalError('กรุณาระบุอีเมลที่ถูกต้อง');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 9) {
      setLocalError('กรุณาระบุเบอร์โทรศัพท์ที่ถูกต้อง (อย่างน้อย 9 หลัก)');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setLocalError('รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setLocalError('รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }
    if (!formData.agreeTerms) {
      setLocalError('กรุณายอมรับเงื่อนไขการใช้งานและนโยบายความเป็นส่วนตัว');
      return;
    }

    setSubmitting(true);
    setLocalError(null);

    try {
      updateFamilyData(formData);
      setRole('family');

      try {
        await registerWithEmail(formData.email, formData.password);
      } catch (err) {
        console.log('Firebase Auth registration fallback for family demo');
      }

      navigate('/register/family/details');
    } catch (err: any) {
      setLocalError(err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate('/register')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปเปลี่ยนประเภทบัญชี</span>
        </button>
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 self-start sm:self-auto">
          {DEMO_BADGE_TEXT}
        </span>
      </div>

      {/* Progress Bar */}
      <StepProgressBar steps={steps} currentStep={1} />

      {/* Form Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs bg-teal-50 px-3 py-1 rounded-md">
            <Home className="w-4 h-4" />
            <span>ขั้นตอนที่ 1 จาก 2 • บุคคลทั่วไป / ครอบครัว (Family & Home Care)</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            สร้างบัญชีผู้รับบริการดูแลสุขภาพที่บ้าน
          </h1>
          <p className="text-sm text-slate-600">
            ลงทะเบียนสำหรับครอบครัวที่ต้องการค้นหาผู้ดูแล ผู้ป่วย หรือนักกายภาพบำบัดประจำบ้าน
          </p>
        </div>

        {(localError || authError) && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
            <div>
              <p className="font-semibold">ข้อผิดพลาดในการกรอกข้อมูล</p>
              <p className="text-xs text-rose-700 mt-0.5">{localError || authError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Contact Name & Relationship */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ชื่อ - นามสกุล ผู้ติดต่อหลัก <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  placeholder="เช่น คุณกมลวรรณ วงศ์สวัสดิ์"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ความสัมพันธ์ <span className="text-rose-500">*</span>
              </label>
              <select
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm bg-white"
              >
                <option value="บุตร/ธิดา">บุตร / ธิดา</option>
                <option value="คู่สมรส">คู่สมรส</option>
                <option value="บิดา/มารดา">บิดา / มารดา</option>
                <option value="ญาติสนิท">ญาติสนิท</option>
                <option value="ดูแลตัวเอง">ดูแลตัวเอง</option>
              </select>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              อีเมลสำหรับใช้งาน <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              เบอร์โทรศัพท์ติดต่อ <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="081-999-8888"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Password & Confirm */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                รหัสผ่าน <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="อย่างน้อย 6 ตัวอักษร"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-800">
                ยืนยันรหัสผ่าน <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="พิมพ์รหัสผ่านอีกครั้ง"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
              />
              <span className="text-xs text-slate-600 leading-relaxed">
                ฉันได้อ่านและยอมรับ{' '}
                <Link to="/terms" target="_blank" className="text-teal-700 font-semibold underline">
                  เงื่อนไขบริการดูแลสุขภาพที่บ้าน
                </Link>{' '}
                และรับทราบว่าข้อมูลที่กรอกในระบบนี้เป็น{' '}
                <strong className="text-slate-800 font-semibold">"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"</strong>
              </span>
            </label>
          </div>

          {/* Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              ย้อนกลับ
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
            >
              <span>ขั้นตอนถัดไป (ระบุการดูแล)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
