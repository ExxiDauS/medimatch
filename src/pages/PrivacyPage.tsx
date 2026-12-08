import React from 'react';
import { ShieldCheck, Lock, AlertCircle } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
          {DEMO_BADGE_TEXT}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          นโยบายความเป็นส่วนตัวฉบับต้นแบบ (Privacy Policy Prototype)
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          แนวทางการคุ้มครองข้อมูลส่วนบุคคลและหลักฐานรับรองวิชาชีพในระบบ Medimatch
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. การเก็บรวบรวมข้อมูล</h2>
          <p>
            Medimatch ให้ความสำคัญกับข้อมูลส่วนบุคคล ข้อมูลที่จัดเก็บในระบบจริงจะรวมถึง ชื่อ-นามสกุล ข้อมูลติดต่อ ประวัติการศึกษา และเอกสารหลักฐานรับรองวิชาชีพ ทั้งนี้ ในเวอร์ชันสาธิต ข้อมูลผู้ใช้ทั้งหมดเป็นตัวอย่างสาธิตเพื่อความปลอดภัย
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. การเปิดเผยข้อมูลแก่สมาคมวิชาชีพและคู่สัญญา</h2>
          <p>
            ระบบจะเปิดเผยเฉพาะข้อมูลภาพรวม (Aggregated Data) แก่สมาคมวิชาชีพ เพื่อการติดตามสถานะใบอนุญาตหรือเอกสารวิชาชีพใกล้หมดอายุ โดยไม่เปิดเผยข้อมูลส่วนบุคคลเกินความจำเป็น และจะเปิดเผยโปรไฟล์สาธารณะเท่าที่จำเป็นแก่ผู้ว่าจ้างที่ยืนยันตนแล้วเท่านั้น
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. ความปลอดภัยของข้อมูล</h2>
          <p>
            ข้อมูลเอกสารวิชาชีพถูกจัดเก็บในระบบด้วยมาตรฐานความปลอดภัยสูง ป้องกันการเข้าถึงโดยไม่ได้รับอนุญาต และไม่มีการส่งออกหรือเปิดเผยแก่บุคคลภายนอกโดยปราศจากความยินยอม
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. สิทธิของเจ้าของข้อมูลส่วนบุคคล</h2>
          <p>
            ผู้ใช้งานมีสิทธิเข้าถึง แก้ไข ถอนความยินยอม หรือขอให้ลบข้อมูลส่วนบุคคลออกจากระบบเมื่อสิ้นสุดการใช้งานตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA)
          </p>
        </section>
      </div>
    </div>
  );
};
