import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { FamilyLayout } from './FamilyLayout';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { NEED_CATEGORIES } from '../../data/needCategories';
import { ServiceRequest } from '../../types';
import {
  FileHeart,
  Save,
  Send,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Users,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

const PROVINCES_LIST = [
  'กรุงเทพมหานคร',
  'นนทบุรี',
  'ปทุมธานี',
  'สมุทรปราการ',
  'เชียงใหม่',
  'ชลบุรี',
  'ขอนแก่น',
  'ภูเก็ต',
  'นครราชสีมา',
  'สงขลา',
];

export const FamilyRequestForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const initialCatId = searchParams.get('categoryId');

  const navigate = useNavigate();
  const { user } = useAuth();
  const { addServiceRequest, updateServiceRequest, getServiceRequestById } = useData();

  const isEdit = Boolean(id);
  const existingReq = id ? getServiceRequestById(id) : undefined;

  const [formData, setFormData] = useState({
    title: '',
    primaryNeedCategory: initialCatId || 'movement_rehab',
    recipientAgeRange: '70-79 ปี',
    recipientGender: 'ชาย',
    careNeedsDescription: '',
    province: 'กรุงเทพมหานคร',
    district: '',
    coarseAddress: '',
    requestedDate: '',
    timeOfDay: 'morning' as 'morning' | 'afternoon' | 'evening' | 'flexible',
    frequency: '2_3_days_per_week' as 'once' | '2_3_days_per_week' | 'daily' | 'flexible',
    estimatedBudget: '1,000 - 1,500 บาท/ครั้ง',
    primaryContactName: user?.displayName || 'ครอบครัวผู้รับบริการ',
    primaryContactPhone: '081-987-XXXX',
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && existingReq) {
      setFormData({
        title: existingReq.title || '',
        primaryNeedCategory: existingReq.primaryNeedCategory || 'movement_rehab',
        recipientAgeRange: existingReq.recipientAgeRange || '70-79 ปี',
        recipientGender: existingReq.recipientGender || 'ชาย',
        careNeedsDescription: existingReq.careNeedsDescription || '',
        province: existingReq.province || 'กรุงเทพมหานคร',
        district: existingReq.district || '',
        coarseAddress: existingReq.coarseAddress || '',
        requestedDate: existingReq.requestedDate || '',
        timeOfDay: existingReq.timeOfDay || 'morning',
        frequency: existingReq.frequency || '2_3_days_per_week',
        estimatedBudget: existingReq.estimatedBudget || '',
        primaryContactName: existingReq.primaryContactName || user?.displayName || '',
        primaryContactPhone: existingReq.primaryContactPhone || '',
      });
    }
  }, [isEdit, existingReq, user]);

  const selectedCategoryObj = NEED_CATEGORIES.find((c) => c.id === formData.primaryNeedCategory);

  const handleSubmit = (targetStatus: 'draft' | 'published') => {
    setErrorMsg(null);

    if (!formData.title.trim()) {
      setErrorMsg('กรุณาระบุหัวข้อคำขอรับบริการ');
      return;
    }
    if (!formData.district.trim()) {
      setErrorMsg('กรุณาระบุเขต/อำเภอ สถานที่รับบริการ');
      return;
    }
    if (!formData.careNeedsDescription.trim()) {
      setErrorMsg('กรุณาระบุรายละเอียดการดูแลผู้รับบริการเบื้องต้น');
      return;
    }

    const payload = {
      familyUid: user?.uid || 'family-demo-01',
      primaryNeedCategory: formData.primaryNeedCategory,
      needCategoryLabelTh: selectedCategoryObj?.titleTh || 'บริการสุขภาพที่บ้าน',
      title: formData.title,
      recipientAgeRange: formData.recipientAgeRange,
      recipientGender: formData.recipientGender,
      careNeedsDescription: formData.careNeedsDescription,
      province: formData.province,
      district: formData.district,
      coarseAddress: formData.coarseAddress || `แขวง/ตำบล ${formData.district} จังหวัด${formData.province}`,
      requestedDate: formData.requestedDate,
      timeOfDay: formData.timeOfDay,
      frequency: formData.frequency,
      estimatedBudget: formData.estimatedBudget,
      primaryContactName: formData.primaryContactName,
      primaryContactPhone: formData.primaryContactPhone,
      status: targetStatus,
      isSampleData: true,
    };

    if (isEdit && id) {
      updateServiceRequest(id, payload);
    } else {
      addServiceRequest(payload);
    }

    navigate('/family/requests');
  };

  return (
    <FamilyLayout
      title={isEdit ? 'แก้ไขคำขอรับบริการดูแลสุขภาพ' : 'สร้างคำขอรับบริการดูแลสุขภาพที่บ้าน'}
      subtitle="ระบุความต้องการดูแลสุขภาพของญาติ เพื่อรับคำแนะนำและข้อเสนอจากบุคลากรวิชาชีพ"
      actionButton={
        <Link
          to="/family/requests"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปรายการคำขอ</span>
        </Link>
      }
    >
      {errorMsg && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 text-rose-800 text-xs font-medium">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
        {/* Section 1: Needs Category Selection */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Heart className="w-5 h-5 text-emerald-600" />
            <span>1. เลือกหมวดหมู่ความต้องการหลักของผู้รับบริการ</span>
          </h2>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-slate-700">
              หมวดหมู่ความต้องการ <span className="text-rose-500">*</span>
            </label>
            <select
              value={formData.primaryNeedCategory}
              onChange={(e) => setFormData({ ...formData, primaryNeedCategory: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              {NEED_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.titleTh}
                </option>
              ))}
            </select>

            {selectedCategoryObj && (
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs text-emerald-900 space-y-1">
                <div className="font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>วิชาชีพที่ระบบแนะนำสำหรับหมวดหมู่นี้:</span>
                </div>
                <p className="text-emerald-800 font-semibold">
                  {selectedCategoryObj.recommendedProfessionTitles.join(', ')}
                </p>
                <p className="text-[11px] text-emerald-700">{selectedCategoryObj.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Patient Info & Care Needs */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <FileHeart className="w-5 h-5 text-emerald-600" />
            <span>2. รายละเอียดผู้รับบริการและความต้องการดูแลที่บ้าน</span>
          </h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                หัวข้อคำขอรับบริการ <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น ต้องการนักกายภาพบำบัดฟื้นฟูผู้ป่วย Stroke ที่บ้านสัปดาห์ละ 3 วัน"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">ช่วงอายุผู้รับบริการ</label>
                <select
                  value={formData.recipientAgeRange}
                  onChange={(e) => setFormData({ ...formData, recipientAgeRange: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="เด็ก (0-12 ปี)">เด็ก (0-12 ปี)</option>
                  <option value="วัยรุ่น/ผู้ใหญ่ (13-59 ปี)">วัยรุ่น/ผู้ใหญ่ (13-59 ปี)</option>
                  <option value="60-69 ปี">60-69 ปี</option>
                  <option value="70-79 ปี">70-79 ปี</option>
                  <option value="80 ปีขึ้นไป">80 ปีขึ้นไป</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">เพศผู้รับบริการ</label>
                <select
                  value={formData.recipientGender}
                  onChange={(e) => setFormData({ ...formData, recipientGender: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="ชาย">ชาย</option>
                  <option value="หญิง">หญิง</option>
                  <option value="ไม่ระบุ">ไม่ระบุ</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                อธิบายอาการหรือสิ่งที่ต้องการให้ดูแลที่บ้าน <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="เช่น มีอาการอ่อนแรงซีกขวาหลังเจ็บป่วย ต้องการนักกายภาพช่วยฝึกเดิน พยุงลุก และออกกำลังกล้ามเนื้อสัปดาห์ละ 2-3 วัน..."
                value={formData.careNeedsDescription}
                onChange={(e) => setFormData({ ...formData, careNeedsDescription: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Schedule, Location & Budget */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <span>3. สถานที่ เวลา และงบประมาณ</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">จังหวัด</label>
              <select
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {PROVINCES_LIST.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                เขต / อำเภอ <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น เขตวัฒนา (ช่วงสุขุมวิท 39)"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">วันที่สะดวกเริ่มรับบริการ</label>
              <input
                type="date"
                value={formData.requestedDate}
                onChange={(e) => setFormData({ ...formData, requestedDate: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ช่วงเวลาของวัน</label>
              <select
                value={formData.timeOfDay}
                onChange={(e) => setFormData({ ...formData, timeOfDay: e.target.value as any })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="morning">ช่วงเช้า (08:00 - 12:00 น.)</option>
                <option value="afternoon">ช่วงบ่าย (13:00 - 17:00 น.)</option>
                <option value="evening">ช่วงเย็น/ค่ำ (17:00 น. เป็นต้นไป)</option>
                <option value="flexible">ยืดหยุ่นตามตารางบุคลากร</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">งบประมาณประมาณการ</label>
              <input
                type="text"
                placeholder="เช่น 1,000 - 1,500 บาท/ครั้ง"
                value={formData.estimatedBudget}
                onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ชื่อผู้ติดต่อหลัก</label>
              <input
                type="text"
                value={formData.primaryContactName}
                onChange={(e) => setFormData({ ...formData, primaryContactName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <Save className="w-4 h-4" />
            <span>บันทึกเป็นฉบับร่าง</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubmit('published')}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            <span>{isEdit ? 'บันทึกและเผยแพร่คำขอ' : 'ส่งคำขอรับบริการดูแลสุขภาพ'}</span>
          </button>
        </div>
      </div>
    </FamilyLayout>
  );
};
