# Data Model Documentation - Medimatch

## Data Structures & Fixtures

### 1. Account Types (`AccountType`)
- `professional`: บุคลากรสุขภาพ
- `organization`: ผู้ว่าจ้างองค์กร
- `family`: บุคคลทั่วไป/ครอบครัว

### 2. Professions Phase 1 (`ProfessionType`)
- `occupational_therapist`: นักกิจกรรมบำบัด
- `physical_therapist`: นักกายภาพบำบัด
- `speech_therapist`: นักแก้ไขความผิดปกติของการสื่อความหมาย
- `medical_technologist`: นักเทคนิคการแพทย์
- `registered_nurse`: พยาบาลวิชาชีพ
- `practical_nurse`: ผู้ช่วยพยาบาล

### 3. Job Entity (`Job`)
```typescript
interface Job {
  id: string;
  organizationUid: string;
  title: string;
  profession: ProfessionType;
  professionTitleTh: string;
  organizationName: string;
  organizationType: 'hospital' | 'clinic' | 'care_center' | 'agency' | 'organization';
  location: {
    province: string;
    district: string;
  };
  jobType: 'full_time' | 'part_time' | 'shift' | 'homecare';
  scheduleDate?: string;
  startTime?: string;
  endTime?: string;
  compensation: {
    rate: string;
    period: 'ต่อวัน' | 'ต่อชั่วโมง' | 'ต่อเวร' | 'ต่อเดือน';
  };
  staffCount: number;
  description: string;
  qualifications: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;
  status: 'draft' | 'published' | 'closed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  isSampleData: boolean;
}
```

### 4. Service Request Entity (`ServiceRequest` - Family Stream)
```typescript
type NeedCategory =
  | 'movement_rehab'      // ฟื้นฟูการเคลื่อนไหว
  | 'daily_activities'    // ฝึกทำกิจวัตรประจำวัน
  | 'speech_swallowing'   // ฝึกการพูดหรือการกลืน
  | 'nursing_care'        // ดูแลทางการพยาบาล
  | 'daily_caregiver'     // ต้องการผู้ช่วยดูแลในชีวิตประจำวัน
  | 'home_lab_specimen'   // เก็บสิ่งส่งตรวจที่บ้าน
  | 'unsure_guidance';    // ยังไม่แน่ใจและต้องการคำแนะนำ

interface ServiceRequest {
  id: string;
  familyUid: string;
  primaryNeedCategory: NeedCategory;
  needCategoryLabelTh: string;
  title: string;
  recipientAgeRange?: string;
  recipientGender?: string;
  careNeedsDescription: string;
  province: string;
  district: string;
  coarseAddress: string; // ที่อยู่แบบกว้างๆ เพื่อความเป็นส่วนตัว
  requestedDate: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night' | 'full_day' | 'flexible';
  frequency: 'once' | '2_3_days_per_week' | 'daily' | 'monthly';
  estimatedBudget?: string;
  primaryContactName: string;
  primaryContactPhone: string;
  status: 'draft' | 'published' | 'closed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  isSampleData: boolean;
}
```

### 5. Application Entity (`Application`)
```typescript
type ApplicationStatus =
  | 'submitted'   // ยื่นสมัครแล้ว
  | 'reviewing'   // อยู่ระหว่างพิจารณา
  | 'interview'   // นัดพูดคุย/สัมภาษณ์
  | 'accepted'    // ตอบรับเข้าทำงาน/อนุมัติ
  | 'rejected'    // ปฏิเสธ
  | 'withdrawn';  // ยกเลิกการสมัครโดยผู้สมัคร

interface Application {
  id: string;
  targetType: 'job' | 'service_request';
  jobId?: string;
  serviceRequestId?: string;
  organizationUid?: string;
  familyUid?: string;
  applicantUid: string;
  applicantName: string; // เช่น คุณกิตติพงษ์ ส.
  profession: ProfessionType;
  professionTitleTh: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
  coverNote?: string;
  isSampleData: boolean;
}
```

### 6. Invitation Entity (`Invitation`)
```typescript
type InvitationStatus =
  | 'pending'    // รอการตอบรับ
  | 'accepted'   // ตอบรับคำเชิญแล้ว
  | 'declined'   // ปฏิเสธคำเชิญ
  | 'cancelled'; // ยกเลิกคำเชิญโดยผู้ส่ง

interface Invitation {
  id: string;
  senderType: 'organization' | 'family';
  senderUid: string;
  senderName: string;
  recipientUid: string;
  recipientName: string;
  targetType: 'job' | 'service_request';
  jobId?: string;
  serviceRequestId?: string;
  title: string;
  status: InvitationStatus;
  sentAt: string;
  updatedAt: string;
  message?: string;
  isSampleData: boolean;
}
```

### 7. Notification Entity (`Notification`)
```typescript
interface NotificationItem {
  id: string;
  uid: string;
  title: string;
  message: string;
  type: 'application' | 'invitation' | 'system' | 'status_change';
  read: boolean;
  createdAt: string;
  link?: string;
}
```

### 4. Professional Entity (`Professional`)
```typescript
interface Professional {
  id: string;
  displayName: string;
  profession: ProfessionType;
  professionTitleTh: string;
  yearsOfExperience: number;
  credentialStatus: 'verified' | 'pending';
  locationsServed: string[];
  bio: string;
  skills: string[];
  education: string;
  availability: string;
  rating?: number;
  completedJobsCount?: number;
  isSampleData: boolean;
}
```

### 5. Simulated In-Memory Document Entity (`SimFileDoc`)
*ข้อกำหนด Option B: จัดเก็บในหน่วยความจำเบราว์เซอร์เท่านั้น ไม่มีการส่งหรือเก็บไฟล์จริงย้อนหลัง (No Firebase Storage / No PII Storage)*
```typescript
interface SimFileDoc {
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  fileType: string;
  status: 'pending_verification' | 'verified';
  previewTag: string;
}
```

### 6. Registration Data Structures (`RegistrationContext`)
```typescript
interface ProfessionalRegData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  profession: ProfessionType;
  licenseNumber: string;
  experienceYears: number;
  primaryProvince: string;
  districtsServed: string;
  bio: string;
  skills: string;
  education: string;
  idCardDoc: SimFileDoc | null;
  licenseDoc: SimFileDoc | null;
  backgroundCheckConsent: boolean;
  noDisciplinaryConsent: boolean;
  dataDemoConsent: boolean;
}

interface OrganizationRegData {
  contactName: string;
  contactPhone: string;
  email: string;
  password: string;
  orgName: string;
  orgType: 'hospital' | 'clinic' | 'care_center' | 'agency';
  licenseNo: string;
  address: string;
  province: string;
  district: string;
  bedCapacity: string;
  staffingNeeds: string;
  website: string;
}

interface FamilyRegData {
  contactName: string;
  phone: string;
  email: string;
  password: string;
  relationship: string;
  recipientName: string;
  recipientAge: string;
  province: string;
  district: string;
  careType: string;
  careNeedsDescription: string;
  preferredSchedule: string;
  specialRequirements: string;
}
```
