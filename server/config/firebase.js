const admin = require('firebase-admin');

let db = null;
let storage = null;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    db = admin.firestore();
    storage = admin.storage();
    console.log('✅ Firebase Admin initialized');
  } catch (error) {
    console.warn('⚠️  Firebase Admin initialization failed:', error.message);
  }
} else if (process.env.FIREBASE_PROJECT_ID) {
  try {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID
    });
    db = admin.firestore();
    storage = admin.storage();
    console.log('✅ Firebase Admin initialized (default credentials)');
  } catch (error) {
    console.warn('⚠️  Firebase Admin initialization failed:', error.message);
  }
} else {
  console.warn('⚠️  Firebase not configured. Project saving will be disabled.');
  console.warn('   Set FIREBASE_SERVICE_ACCOUNT or FIREBASE_PROJECT_ID in .env to enable');
}

module.exports = {
  admin,
  db,
  storage
};




