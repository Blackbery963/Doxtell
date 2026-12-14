// import React, { useState, useRef, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Mail, KeyRound, ArrowLeft, Send, Sparkles, CheckCircle, ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';
// import { Toaster, toast } from 'sonner';

// // Asset Imports
// import backgroundImage from '../../assets/ForgetPassword.jpg';
// import logo from '../../assets/Logo.jpeg';

// // ─── Step indicator ──────────────────────────────────────────────────────────
// const StepIndicator = ({ current }) => {
//   const steps = ['Email', 'Verify OTP', 'New Password'];
//   return (
//     <div className="flex items-center gap-2 mb-8">
//       {steps.map((label, i) => {
//         const idx = i + 1;
//         const done = idx < current;
//         const active = idx === current;
//         return (
//           <React.Fragment key={idx}>
//             <div className="flex flex-col items-center gap-1">
//               <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
//                 ${done ? 'bg-[#1f7d53] text-white' : active ? 'bg-[#1f7d53]/15 border-2 border-[#1f7d53] text-[#1f7d53]' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-2 border-transparent'}`}>
//                 {done ? <CheckCircle className="w-3.5 h-3.5" /> : idx}
//               </div>
//               <span className={`text-[9px] font-bold uppercase tracking-wider whitespace-nowrap
//                 ${active ? 'text-[#1f7d53]' : done ? 'text-[#1f7d53]/70' : 'text-gray-400'}`}>{label}</span>
//             </div>
//             {i < steps.length - 1 && (
//               <div className={`flex-1 h-0.5 mb-4 rounded-full transition-all duration-500
//                 ${idx < current ? 'bg-[#1f7d53]' : 'bg-gray-200 dark:bg-gray-700'}`} />
//             )}
//           </React.Fragment>
//         );
//       })}
//     </div>
//   );
// };

// // ─── OTP input boxes ─────────────────────────────────────────────────────────
// const OtpInput = ({ otp, setOtp }) => {
//   const refs = useRef([]);

//   const handleChange = (val, idx) => {
//     if (!/^\d?$/.test(val)) return;
//     const next = [...otp];
//     next[idx] = val;
//     setOtp(next);
//     if (val && idx < 5) refs.current[idx + 1]?.focus();
//   };

//   const handleKeyDown = (e, idx) => {
//     if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
//       refs.current[idx - 1]?.focus();
//     }
//   };

//   const handlePaste = (e) => {
//     e.preventDefault();
//     const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
//     const next = [...otp];
//     pasted.split('').forEach((c, i) => { next[i] = c; });
//     setOtp(next);
//     refs.current[Math.min(pasted.length, 5)]?.focus();
//   };

//   return (
//     <div className="flex gap-2 justify-center" onPaste={handlePaste}>
//       {otp.map((digit, idx) => (
//         <input
//           key={idx}
//           ref={el => refs.current[idx] = el}
//           type="text"
//           inputMode="numeric"
//           maxLength={1}
//           value={digit}
//           onChange={e => handleChange(e.target.value, idx)}
//           onKeyDown={e => handleKeyDown(e, idx)}
//           className={`w-11 h-12 text-center text-lg font-bold rounded-xl border-2 outline-none transition-all duration-200
//             bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white
//             ${digit ? 'border-[#1f7d53] bg-[#1f7d53]/5' : 'border-gray-200 dark:border-gray-700 focus:border-[#1f7d53]'}`}
//         />
//       ))}
//     </div>
//   );
// };

// // ─── Password strength bar ────────────────────────────────────────────────────
// const PasswordStrength = ({ password }) => {
//   const checks = [
//     password.length >= 8,
//     /[A-Z]/.test(password),
//     /[0-9]/.test(password),
//     /[^A-Za-z0-9]/.test(password),
//   ];
//   const score = checks.filter(Boolean).length;
//   const label = ['', 'Weak', 'Fair', 'Good', 'Strong'][score];
//   const colors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-[#1f7d53]'];

//   if (!password) return null;

//   return (
//     <div className="mt-2 space-y-1.5">
//       <div className="flex gap-1">
//         {[1, 2, 3, 4].map(i => (
//           <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= score ? colors[score] : 'bg-gray-200 dark:bg-gray-700'}`} />
//         ))}
//       </div>
//       <p className={`text-xs font-bold ${colors[score].replace('bg-', 'text-').replace('bg-[#1f7d53]', 'text-[#1f7d53]')}`}>{label}</p>
//     </div>
//   );
// };

// // ─── Main component ───────────────────────────────────────────────────────────
// const ForgotPassword = () => {
//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState(Array(6).fill(''));
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [resendTimer, setResendTimer] = useState(0);

//   // Resend countdown
//   useEffect(() => {
//     if (resendTimer <= 0) return;
//     const t = setTimeout(() => setResendTimer(r => r - 1), 1000);
//     return () => clearTimeout(t);
//   }, [resendTimer]);

//   // ── Step 1: send OTP
//   const handleEmailSubmit = async (e) => {
//     e.preventDefault();
//     if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
//       toast.error('Please enter a valid email address.');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/forgot-password', { email });
//       await new Promise(r => setTimeout(r, 1500));
//       toast.success('OTP sent to your email!');
//       setResendTimer(60);
//       setStep(2);
//     } catch {
//       toast.error('Could not find an account with that email.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ── Step 2: verify OTP
//   const handleOtpSubmit = async (e) => {
//     e.preventDefault();
//     if (otp.some(d => !d)) {
//       toast.error('Please enter the full 6-digit OTP.');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/verify-otp', { email, otp: otp.join('') });
//       await new Promise(r => setTimeout(r, 1500));
//       toast.success('OTP verified!');
//       setStep(3);
//     } catch {
//       toast.error('Invalid OTP. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleResend = async () => {
//     if (resendTimer > 0) return;
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/forgot-password', { email });
//       await new Promise(r => setTimeout(r, 1000));
//       setOtp(Array(6).fill(''));
//       setResendTimer(60);
//       toast.success('New OTP sent!');
//     } catch {
//       toast.error('Failed to resend OTP.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ── Step 3: reset password
//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     if (password.length < 8) {
//       toast.error('Password must be at least 8 characters.');
//       return;
//     }
//     if (password !== confirmPassword) {
//       toast.error('Passwords do not match.');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/reset-password', { email, otp: otp.join(''), newPassword: password });
//       await new Promise(r => setTimeout(r, 1500));
//       toast.success('Password reset successfully!');
//       setStep(4);
//     } catch {
//       toast.error('Something went wrong. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const slideVariants = {
//     enter: { opacity: 0, x: 30 },
//     center: { opacity: 1, x: 0 },
//     exit: { opacity: 0, x: -30 },
//   };

//   return (
//     <div className="min-h-screen lg:h-screen bg-gray-50 dark:bg-gray-950 font-['Quicksand'] flex flex-col lg:flex-row overflow-x-hidden">
//       <Toaster position="top-center" richColors theme="system" />

//       {/* ── SIDEBAR ── */}
//       <div className="w-full lg:w-1/2 h-[30vh] lg:h-full relative bg-gray-900 shrink-0">
//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-60"
//           style={{ backgroundImage: `url(${backgroundImage})` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40" />
//         <div className="relative z-10 p-6 lg:p-16 flex flex-col justify-center items-center lg:items-start h-full text-white">
//           <div className="flex items-center gap-3 mb-4">
//             <div className="bg-[#1f7d53] p-1 rounded-lg h-10 w-10 flex items-center justify-center overflow-hidden">
//               <img src={logo} alt="Logo" className="rounded-lg" />
//             </div>
//             <span className="text-xl font-bold tracking-wide font-Eagle">Hearthen</span>
//           </div>
//           <h1 className="text-2xl lg:text-5xl font-bold text-center lg:text-left leading-tight">
//             Recover <span className="text-[#1f7d53]">Access</span>
//           </h1>
//         </div>
//       </div>

//       {/* ── CONTENT ── */}
//       <div className="w-full lg:w-1/2 flex flex-col relative z-20 -mt-8 lg:mt-0">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="flex-1 bg-white dark:bg-gray-950 rounded-t-[2.5rem] lg:rounded-none p-8 lg:p-20 flex flex-col justify-center shadow-2xl lg:shadow-none"
//         >
//           <div className="w-full max-w-md mx-auto">

//             {/* Step indicator (steps 1-3 only) */}
//             {step < 4 && <StepIndicator current={step} />}

//             <AnimatePresence mode="wait">

//               {/* ───── STEP 1: Email ───── */}
//               {step === 1 && (
//                 <motion.div key="step-email" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="mb-8 text-center lg:text-left">
//                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
//                       <KeyRound className="w-3.5 h-3.5" /> Security Portal
//                     </div>
//                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
//                       Forgot Password? <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
//                     </h2>
//                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
//                       Enter the email associated with your account and we'll send you a 6-digit OTP.
//                     </p>
//                   </div>

//                   <form onSubmit={handleEmailSubmit} className="space-y-6">
//                     <div className="relative group">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                       </div>
//                       <input
//                         type="email"
//                         value={email}
//                         onChange={e => setEmail(e.target.value)}
//                         placeholder="artist@example.com"
//                         className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-2xl focus:border-[#1f7d53] transition-all outline-none text-gray-900 dark:text-white"
//                       />
//                     </div>

//                     <button
//                       type="submit"
//                       disabled={isLoading}
//                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3"
//                     >
//                       {isLoading
//                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         : <><Send className="w-4 h-4" /> Send OTP</>}
//                     </button>

//                     <Link to="/authentication/login" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#1f7d53] transition-colors font-bold">
//                       <ArrowLeft className="w-4 h-4" /> Back to Login
//                     </Link>
//                   </form>
//                 </motion.div>
//               )}

//               {/* ───── STEP 2: OTP ───── */}
//               {step === 2 && (
//                 <motion.div key="step-otp" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="mb-8 text-center lg:text-left">
//                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
//                       <ShieldCheck className="w-3.5 h-3.5" /> Verify Identity
//                     </div>
//                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Enter OTP</h2>
//                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
//                       We sent a 6-digit code to{' '}
//                       <span className="text-gray-900 dark:text-white font-bold">{email}</span>
//                     </p>
//                   </div>

//                   <form onSubmit={handleOtpSubmit} className="space-y-6">
//                     <OtpInput otp={otp} setOtp={setOtp} />

//                     <button
//                       type="submit"
//                       disabled={isLoading}
//                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3"
//                     >
//                       {isLoading
//                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         : <><ShieldCheck className="w-4 h-4" /> Verify OTP</>}
//                     </button>

//                     <div className="flex items-center justify-between text-sm">
//                       <button
//                         type="button"
//                         onClick={() => setStep(1)}
//                         className="flex items-center gap-1.5 text-gray-500 hover:text-[#1f7d53] transition-colors font-bold"
//                       >
//                         <ArrowLeft className="w-4 h-4" /> Change Email
//                       </button>
//                       <button
//                         type="button"
//                         onClick={handleResend}
//                         disabled={resendTimer > 0 || isLoading}
//                         className={`font-bold transition-colors ${resendTimer > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-[#1f7d53] hover:underline'}`}
//                       >
//                         {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
//                       </button>
//                     </div>
//                   </form>
//                 </motion.div>
//               )}

//               {/* ───── STEP 3: New Password ───── */}
//               {step === 3 && (
//                 <motion.div key="step-password" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="mb-8 text-center lg:text-left">
//                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
//                       <Lock className="w-3.5 h-3.5" /> New Password
//                     </div>
//                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Set New Password</h2>
//                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
//                       Create a strong password with at least 8 characters.
//                     </p>
//                   </div>

//                   <form onSubmit={handlePasswordSubmit} className="space-y-5">
//                     {/* New password */}
//                     <div>
//                       <div className="relative group">
//                         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                           <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                         </div>
//                         <input
//                           type={showPassword ? 'text' : 'password'}
//                           value={password}
//                           onChange={e => setPassword(e.target.value)}
//                           placeholder="New password"
//                           className="w-full pl-12 pr-12 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-2xl focus:border-[#1f7d53] transition-all outline-none text-gray-900 dark:text-white"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => setShowPassword(v => !v)}
//                           className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#1f7d53] transition-colors"
//                         >
//                           {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                         </button>
//                       </div>
//                       <PasswordStrength password={password} />
//                     </div>

//                     {/* Confirm password */}
//                     <div className="relative group">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                       </div>
//                       <input
//                         type={showConfirm ? 'text' : 'password'}
//                         value={confirmPassword}
//                         onChange={e => setConfirmPassword(e.target.value)}
//                         placeholder="Confirm password"
//                         className={`w-full pl-12 pr-12 py-4 bg-gray-50 dark:bg-gray-800 border-2 rounded-2xl transition-all outline-none text-gray-900 dark:text-white
//                           ${confirmPassword && (confirmPassword === password ? 'border-[#1f7d53]' : 'border-red-400')}`}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowConfirm(v => !v)}
//                         className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#1f7d53] transition-colors"
//                       >
//                         {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </button>
//                     </div>

//                     {/* Match hint */}
//                     {confirmPassword && confirmPassword !== password && (
//                       <p className="text-xs text-red-400 font-bold -mt-2">Passwords do not match</p>
//                     )}

//                     <button
//                       type="submit"
//                       disabled={isLoading}
//                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3 mt-2"
//                     >
//                       {isLoading
//                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         : <><CheckCircle className="w-4 h-4" /> Reset Password</>}
//                     </button>
//                   </form>
//                 </motion.div>
//               )}

//               {/* ───── STEP 4: Success ───── */}
//               {step === 4 && (
//                 <motion.div
//                   key="step-success"
//                   initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
//                   className="text-center py-8"
//                 >
//                   <div className="mx-auto w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
//                     <CheckCircle className="w-12 h-12 text-green-500" />
//                   </div>
//                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Password Reset!</h2>
//                   <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
//                     Your password has been updated successfully.<br />You can now log in with your new password.
//                   </p>
//                   <Link
//                     to="/authentication/login"
//                     className="inline-block w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] transition-all text-center"
//                   >
//                     Go to Login
//                   </Link>
//                 </motion.div>
//               )}

//             </AnimatePresence>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;


import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, KeyRound, ArrowLeft, ArrowUpRight, Send,
  CheckCircle, ShieldCheck, Lock, Eye, EyeOff,
} from "lucide-react";
import { Toaster, toast } from "sonner";

import backgroundImage from "../../assets/ForgetPassword.jpg";
import BrandLogo from "../../components/common/BrandLogo";

// ─── Reusable Input Field ─────────────────────────────────────────────────────
const Field = ({ label, icon: Icon, trailing, errorBorder, successBorder, ...props }) => (
  <div>
    {label && (
      <label
        htmlFor={props.id}
        className="block text-xs font-semibold mb-2 text-[#3a3835] dark:text-[#cfc8bc]"
      >
        {label}
      </label>
    )}
    <div className="relative group">
      <Icon
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8c8275] dark:text-[#8e8579] group-focus-within:text-[#1f7d53] dark:group-focus-within:text-[#4eb887] transition-colors"
      />
      <input
        {...props}
        className={`w-full h-12 pl-11 pr-11 rounded-xl bg-[#f5f2ed] dark:bg-[#111312]/80 border text-base sm:text-sm text-[#1c1d1c] dark:text-[#f2efe9] placeholder:text-[#9c9284] dark:placeholder:text-[#666057] focus:outline-none focus:ring-4 focus:ring-[#1f7d53]/12 transition-all disabled:opacity-50 ${
          errorBorder
            ? "border-red-400 dark:border-red-500/70"
            : successBorder
            ? "border-[#1f7d53] dark:border-[#4eb887]"
            : "border-[#dfd8cd] dark:border-[#b5a895]/15 focus:border-[#1f7d53] dark:focus:border-[#4eb887]/70"
        }`}
      />
      {trailing}
    </div>
  </div>
);

// ─── Step Indicator ───────────────────────────────────────────────────────────
const StepIndicator = ({ current }) => {
  const steps = ["Email", "Verify OTP", "New Password"];
  return (
    <div className="flex items-center gap-2 mb-7">
      {steps.map((label, i) => {
        const idx = i + 1;
        const done = idx < current;
        const active = idx === current;
        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  done
                    ? "bg-[#1f7d53] text-white"
                    : active
                    ? "bg-[#1f7d53]/15 border-2 border-[#1f7d53] dark:border-[#4eb887] text-[#1f7d53] dark:text-[#4eb887]"
                    : "bg-[#ede8e0] dark:bg-[#222422] text-[#8c8275] dark:text-[#787167] border border-[#dcd4c8] dark:border-[#b5a895]/10"
                }`}
              >
                {done ? <CheckCircle size={14} /> : idx}
              </div>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${
                  active
                    ? "text-[#1f7d53] dark:text-[#4eb887]"
                    : done
                    ? "text-[#1f7d53]/75 dark:text-[#4eb887]/75"
                    : "text-[#8c8275] dark:text-[#6e675e]"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mb-4 rounded-full transition-all duration-500 ${
                  idx < current
                    ? "bg-[#1f7d53] dark:bg-[#4eb887]"
                    : "bg-[#dfd8cd] dark:bg-[#b5a895]/15"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ─── OTP Input Boxes ──────────────────────────────────────────────────────────
const OtpInput = ({ otp, setOtp }) => {
  const refs = useRef([]);

  const handleChange = (val, idx) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...otp];
    pasted.split("").forEach((c, i) => {
      next[i] = c;
    });
    setOtp(next);
    refs.current[Math.min(pasted.length, 5)]?.focus();
  };

  return (
    <div className="flex gap-1.5 sm:gap-2 justify-between" onPaste={handlePaste}>
      {otp.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => (refs.current[idx] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e.target.value, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          className={`w-10 sm:w-12 h-12 text-center text-base font-bold rounded-xl border outline-none transition-all duration-200 bg-[#f5f2ed] dark:bg-[#111312]/80 text-[#1c1d1c] dark:text-[#f2efe9] ${
            digit
              ? "border-[#1f7d53] dark:border-[#4eb887] bg-[#1f7d53]/8"
              : "border-[#dfd8cd] dark:border-[#b5a895]/15 focus:border-[#1f7d53] dark:focus:border-[#4eb887]/70"
          }`}
        />
      ))}
    </div>
  );
};

// ─── Password Strength Bar ────────────────────────────────────────────────────
const PasswordStrength = ({ password }) => {
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const meta = [
    { label: "", bar: "", text: "" },
    { label: "Weak", bar: "bg-red-400", text: "text-red-400" },
    { label: "Fair", bar: "bg-[#b89f7d]", text: "text-[#9c8260] dark:text-[#cbb698]" },
    { label: "Good", bar: "bg-[#2e9968]", text: "text-[#1f7d53] dark:text-[#4eb887]" },
    { label: "Strong", bar: "bg-[#1f7d53] dark:bg-[#4eb887]", text: "text-[#1f7d53] dark:text-[#4eb887]" },
  ][score];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-1">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= score ? meta.bar : "bg-[#dfd8cd] dark:bg-[#b5a895]/15"
            }`}
          />
        ))}
      </div>
      <p className={`text-[11px] font-bold ${meta.text}`}>{meta.label}</p>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  // ── Step 1: Send OTP
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return toast.error("Please enter a valid email address.");
    }
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/forgot-password', { email });
      await new Promise((r) => setTimeout(r, 1500));
      toast.success("OTP sent to your email!");
      setResendTimer(60);
      setStep(2);
    } catch {
      toast.error("Could not find an account with that email.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── Step 2: Verify OTP
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (otp.some((d) => !d)) {
      return toast.error("Please enter the full 6-digit OTP.");
    }
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/verify-otp', { email, otp: otp.join('') });
      await new Promise((r) => setTimeout(r, 1500));
      toast.success("OTP verified!");
      setStep(3);
    } catch {
      toast.error("Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/forgot-password', { email });
      await new Promise((r) => setTimeout(r, 1000));
      setOtp(Array(6).fill(""));
      setResendTimer(60);
      toast.success("New OTP sent!");
    } catch {
      toast.error("Failed to resend OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── Step 3: Reset Password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) {
      return toast.error("Password must be at least 8 characters.");
    }
    if (password !== confirmPassword) {
      return toast.error("Passwords do not match.");
    }
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/reset-password', { email, otp: otp.join(''), newPassword: password });
      await new Promise((r) => setTimeout(r, 1500));
      toast.success("Password reset successfully!");
      setStep(4);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const slide = {
    enter: { opacity: 0, x: 20 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const confirmMatch = confirmPassword ? confirmPassword === password : undefined;

  const PrimaryButton = ({ children }) => (
    <motion.button
      whileHover={!isLoading ? { y: -2 } : {}}
      whileTap={!isLoading ? { scale: 0.99 } : {}}
      type="submit"
      disabled={isLoading}
      className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-[#1f7d53] hover:bg-[#196844] dark:bg-[#238559] dark:hover:bg-[#2a9967] text-white font-bold text-sm shadow-lg shadow-[#1f7d53]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          Please wait...
        </>
      ) : (
        children
      )}
    </motion.button>
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#f5f2ed] dark:bg-[#121312] text-[#1c1d1c] dark:text-[#f2efe9] font-['Quicksand'] transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />

      {/* Ambient Charcoal, Forest Green & Warm Taupe Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#1f7d53]/12 dark:bg-[#1f7d53]/15 blur-[135px]" />
        <div className="absolute bottom-[-240px] left-[8%] w-[520px] h-[520px] rounded-full bg-[#b5a48e]/25 dark:bg-[#9c8c76]/12 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
        <BrandLogo />
        <Link
          to="/"
          className="text-xs sm:text-sm text-[#6e675e] dark:text-[#9c9387] hover:text-[#1f7d53] dark:hover:text-[#4eb887] flex items-center gap-1.5 transition-colors"
        >
          Back to home <ArrowUpRight size={14} />
        </Link>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-14 px-3 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">
        {/* Desktop Left Showcase */}
        <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <div className="flex items-center gap-2.5 mb-7">
              <span className="w-7 h-px bg-[#1f7d53] dark:bg-[#4eb887]" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#1f7d53] dark:text-[#b8ab96]">
                Security Portal
              </span>
            </div>

            <h1 className="text-5xl xl:text-6xl leading-tight font-semibold font-Playfair">
            Find your way
            <span className="block text-[#1f7d53] dark:text-[#cbbba4]">back to your space.</span>
            </h1>

            <p className="mt-6 max-w-md text-[#635d55] dark:text-[#9e9589] text-base xl:text-lg leading-relaxed">
              Verify your email with a quick one-time code and restore access to your creative studio on Doxtell.
            </p>
          </motion.div>

          {/* Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] xl:h-[340px] flex items-center justify-center my-5"
          >
            <div className="absolute w-64 h-64 bg-[#1f7d53]/20 dark:bg-[#1f7d53]/25 blur-[100px] rounded-full" />

            <div className="relative w-[72%] h-[88%] rounded-[45%] overflow-hidden rotate-[-9deg] border border-[#1f7d53]/30 dark:border-[#b8ab96]/20 shadow-[0_15px_70px_rgba(31,125,83,0.16)]">
              <img
                src={backgroundImage}
                alt="Doxtell account recovery artwork"
                className="w-full h-full object-cover scale-110"
                style={{ filter: "saturate(0.85) contrast(1.05)" }}
              />
              <div className="absolute inset-0 bg-[#1f7d53]/25 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#121614]/55 via-transparent to-[#c7b8a3]/15" />
            </div>

            <div className="absolute top-7 right-[14%] p-3 rounded-2xl bg-[#fcfbf9]/70 dark:bg-[#1c1e1c]/70 backdrop-blur-xl border border-[#dfd8cd] dark:border-[#b5a895]/20 text-[#1f7d53] dark:text-[#4eb887] rotate-12">
              <ShieldCheck size={20} />
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-xs text-[#787066] dark:text-[#7d756b]">
            <span className="w-8 h-px bg-[#9e8e78]" />
            Protected by multi-step verification.
          </div>
        </section>

        {/* Mobile Intro Banner */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:hidden relative overflow-hidden rounded-2xl border border-[#dcd4c8] dark:border-[#b5a895]/15 bg-gradient-to-br from-[#ebe5dc] via-[#f5f2ed] to-[#dfe8e2] dark:from-[#1b1f1c] dark:via-[#161716] dark:to-[#211e1a] px-5 py-6 sm:px-7 sm:py-8"
        >
          <div className="absolute -right-5 -top-8 w-40 h-40 rounded-full bg-[#1f7d53]/20 blur-3xl" />
          <img
            src={backgroundImage}
            alt=""
            className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-20 dark:opacity-25 rotate-[-15deg]"
          />
          <div className="relative z-10 max-w-[78%]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1f7d53] dark:text-[#4eb887] mb-3">
              <ShieldCheck size={13} />
              Security portal
            </div>
            <h1 className="text-3xl sm:text-4xl leading-tight font-semibold font-Playfair">
            Find your way
            <span className="block text-[#1f7d53] dark:text-[#cbbba4]">back to your space.</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#635d55] dark:text-[#9e9589] mt-3 leading-relaxed">
              Verify your email and reset your password in three simple steps.
            </p>
          </div>
        </motion.section>

        {/* Right Form Card */}
        <section className="w-full flex justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[430px] rounded-[22px] sm:rounded-[26px] border border-[#dcd4c8] dark:border-[#b5a895]/15 bg-[#fcfbf9]/90 dark:bg-[#181a18]/80 backdrop-blur-2xl p-5 sm:p-8 lg:p-9 shadow-[0_15px_60px_rgba(28,29,28,0.05)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.45)]"
          >
            {step < 4 && <StepIndicator current={step} />}

            <AnimatePresence mode="wait">
              {/* STEP 1: Email */}
              {step === 1 && (
                <motion.div key="step-email" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1f7d53]/12 border border-[#1f7d53]/25 text-[#1f7d53] dark:text-[#4eb887] mb-5">
                    <KeyRound size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Forgot Password?</h2>
                  <p className="text-xs sm:text-sm text-[#635d55] dark:text-[#9e9589] mt-2 mb-6">
                    Enter the email associated with your account and we&apos;ll send a 6-digit OTP.
                  </p>

                  <form onSubmit={handleEmailSubmit} className="space-y-5">
                    <Field
                      id="forgot-email"
                      label="Email address"
                      icon={Mail}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      disabled={isLoading}
                    />
                    <PrimaryButton>
                      Send OTP <Send size={15} />
                    </PrimaryButton>
                    <Link
                      to="/auth/login"
                      className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#635d55] dark:text-[#9e9589] hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors"
                    >
                      <ArrowLeft size={14} /> Back to login
                    </Link>
                  </form>
                </motion.div>
              )}

              {/* STEP 2: OTP */}
              {step === 2 && (
                <motion.div key="step-otp" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1f7d53]/12 border border-[#1f7d53]/25 text-[#1f7d53] dark:text-[#4eb887] mb-5">
                    <ShieldCheck size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Enter OTP</h2>
                  <p className="text-xs sm:text-sm text-[#635d55] dark:text-[#9e9589] mt-2 mb-6">
                    We sent a 6-digit code to{" "}
                    <span className="font-semibold text-[#1c1d1c] dark:text-[#f2efe9]">{email}</span>
                  </p>

                  <form onSubmit={handleOtpSubmit} className="space-y-5">
                    <OtpInput otp={otp} setOtp={setOtp} />
                    <PrimaryButton>
                      Verify OTP <ShieldCheck size={16} />
                    </PrimaryButton>
                    <div className="flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex items-center gap-1 font-semibold text-[#635d55] dark:text-[#9e9589] hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors"
                      >
                        <ArrowLeft size={14} /> Change email
                      </button>
                      <button
                        type="button"
                        onClick={handleResend}
                        disabled={resendTimer > 0 || isLoading}
                        className={`font-semibold transition-colors ${
                          resendTimer > 0
                            ? "text-[#9c9284] dark:text-[#5c564e] cursor-not-allowed"
                            : "text-[#1f7d53] dark:text-[#4eb887] hover:underline underline-offset-4"
                        }`}
                      >
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 3: New Password */}
              {step === 3 && (
                <motion.div key="step-password" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1f7d53]/12 border border-[#1f7d53]/25 text-[#1f7d53] dark:text-[#4eb887] mb-5">
                    <Lock size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Set New Password</h2>
                  <p className="text-xs sm:text-sm text-[#635d55] dark:text-[#9e9589] mt-2 mb-6">
                    Create a strong password with at least 8 characters.
                  </p>

                  <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    <div>
                      <Field
                        id="new-password"
                        label="New password"
                        icon={Lock}
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create new password"
                        disabled={isLoading}
                        trailing={
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8c8275] hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors"
                          >
                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        }
                      />
                      <PasswordStrength password={password} />
                    </div>

                    <div>
                      <Field
                        id="confirm-password"
                        label="Confirm password"
                        icon={Lock}
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        disabled={isLoading}
                        successBorder={confirmMatch === true}
                        errorBorder={confirmMatch === false}
                        trailing={
                          <button
                            type="button"
                            onClick={() => setShowConfirm((v) => !v)}
                            aria-label={showConfirm ? "Hide password" : "Show password"}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8c8275] hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors"
                          >
                            {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        }
                      />
                      {confirmMatch === false && (
                        <p className="text-[11px] text-red-400 font-semibold mt-1.5">
                          Passwords do not match
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <PrimaryButton>
                        Reset Password <CheckCircle size={16} />
                      </PrimaryButton>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 4: Success */}
              {step === 4 && (
                <motion.div
                  key="step-success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-[#1f7d53]/12 border border-[#1f7d53]/25 flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-[#1f7d53] dark:text-[#4eb887]" />
                  </div>
                  <h2 className="text-2xl font-semibold font-Playfair mb-2">Password Reset!</h2>
                  <p className="text-xs sm:text-sm text-[#635d55] dark:text-[#9e9589] mb-7 leading-relaxed">
                    Your password has been updated successfully. You can now log in with your new password.
                  </p>
                  <Link
                    to="/auth/login"
                    className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-[#1f7d53] hover:bg-[#196844] dark:bg-[#238559] dark:hover:bg-[#2a9967] text-white font-bold text-sm shadow-lg shadow-[#1f7d53]/20 transition-colors"
                  >
                    Go to Login
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-[#dfd8cd] dark:border-[#b5a895]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-[#787066] dark:text-[#7d756b]">
        <span>© {new Date().getFullYear()} Doxtell. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <Link to="/legal" className="hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors">
            Privacy policy
          </Link>
          <Link to="/legal" className="hover:text-[#1f7d53] dark:hover:text-[#4eb887] transition-colors">
            Terms of service
          </Link>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1f7d53] dark:bg-[#4eb887]" />
            English
          </span>
        </div>
      </footer>
    </div>
  );
};

export default ForgotPassword;