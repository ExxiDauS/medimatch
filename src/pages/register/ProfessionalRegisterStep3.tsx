import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Trash2,
  Info,
} from 'lucide-react';
import { useRegistration, SimFileDoc } from '../../context/RegistrationContext';
import { StepProgressBar } from '../../components/StepProgressBar';
import { PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../../data/demoData';

export const ProfessionalRegisterStep3: React.FC = () => {
  const navigate = useNavigate();
  const { professionalData, updateProfessionalData } = useRegistration();

  const [idCardDoc, setIdCardDoc] = useState<SimFileDoc | null>(professionalData.idCardDoc);
  const [licenseDoc, setLicenseDoc] = useState<SimFileDoc | null>(professionalData.licenseDoc);

  const [backgroundCheckConsent, setBackgroundCheckConsent] = useState(
    professionalData.backgroundCheckConsent
  );
  const [noDisciplinaryConsent, setNoDisciplinaryConsent] = useState(
    professionalData.noDisciplinaryConsent
  );
  const [dataDemoConsent, setDataDemoConsent] = useState(
    professionalData.dataDemoConsent
  );

  const [localError, setLocalError] = useState<string | null>(null);

  const steps = [
    { title: 'สร้างบัญชี', description: 'ข้อมูลเข้าสู่ระบบ' },
    { title: 'ข้อมูลวิชาชีพ', description: 'ความเชี่ยวชาญ/พื้นที่' },
    { title: 'ตรวจสอบเอกสาร', description: 'หลักฐานรับรอง' },
  ];

  const selectedProfInfo = PHASE_1_PROFESSIONS.find((p) => p.id === professionalData.profession);

  const handleSimulateUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    docType: 'idCard' | 'license'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Convert file size to human-readable text
    const sizeInKB = (file.size / 1024).toFixed(1);
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    const sizeStr = file.size > 1024 * 1024 ? `${sizeInMB} MB` : `${sizeInKB} KB`;

    const simDoc: SimFileDoc = {
      fileName: file.name,
      fileSize: sizeStr,
      fileType: file.type || 'application/pdf',
      uploadedAt: new Date().toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending_verification',
      previewTag: 'การจำลองในเบราว์เซอร์ (In-Memory Demo)',
    };

    if (docType === 'idCard') {
      setIdCardDoc(simDoc);
    } else {
      setLicenseDoc(simDoc);
    }
    setLocalError(null);
  };

  const handleRemoveDoc = (docType: 'idCard' | 'license') => {
    if (docType === 'idCard') setIdCardDoc(null);
    else setLicenseDoc(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!idCardDoc) {
      setLocalError('กรุณาอัปโหลดไฟล์จำลองบัตรประชาชน');
      return;
    }
    if (!licenseDoc) {
      setLocalError(`กรุณาอัปโหลดไฟล์จำลอง ${selectedProfInfo?.credentialLabel || 'หลักฐานรับรองวิชาชีพ'}`);
      return;
    }
    if (!noDisciplinaryConsent) {
      setLocalError('กรุณายืนยันสถานะการไม่เคยถูกเพิกถอนหรือพักใช้ใบอนุญาตประกอบวิชาชีพ');
      return;
    }
    if (!backgroundCheckConsent) {
      setLocalError('กรุณายินยอมรับรองตนเองเรื่องคุณสมบัติความประพฤติและการตรวจสอบความถูกต้องของข้อมูล');
      return;
    }

    updateProfessionalData({
      idCardDoc,
      licenseDoc,
      backgroundCheckConsent,
      noDisciplinaryConsent,
      dataDemoConsent,
    });

    navigate('/professional/onboarding-complete');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Demo Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate('/register/professional/details')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปแก้ไขข้อมูลวิชาชีพ</span>
        </button>
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 self-start sm:self-auto">
          {DEMO_BADGE_TEXT}
        </span>
      </div>

      {/* Step Progress Bar */}
      <StepProgressBar steps={steps} currentStep={3} />

      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs bg-teal-50 px-3 py-1 rounded-md">
            <FileCheck className="w-4 h-4" />
            <span>ขั้นตอนที่ 3 จาก 3 • สาธิตระบบตรวจสอบความถูกต้องของเอกสาร</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            ยืนยันหลักฐานรับรองวิชาชีพและเอกสารตัวตน
          </h1>
          <p className="text-sm text-slate-600">
            ระบบใช้วิธีสาธิตในหน่วยความจำเบราว์เซอร์เพื่อประเมินขั้นตอน{' '}
            <strong className="text-teal-800 font-semibold">"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"</strong>
          </p>
        </div>

        {/* Demo Storage Warning Notice */}
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs sm:text-sm space-y-1.5 flex items-start gap-3">
          <Info className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">ข้อกำหนดระบบสาธิตเรื่องความเป็นส่วนตัวและความปลอดภัย (In-Memory Demo)</p>
            <p className="text-amber-800 leading-relaxed text-xs">
              ไฟล์ที่เลือกจะถูกประมวลผลเฉพาะในเบราว์เซอร์ของคุณเพื่อสาธิตอินเทอร์เฟซ โดยไม่มีการอัปโหลดหรือจัดเก็บลงบนเซิร์ฟเวอร์ย้อนหลัง (ไม่มีการใช้ Firebase Storage) และไม่มีการจัดเก็บข้อมูลส่วนบุคคลระบุตัวตน (PII)
            </p>
          </div>
        </div>

        {localError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
            <div>
              <p className="font-semibold">ข้อผิดพลาดในการตรวจสอบเอกสาร</p>
              <p className="text-xs text-rose-700 mt-0.5">{localError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Document 1: ID Card */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-bold text-slate-900">
                1. สำเนาบัตรประชาชน / เอกสารยืนยันตัวตน <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-500">PDF, JPG, PNG (ไม่เกิน 10MB)</span>
            </div>

            {idCardDoc ? (
              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 font-bold text-xs">
                    ID
                  </div>
                  <div className="truncate space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 truncate">{idCardDoc.fileName}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <span>{idCardDoc.fileSize}</span>
                      <span>•</span>
                      <span className="text-amber-700 font-medium">รอการตรวจสอบความถูกต้องของข้อมูลและเอกสาร</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveDoc('idCard')}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="ยกเลิกไฟล์นี้"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-slate-300 hover:border-teal-500 bg-slate-50/50 hover:bg-teal-50/30 rounded-2xl p-6 text-center transition-all cursor-pointer block">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleSimulateUpload(e, 'idCard')}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-teal-700 flex items-center justify-center shadow-2xs">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">คลิกเลือกไฟล์บัตรประชาชนสาธิต</p>
                    <p className="text-xs text-slate-500">ไฟล์จะประมวลผลจำลองในหน่วยความจำของหน้าจอ</p>
                  </div>
                </div>
              </label>
            )}
          </div>

          {/* Document 2: Professional License or Certificate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-bold text-slate-900">
                2. {selectedProfInfo?.credentialLabel || 'ใบอนุญาตประกอบวิชาชีพหรือหลักฐานรับรอง'} <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-500">PDF, JPG, PNG (ไม่เกิน 10MB)</span>
            </div>

            {licenseDoc ? (
              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 font-bold text-xs">
                    CERT
                  </div>
                  <div className="truncate space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 truncate">{licenseDoc.fileName}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <span>{licenseDoc.fileSize}</span>
                      <span>•</span>
                      <span className="text-amber-700 font-medium">รอการตรวจสอบความถูกต้องของข้อมูลและเอกสาร</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveDoc('license')}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="ยกเลิกไฟล์นี้"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-slate-300 hover:border-teal-500 bg-slate-50/50 hover:bg-teal-50/30 rounded-2xl p-6 text-center transition-all cursor-pointer block">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleSimulateUpload(e, 'license')}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-teal-700 flex items-center justify-center shadow-2xs">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      คลิกเลือกไฟล์ {selectedProfInfo?.credentialLabel || 'ใบอนุญาตวิชาชีพ'} สาธิต
                    </p>
                    <p className="text-xs text-slate-500">เพื่อทดสอบกระบวนการส่งตรวจวิชาชีพในระบบ</p>
                  </div>
                </div>
              </label>
            )}
          </div>

          {/* Declarations & Voluntary Consent Checkboxes */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              ข้อตกลงและคำรับรองตนเองของผู้สมัคร
            </p>

            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-100/60 transition-colors">
              <input
                type="checkbox"
                checked={noDisciplinaryConsent}
                onChange={(e) => setNoDisciplinaryConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                ข้าพเจ้ายืนยันความถูกต้องของเอกสาร และขอรับรองว่าขณะนี้ไม่เคยถูกสั่งเพิกถอนหรือพักใช้ใบอนุญาตประกอบวิชาชีพจากสภาวิชาชีพที่เกี่ยวข้อง
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-100/60 transition-colors">
              <input
                type="checkbox"
                checked={backgroundCheckConsent}
                onChange={(e) => setBackgroundCheckConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                ข้าพเจ้ายืนยันด้วยตนเองเรื่องคุณสมบัติความประพฤติที่เหมาะสมในการปฏิบัติงานวิชาชีพ และยินยอมให้ระบบดำเนินการ{' '}
                <strong className="text-slate-900 font-semibold">"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"</strong> ตามขั้นตอนมาตรฐานวิชาชีพ
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-teal-50/60 border border-teal-200/80 hover:bg-teal-50 transition-colors">
              <input
                type="checkbox"
                checked={dataDemoConsent}
                onChange={(e) => setDataDemoConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
              />
              <span className="text-xs text-teal-900 leading-relaxed">
                ข้าพเจ้ารับทราบว่าระบบนี้จัดทำขึ้นเป็น{' '}
                <strong className="font-bold underline">{DEMO_BADGE_TEXT}</strong> เพื่อสาธิตขั้นตอนการทำงานเท่านั้น
              </span>
            </label>
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/register/professional/details')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              ย้อนกลับ
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <span>ยืนยันการส่งเอกสารและลงทะเบียน</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
