# Routes Documentation - Medimatch

## Public & Registration Routes (Phase 1 & Phase 2)

| Path | Component | Description | Access Level |
|---|---|---|---|
| `/` | `HomePage` | หน้าแรก นำเสนอฮีโร่ ปัญหา กลุ่มวิชาชีพ ประโยชน์ และ CTA | Public |
| `/jobs` | `JobsPage` | รายการงานตัวอย่าง พร้อมตัวกรองวิชาชีพ จังหวัด และประเภทงาน | Public |
| `/jobs/:id` | `JobDetailPage` | รายละเอียดงานตัวอย่าง พร้อมปุ่มส่งความสนใจ | Public |
| `/professionals` | `ProfessionalsPage` | รายการบุคลากรตัวอย่าง พร้อมป้ายยืนยันหลักฐานรับรอง | Public |
| `/professionals/:id` | `ProfessionalDetailPage` | โปรไฟล์สาธารณะตัวอย่างของบุคลากรสุขภาพ | Public |
| `/how-it-works` | `HowItWorksPage` | ขั้นตอนการใช้งานสำหรับ 3 กลุ่มผู้ใช้ | Public |
| `/login` | `LoginPage` | เข้าสู่ระบบด้วย Firebase (Google & Email/Password) | Public |
| `/register` | `RegisterPage` | เลือกประเภทบัญชี 3 กลุ่มผู้ใช้ | Public |
| `/register/professional` | `ProfessionalRegisterStep1` | ขั้นตอนที่ 1: บัญชีและข้อมูลเข้าสู่ระบบบุคลากรสุขภาพ | Public |
| `/register/professional/details` | `ProfessionalRegisterStep2` | ขั้นตอนที่ 2: สาขาวิชาชีพ เลขที่หลักฐานรับรอง และพื้นที่รับงาน | Public |
| `/register/professional/documents` | `ProfessionalRegisterStep3` | ขั้นตอนที่ 3: สาธิตยื่นเอกสารตัวตนและหลักฐานวิชาชีพ (In-Memory Demo) | Public |
| `/professional/onboarding-complete` | `ProfessionalOnboardingComplete` | หน้าสรุปผลการลงทะเบียนและสถานะตรวจสอบเอกสารบุคลากร | Public |
| `/register/organization` | `OrganizationRegisterStep1` | ขั้นตอนที่ 1: บัญชีและข้อมูลผู้ติดต่อองค์กร/สถานพยาบาล | Public |
| `/register/organization/details` | `OrganizationRegisterStep2` | ขั้นตอนที่ 2: ชื่อสถานพยาบาล ประเภท และเลขที่ใบอนุญาตประกอบการ | Public |
| `/organization/onboarding-complete` | `OrganizationOnboardingComplete` | หน้าสรุปผลการลงทะเบียนผู้ว่าจ้างองค์กรและสร้างประกาศงาน | Public |
| `/register/family` | `FamilyRegisterStep1` | ขั้นตอนที่ 1: บัญชีและข้อมูลผู้ติดต่อหลักของครอบครัว | Public |
| `/register/family/details` | `FamilyRegisterStep2` | ขั้นตอนที่ 2: ข้อมูลผู้รับบริการและความต้องการดูแลสุขภาพที่บ้าน | Public |
| `/family/onboarding-complete` | `FamilyOnboardingComplete` | หน้าสรุปผลการลงทะเบียนครอบครัวและขอรับบริการโฮมแคร์ | Public |
| `/terms` | `TermsPage` | ข้อกำหนดการใช้งานฉบับต้นแบบ | Public |
| `/privacy` | `PrivacyPage` | นโยบายความเป็นส่วนตัวฉบับต้นแบบ | Public |
| `/contact` | `ContactPage` | แบบฟอร์มและช่องทางติดต่อทีมงาน | Public |
| `/protected` | `DashboardPreviewPage` | พื้นที่สาธิตระบบ Protected Route หลังผ่านการ Login | Protected |

## Organization Routes (Phase 2 - Stream A)

| Path | Component | Description | Access Level |
|---|---|---|---|
| `/organization/dashboard` | `OrganizationDashboard` | ภาพรวมกิจกรรมงาน ผู้สมัครงาน และตัวเลขสถิติองค์กร | Protected (Organization) |
| `/organization/jobs` | `OrganizationJobsList` | ประกาศงานทั้งหมดขององค์กร ตัวกรองสถานะ | Protected (Organization) |
| `/organization/jobs/new` | `OrganizationJobForm` | แบบฟอร์มสร้างประกาศงานใหม่ | Protected (Organization) |
| `/organization/jobs/:id/edit` | `OrganizationJobForm` | แก้ไขรายละเอียดประกาศงาน | Protected (Organization) |
| `/organization/applicants` | `OrganizationApplicants` | จัดการผู้สมัครงาน ปรับสถานะตาม Transition Matrix | Protected (Organization) |
| `/organization/professionals` | `OrganizationProfessionalsSearch` | ค้นหาบุคลากรที่ผ่านการตรวจสอบเอกสารและส่งคำเชิญ | Protected (Organization) |
| `/organization/invitations` | `OrganizationInvitations` | ติดตามคำเชิญงานที่ส่งไปยังบุคลากร | Protected (Organization) |
| `/organization/notifications` | `OrganizationNotifications` | แจ้งเตือนขององค์กร | Protected (Organization) |
| `/organization/settings` | `OrganizationSettings` | โปรไฟล์และการตั้งค่าองค์กร | Protected (Organization) |

## Family Routes (Phase 2 - Stream B)

| Path | Component | Description | Access Level |
|---|---|---|---|
| `/family/dashboard` | `FamilyDashboard` | ภาพรวมบริการดูแลสุขภาพที่บ้านและคำขอรับบริการ | Protected (Family) |
| `/family/requests` | `FamilyRequestsList` | รายการคำขอรับบริการโฮมแคร์ทั้งหมด | Protected (Family) |
| `/family/requests/new` | `FamilyRequestForm` | สร้างคำขอรับบริการโฮมแคร์เริ่มจาก Needs Categories | Protected (Family) |
| `/family/requests/:id` | `FamilyRequestDetail` | รายละเอียดคำขอและรายการผู้ตอบรับ/สมัครให้บริการ | Protected (Family) |
| `/family/requests/:id/edit` | `FamilyRequestForm` | แก้ไขข้อมูลคำขอรับบริการโฮมแคร์ | Protected (Family) |
| `/family/matches` | `FamilyMatches` | ผู้ให้บริการโฮมแคร์ที่เหมาะสม พร้อมป้ายคำเตือนเบื้องต้น | Protected (Family) |
| `/family/invitations` | `FamilyInvitations` | ติดตามคำเชิญผู้ดูแลที่ส่งไปยังบุคลากร | Protected (Family) |
| `/family/notifications` | `FamilyNotifications` | แจ้งเตือนของครอบครัว | Protected (Family) |
| `/family/settings` | `FamilySettings` | โปรไฟล์และการตั้งค่าความเป็นส่วนตัวครอบครัว | Protected (Family) |

## Professional Portal Routes (Phase 2)

| Path | Component | Description | Access Level |
|---|---|---|---|
| `/professional/dashboard` | `ProfessionalDashboard` | ภาพรวมการสมัครงาน คำเชิญ และกิจกรรมบุคลากร | Protected (Professional) |
| `/professional/applications` | `ProfessionalApplications` | ติดตามสถานะงานที่ยื่นสมัคร/ยกเลิกสมัคร (`withdrawn`) | Protected (Professional) |
| `/professional/invitations` | `ProfessionalInvitations` | รับ/ตอบปฏิเสธคำเชิญงานจากองค์กรและครอบครัว | Protected (Professional) |

| `*` | `NotFoundPage` | หน้า 404 สำหรับ Route ที่ไม่มีอยู่จริง | Public |
