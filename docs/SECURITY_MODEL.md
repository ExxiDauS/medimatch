# Security Model Documentation - Medimatch

## Authentication & Authorization Model

### 1. Firebase Authentication
- **Primary Channel**: Google Sign-In (`signInWithPopup`)
- **Secondary Channel**: Email/Password Authentication & Password Reset
- **Client Configuration**: Configuration loaded strictly via Environment Variables (`import.meta.env`). Secrets are never embedded or exposed in source code.
- **Unconfigured Graceful State**: When Firebase environment variables are absent, the UI presents an unconfigured notice instead of fake successful login credentials.

### 2. Role-Based Access Control (RBAC)
- **Supported Roles**:
  - `professional` (บุคลากรสุขภาพ)
  - `organization` (ผู้ว่าจ้างองค์กร)
  - `family` (บุคคลทั่วไปหรือครอบครัว)
- **Role Assignment**: Managed during registration flow (`/register/*`). Clients cannot elevate permissions or assign `admin`/`reviewer` roles.
- **Protected Routes**: Protected route component (`ProtectedRoute`) ensures unauthenticated traffic is redirected to `/login`, and authenticated users without an assigned role are redirected to `/register`.

### 3. Document Handling & Verification Security (Option B)
- **No Cloud Storage**: Pursuant to Option B (Spark Plan), no files are uploaded to server infrastructure or Firebase Storage.
- **In-Memory Demonstration**: File inputs read metadata (`fileName`, `fileSize`, `fileType`) strictly within browser client memory. No Base64, Blobs, or raw binary payloads are transmitted or stored in database.
- **Verification Terminology**: All verification actions are referred to as **"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"** (Document & Data Verification Check). Terms such as "AI Verification" or "Auto AI Audit" are strictly prohibited.
- **No Police Background Checks**: Criminal background checks are handled via voluntary self-declaration consent checkboxes. The platform does not claim or execute direct connections to police criminal databases.

### 4. Privacy & Demo Safety
- **No Real PII Storage**: All registered demo profiles are marked with the mandatory badge: **"ข้อมูลตัวอย่างสำหรับต้นแบบสาธิต"** (`DEMO_BADGE_TEXT`).
- **Anonymized Display**: Professional names in public views use initialed surnames (e.g. "คุณกิตติพงษ์ ส.") to prevent exposing personal identities.
- **Employer Access Protection**: Employers (Organizations) cannot edit job owner UIDs (`organizationUid`), cannot view raw uploaded file blobs/URLs, cannot view National ID cards, and cannot view bank account details of candidates.
- **Family Privacy Boundary**: Family home care requests use coarse address locations in public views and do not expose sensitive medical records or exact residential addresses.
- **No AI Misrepresentation**: No claims of "AI Diagnosis", "AI Criminal Check", or automated medical prescription. System features use strictly **"ตรวจสอบความถูกต้องของข้อมูลและเอกสาร"** and **"คำแนะนำเบื้องต้นจากข้อมูลที่ระบุ"**.
