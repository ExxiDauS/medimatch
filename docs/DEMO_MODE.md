# Demo Mode Documentation - Medimatch

## Static Fixtures & Clickable Prototype Scope

### 1. Prototype Notice
ระบบ Medimatch ในระยะนี้เป็น **Clickable Prototype** ภายใต้แผน Spark (Option B: un-billed / free tier quota) เพื่อสาธิตการใช้งาน (Demonstration Prototype)

### 2. Static Thai Fixtures & Sample Data
- **Jobs Fixtures**: รายการงานตัวอย่างภาษาไทย 8 งาน (`src/data/demoData.ts`) ครอบคลุมทั้ง 6 วิชาชีพ Phase 1
- **Professionals Fixtures**: รายการบุคลากรตัวอย่าง 8 คน (`src/data/demoData.ts`) แสดงชื่อย่อ และสถานะ "ตรวจสอบหลักฐานรับรองวิชาชีพแล้ว"
- **Mandatory Badge**: ทุกการแสดงผลข้อมูลตัวอย่างจะมีป้ายกำกับชัดเจน: **"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"** (`DEMO_BADGE_TEXT`)

### 3. Distinct Registration Flows (Phase 2)
1. **บุคลากรสุขภาพ (Healthcare Professional)**:
   - `/register/professional` (สร้างบัญชี)
   - `/register/professional/details` (ข้อมูลวิชาชีพ/เลขที่หลักฐานรับรอง/พื้นที่)
   - `/register/professional/documents` (สาธิตยื่นบัตรประชาชนและหลักฐานรับรองวิชาชีพในความจำเบราว์เซอร์)
   - `/professional/onboarding-complete` (หน้าสรุปและสถานะอยู่ระหว่างการตรวจสอบความถูกต้องของข้อมูลและเอกสาร)
2. **ผู้ว่าจ้างองค์กร (Healthcare Organization)**:
   - `/register/organization` (สร้างบัญชี)
   - `/register/organization/details` (ข้อมูลสถานพยาบาล/ประเภท/ใบอนุญาตประกอบกิจการ)
   - `/organization/onboarding-complete` (หน้าสรุปและเริ่มต้นสร้างประกาศงาน)
3. **บุคคลทั่วไป / ครอบครัว (Family & Home Care)**:
   - `/register/family` (สร้างบัญชี)
   - `/register/family/details` (ข้อมูลผู้รับบริการและความต้องการโฮมแคร์)
   - `/family/onboarding-complete` (หน้าสรุปและขอรับบริการดูแลสุขภาพที่บ้าน)

### 4. Document Handling Policy (Option B)
- **In-Memory Browser Simulation**: การอัปโหลดเอกสารเป็นการประมวลผลจำลองชื่อไฟล์และขนาดไฟล์ในหน่วยความจำของหน้าจอเท่านั้น
- **No Cloud Storage**: ไม่มีการอัปโหลดไฟล์จริงขึ้น Cloud Storage หรือ Firebase Storage
- **No PII Transmission**: ไม่มีการเก็บ Base64, Blob หรือส่งไฟล์ออกจากเบราว์เซอร์

### 5. Local Storage Policy
- ใช้ `localStorage` (คีย์ `medimatch_user_role`) บันทึกบทบาทชั่วคราว
- ไม่มีข้อมูลส่วนบุคคลอ่อนไหว (Sensitive PII) ถูกเก็บบน `localStorage`

### 6. Non-Claims Policy
- ห้ามกล่าวอ้างว่าเป็นระบบ Pilot-ready หรือ Production-ready
- ห้ามอ้างจำนวนผู้ใช้ งาน หรือพันธมิตรจริง
- ข้อมูลทั้งหมดในระบบได้รับการระบุเป็นข้อมูลตัวอย่างอย่างชัดเจน
