import React from 'react';
import { ShieldCheck, FileText, AlertCircle } from 'lucide-react';
import { DEMO_BADGE_TEXT } from '../data/demoData';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
          {DEMO_BADGE_TEXT}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          ข้อกำหนดการใช้งานฉบับต้นแบบ (Terms of Service Prototype)
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          เงื่อนไขและข้อตกลงสำหรับการใช้งานแพลตฟอร์ม Medimatch ในประเทศไทย
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. วัตถุประสงค์และขอบเขตบริการต้นแบบ</h2>
          <p>
            Medimatch เป็นระบบต้นแบบเพื่อการสาธิต (Clickable Prototype) พัฒนาขึ้นเพื่อทดสอบแนวทางการเชื่อมโยงระหว่างบุคลากรสุขภาพ ผู้ว่าจ้างองค์กร และครอบครัวที่ต้องการการดูแลสุขภาพที่บ้าน ข้อมูลทั้งหมดที่ปรากฏในระบบเป็นข้อมูลตัวอย่างเพื่อการสาธิต
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. การตรวจสอบความถูกต้องของข้อมูลและเอกสาร</h2>
          <p>
            บุคลากรสุขภาพที่ลงทะเบียนในระบบ ต้องยินยอมให้มีการตรวจสอบความถูกต้องของข้อมูลและเอกสารวิชาชีพ เช่น ใบอนุญาตประกอบวิชาชีพหรือหลักฐานรับรองวิชาชีพจากสมาคมวิชาชีพหรือสภาวิชาชีพที่เกี่ยวข้อง เพื่อรักษามาตรฐานและความปลอดภัยแก่ผู้รับบริการ
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. สิทธิและหน้าที่ของผู้ว่าจ้างและครอบครัว</h2>
          <p>
            ผู้ว่าจ้างองค์กรและครอบครัวมีหน้าที่เสนอรายละเอียดงานและเงื่อนไขผลตอบแทนที่ตรงต่อความเป็นจริง โดยครอบครัวจะเริ่มต้นการขอรับบริการจากความต้องการของผู้รับบริการ เพื่อให้ระบบจัดสรรกลุ่มวิชาชีพที่เหมาะสม
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. ข้อจำกัดความรับผิดชอบในระยะสาธิต</h2>
          <p>
            เนื่องจากระบบนี้ปฏิบัติการภายใต้แผน Spark แบบไม่เปิด Billing ข้อมูลการตกลงว่าจ้างในระยะนี้จึงเป็นการจำลองขั้นตอนการใช้งาน ไม่มีการจัดเก็บค่าธรรมเนียมหรือการทำธุรกรรมทางการเงินจริงในสภาพแวดล้อมนี้
          </p>
        </section>
      </div>
    </div>
  );
};
