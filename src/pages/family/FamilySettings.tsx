import React, { useState } from 'react';
import { FamilyLayout } from './FamilyLayout';
import { useAuth } from '../../context/AuthContext';
import { HeartHandshake, ShieldCheck, Save, CheckCircle2 } from 'lucide-react';

export const FamilySettings: React.FC = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    displayName: user?.displayName || 'คุณพัชรี (ครอบครัวผู้รับบริการ)',
    phone: '081-987-XXXX',
    email: user?.email || 'family@medimatch.demo',
    province: 'กรุงเทพมหานคร',
    district: 'วัฒนา',
    coarseAddress: 'แขวงคลองเตยเหนือ เขตวัฒนา (ช่วงสุขุมวิท 39)',
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <FamilyLayout
      title="โปรไฟล์ครอบครัวผู้รับบริการ"
      subtitle="จัดการข้อมูลติดต่อส่วนตัวและสถานที่ในการรับบริการดูแลสุขภาพที่บ้าน"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-center text-rose-600">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              {formData.displayName}
              <ShieldCheck className="w-5 h-5 text-teal-600" title="ยืนยันบัญชีครอบครัวแล้ว" />
            </h3>
            <p className="text-xs text-slate-500">
              พื้นที่หลัก: {formData.coarseAddress}
            </p>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>บันทึกข้อมูลครอบครัวเรียบร้อยแล้ว (จำลอง)</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">ชื่อผู้ติดต่อหลักในครอบครัว</label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">เบอร์โทรศัพท์ติดต่อ</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">อีเมล</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">จังหวัด</label>
              <input
                type="text"
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-700">ระบุสถานที่คร่าวๆ (Coarse Address - ปลอดภัย)</label>
              <input
                type="text"
                value={formData.coarseAddress}
                onChange={(e) => setFormData({ ...formData, coarseAddress: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>บันทึกข้อมูล</span>
            </button>
          </div>
        </form>
      </div>
    </FamilyLayout>
  );
};
