import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyD2uxeKtignyny3hoBQNHeGwxCuaDb_pSw",
  authDomain: "carebridge-98d02.firebaseapp.com",
  projectId: "carebridge-98d02",
  storageBucket: "carebridge-98d02.firebasestorage.app",
  messagingSenderId: "266711348619",
  appId: "1:266711348619:web:ddc7ce5b6a852f32deab8e",
  measurementId: "G-GP8V4XBB0J"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);
export default app;
