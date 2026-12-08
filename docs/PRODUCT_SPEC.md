# Product Specification - Medimatch (Healthcare Workforce Marketplace)

## 1. Overview
Medimatch เป็นแพลตฟอร์มตลาดงานบุคลากรสุขภาพในประเทศไทยที่ออกแบบมาเพื่อเชื่อมโยงโอกาสงานระหว่าง:
1. **บุคลากรสุขภาพ** (6 วิชาชีพใน Phase 1: นักกิจกรรมบำบัด, นักกายภาพบำบัด, นักแก้ไขความผิดปกติของการสื่อความหมาย, นักเทคนิคการแพทย์, พยาบาลวิชาชีพ, ผู้ช่วยพยาบาล)
2. **ผู้ว่าจ้างองค์กร** (โรงพยาบาล, คลินิก, ศูนย์ดูแลผู้สูงอายุ, องค์กรสุขภาพ)
3. **บุคคลทั่วไปหรือครอบครัว** (ผู้ต้องการบริการดูแลสุขภาพที่บ้าน / Homecare)
4. **สมาคมวิชาชีพ** (หน่วยงานยกระดับมาตรฐานและติดตามใบอนุญาตหรือเอกสารวิชาชีพ)

---

## 2. Key Objectives & Principles
- **วิชาชีพ Phase 1**:
  - นักกิจกรรมบำบัด (Occupational Therapist)
  - นักกายภาพบำบัด (Physical Therapist)
  - นักแก้ไขความผิดปกติของการสื่อความหมาย (Speech-Language Pathologist / Audiologist)
  - นักเทคนิคการแพทย์ (Medical Technologist)
  - พยาบาลวิชาชีพ (Registered Nurse)
  - ผู้ช่วยพยาบาล (Practical Nurse)
- **การใช้คำทางวิชาชีพ**:
  - ใช้คำรวมว่า **"ใบอนุญาตหรือหลักฐานรับรองวิชาชีพ"** เนื่องจากบางวิชาชีพใช้ประกาศนียบัตรหรือหลักฐานรับรอง ไม่ใช่ใบอนุญาตประกอบวิชาชีพ
- **การคุ้มครองข้อมูลและจริยธรรม**:
  - ห้ามใช้คำว่า "AI" ในส่วนผู้ใช้งานมองเห็น โดยใช้คำว่า **"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"**
  - ไม่เปิดเผยข้อมูลส่วนบุคคลเกินจำเป็น และไม่มีเนื้อหาเกี่ยวกับใบตรวจประวัติอาชญากรรม
  - ข้อมูลตัวอย่างทั้งหมดถูกกำกับด้วยป้าย **"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"** (`DEMO_BADGE_TEXT`)

---

## 3. Stream Separation & User Flows

### Stream A: ผู้ว่าจ้างองค์กร (Organization Dashboard & Job Management)
- **Routes**: `/organization/dashboard`, `/organization/jobs`, `/organization/jobs/new`, `/organization/jobs/:id/edit`, `/organization/applicants`, `/organization/professionals`, `/organization/invitations`, `/organization/notifications`, `/organization/settings`
- **ฟังก์ชันหลัก**:
  - จัดการประกาศงาน (สร้าง, แก้ไข, ปิดรับสมัคร `closed`, ยกเลิก `cancelled`)
  - ค้นหาบุคลากรที่ผ่านการยืนยันเอกสาร และส่งคำเชิญ (`Invitation`)
  - ตรวจสอบผู้สมัครงาน (`Application`) และปรับเปลี่ยนสถานะตาม Transition Matrix
- **ข้อจำกัดความปลอดภัย**:
  - ห้ามแก้ไข `organizationUid` ของงาน
  - ห้ามเข้าถึงไฟล์เอกสารต้นฉบับ บัตรประชาชน หรือข้อมูลบัญชีธนาคารของผู้สมัคร

### Stream B: บุคคลทั่วไป/ครอบครัว (Family Dashboard & Needs-based Care Management)
- **Routes**: `/family/dashboard`, `/family/requests`, `/family/requests/new`, `/family/requests/:id`, `/family/requests/:id/edit`, `/family/matches`, `/family/invitations`, `/family/notifications`, `/family/settings`
- **ฟังก์ชันหลัก**:
  - เริ่มต้นจาก **"ความต้องการของผู้รับบริการ"** (Needs-based Selection: ฟื้นฟูการเคลื่อนไหว, ฝึกทำกิจวัตรประจำวัน, ฝึกการพูด/การกลืน, ดูแลทางการพยาบาล, ผู้ช่วยดูแลในชีวิตประจำวัน, เก็บสิ่งส่งตรวจที่บ้าน, ต้องการคำแนะนำ)
  - สร้างและจัดการคำขอรับบริการดูแลสุขภาพที่บ้าน (สร้าง, แก้ไข, ยกเลิกคำขอ)
  - ดูผู้ให้บริการที่เหมาะสม พร้อมป้ายคำเตือน **"คำแนะนำเบื้องต้นจากข้อมูลที่ระบุ"** และคำชี้แจงระบบไม่ได้วินิจฉัยโรคแทนแพทย์
  - ส่งคำเชิญผู้ดูแล (`Invitation`) และติดตามการตอบรับ
- **ข้อจำกัดและความเป็นส่วนตัว**:
  - ห้ามใช้คำว่า "ลงประกาศงาน" เป็นหัวข้อหลักใน Family View
  - ไม่แสดงที่อยู่ละเอียดหรือประวัติสุขภาพเชิงลึกใน Public View

---

## 4. Status Transition Matrix

### 4.1 Application Statuses (สถานะการสมัครงาน/สมัครให้บริการ)
- `submitted` (ยื่นสมัครแล้ว)
- `reviewing` (อยู่ระหว่างพิจารณา)
- `interview` (นัดพูดคุย/สัมภาษณ์)
- `accepted` (ตอบรับเข้าทำงาน/อนุมัติ)
- `rejected` (ปฏิเสธ)
- `withdrawn` (ยกเลิกการสมัครโดยผู้สมัคร)

**กฎการเปลี่ยนสถานะ (State Transitions):**
- **ฝั่งผู้สมัคร (Professional):**
  - `submitted` -> `withdrawn`
  - `reviewing` -> `withdrawn`
  - `interview` -> `withdrawn`
- **ฝั่งผู้ว่าจ้าง/ครอบครัว (Organization / Family):**
  - `submitted` -> `reviewing` | `rejected`
  - `reviewing` -> `interview` | `rejected`
  - `interview` -> `accepted` | `rejected`
- **ข้อห้าม (Forbidden):**
  - ห้ามเปลี่ยนจาก `rejected` -> `accepted` โดยตรง
  - ห้ามย้อนสถานะจาก `accepted` หรือ `withdrawn`

### 4.2 Invitation Statuses (สถานะคำเชิญ)
- `pending` (รอการตอบรับ)
- `accepted` (ตอบรับคำเชิญแล้ว)
- `declined` (ปฏิเสธคำเชิญ)
- `cancelled` (ยกเลิกคำเชิญโดยผู้ส่ง)

**กฎการเปลี่ยนสถานะ (State Transitions):**
- **ฝั่งผู้รับคำเชิญ (Professional):** `pending` -> `accepted` | `declined`
- **ฝั่งผู้ส่งคำเชิญ (Organization / Family):** `pending` -> `cancelled`

