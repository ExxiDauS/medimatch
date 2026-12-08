# Security Specification & Security Rules Test Suite - Medimatch

## Overview
This document specifies the data invariants, security boundaries, and rule test cases for Medimatch under Option B.

## 8 Pillars Security Invariants
1. **Master Gate**: Access to child sub-resources (e.g. applications) requires ownership of parent job or candidate identity.
2. **Anti-Update-Gap**: Validation helpers verify fields on write; client cannot append shadow fields or tamper with user UID.
3. **ID Poisoning Guard**: Document ID parameters are validated to prevent resource exhaustion attacks.
4. **Tiered Identity**: Only explicit Custom Claim (`admin: true`) can execute privileged admin actions.
5. **PII Isolation**: Private profiles (ID card numbers, contact details) are segregated in private profile collections (`professionalPrivateProfiles`, `organizationPrivateProfiles`, `familyPrivateProfiles`).
6. **Reviewer Boundary**: Reviewers (`reviewer: true`) are restricted to aggregate statistics (`systemConfig`), public profiles, and metadata status counts. Reviewers CANNOT view ID cards, private profiles, personal contact details, or exact home addresses.
7. **Audit Log Lockout**: Client SDKs cannot write, update, or delete `auditLogs`. (Status under Option B: NOT IMPLEMENTED — REQUIRES TRUSTED BACKEND).
8. **Secure List Queries**: List queries on `jobs` and `serviceRequests` are constrained to `status == 'published'` or owner UIDs.

## Dirty Dozen Security Test Payloads
1. **Payload 01 (Role Spoofing)**: Regular user attempts to change `accountType` in `users` collection to `admin`. -> `PERMISSION_DENIED`
2. **Payload 02 (Draft Job Leak)**: Unauthenticated client queries `jobs` with `status == 'draft'`. -> `PERMISSION_DENIED`
3. **Payload 03 (Application Identity Spoofing)**: Professional user A submits application with `applicantUid: 'userB'`. -> `PERMISSION_DENIED`
4. **Payload 04 (Cross-Organization Application Read)**: Organization A queries applications for Organization B's job posting. -> `PERMISSION_DENIED`
5. **Payload 05 (Private Profile Leak)**: Public user queries `professionalPrivateProfiles/{userId}`. -> `PERMISSION_DENIED`
6. **Payload 06 (Reviewer PII Access)**: Reviewer user (`reviewer: true`) attempts to read `professionalPrivateProfiles/{userId}`. -> `PERMISSION_DENIED`
7. **Payload 07 (Client Audit Log Write)**: Authenticated user attempts to write to `auditLogs/log123`. -> `PERMISSION_DENIED`
8. **Payload 08 (Unapproved Profile Public Read)**: Public user queries `professionalPublicProfiles/{userId}` where `verificationStatus == 'pending'`. -> `PERMISSION_DENIED`
9. **Payload 09 (Notification Scraping)**: User A attempts to read notifications where `recipientUid == 'userB'`. -> `PERMISSION_DENIED`
10. **Payload 10 (Storage Upload)**: Client attempts to upload file to Firebase Storage bucket. -> `PERMISSION_DENIED`
11. **Payload 11 (Job Status Overwrite)**: Non-admin user attempts to set `status: 'suspended'` on another organization's job. -> `PERMISSION_DENIED`
12. **Payload 12 (Admin Claim Self-Assignment)**: Client attempts to write `admin: true` to its auth token via client SDK. -> `PERMISSION_DENIED`

## Security Rules Test Execution Status
- Test Suite Script: `scripts/test-rules.ts`
- Status: **NOT EXECUTED**
- Reason: Firebase Local Emulator Suite is not initialized in the build environment. Manual/emulator execution required with credentials.
