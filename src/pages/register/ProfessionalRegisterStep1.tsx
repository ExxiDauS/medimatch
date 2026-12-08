import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Shield, User, Mail, Phone, Lock, AlertCircle } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';
import { useAuth } from '../../context/AuthContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { DEMO_BADGE_TEXT } from '../../data/demoData';

export const ProfessionalRegisterStep1: React.FC = () => {
  const navigate = useNavigate();
  const { professionalData, updateProfessionalData } = useRegistration();
  const { setRole, registerWithEmail, error: authError } = useAuth();

  const [formData, setFormData] = useState({
    fullName: professionalData.fullName || '',
    email: professionalData.email || '',
    phone: professionalData.phone || '',
    password: professionalData.password || '',
    confirmPassword: professionalData.confirmPassword || '',
    agreeTerms: professionalData.agreeTerms || false,
  });

  const [localError, setLocalError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const steps = [
    { title: 'สร้างบัญชี', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ข้อมูลวิชาชีพ', description: 'ความเชี่ยวชาญ/พื้นที่' },
    { title: 'ตรวจสอบเอกสาร', description: 'หลักฐานรับรอง' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setLocalError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setLocalError('กรุณาระบุชื่อ-นามสกุลจริง');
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
      // Save data to registration context
      updateProfessionalData(formData);
      setRole('professional');

      // Attempt firebase auth register if email is provided
      try {
        await registerWithEmail(formData.email, formData.password);
      } catch (err) {
        // Continue even if Firebase is unconfigured or user already registered in demo mode
        console.log('Firebase Auth registration attempted (demo fallback enabled)');
      }

      navigate('/register/professional/details');
    } catch (err: any) {
      setLocalError(err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Back Button & Banner */}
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

      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs bg-teal-50 px-3 py-1 rounded-md">
            <Shield className="w-4 h-4" />
            <span>ขั้นตอนที่ 1 จาก 3 • บุคลากรสุขภาพ (Healthcare Professional)</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            สร้างบัญชีผู้ใช้สำหรับบุคลากรสุขภาพ
          </h1>
          <p className="text-sm text-slate-600">
            กรอกข้อมูลบัญชีเพื่อเข้าสู่ระบบ Medimatch และเริ่มต้นกระบวนการยืนยันหลักฐานรับรองวิชาชีพ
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
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              ชื่อ - นามสกุลจริง <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="เช่น น.ส. กิตติยา สุขเจริญ"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm transition-all"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-800">
              อีเมล <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm transition-all"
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
                placeholder="081-234-5678"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm transition-all"
                required
              />
            </div>
          </div>

          {/* Password & Confirm Password */}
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
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm transition-all"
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
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 text-sm transition-all"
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
                  ข้อตกลงและเงื่อนไขการใช้งาน
                </Link>{' '}
                และ{' '}
                <Link to="/privacy" target="_blank" className="text-teal-700 font-semibold underline">
                  นโยบายความเป็นส่วนตัว
                </Link>{' '}
                ของระบบ Medimatch รวมถึงรับทราบว่าการกรอกข้อมูลในระบบนี้ใช้สำหรับ{' '}
                <strong className="text-slate-800 font-semibold">"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"</strong>
              </span>
            </label>
          </div>

          {/* Navigation Controls */}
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
              <span>ขั้นตอนถัดไป (ข้อมูลวิชาชีพ)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
