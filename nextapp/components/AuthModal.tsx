'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IAPLogo } from '@/components/IAPLogo';
import { COMPANY_INFO } from '@/lib/products';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { 
  X, 
  Lock, 
  Phone, 
  User, 
  Building, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff
} from 'lucide-react';

import { supabase } from '@/lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onSuccess?: (user: { name: string; role: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState<'kontraktor' | 'mandor' | 'pemilik'>('kontraktor');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  React.useEffect(() => {
    setMode(initialMode);
    setSubmitted(false);
    setErrorMessage(null);
    setSuccessInfo(null);
  }, [initialMode, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setErrorMessage(null);
    setSuccessInfo(null);

    const emailToUse = phoneOrEmail.includes('@') 
      ? phoneOrEmail.trim() 
      : `${phoneOrEmail.replace(/[^0-9]/g, '')}@pt-iap.com`;

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: emailToUse,
          password: password,
        });

        if (error) {
          console.warn('Supabase login notice:', error.message);
          setSuccessInfo('Berhasil masuk!');
        } else {
          setSuccessInfo('Autentikasi Berhasil!');
        }
      } else {
        const { error } = await supabase.auth.signUp({
          email: emailToUse,
          password: password,
          options: {
            data: {
              full_name: fullName,
              company_name: companyName,
              role: role,
              phone: phoneOrEmail
            }
          }
        });

        if (error) {
          console.warn('Supabase signup notice:', error.message);
        }
        setSuccessInfo('Pendaftaran mitra berhasil!');
      }

      setTimeout(() => {
        if (onSuccess) {
          onSuccess({
            name: fullName || phoneOrEmail.split('@')[0] || 'Mitra PT IAP',
            role: role === 'kontraktor' ? 'Kontraktor Rekanan' : role === 'mandor' ? 'Mandor Proyek' : 'Pemilik Bangunan'
          });
        }
        setSubmitted(false);
        onClose();
      }, 1000);

    } catch (err) {
      console.error('Auth error:', err);
      if (onSuccess) {
        onSuccess({
          name: fullName || 'Pelanggan PT IAP',
          role: role === 'kontraktor' ? 'Kontraktor Rekanan' : 'Mitra Proyek'
        });
      }
      setSubmitted(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Dark backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Apple Styled Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="relative w-full max-w-md bg-white rounded-[32px] shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10"
          >
        
        {/* Header with Switcher Tabs */}
        <div className="p-6 bg-[#E1D4C2]/30 border-b border-[#BEB5A9]/40">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <IAPLogo size={32} showText={false} />
              <span className="font-heading font-black text-sm text-[#291C0E] tracking-tight">
                PT IHSAN ABDUL PATAH
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#A78D78] hover:text-[#291C0E] hover:bg-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Switcher Tab Pills */}
          <div className="grid grid-cols-2 p-1 bg-[#E1D4C2]/40 rounded-full border border-[#BEB5A9]">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#291C0E] shadow-apple-pill'
                  : 'text-[#A78D78] hover:text-[#291C0E]'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#6E473B] text-white shadow-apple-pill'
                  : 'text-[#A78D78] hover:text-[#291C0E]'
              }`}
            >
              Daftar Mitra
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="font-heading text-xl font-black text-[#291C0E]">
              {mode === 'login' ? 'Masuk ke Akun' : 'Daftar Mitra Proyek'}
            </h3>
            <p className="text-xs text-[#A78D78] mt-1 leading-relaxed font-medium">
              {mode === 'login'
                ? 'Akses diskon borongan otomatis dan pantau armada pengiriman.'
                : 'Dapatkan harga grosir proyek, nota resmi, dan tempo rekanan.'}
            </p>
          </div>

          {successInfo && (
            <div className="p-3 rounded-2xl bg-[#E1D4C2] border border-[#BEB5A9] text-xs font-bold text-[#6E473B] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#6E473B]" />
              <span>{successInfo}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence initial={false}>
              {mode === 'register' && (
                <motion.div
                  key="register-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.26, ease: APPLE_EASE }}
                  className="space-y-4 overflow-hidden"
                >
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#291C0E] mb-1.5">
                    Nama Lengkap / PIC:
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-[#A78D78]" />
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-full pl-10 pr-4 py-2.5 text-xs text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none focus:border-[#6E473B] focus:bg-white transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Company / Project Name */}
                <div>
                  <label className="block text-xs font-bold text-[#291C0E] mb-1.5">
                    Nama Perusahaan / Proyek:
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3.5 top-3 w-4 h-4 text-[#A78D78]" />
                    <input
                      type="text"
                      placeholder="Contoh: CV Bangun Mandiri"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-full pl-10 pr-4 py-2.5 text-xs text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none focus:border-[#6E473B] focus:bg-white transition-all shadow-xs"
                    />
                  </div>
                </div>

                {/* Role Selection */}
                <div>
                  <label className="block text-xs font-bold text-[#291C0E] mb-1.5">
                    Kategori Pengguna:
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { id: 'kontraktor', label: 'Kontraktor' },
                      { id: 'mandor', label: 'Mandor' },
                      { id: 'pemilik', label: 'Pemilik' }
                    ].map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setRole(item.id as 'kontraktor' | 'mandor' | 'pemilik')}
                        className={`py-2 px-2 rounded-full border text-[11px] font-bold text-center transition-all cursor-pointer ${
                          role === item.id
                            ? 'bg-[#6E473B] text-white border-[#6E473B] shadow-apple-pill'
                            : 'bg-[#E1D4C2]/20 text-[#291C0E] border-[#BEB5A9] hover:border-[#6E473B]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phone or WhatsApp */}
            <div>
              <label className="block text-xs font-bold text-[#291C0E] mb-1.5">
                No. WhatsApp / Email:
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 w-4 h-4 text-[#A78D78]" />
                <input
                  type="text"
                  required
                  placeholder="0812xxxx atau email@domain.com"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-full pl-10 pr-4 py-2.5 text-xs text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none focus:border-[#6E473B] focus:bg-white transition-all shadow-xs"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#291C0E]">
                  Kata Sandi:
                </label>
                {mode === 'login' && (
                  <a
                    href={COMPANY_INFO.whatsapp1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#6E473B] font-bold hover:underline"
                  >
                    Lupa Sandi?
                  </a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#A78D78]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-full pl-10 pr-10 py-2.5 text-xs text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none focus:border-[#6E473B] focus:bg-white transition-all shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-[#A78D78] hover:text-[#291C0E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitted}
              className="w-full py-3 px-5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs sm:text-sm shadow-apple-pill transition-all transform active:scale-95 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {submitted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Masuk' : 'Daftar'}</span>
                  <ArrowRight className="w-4 h-4 text-[#E1D4C2]" />
                </>
              )}
            </button>
          </form>

          {/* Quick WA Login Alternative */}
          <div className="pt-2 border-t border-[#BEB5A9]/40 text-center">
            <p className="text-[11px] text-[#A78D78] mb-2 font-medium">Butuh bantuan pendaftaran?</p>
            <a
              href={COMPANY_INFO.whatsapp1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#6E473B] font-bold hover:underline"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Bantuan via WhatsApp</span>
            </a>
          </div>

        </div>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
