import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { OrganizationLayout } from './OrganizationLayout';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { PHASE_1_PROFESSIONS, DEMO_BADGE_TEXT } from '../../data/demoData';
import { ProfessionType, Job } from '../../types';
import {
  Briefcase,
  Save,
  Send,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Building2,
  DollarSign,
  Users,
  CheckCircle2,
  AlertCircle,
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

export const OrganizationJobForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addJob, updateJob, getJobById } = useData();

  const isEdit = Boolean(id);
  const existingJob = id ? getJobById(id) : undefined;

  const [formData, setFormData] = useState({
    title: '',
    profession: 'registered_nurse' as ProfessionType,
    organizationType: 'care_center' as 'hospital' | 'clinic' | 'care_center' | 'agency' | 'organization',
    jobType: 'shift' as 'full_time' | 'part_time' | 'shift' | 'homecare',
    scheduleDate: '',
    startTime: '08:00',
    endTime: '16:00',
    province: 'กรุงเทพมหานคร',
    district: '',
    rate: '1,800 - 2,200',
    period: 'ต่อเวร' as 'ต่อวัน' | 'ต่อชั่วโมง' | 'ต่อเวร' | 'ต่อเดือน',
    staffCount: 1,
    description: '',
    responsibilities: '',
    qualifications: '',
    benefits: '',
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && existingJob) {
      setFormData({
        title: existingJob.title || '',
        profession: existingJob.profession || 'registered_nurse',
        organizationType: existingJob.organizationType || 'care_center',
        jobType: existingJob.jobType || 'shift',
        scheduleDate: existingJob.scheduleDate || '',
        startTime: existingJob.startTime || '08:00',
        endTime: existingJob.endTime || '16:00',
        province: existingJob.location?.province || 'กรุงเทพมหานคร',
        district: existingJob.location?.district || '',
        rate: existingJob.compensation?.rate || '',
        period: existingJob.compensation?.period || 'ต่อเวร',
        staffCount: existingJob.staffCount || 1,
        description: existingJob.description || '',
        responsibilities: existingJob.responsibilities?.join('\n') || '',
        qualifications: existingJob.qualifications?.join('\n') || '',
        benefits: existingJob.benefits?.join('\n') || '',
      });
    }
  }, [isEdit, existingJob]);

  const handleSubmit = (targetStatus: 'draft' | 'published') => {
    setErrorMsg(null);

    if (!formData.title.trim()) {
      setErrorMsg('กรุณาระบุชื่องาน');
      return;
    }
    if (!formData.district.trim()) {
      setErrorMsg('กรุณาระบุเขต/อำเภอ สถานที่ปฏิบัติงาน');
      return;
    }
    if (!formData.rate.trim()) {
      setErrorMsg('กรุณาระบุอัตราค่าตอบแทน');
      return;
    }
    if (!formData.description.trim()) {
      setErrorMsg('กรุณาระบุรายละเอียดงานเบื้องต้น');
      return;
    }

    const selectedProfInfo = PHASE_1_PROFESSIONS.find((p) => p.id === formData.profession);

    const jobPayload = {
      organizationUid: user?.uid || 'org-demo-01',
      title: formData.title,
      profession: formData.profession,
      professionTitleTh: selectedProfInfo?.titleTh || 'บุคลากรสุขภาพ',
      organizationName: user?.orgName || user?.displayName || 'ศูนย์ฟื้นฟูผู้สูงอายุสุขใจ (สาธิต)',
      organizationType: formData.organizationType,
      location: {
        province: formData.province,
        district: formData.district,
      },
      jobType: formData.jobType,
      scheduleDate: formData.scheduleDate,
      startTime: formData.startTime,
      endTime: formData.endTime,
      compensation: {
        rate: formData.rate,
        period: formData.period,
      },
      staffCount: Number(formData.staffCount) || 1,
      description: formData.description,
      responsibilities: formData.responsibilities
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      qualifications: formData.qualifications
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: formData.benefits
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      postedDate: new Date().toISOString().split('T')[0],
      status: targetStatus,
      isSampleData: true,
    };

    if (isEdit && id) {
      updateJob(id, jobPayload);
    } else {
      addJob(jobPayload);
    }

    navigate('/organization/jobs');
  };

  return (
    <OrganizationLayout
      title={isEdit ? 'แก้ไขประกาศงาน' : 'สร้างประกาศงานใหม่'}
      subtitle="ระบุตำแหน่ง คุณสมบัติทางวิชาชีพ และค่าตอบแทนเพื่อเปิดรับสมัครบุคลากรสุขภาพ"
      actionButton={
        <Link
          to="/organization/jobs"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปประกาศงาน</span>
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
        {/* Section 1: Job Identity & Profession */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Briefcase className="w-5 h-5 text-teal-600" />
            <span>1. ตำแหน่งงานและวิชาชีพที่ต้องการ</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                ชื่องาน / ตำแหน่งงาน <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น พยาบาลวิชาชีพ เวนเช้า/บ่าย ศูนย์ฟื้นฟูสุขภาพผู้สูงอายุ"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                วิชาชีพที่ต้องการ (Phase 1) <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value as ProfessionType })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {PHASE_1_PROFESSIONS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.titleTh} ({p.titleEn})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ประเภทสถานพยาบาล/ผู้ว่าจ้าง</label>
              <select
                value={formData.organizationType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    organizationType: e.target.value as any,
                  })
                }
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="care_center">ศูนย์ดูแลผู้สูงอายุ / ศูนย์ฟื้นฟู</option>
                <option value="hospital">โรงพยาบาล</option>
                <option value="clinic">คลินิก</option>
                <option value="agency">องค์กรสุขภาพ / เอเจนซี่</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Schedule & Compensation */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <DollarSign className="w-5 h-5 text-teal-600" />
            <span>2. รูปแบบงาน ตารางเวลา และค่าตอบแทน</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">รูปแบบงาน</label>
              <select
                value={formData.jobType}
                onChange={(e) => setFormData({ ...formData, jobType: e.target.value as any })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="shift">รายเวร (Shift)</option>
                <option value="part_time">พาร์ทไทม์ (Part-time)</option>
                <option value="full_time">ประจำ (Full-time)</option>
                <option value="homecare">บริการโฮมแคร์ (Homecare)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">อัตราค่าตอบแทน <span className="text-rose-500">*</span></label>
              <input
                type="text"
                placeholder="เช่น 1,800 - 2,200"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">หน่วยการจ่ายค่าตอบแทน</label>
              <select
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value as any })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="ต่อเวร">ต่อเวร</option>
                <option value="ต่อวัน">ต่อวัน</option>
                <option value="ต่อชั่วโมง">ต่อชั่วโมง</option>
                <option value="ต่อเดือน">ต่อเดือน</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">วันที่เริ่มปฏิบัติงาน / วันที่ตารางงาน</label>
              <input
                type="date"
                value={formData.scheduleDate}
                onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">เวลาเริ่ม</label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">เวลาสิ้นสุด</label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">จำนวนที่ต้องการรับ (อัตรา)</label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.staffCount}
                onChange={(e) => setFormData({ ...formData, staffCount: Number(e.target.value) })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Location */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-teal-600" />
            <span>3. สถานที่ปฏิบัติงาน</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">จังหวัด</label>
              <select
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                เขต / อำเภอ / สถานที่รายละเอียด <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น เขตจตุจักร (ใกล้สถานีรถไฟฟ้าหมอชิต)"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Details & Requirements */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Users className="w-5 h-5 text-teal-600" />
            <span>4. รายละเอียด หน้าที่รับผิดชอบ และคุณสมบัติ</span>
          </h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                รายละเอียดงานเบื้องต้น <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="อธิบายสรุปขอบเขตงานและลักษณะการปฏิบัติงาน..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                หน้าที่รับผิดชอบ (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)
              </label>
              <textarea
                rows={3}
                placeholder="เช่น&#10;- ตรวจประเมินและบันทึกสัญญาณชีพ&#10;- บริหารการให้ยาตามแผนการรักษา"
                value={formData.responsibilities}
                onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                คุณสมบัติที่ต้องการ (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)
              </label>
              <textarea
                rows={3}
                placeholder="เช่น&#10;- มีใบอนุญาตหรือหลักฐานรับรองวิชาชีพ&#10;- มีประสบการณ์พยาบาลผู้สูงอายุอย่างน้อย 1 ปี"
                value={formData.qualifications}
                onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                สวัสดิการและสิทธิประโยชน์ (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)
              </label>
              <textarea
                rows={2}
                placeholder="เช่น&#10;- ค่าตอบแทนจ่ายตรงเวลา&#10;- อาหารกลางวันฟรี"
                value={formData.benefits}
                onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <Save className="w-4 h-4" />
            <span>บันทึกเป็นฉบับร่าง (Draft)</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubmit('published')}
            className="w-full sm:w-auto px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            <span>{isEdit ? 'บันทึกการแก้ไขและเผยแพร่' : 'เผยแพร่ประกาศงาน'}</span>
          </button>
        </div>
      </div>
    </OrganizationLayout>
  );
};
