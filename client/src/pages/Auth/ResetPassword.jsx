// // import React, { useState, useRef, useEffect } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import {
// //   Mail, Lock, ArrowLeft, KeyRound, Eye, EyeOff,
// //   Send, Sparkles, ShieldCheck, CheckCircle, ArrowRight
// // } from 'lucide-react';
// // import { Toaster, toast } from 'sonner';

// // // Asset Imports
// // import backgroundImage from '../../assets/ResetPassword.jpg';
// // import logo from '../../assets/Logo.jpeg';

// // // ─── Step indicator ───────────────────────────────────────────────────────────
// // const StepIndicator = ({ current }) => {
// //   const steps = ['Email', 'Verify OTP', 'Old Password', 'New Password'];
// //   return (
// //     <div className="flex items-center gap-1.5 mb-8">
// //       {steps.map((label, i) => {
// //         const idx = i + 1;
// //         const done = idx < current;
// //         const active = idx === current;
// //         return (
// //           <React.Fragment key={idx}>
// //             <div className="flex flex-col items-center gap-1">
// //               <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
// //                 ${done ? 'bg-[#1f7d53] text-white' : active ? 'bg-[#1f7d53]/15 border-2 border-[#1f7d53] text-[#1f7d53]' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-2 border-transparent'}`}>
// //                 {done ? <CheckCircle className="w-3.5 h-3.5" /> : idx}
// //               </div>
// //               <span className={`text-[8px] font-bold uppercase tracking-wider whitespace-nowrap
// //                 ${active ? 'text-[#1f7d53]' : done ? 'text-[#1f7d53]/70' : 'text-gray-400'}`}>{label}</span>
// //             </div>
// //             {i < steps.length - 1 && (
// //               <div className={`flex-1 h-0.5 mb-4 rounded-full transition-all duration-500
// //                 ${idx < current ? 'bg-[#1f7d53]' : 'bg-gray-200 dark:bg-gray-700'}`} />
// //             )}
// //           </React.Fragment>
// //         );
// //       })}
// //     </div>
// //   );
// // };

// // // ─── OTP input boxes ──────────────────────────────────────────────────────────
// // const OtpInput = ({ otp, setOtp }) => {
// //   const refs = useRef([]);

// //   const handleChange = (val, idx) => {
// //     if (!/^\d?$/.test(val)) return;
// //     const next = [...otp];
// //     next[idx] = val;
// //     setOtp(next);
// //     if (val && idx < 5) refs.current[idx + 1]?.focus();
// //   };

// //   const handleKeyDown = (e, idx) => {
// //     if (e.key === 'Backspace' && !otp[idx] && idx > 0) refs.current[idx - 1]?.focus();
// //   };

// //   const handlePaste = (e) => {
// //     e.preventDefault();
// //     const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
// //     const next = [...otp];
// //     pasted.split('').forEach((c, i) => { next[i] = c; });
// //     setOtp(next);
// //     refs.current[Math.min(pasted.length, 5)]?.focus();
// //   };

// //   return (
// //     <div className="flex gap-2 justify-center" onPaste={handlePaste}>
// //       {otp.map((digit, idx) => (
// //         <input
// //           key={idx}
// //           ref={el => refs.current[idx] = el}
// //           type="text"
// //           inputMode="numeric"
// //           maxLength={1}
// //           value={digit}
// //           onChange={e => handleChange(e.target.value, idx)}
// //           onKeyDown={e => handleKeyDown(e, idx)}
// //           className={`w-11 h-12 text-center text-lg font-bold rounded-xl border-2 outline-none transition-all duration-200
// //             bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white
// //             ${digit ? 'border-[#1f7d53] bg-[#1f7d53]/5' : 'border-gray-200 dark:border-gray-700 focus:border-[#1f7d53]'}`}
// //         />
// //       ))}
// //     </div>
// //   );
// // };

// // // ─── Password strength bar ────────────────────────────────────────────────────
// // const PasswordStrength = ({ password }) => {
// //   const checks = [
// //     password.length >= 8,
// //     /[A-Z]/.test(password),
// //     /[0-9]/.test(password),
// //     /[^A-Za-z0-9]/.test(password),
// //   ];
// //   const score = checks.filter(Boolean).length;
// //   const label = ['', 'Weak', 'Fair', 'Good', 'Strong'][score];
// //   const colorClass = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-[#1f7d53]'][score];
// //   const textColor = ['', 'text-red-400', 'text-yellow-500', 'text-blue-500', 'text-[#1f7d53]'][score];

// //   if (!password) return null;
// //   return (
// //     <div className="mt-2 space-y-1.5">
// //       <div className="flex gap-1">
// //         {[1, 2, 3, 4].map(i => (
// //           <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= score ? colorClass : 'bg-gray-200 dark:bg-gray-700'}`} />
// //         ))}
// //       </div>
// //       <p className={`text-xs font-bold ${textColor}`}>{label}</p>
// //     </div>
// //   );
// // };

// // // ─── Password field ───────────────────────────────────────────────────────────
// // const PasswordField = ({ value, onChange, placeholder, show, onToggle, match }) => (
// //   <div className="relative group">
// //     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
// //       <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
// //     </div>
// //     <input
// //       type={show ? 'text' : 'password'}
// //       value={value}
// //       onChange={onChange}
// //       placeholder={placeholder}
// //       className={`w-full pl-12 pr-12 py-4 bg-gray-50 dark:bg-gray-800 border-2 rounded-2xl transition-all outline-none text-gray-900 dark:text-white
// //         ${match === true ? 'border-[#1f7d53]' : match === false ? 'border-red-400' : 'border-transparent focus:border-[#1f7d53]'}`}
// //     />
// //     <button
// //       type="button"
// //       onClick={onToggle}
// //       className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#1f7d53] transition-colors"
// //     >
// //       {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
// //     </button>
// //   </div>
// // );

// // // ─── Main component ───────────────────────────────────────────────────────────
// // const ResetPassword = () => {
// //   const navigate = useNavigate();

// //   const [step, setStep] = useState(1); // 1=email, 2=otp, 3=old-password, 4=new-password, 5=success
// //   const [email, setEmail] = useState('');
// //   const [otp, setOtp] = useState(Array(6).fill(''));
// //   const [oldPassword, setOldPassword] = useState('');
// //   const [newPassword, setNewPassword] = useState('');
// //   const [confirmPassword, setConfirmPassword] = useState('');
// //   const [showOld, setShowOld] = useState(false);
// //   const [showNew, setShowNew] = useState(false);
// //   const [showConfirm, setShowConfirm] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [resendTimer, setResendTimer] = useState(0);

// //   useEffect(() => {
// //     if (resendTimer <= 0) return;
// //     const t = setTimeout(() => setResendTimer(r => r - 1), 1000);
// //     return () => clearTimeout(t);
// //   }, [resendTimer]);

// //   // ── Step 1: send OTP
// //   const handleEmailSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
// //       toast.error('Please enter a valid email address.');
// //       return;
// //     }
// //     setIsLoading(true);
// //     try {
// //       // TODO: await API.post('/auth/send-otp', { email });
// //       await new Promise(r => setTimeout(r, 1500));
// //       toast.success('OTP sent to your email!');
// //       setResendTimer(60);
// //       setStep(2);
// //     } catch {
// //       toast.error('Could not find an account with that email.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // ── Step 2: verify OTP
// //   const handleOtpSubmit = async (e) => {
// //     e.preventDefault();
// //     if (otp.some(d => !d)) {
// //       toast.error('Please enter the full 6-digit OTP.');
// //       return;
// //     }
// //     setIsLoading(true);
// //     try {
// //       // TODO: await API.post('/auth/verify-otp', { email, otp: otp.join('') });
// //       await new Promise(r => setTimeout(r, 1500));
// //       toast.success('OTP verified!');
// //       setStep(3);
// //     } catch {
// //       toast.error('Invalid OTP. Please try again.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleResend = async () => {
// //     if (resendTimer > 0) return;
// //     setIsLoading(true);
// //     try {
// //       // TODO: await API.post('/auth/send-otp', { email });
// //       await new Promise(r => setTimeout(r, 1000));
// //       setOtp(Array(6).fill(''));
// //       setResendTimer(60);
// //       toast.success('New OTP sent!');
// //     } catch {
// //       toast.error('Failed to resend OTP.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // ── Step 3: verify old password
// //   const handleOldPasswordSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!oldPassword) {
// //       toast.error('Please enter your current password.');
// //       return;
// //     }
// //     setIsLoading(true);
// //     try {
// //       // TODO: await API.post('/auth/verify-password', { email, oldPassword });
// //       await new Promise(r => setTimeout(r, 1500));
// //       toast.success('Identity confirmed!');
// //       setStep(4);
// //     } catch {
// //       toast.error('Incorrect password. Please try again.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // ── Step 4: set new password
// //   const handleNewPasswordSubmit = async (e) => {
// //     e.preventDefault();
// //     if (newPassword.length < 8) {
// //       toast.error('Password must be at least 8 characters.');
// //       return;
// //     }
// //     if (newPassword !== confirmPassword) {
// //       toast.error('Passwords do not match.');
// //       return;
// //     }
// //     if (newPassword === oldPassword) {
// //       toast.error('New password must differ from the old one.');
// //       return;
// //     }
// //     setIsLoading(true);
// //     try {
// //       // TODO: await API.post('/auth/reset-password', { email, otp: otp.join(''), oldPassword, newPassword });
// //       await new Promise(r => setTimeout(r, 1500));
// //       setStep(5);
// //       setTimeout(() => navigate('/auth/login'), 4000);
// //     } catch {
// //       toast.error('Something went wrong. Please try again.');
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const slideVariants = {
// //     enter: { opacity: 0, x: 30 },
// //     center: { opacity: 1, x: 0 },
// //     exit: { opacity: 0, x: -30 },
// //   };

// //   const confirmMatch = confirmPassword
// //     ? confirmPassword === newPassword
// //     : undefined;

// //   return (
// //     <div className="min-h-screen lg:h-screen bg-gray-50 dark:bg-gray-950 font-['Quicksand'] flex flex-col lg:flex-row overflow-x-hidden">
// //       <Toaster position="top-center" richColors theme="system" />

// //       {/* ── SIDEBAR ── */}
// //       <div className="w-full lg:w-1/2 h-[35vh] lg:h-full relative bg-gray-900 shrink-0">
// //         <div
// //           className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] hover:scale-105"
// //           style={{ backgroundImage: `url(${backgroundImage})` }}
// //         />
// //         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40" />
// //         <div className="relative z-10 p-6 lg:p-16 flex flex-col justify-center items-center lg:items-start h-full text-white">
// //           <div className="flex items-center gap-3 mb-4">
// //             <div className="bg-[#1f7d53] p-1 rounded-lg h-10 w-10 flex items-center justify-center overflow-hidden">
// //               <img src={logo} alt="Logo" className="rounded-lg" />
// //             </div>
// //             <span className="text-xl font-bold tracking-wide font-Eagle">Hearthen</span>
// //           </div>
// //           <h1 className="text-2xl lg:text-5xl font-bold text-center lg:text-left leading-tight">
// //             Account <span className="text-[#1f7d53]">Recovery</span>
// //           </h1>
// //         </div>
// //       </div>

// //       {/* ── CONTENT ── */}
// //       <div className="w-full lg:w-1/2 flex flex-col relative z-20 -mt-10 lg:mt-0">
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="flex-1 bg-white dark:bg-gray-950 rounded-t-[2.5rem] lg:rounded-none p-8 lg:p-20 flex flex-col justify-center shadow-2xl lg:shadow-none"
// //         >
// //           <div className="w-full max-w-md mx-auto">

// //             {step < 5 && <StepIndicator current={step} />}

// //             <AnimatePresence mode="wait">

// //               {/* ───── STEP 1: Email ───── */}
// //               {step === 1 && (
// //                 <motion.div key="s1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
// //                   <div className="mb-8 text-center lg:text-left">
// //                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
// //                       <KeyRound className="w-3.5 h-3.5" /> Security
// //                     </div>
// //                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
// //                       Want to Reset Your Password? <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
// //                     </h2>
// //                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
// //                       Enter your email and we'll send a 6-digit OTP to verify it's you.
// //                     </p>
// //                   </div>

// //                   <form onSubmit={handleEmailSubmit} className="space-y-6">
// //                     <div className="relative group">
// //                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
// //                         <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
// //                       </div>
// //                       <input
// //                         type="email"
// //                         value={email}
// //                         onChange={e => setEmail(e.target.value)}
// //                         placeholder="artist@example.com"
// //                         className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-2xl focus:border-[#1f7d53] transition-all outline-none text-gray-900 dark:text-white"
// //                       />
// //                     </div>
// //                     <button
// //                       type="submit"
// //                       disabled={isLoading}
// //                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3"
// //                     >
// //                       {isLoading
// //                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// //                         : <><Send className="w-4 h-4" /> Send OTP</>}
// //                     </button>
// //                     <Link to="/auth/login" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#1f7d53] transition-colors font-bold">
// //                       <ArrowLeft className="w-4 h-4" /> Back to Login
// //                     </Link>
// //                   </form>
// //                 </motion.div>
// //               )}

// //               {/* ───── STEP 2: OTP ───── */}
// //               {step === 2 && (
// //                 <motion.div key="s2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
// //                   <div className="mb-8 text-center lg:text-left">
// //                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
// //                       <ShieldCheck className="w-3.5 h-3.5" /> Verify Identity
// //                     </div>
// //                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Enter OTP</h2>
// //                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
// //                       We sent a 6-digit code to{' '}
// //                       <span className="text-gray-900 dark:text-white font-bold">{email}</span>
// //                     </p>
// //                   </div>

// //                   <form onSubmit={handleOtpSubmit} className="space-y-6">
// //                     <OtpInput otp={otp} setOtp={setOtp} />
// //                     <button
// //                       type="submit"
// //                       disabled={isLoading}
// //                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3"
// //                     >
// //                       {isLoading
// //                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// //                         : <><ShieldCheck className="w-4 h-4" /> Verify OTP</>}
// //                     </button>
// //                     <div className="flex items-center justify-between text-sm">
// //                       <button type="button" onClick={() => setStep(1)} className="flex items-center gap-1.5 text-gray-500 hover:text-[#1f7d53] transition-colors font-bold">
// //                         <ArrowLeft className="w-4 h-4" /> Change Email
// //                       </button>
// //                       <button
// //                         type="button"
// //                         onClick={handleResend}
// //                         disabled={resendTimer > 0 || isLoading}
// //                         className={`font-bold transition-colors ${resendTimer > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-[#1f7d53] hover:underline'}`}
// //                       >
// //                         {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
// //                       </button>
// //                     </div>
// //                   </form>
// //                 </motion.div>
// //               )}

// //               {/* ───── STEP 3: Old Password ───── */}
// //               {step === 3 && (
// //                 <motion.div key="s3" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
// //                   <div className="mb-8 text-center lg:text-left">
// //                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
// //                       <Lock className="w-3.5 h-3.5" /> Confirm Identity
// //                     </div>
// //                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
// //                       Current Password <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
// //                     </h2>
// //                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
// //                       Enter your existing password to confirm it's you before setting a new one.
// //                     </p>
// //                   </div>

// //                   <form onSubmit={handleOldPasswordSubmit} className="space-y-6">
// //                     <PasswordField
// //                       value={oldPassword}
// //                       onChange={e => setOldPassword(e.target.value)}
// //                       placeholder="Current password"
// //                       show={showOld}
// //                       onToggle={() => setShowOld(v => !v)}
// //                     />
// //                     <button
// //                       type="submit"
// //                       disabled={isLoading}
// //                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3"
// //                     >
// //                       {isLoading
// //                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// //                         : <><ArrowRight className="w-4 h-4" /> Continue</>}
// //                     </button>
// //                     <button type="button" onClick={() => setStep(2)} className="flex items-center justify-center gap-1.5 w-full text-sm text-gray-500 hover:text-[#1f7d53] transition-colors font-bold">
// //                       <ArrowLeft className="w-4 h-4" /> Back
// //                     </button>
// //                   </form>
// //                 </motion.div>
// //               )}

// //               {/* ───── STEP 4: New Password ───── */}
// //               {step === 4 && (
// //                 <motion.div key="s4" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
// //                   <div className="mb-8 text-center lg:text-left">
// //                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest">
// //                       <KeyRound className="w-3.5 h-3.5" /> New Password
// //                     </div>
// //                     <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
// //                       Set New Password <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
// //                     </h2>
// //                     <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
// //                       Create a strong password with at least 8 characters.
// //                     </p>
// //                   </div>

// //                   <form onSubmit={handleNewPasswordSubmit} className="space-y-4">
// //                     <div>
// //                       <PasswordField
// //                         value={newPassword}
// //                         onChange={e => setNewPassword(e.target.value)}
// //                         placeholder="New password"
// //                         show={showNew}
// //                         onToggle={() => setShowNew(v => !v)}
// //                       />
// //                       <PasswordStrength password={newPassword} />
// //                     </div>

// //                     <div>
// //                       <PasswordField
// //                         value={confirmPassword}
// //                         onChange={e => setConfirmPassword(e.target.value)}
// //                         placeholder="Confirm new password"
// //                         show={showConfirm}
// //                         onToggle={() => setShowConfirm(v => !v)}
// //                         match={confirmPassword ? confirmMatch : undefined}
// //                       />
// //                       {confirmPassword && !confirmMatch && (
// //                         <p className="text-xs text-red-400 font-bold mt-1.5">Passwords do not match</p>
// //                       )}
// //                     </div>

// //                     <button
// //                       type="submit"
// //                       disabled={isLoading}
// //                       className="w-full py-4 rounded-2xl font-bold text-white bg-[#1f7d53] hover:bg-[#186642] shadow-lg shadow-[#1f7d53]/30 transition-all flex items-center justify-center gap-3 mt-2"
// //                     >
// //                       {isLoading
// //                         ? <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// //                         : <><CheckCircle className="w-4 h-4" /> Update Password</>}
// //                     </button>
// //                     <button type="button" onClick={() => setStep(3)} className="flex items-center justify-center gap-1.5 w-full text-sm text-gray-500 hover:text-[#1f7d53] transition-colors font-bold">
// //                       <ArrowLeft className="w-4 h-4" /> Back
// //                     </button>
// //                   </form>
// //                 </motion.div>
// //               )}

// //               {/* ───── STEP 5: Success ───── */}
// //               {step === 5 && (
// //                 <motion.div
// //                   key="s5"
// //                   initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
// //                   className="text-center py-8"
// //                 >
// //                   <div className="mx-auto w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
// //                     <CheckCircle className="w-12 h-12 text-green-500" />
// //                   </div>
// //                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Password Updated!</h2>
// //                   <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
// //                     Your account is secure. Redirecting you to the studio...
// //                   </p>
// //                   <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
// //                     <motion.div
// //                       initial={{ width: 0 }}
// //                       animate={{ width: '100%' }}
// //                       transition={{ duration: 3.5 }}
// //                       className="bg-[#1f7d53] h-full"
// //                     />
// //                   </div>
// //                 </motion.div>
// //               )}

// //             </AnimatePresence>
// //           </div>
// //         </motion.div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ResetPassword;



// import React, { useState, useRef, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Mail, Lock, ArrowLeft, KeyRound, Eye, EyeOff,
//   Send, Sparkles, ShieldCheck, CheckCircle, ArrowRight, ArrowUpRight,
// } from "lucide-react";
// import { Toaster, toast } from "sonner";

// import backgroundImage from "../../assets/ResetPassword.jpg";
// import BrandLogo from "../../components/common/BrandLogo";

// // ─── Reusable Input Field (matches Login) ─────────────────────────────────────
// const Field = ({ label, icon: Icon, trailing, match, ...props }) => {
//   const borderClass =
//     match === true
//       ? "border-emerald-500 dark:border-emerald-400/70"
//       : match === false
//       ? "border-red-400 dark:border-red-400/70"
//       : "border-zinc-200 dark:border-white/10 focus:border-orange-500 dark:focus:border-orange-400/60";

//   return (
//     <div>
//       {label && (
//         <label htmlFor={props.id} className="block text-xs font-semibold mb-2 text-zinc-600 dark:text-zinc-300">
//           {label}
//         </label>
//       )}
//       <div className="relative group">
//         <Icon
//           size={17}
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-orange-500 dark:group-focus-within:text-orange-300 transition-colors"
//         />
//         <input
//           {...props}
//           className={`w-full h-12 pl-11 pr-11 rounded-xl bg-zinc-50 dark:bg-black/20 border ${borderClass} text-base sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-4 focus:ring-orange-400/10 transition-all disabled:opacity-50`}
//         />
//         {trailing}
//       </div>
//     </div>
//   );
// };

// // ─── Step Indicator ───────────────────────────────────────────────────────────
// const StepIndicator = ({ current }) => {
//   const steps = ["Email", "OTP", "Current", "New"];
//   return (
//     <div className="flex items-center gap-1.5 mb-7">
//       {steps.map((label, i) => {
//         const idx = i + 1;
//         const done = idx < current;
//         const active = idx === current;
//         return (
//           <React.Fragment key={idx}>
//             <div className="flex flex-col items-center gap-1">
//               <div
//                 className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
//                   done
//                     ? "bg-orange-600 dark:bg-orange-300 text-white dark:text-[#1f130a]"
//                     : active
//                     ? "bg-orange-500/15 border-2 border-orange-500 dark:border-orange-300 text-orange-600 dark:text-orange-300"
//                     : "bg-zinc-100 dark:bg-white/[0.06] text-zinc-400 dark:text-zinc-500 border-2 border-transparent"
//                 }`}
//               >
//                 {done ? <CheckCircle size={14} /> : idx}
//               </div>
//               <span
//                 className={`text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${
//                   active
//                     ? "text-orange-600 dark:text-orange-300"
//                     : done
//                     ? "text-orange-500/70 dark:text-orange-300/70"
//                     : "text-zinc-400 dark:text-zinc-500"
//                 }`}
//               >
//                 {label}
//               </span>
//             </div>
//             {i < steps.length - 1 && (
//               <div
//                 className={`flex-1 h-0.5 mb-4 rounded-full transition-all duration-500 ${
//                   idx < current ? "bg-orange-500 dark:bg-orange-300" : "bg-zinc-200 dark:bg-white/10"
//                 }`}
//               />
//             )}
//           </React.Fragment>
//         );
//       })}
//     </div>
//   );
// };

// // ─── OTP Input Boxes ──────────────────────────────────────────────────────────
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
//     if (e.key === "Backspace" && !otp[idx] && idx > 0) refs.current[idx - 1]?.focus();
//   };

//   const handlePaste = (e) => {
//     e.preventDefault();
//     const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
//     const next = [...otp];
//     pasted.split("").forEach((c, i) => { next[i] = c; });
//     setOtp(next);
//     refs.current[Math.min(pasted.length, 5)]?.focus();
//   };

//   return (
//     <div className="flex gap-2 justify-center" onPaste={handlePaste}>
//       {otp.map((digit, idx) => (
//         <input
//           key={idx}
//           ref={(el) => (refs.current[idx] = el)}
//           type="text"
//           inputMode="numeric"
//           maxLength={1}
//           value={digit}
//           onChange={(e) => handleChange(e.target.value, idx)}
//           onKeyDown={(e) => handleKeyDown(e, idx)}
//           className={`w-10 h-12 sm:w-11 sm:h-12 text-center text-lg font-bold rounded-xl border outline-none transition-all duration-200 bg-zinc-50 dark:bg-black/25 text-zinc-900 dark:text-white ${
//             digit
//               ? "border-orange-500 dark:border-orange-400 bg-orange-500/5"
//               : "border-zinc-200 dark:border-white/10 focus:border-orange-500 dark:focus:border-orange-400 focus:ring-4 focus:ring-orange-400/10"
//           }`}
//         />
//       ))}
//     </div>
//   );
// };

// // ─── Password Strength Bar ────────────────────────────────────────────────────
// const PasswordStrength = ({ password }) => {
//   const checks = [
//     password.length >= 8,
//     /[A-Z]/.test(password),
//     /[0-9]/.test(password),
//     /[^A-Za-z0-9]/.test(password),
//   ];
//   const score = checks.filter(Boolean).length;
//   const label = ["", "Weak", "Fair", "Good", "Strong"][score];
//   const colorClass = ["", "bg-red-400", "bg-amber-400", "bg-orange-400", "bg-emerald-500"][score];
//   const textColor = ["", "text-red-400", "text-amber-500", "text-orange-500", "text-emerald-500"][score];

//   if (!password) return null;
//   return (
//     <div className="mt-2 space-y-1.5">
//       <div className="flex gap-1">
//         {[1, 2, 3, 4].map((i) => (
//           <div
//             key={i}
//             className={`h-1 flex-1 rounded-full transition-all duration-300 ${
//               i <= score ? colorClass : "bg-zinc-200 dark:bg-white/10"
//             }`}
//           />
//         ))}
//       </div>
//       <p className={`text-xs font-bold ${textColor}`}>{label}</p>
//     </div>
//   );
// };

// // ─── Main Component ───────────────────────────────────────────────────────────
// const ResetPassword = () => {
//   const navigate = useNavigate();

//   const [step, setStep] = useState(1); // 1=email, 2=otp, 3=old-password, 4=new-password, 5=success
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState(Array(6).fill(""));
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showOld, setShowOld] = useState(false);
//   const [showNew, setShowNew] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [resendTimer, setResendTimer] = useState(0);

//   useEffect(() => {
//     if (resendTimer <= 0) return;
//     const t = setTimeout(() => setResendTimer((r) => r - 1), 1000);
//     return () => clearTimeout(t);
//   }, [resendTimer]);

//   const handleEmailSubmit = async (e) => {
//     e.preventDefault();
//     if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
//       return toast.error("Please enter a valid email address.");
//     }
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/send-otp', { email });
//       await new Promise((r) => setTimeout(r, 1500));
//       toast.success("OTP sent to your email!");
//       setResendTimer(60);
//       setStep(2);
//     } catch {
//       toast.error("Could not find an account with that email.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleOtpSubmit = async (e) => {
//     e.preventDefault();
//     if (otp.some((d) => !d)) return toast.error("Please enter the full 6-digit OTP.");
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/verify-otp', { email, otp: otp.join('') });
//       await new Promise((r) => setTimeout(r, 1500));
//       toast.success("OTP verified!");
//       setStep(3);
//     } catch {
//       toast.error("Invalid OTP. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleResend = async () => {
//     if (resendTimer > 0) return;
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/send-otp', { email });
//       await new Promise((r) => setTimeout(r, 1000));
//       setOtp(Array(6).fill(""));
//       setResendTimer(60);
//       toast.success("New OTP sent!");
//     } catch {
//       toast.error("Failed to resend OTP.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleOldPasswordSubmit = async (e) => {
//     e.preventDefault();
//     if (!oldPassword) return toast.error("Please enter your current password.");
//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/verify-password', { email, oldPassword });
//       await new Promise((r) => setTimeout(r, 1500));
//       toast.success("Identity confirmed!");
//       setStep(4);
//     } catch {
//       toast.error("Incorrect password. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleNewPasswordSubmit = async (e) => {
//     e.preventDefault();
//     if (newPassword.length < 8) return toast.error("Password must be at least 8 characters.");
//     if (newPassword !== confirmPassword) return toast.error("Passwords do not match.");
//     if (newPassword === oldPassword) return toast.error("New password must differ from the old one.");

//     setIsLoading(true);
//     try {
//       // TODO: await API.post('/auth/reset-password', { email, otp: otp.join(''), oldPassword, newPassword });
//       await new Promise((r) => setTimeout(r, 1500));
//       setStep(5);
//       setTimeout(() => navigate("/auth/login"), 4000);
//     } catch {
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fadeUp = {
//     hidden: { opacity: 0, y: 14 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
//   };

//   const slideVariants = {
//     enter: { opacity: 0, x: 24 },
//     center: { opacity: 1, x: 0 },
//     exit: { opacity: 0, x: -24 },
//   };

//   const confirmMatch = confirmPassword ? confirmPassword === newPassword : undefined;

//   const eyeBtn = (show, toggle) => (
//     <button
//       type="button"
//       onClick={toggle}
//       aria-label={show ? "Hide password" : "Show password"}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-orange-500 dark:hover:text-orange-300 transition-colors"
//     >
//       {show ? <EyeOff size={17} /> : <Eye size={17} />}
//     </button>
//   );

//   const primaryBtnClass =
//     "w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 dark:bg-orange-300 dark:hover:bg-orange-200 text-white dark:text-[#1f130a] font-bold text-sm shadow-lg shadow-orange-500/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

//   return (
//     <div className="min-h-screen flex flex-col overflow-x-hidden bg-zinc-50 dark:bg-[#090910] text-zinc-900 dark:text-white font-['Quicksand'] transition-colors duration-300">
//       <Toaster position="top-center" richColors theme="system" />

//       {/* Ambient lighting */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-48 right-[-10%] w-[500px] h-[500px] rounded-full bg-orange-400/10 dark:bg-orange-600/10 blur-[130px]" />
//         <div className="absolute bottom-[-250px] left-[10%] w-[500px] h-[500px] rounded-full bg-amber-400/10 dark:bg-amber-600/[0.08] blur-[140px]" />
//       </div>

//       {/* Header */}
//       <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
//         <BrandLogo />
//         <Link
//           to="/auth/login"
//           className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-300 flex items-center gap-1.5 transition-colors"
//         >
//           Back to login <ArrowUpRight size={14} />
//         </Link>
//       </header>

//       {/* Main */}
//       <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-14 px-5 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">
//         {/* Desktop introduction */}
//         <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">
//           <motion.div variants={fadeUp} initial="hidden" animate="visible">
//             <div className="flex items-center gap-2 mb-7">
//               <span className="w-7 h-px bg-orange-500" />
//               <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-orange-600 dark:text-orange-300">
//                 Account Security & Recovery
//               </span>
//             </div>

//             <h1 className="text-5xl xl:text-[68px] leading-[1.12] font-semibold font-Playfair tracking-tight">
//               Keep your space
//               <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 dark:from-orange-300 dark:to-amber-200">
//                 safe &amp; yours.
//               </span>
//             </h1>

//             <p className="mt-6 max-w-md text-zinc-500 dark:text-zinc-400 text-base xl:text-lg leading-relaxed">
//               Verify your identity in a few quick steps to update your password and get right back to creating.
//             </p>
//           </motion.div>

//           {/* Artwork */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative h-[300px] xl:h-[340px] flex items-center justify-center my-5"
//           >
//             <div className="absolute w-64 h-64 bg-orange-400/20 dark:bg-orange-600/20 blur-[100px] rounded-full" />

//             <div className="relative w-[72%] h-[88%] rounded-[45%] overflow-hidden rotate-[-9deg] border border-orange-400/30 shadow-[0_15px_70px_rgba(249,115,22,0.16)]">
//               <img
//                 src={backgroundImage}
//                 alt="Account recovery artwork"
//                 className="w-full h-full object-cover scale-110"
//                 style={{ filter: "saturate(0.95) sepia(0.25)" }}
//               />
//               <div className="absolute inset-0 bg-orange-500/20 mix-blend-color" />
//               <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/45 via-transparent to-amber-300/10" />
//             </div>

//             <div className="absolute top-7 right-[14%] p-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] backdrop-blur-xl border border-white/50 dark:border-white/10 text-orange-600 dark:text-orange-300 rotate-12">
//               <ShieldCheck size={20} />
//             </div>
//           </motion.div>

//           <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
//             <span className="w-8 h-px bg-orange-400" />
//             Protected access for your creative world.
//           </div>
//         </section>

//         {/* Mobile introduction */}
//         <motion.section
//           variants={fadeUp}
//           initial="hidden"
//           animate="visible"
//           className="lg:hidden relative overflow-hidden rounded-2xl border border-orange-200/70 dark:border-orange-400/10 bg-gradient-to-br from-orange-100/80 via-zinc-50 to-amber-100/70 dark:from-orange-950/40 dark:via-zinc-900 dark:to-amber-950/30 px-5 py-6 sm:px-7 sm:py-8"
//         >
//           <div className="absolute -right-5 -top-8 w-40 h-40 rounded-full bg-orange-400/20 blur-3xl" />
//           <img
//             src={backgroundImage}
//             alt=""
//             className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-25 dark:opacity-30 rotate-[-15deg]"
//             style={{ filter: "saturate(0.95) sepia(0.25)" }}
//           />
//           <div className="relative z-10 max-w-[78%]">
//             <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-orange-600 dark:text-orange-300 mb-3">
//               <ShieldCheck size={13} />
//               Account Recovery
//             </div>
//             <h1 className="text-3xl sm:text-4xl leading-tight font-semibold font-Playfair">
//               Keep your space
//               <span className="block text-orange-600 dark:text-orange-300">safe &amp; yours.</span>
//             </h1>
//           </div>
//         </motion.section>

//         {/* Recovery Form Card */}
//         <section className="w-full flex justify-center">
//           <motion.div
//             variants={fadeUp}
//             initial="hidden"
//             animate="visible"
//             className="w-full max-w-[430px] rounded-[22px] sm:rounded-[26px] border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-white/[0.035] backdrop-blur-2xl p-5 sm:p-8 lg:p-9 shadow-[0_15px_60px_rgba(0,0,0,0.04)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.3)]"
//           >
//             {step < 5 && <StepIndicator current={step} />}

//             <AnimatePresence mode="wait">
//               {/* STEP 1: Email */}
//               {step === 1 && (
//                 <motion.div key="s1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
//                     <KeyRound size={19} />
//                   </div>
//                   <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">Reset password.</h2>
//                   <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
//                     Enter your email and we&apos;ll send a 6-digit OTP to verify it&apos;s you.
//                   </p>

//                   <form onSubmit={handleEmailSubmit} className="space-y-5">
//                     <Field
//                       id="email"
//                       label="Email address"
//                       icon={Mail}
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="you@example.com"
//                       autoComplete="email"
//                       disabled={isLoading}
//                     />
//                     <motion.button whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.99 } : {}} type="submit" disabled={isLoading} className={primaryBtnClass}>
//                       {isLoading ? <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" /> : <>Send OTP <Send size={16} /></>}
//                     </motion.button>
//                     <Link to="/auth/login" className="flex items-center justify-center gap-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors">
//                       <ArrowLeft size={14} /> Back to Login
//                     </Link>
//                   </form>
//                 </motion.div>
//               )}

//               {/* STEP 2: OTP */}
//               {step === 2 && (
//                 <motion.div key="s2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
//                     <ShieldCheck size={19} />
//                   </div>
//                   <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">Enter OTP.</h2>
//                   <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
//                     We sent a 6-digit code to <span className="text-zinc-900 dark:text-white font-semibold">{email}</span>
//                   </p>

//                   <form onSubmit={handleOtpSubmit} className="space-y-6">
//                     <OtpInput otp={otp} setOtp={setOtp} />
//                     <motion.button whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.99 } : {}} type="submit" disabled={isLoading} className={primaryBtnClass}>
//                       {isLoading ? <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" /> : <>Verify OTP <ShieldCheck size={16} /></>}
//                     </motion.button>
//                     <div className="flex items-center justify-between text-xs">
//                       <button type="button" onClick={() => setStep(1)} className="flex items-center gap-1.5 font-bold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors">
//                         <ArrowLeft size={14} /> Change Email
//                       </button>
//                       <button
//                         type="button"
//                         onClick={handleResend}
//                         disabled={resendTimer > 0 || isLoading}
//                         className={`font-bold transition-colors ${resendTimer > 0 ? "text-zinc-400 dark:text-zinc-600 cursor-not-allowed" : "text-orange-600 dark:text-orange-300 hover:underline"}`}
//                       >
//                         {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
//                       </button>
//                     </div>
//                   </form>
//                 </motion.div>
//               )}

//               {/* STEP 3: Old Password */}
//               {step === 3 && (
//                 <motion.div key="s3" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
//                     <Lock size={19} />
//                   </div>
//                   <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">Current password.</h2>
//                   <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
//                     Enter your existing password to confirm it&apos;s you before setting a new one.
//                   </p>

//                   <form onSubmit={handleOldPasswordSubmit} className="space-y-5">
//                     <Field
//                       id="oldPassword"
//                       label="Current password"
//                       icon={Lock}
//                       type={showOld ? "text" : "password"}
//                       value={oldPassword}
//                       onChange={(e) => setOldPassword(e.target.value)}
//                       placeholder="Enter current password"
//                       disabled={isLoading}
//                       trailing={eyeBtn(showOld, () => setShowOld((v) => !v))}
//                     />
//                     <motion.button whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.99 } : {}} type="submit" disabled={isLoading} className={primaryBtnClass}>
//                       {isLoading ? <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" /> : <>Continue <ArrowRight size={16} /></>}
//                     </motion.button>
//                     <button type="button" onClick={() => setStep(2)} className="flex items-center justify-center gap-1.5 w-full text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors">
//                       <ArrowLeft size={14} /> Back
//                     </button>
//                   </form>
//                 </motion.div>
//               )}

//               {/* STEP 4: New Password */}
//               {step === 4 && (
//                 <motion.div key="s4" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
//                   <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
//                     <Sparkles size={19} />
//                   </div>
//                   <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">New password.</h2>
//                   <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
//                     Create a strong password with at least 8 characters.
//                   </p>

//                   <form onSubmit={handleNewPasswordSubmit} className="space-y-4">
//                     <div>
//                       <Field
//                         id="newPassword"
//                         label="New password"
//                         icon={Lock}
//                         type={showNew ? "text" : "password"}
//                         value={newPassword}
//                         onChange={(e) => setNewPassword(e.target.value)}
//                         placeholder="Enter new password"
//                         disabled={isLoading}
//                         trailing={eyeBtn(showNew, () => setShowNew((v) => !v))}
//                       />
//                       <PasswordStrength password={newPassword} />
//                     </div>

//                     <div>
//                       <Field
//                         id="confirmPassword"
//                         label="Confirm new password"
//                         icon={Lock}
//                         type={showConfirm ? "text" : "password"}
//                         value={confirmPassword}
//                         onChange={(e) => setConfirmPassword(e.target.value)}
//                         placeholder="Confirm new password"
//                         disabled={isLoading}
//                         match={confirmMatch}
//                         trailing={eyeBtn(showConfirm, () => setShowConfirm((v) => !v))}
//                       />
//                       {confirmPassword && !confirmMatch && (
//                         <p className="text-xs text-red-400 font-semibold mt-1.5">Passwords do not match</p>
//                       )}
//                     </div>

//                     <motion.button whileHover={!isLoading ? { y: -2 } : {}} whileTap={!isLoading ? { scale: 0.99 } : {}} type="submit" disabled={isLoading} className={`${primaryBtnClass} mt-2`}>
//                       {isLoading ? <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" /> : <>Update Password <CheckCircle size={16} /></>}
//                     </motion.button>
//                     <button type="button" onClick={() => setStep(3)} className="flex items-center justify-center gap-1.5 w-full text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors">
//                       <ArrowLeft size={14} /> Back
//                     </button>
//                   </form>
//                 </motion.div>
//               )}

//               {/* STEP 5: Success */}
//               {step === 5 && (
//                 <motion.div key="s5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
//                   <div className="mx-auto w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-5">
//                     <CheckCircle className="w-9 h-9 text-emerald-500" />
//                   </div>
//                   <h2 className="text-2xl font-semibold font-Playfair mb-2">Password updated.</h2>
//                   <p className="text-zinc-500 dark:text-zinc-400 mb-7 text-xs sm:text-sm">
//                     Your account is secure. Redirecting you to login...
//                   </p>
//                   <div className="w-full bg-zinc-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       animate={{ width: "100%" }}
//                       transition={{ duration: 3.5 }}
//                       className="bg-orange-500 dark:bg-orange-300 h-full"
//                     />
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-zinc-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-zinc-400 dark:text-zinc-500">
//         <span>© {new Date().getFullYear()} Doxtell. All rights reserved.</span>
//         <div className="flex items-center gap-5">
//           <Link to="/legal" className="hover:text-orange-500 dark:hover:text-orange-300 transition-colors">
//             Privacy policy
//           </Link>
//           <Link to="/legal" className="hover:text-orange-500 dark:hover:text-orange-300 transition-colors">
//             Terms of service
//           </Link>
//           <span className="flex items-center gap-1.5">
//             <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
//             English
//           </span>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default ResetPassword;

import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Lock, ArrowLeft, ArrowRight, ArrowUpRight, KeyRound,
  Eye, EyeOff, Send, Sparkles, ShieldCheck, CheckCircle,
} from "lucide-react";
import { Toaster, toast } from "sonner";

import backgroundImage from "../../assets/ResetPassword.jpg";
import BrandLogo from "../../components/common/BrandLogo";

// ─── Reusable Field ───────────────────────────────────────────────────────────
const Field = ({ label, icon: Icon, trailing, errorBorder, successBorder, ...props }) => (
  <div>
    {label && (
      <label htmlFor={props.id} className="block text-xs font-semibold mb-2 text-zinc-600 dark:text-zinc-300">
        {label}
      </label>
    )}
    <div className="relative group">
      <Icon
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-orange-500 dark:group-focus-within:text-orange-300 transition-colors"
      />
      <input
        {...props}
        className={`w-full h-12 pl-11 pr-11 rounded-xl bg-zinc-50 dark:bg-black/20 border text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-4 focus:ring-orange-400/10 transition-all disabled:opacity-50 ${
          errorBorder
            ? "border-red-400 dark:border-red-500/70"
            : successBorder
            ? "border-emerald-500 dark:border-emerald-400/70"
            : "border-zinc-200 dark:border-white/10 focus:border-orange-400 dark:focus:border-orange-400/60"
        }`}
      />
      {trailing}
    </div>
  </div>
);

// ─── Step Indicator ───────────────────────────────────────────────────────────
const StepIndicator = ({ current }) => {
  const steps = ["Email", "OTP", "Current", "New"];
  return (
    <div className="flex items-center gap-1.5 mb-7">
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
                    ? "bg-orange-500 dark:bg-orange-400 text-white dark:text-[#1c1209]"
                    : active
                    ? "bg-orange-500/15 border-2 border-orange-500 dark:border-orange-300 text-orange-600 dark:text-orange-300"
                    : "bg-zinc-100 dark:bg-white/5 text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-white/10"
                }`}
              >
                {done ? <CheckCircle size={14} /> : idx}
              </div>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${
                  active
                    ? "text-orange-600 dark:text-orange-300"
                    : done
                    ? "text-orange-500/70 dark:text-orange-300/60"
                    : "text-zinc-400 dark:text-zinc-600"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mb-4 rounded-full transition-all duration-500 ${
                  idx < current ? "bg-orange-500 dark:bg-orange-400" : "bg-zinc-200 dark:bg-white/10"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ─── OTP Input ────────────────────────────────────────────────────────────────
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
    if (e.key === "Backspace" && !otp[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...otp];
    pasted.split("").forEach((c, i) => (next[i] = c));
    setOtp(next);
    refs.current[Math.min(pasted.length, 5)]?.focus();
  };

  return (
    <div className="flex gap-2 justify-between" onPaste={handlePaste}>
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
          className={`w-11 sm:w-12 h-12 text-center text-base font-bold rounded-xl border outline-none transition-all duration-200 bg-zinc-50 dark:bg-black/20 text-zinc-900 dark:text-white ${
            digit
              ? "border-orange-500 dark:border-orange-300 bg-orange-500/5"
              : "border-zinc-200 dark:border-white/10 focus:border-orange-400 dark:focus:border-orange-400/60"
          }`}
        />
      ))}
    </div>
  );
};

// ─── Password Strength ────────────────────────────────────────────────────────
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
    { label: "Fair", bar: "bg-amber-400", text: "text-amber-500" },
    { label: "Good", bar: "bg-orange-400", text: "text-orange-500" },
    { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-500" },
  ][score];

  if (!password) return null;
  return (
    <div className="mt-2 space-y-1">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= score ? meta.bar : "bg-zinc-200 dark:bg-white/10"
            }`}
          />
        ))}
      </div>
      <p className={`text-[11px] font-bold ${meta.text}`}>{meta.label}</p>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const ResetPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1=email, 2=otp, 3=old-password, 4=new-password, 5=success
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState({ old: false, new: false, confirm: false });
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return toast.error("Please enter a valid email address.");
    }
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/send-otp', { email });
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

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (otp.some((d) => !d)) return toast.error("Please enter the full 6-digit OTP.");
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
      // TODO: await API.post('/auth/send-otp', { email });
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

  const handleOldPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!oldPassword) return toast.error("Please enter your current password.");
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/verify-password', { email, oldPassword });
      await new Promise((r) => setTimeout(r, 1500));
      toast.success("Identity confirmed!");
      setStep(4);
    } catch {
      toast.error("Incorrect password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) return toast.error("Password must be at least 8 characters.");
    if (newPassword !== confirmPassword) return toast.error("Passwords do not match.");
    if (newPassword === oldPassword) return toast.error("New password must differ from the old one.");
    setIsLoading(true);
    try {
      // TODO: await API.post('/auth/reset-password', { email, otp: otp.join(''), oldPassword, newPassword });
      await new Promise((r) => setTimeout(r, 1500));
      setStep(5);
      setTimeout(() => navigate("/auth/login"), 4000);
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

  const confirmMatch = confirmPassword ? confirmPassword === newPassword : undefined;

  const PrimaryButton = ({ children }) => (
    <motion.button
      whileHover={!isLoading ? { y: -2 } : {}}
      whileTap={!isLoading ? { scale: 0.99 } : {}}
      type="submit"
      disabled={isLoading}
      className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 dark:bg-orange-300 dark:hover:bg-orange-200 text-white dark:text-[#1f1308] font-bold text-sm shadow-lg shadow-orange-500/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
          Please wait...
        </>
      ) : (
        children
      )}
    </motion.button>
  );

  const eyeBtn = (key) => (
    <button
      type="button"
      onClick={() => setShow((prev) => ({ ...prev, [key]: !prev[key] }))}
      aria-label={show[key] ? "Hide password" : "Show password"}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-orange-500 dark:hover:text-orange-300 transition-colors"
    >
      {show[key] ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-zinc-50 dark:bg-[#0c0907] text-zinc-900 dark:text-white font-['Quicksand'] transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />

      {/* Ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 right-[-10%] w-[500px] h-[500px] rounded-full bg-orange-400/10 dark:bg-orange-600/10 blur-[130px]" />
        <div className="absolute bottom-[-250px] left-[10%] w-[500px] h-[500px] rounded-full bg-amber-400/10 dark:bg-amber-600/[0.08] blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
        <BrandLogo />
        <Link
          to="/auth/login"
          className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-300 flex items-center gap-1.5 transition-colors"
        >
          Back to login <ArrowUpRight size={14} />
        </Link>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-14 px-3 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">
        {/* Desktop Left Showcase */}
        <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <div className="flex items-center gap-2 mb-7">
              <span className="w-7 h-px bg-orange-500" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-orange-600 dark:text-orange-300">
                Account Security
              </span>
            </div>

            <h1 className="text-5xl xl:text-6xl leading-[1.12] font-semibold font-Playfair tracking-tight">
              Lost your key?
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 dark:from-orange-300 dark:to-amber-200">
                We'll cut a new one.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-zinc-500 dark:text-zinc-400 text-base xl:text-lg leading-relaxed">
              Verify your identity in a few quick steps and get right back to your creative space on Doxtell.
            </p>
          </motion.div>

          {/* Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] xl:h-[340px] flex items-center justify-center my-5"
          >
            <div className="absolute w-64 h-64 bg-orange-400/20 dark:bg-orange-600/20 blur-[100px] rounded-full" />

            <div className="relative w-[72%] h-[88%] rounded-[45%] overflow-hidden rotate-[-9deg] border border-orange-400/30 shadow-[0_15px_70px_rgba(249,115,22,0.15)]">
              <img
                src={backgroundImage}
                alt="Doxtell recovery artwork"
                className="w-full h-full object-cover scale-110"
                style={{ filter: "saturate(0.95) contrast(1.05)" }}
              />
              <div className="absolute inset-0 bg-orange-500/20 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/45 via-transparent to-amber-300/15" />
            </div>

            <div className="absolute top-7 right-[14%] p-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] backdrop-blur-xl border border-white/50 dark:border-white/10 text-orange-600 dark:text-orange-300 rotate-12">
              <ShieldCheck size={20} />
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
            <span className="w-8 h-px bg-orange-400" />
            Protected by multi-step verification.
          </div>
        </section>

        {/* Mobile Intro Banner */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:hidden relative overflow-hidden rounded-2xl border border-orange-200/70 dark:border-orange-400/15 bg-gradient-to-br from-orange-100/80 via-zinc-50 to-amber-100/70 dark:from-orange-950/40 dark:via-zinc-900 dark:to-amber-950/30 px-5 py-6 sm:px-7 sm:py-8"
        >
          <div className="absolute -right-5 -top-8 w-40 h-40 rounded-full bg-orange-400/20 blur-3xl" />
          <img
            src={backgroundImage}
            alt=""
            className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-25 dark:opacity-30 rotate-[-15deg]"
          />
          <div className="relative z-10 max-w-[78%]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-orange-600 dark:text-orange-300 mb-3">
              <ShieldCheck size={13} />
              Account security
            </div>
            <h1 className="text-3xl xl:text-6xl leading-[1.12] font-semibold font-Playfair tracking-tight">
              Lost your key?
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 dark:from-orange-300 dark:to-amber-200">
                We'll cut a new one.
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
              Verify your identity in a few quick steps and get right back to your creative space on Doxtell.
            </p>
          </div>
        </motion.section>

        {/* Right Form Card */}
        <section className="w-full flex justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[430px] rounded-[22px] sm:rounded-[26px] border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-white/[0.035] backdrop-blur-2xl p-5 sm:p-8 lg:p-9 shadow-[0_15px_60px_rgba(0,0,0,0.04)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.3)]"
          >
            {step < 5 && <StepIndicator current={step} />}

            <AnimatePresence mode="wait">
              {/* STEP 1: Email */}
              {step === 1 && (
                <motion.div key="s1" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
                    <KeyRound size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Reset Password</h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
                    Enter your email and we&apos;ll send a 6-digit OTP to verify it&apos;s you.
                  </p>

                  <form onSubmit={handleEmailSubmit} className="space-y-5">
                    <Field
                      id="reset-email"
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
                      className="flex items-center justify-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors"
                    >
                      <ArrowLeft size={14} /> Back to login
                    </Link>
                  </form>
                </motion.div>
              )}

              {/* STEP 2: OTP */}
              {step === 2 && (
                <motion.div key="s2" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
                    <ShieldCheck size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Verify OTP</h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
                    Enter the 6-digit code sent to{" "}
                    <span className="font-semibold text-zinc-900 dark:text-white">{email}</span>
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
                        className="flex items-center gap-1 font-semibold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors"
                      >
                        <ArrowLeft size={14} /> Change email
                      </button>
                      <button
                        type="button"
                        onClick={handleResend}
                        disabled={resendTimer > 0 || isLoading}
                        className={`font-semibold transition-colors ${
                          resendTimer > 0
                            ? "text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
                            : "text-orange-600 dark:text-orange-300 hover:underline underline-offset-4"
                        }`}
                      >
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 3: Old Password */}
              {step === 3 && (
                <motion.div key="s3" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
                    <Lock size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Current Password</h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
                    Confirm your existing password before creating a new one.
                  </p>

                  <form onSubmit={handleOldPasswordSubmit} className="space-y-5">
                    <Field
                      id="old-password"
                      label="Current password"
                      icon={Lock}
                      type={show.old ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Enter current password"
                      disabled={isLoading}
                      trailing={eyeBtn("old")}
                    />
                    <PrimaryButton>
                      Continue <ArrowRight size={16} />
                    </PrimaryButton>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex items-center justify-center gap-1.5 w-full text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                  </form>
                </motion.div>
              )}

              {/* STEP 4: New Password */}
              {step === 4 && (
                <motion.div key="s4" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.22 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 border border-orange-200 dark:border-orange-300/20 text-orange-600 dark:text-orange-300 mb-5">
                    <Sparkles size={19} />
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-semibold font-Playfair">Set New Password</h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
                    Choose a strong password with at least 8 characters.
                  </p>

                  <form onSubmit={handleNewPasswordSubmit} className="space-y-4">
                    <div>
                      <Field
                        id="new-password"
                        label="New password"
                        icon={Lock}
                        type={show.new ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Create new password"
                        disabled={isLoading}
                        trailing={eyeBtn("new")}
                      />
                      <PasswordStrength password={newPassword} />
                    </div>

                    <div>
                      <Field
                        id="confirm-password"
                        label="Confirm new password"
                        icon={Lock}
                        type={show.confirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        disabled={isLoading}
                        successBorder={confirmMatch === true}
                        errorBorder={confirmMatch === false}
                        trailing={eyeBtn("confirm")}
                      />
                      {confirmMatch === false && (
                        <p className="text-[11px] text-red-400 font-semibold mt-1.5">
                          Passwords do not match
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <PrimaryButton>
                        Update Password <CheckCircle size={16} />
                      </PrimaryButton>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex items-center justify-center gap-1.5 w-full text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-300 transition-colors"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                  </form>
                </motion.div>
              )}

              {/* STEP 5: Success */}
              {step === 5 && (
                <motion.div
                  key="s5"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-semibold font-Playfair mb-2">Password Updated!</h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-7">
                    Your account is secure. Redirecting you to login...
                  </p>
                  <div className="w-full bg-zinc-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.5 }}
                      className="bg-orange-500 dark:bg-orange-300 h-full"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-zinc-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-zinc-400 dark:text-zinc-500">
        <span>© {new Date().getFullYear()} Doxtell. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <Link to="/legal" className="hover:text-orange-500 dark:hover:text-orange-300 transition-colors">
            Privacy policy
          </Link>
          <Link to="/legal" className="hover:text-orange-500 dark:hover:text-orange-300 transition-colors">
            Terms of service
          </Link>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            English
          </span>
        </div>
      </footer>
    </div>
  );
};

export default ResetPassword;