/**
 * Medimatch Platform Core Types
 */

export type AccountType = 'professional' | 'organization' | 'family';

export type ProfessionType =
  | 'occupational_therapist'      // นักกิจกรรมบำบัด
  | 'physical_therapist'          // นักกายภาพบำบัด
  | 'speech_therapist'            // นักแก้ไขความผิดปกติของการสื่อความหมาย
  | 'medical_technologist'        // นักเทคนิคการแพทย์
  | 'registered_nurse'            // พยาบาลวิชาชีพ
  | 'practical_nurse';            // ผู้ช่วยพยาบาล

export interface ProfessionInfo {
  id: ProfessionType;
  titleTh: string;
  titleEn: string;
  description: string;
  credentialLabel: string; // เช่น "ใบอนุญาตประกอบวิชาชีพ" หรือ "หลักฐานรับรองวิชาชีพ"
}

export interface Job {
  id: string;
  organizationUid?: string;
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
  staffCount?: number;
  description: string;
  qualifications: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;
  status: 'draft' | 'published' | 'closed' | 'cancelled';
  createdAt?: string;
  updatedAt?: string;
  isSampleData: boolean;
}

export type NeedCategory =
  | 'movement_rehab'      // ฟื้นฟูการเคลื่อนไหว
  | 'daily_activities'    // ฝึกทำกิจวัตรประจำวัน
  | 'speech_swallowing'   // ฝึกการพูดหรือการกลืน
  | 'nursing_care'        // ดูแลทางการพยาบาล
  | 'daily_caregiver'     // ต้องการผู้ช่วยดูแลในชีวิตประจำวัน
  | 'home_lab_specimen'   // เก็บสิ่งส่งตรวจที่บ้าน
  | 'unsure_guidance';    // ยังไม่แน่ใจและต้องการคำแนะนำ

export interface NeedCategoryInfo {
  id: NeedCategory;
  titleTh: string;
  description: string;
  recommendedProfessions: ProfessionType[];
  recommendedProfessionTitles: string[];
  iconName: string;
}

export interface ServiceRequest {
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
  coarseAddress: string;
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

export type ApplicationStatus =
  | 'submitted'   // ยื่นสมัครแล้ว
  | 'reviewing'   // อยู่ระหว่างพิจารณา
  | 'interview'   // นัดพูดคุย/สัมภาษณ์
  | 'accepted'    // ตอบรับเข้าทำงาน/อนุมัติ
  | 'rejected'    // ปฏิเสธ
  | 'withdrawn';  // ยกเลิกการสมัครโดยผู้สมัคร

export interface Application {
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

export type InvitationStatus =
  | 'pending'    // รอการตอบรับ
  | 'accepted'   // ตอบรับคำเชิญแล้ว
  | 'declined'   // ปฏิเสธคำเชิญ
  | 'cancelled'; // ยกเลิกคำเชิญโดยผู้ส่ง

export interface Invitation {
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

export interface NotificationItem {
  id: string;
  uid: string;
  title: string;
  message: string;
  type: 'application' | 'invitation' | 'system' | 'status_change';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface Professional {
  id: string;
  displayName: string; // เช่น "คุณกิตติพงษ์ ส." (ปกป้องความเป็นส่วนตัว)
  profession: ProfessionType;
  professionTitleTh: string;
  yearsOfExperience: number;
  credentialStatus: 'verified' | 'pending'; // ตรวจสอบหลักฐานรับรองวิชาชีพแล้ว
  locationsServed: string[];
  bio: string;
  skills: string[];
  education: string;
  availability: string;
  rating?: number;
  completedJobsCount?: number;
  isSampleData: boolean;
}

export type VerificationStatus =
  | 'not_submitted'      // ยังไม่ได้ยื่นเอกสาร
  | 'pending'            // อยู่ระหว่างการตรวจสอบ
  | 'approved'           // อนุมัติแล้ว (ต้นแบบสาธิต)
  | 'changes_requested'  // ขอให้แก้ไขข้อมูล
  | 'expired';           // เอกสารหมดอายุ

export interface DocumentMetadata {
  id: string;
  userUid: string;
  userDisplayName: string;
  accountType: AccountType;
  documentType: 'id_card' | 'professional_license' | 'facility_license';
  fileName: string;
  fileSize: string;
  fileType: string;
  uploadedAt: string;
  status: VerificationStatus;
  reviewNotes?: string;
  isSampleData: boolean;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actorUid: string;
  actorEmail?: string;
  action: string;
  targetResource: string;
  details: string;
  ipAddress?: string;
  status: 'success' | 'failed' | 'not_implemented';
}

export interface JobReport {
  id: string;
  jobId: string;
  jobTitle: string;
  organizationName: string;
  reporterUid: string;
  reason: string;
  details: string;
  createdAt: string;
  status: 'pending' | 'resolved' | 'dismissed';
  isSampleData: boolean;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  accountType: AccountType | null;
  createdAt: string;
  orgName?: string;
  orgType?: string;
  licenseNo?: string;
  contactPhone?: string;
  province?: string;
  district?: string;
  verificationStatus?: VerificationStatus;
}

export interface FilterOptions {
  searchQuery: string;
  profession: ProfessionType | 'all';
  province: string | 'all';
  jobType?: string | 'all';
}

