/**
 * Medimatch - Firebase Admin Custom Claims Script
 * 
 * IMPORTANT: This script uses Firebase Admin SDK to set custom claims (admin: true, reviewer: true) on target users.
 * Under Option B (Spark Plan / Cloud Functions disabled), this script is intended to be run in a secure server/CLI environment.
 * 
 * PREREQUISITE:
 * Set GOOGLE_APPLICATION_CREDENTIALS environment variable pointing to your Firebase Service Account JSON file.
 * 
 * USAGE:
 * node scripts/set-custom-claims.js <uid> <role: admin|reviewer>
 */

const fs = require('fs');
const path = require('path');

async function main() {
  const args = process.argv.slice(2);
  const uid = args[0];
  const role = args[1];

  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!serviceAccountPath || !fs.existsSync(serviceAccountPath)) {
    console.log('------------------------------------------------------------');
    console.log('STATUS: NOT EXECUTED — NO SERVICE ACCOUNT CREDENTIALS PROVIDED');
    console.log('------------------------------------------------------------');
    console.log('To set Firebase Custom Claims:');
    console.log('1. Download service account JSON from Firebase Console > Project Settings > Service accounts');
    console.log('2. Set environment variable: export GOOGLE_APPLICATION_CREDENTIALS="/path/to/serviceAccountKey.json"');
    console.log('3. Run: node scripts/set-custom-claims.js <target_uid> <admin|reviewer>');
    console.log('------------------------------------------------------------');
    process.exit(0);
  }

  try {
    const admin = require('firebase-admin');
    const serviceAccount = require(path.resolve(serviceAccountPath));

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }

    if (!uid || !['admin', 'reviewer'].includes(role)) {
      console.error('Usage: node scripts/set-custom-claims.js <uid> <admin|reviewer>');
      process.exit(1);
    }

    const claims = role === 'admin' ? { admin: true } : { reviewer: true };
    await admin.auth().setCustomUserClaims(uid, claims);
    console.log(`Successfully assigned custom claim ${JSON.stringify(claims)} to user UID: ${uid}`);
  } catch (error) {
    console.error('Failed to set custom claims:', error.message);
    process.exit(1);
  }
}

main();
