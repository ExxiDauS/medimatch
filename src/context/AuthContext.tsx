import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../lib/firebase';
import { AccountType, UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: User | null;
  role: AccountType | null;
  isAdmin: boolean;
  isReviewer: boolean;
  loading: boolean;
  isConfigured: boolean;
  error: string | null;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (email: string, pass: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  setRole: (newRole: AccountType) => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isReviewer, setIsReviewer] = useState<boolean>(false);
  const [role, setRoleState] = useState<AccountType | null>(() => {
    return (localStorage.getItem('medimatch_user_role') as AccountType) || null;
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setFirebaseUser(currentUser);
      if (currentUser) {
        try {
          const idTokenResult = await currentUser.getIdTokenResult();
          setIsAdmin(idTokenResult.claims.admin === true);
          setIsReviewer(idTokenResult.claims.reviewer === true);
        } catch (e) {
          console.warn('Could not read ID token custom claims:', e);
          setIsAdmin(false);
          setIsReviewer(false);
        }

        setUser({
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
          accountType: role,
          createdAt: new Date().toISOString(),
        });
      } else {
        setUser(null);
        setIsAdmin(false);
        setIsReviewer(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [role]);

  const setRole = (newRole: AccountType) => {
    setRoleState(newRole);
    localStorage.setItem('medimatch_user_role', newRole);
    if (user) {
      setUser({ ...user, accountType: newRole });
    }
  };

  const loginWithGoogle = async () => {
    setError(null);
    if (!isFirebaseConfigured || !auth) {
      setError('ระบบ Firebase Authentication ยังไม่ได้ถูกตั้งค่าในสภาพแวดล้อมระบบ');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      setError(err.message || 'การเข้าสู่ระบบด้วย Google ไม่สำเร็จ');
      throw err;
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    setError(null);
    if (!isFirebaseConfigured || !auth) {
      setError('ระบบ Firebase Authentication ยังไม่ได้ถูกตั้งค่าในสภาพแวดล้อมระบบ');
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err: any) {
      console.error('Email Login Error:', err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found') {
        setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
      } else {
        setError(err.message || 'ไม่สามารถเข้าสู่ระบบด้วยอีเมลได้');
      }
      throw err;
    }
  };

  const registerWithEmail = async (email: string, pass: string) => {
    setError(null);
    if (!isFirebaseConfigured || !auth) {
      setError('ระบบ Firebase Authentication ยังไม่ได้ถูกตั้งค่าในสภาพแวดล้อมระบบ');
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
    } catch (err: any) {
      console.error('Email Register Error:', err);
      if (err.code === 'auth/email-already-in-use') {
        setError('อีเมลนี้ถูกใช้งานแล้วในระบบ');
      } else {
        setError(err.message || 'การลงทะเบียนด้วยอีเมลไม่สำเร็จ');
      }
      throw err;
    }
  };

  const sendPasswordReset = async (email: string) => {
    setError(null);
    if (!isFirebaseConfigured || !auth) {
      setError('ระบบ Firebase Authentication ยังไม่ได้ถูกตั้งค่าในสภาพแวดล้อมระบบ');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      console.error('Password Reset Error:', err);
      setError(err.message || 'ไม่สามารถส่งลิงก์รีเซ็ตรหัสผ่านได้');
      throw err;
    }
  };

  const logout = async () => {
    setError(null);
    if (auth) {
      await signOut(auth);
    }
    setUser(null);
    setFirebaseUser(null);
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        role,
        isAdmin,
        isReviewer,
        loading,
        isConfigured: isFirebaseConfigured,
        error,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        sendPasswordReset,
        logout,
        setRole,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
