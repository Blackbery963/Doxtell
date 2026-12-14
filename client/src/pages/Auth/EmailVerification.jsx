// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { Mail, ArrowRight, RotateCcw, ShieldCheck, Sparkles, Import } from 'lucide-react';
// import { Toaster, toast } from 'sonner';

// import backgroundImage from '../../assets/EmailVerification.jpg'; 
// import logo from '../../assets/Logo.jpeg';

// // Replace with your actual backend URL, or use import.meta.env.VITE_API_URL
// // const API_URL = 'http://localhost:3000/api/auth';
// const API_URL = import.meta.env.VITE_API_BASE_URL

// const EmailVerification = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const email = location.state?.email; 
  
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);
//   const [timer, setTimer] = useState(60);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isResending, setIsResending] = useState(false);
//   const inputRefs = useRef([]);

//   // Safety check: If they land here without an email in state, send them back to register
//   useEffect(() => {
//     if (!email) {
//       toast.error("No email found. Please register first.");
//       navigate('/register'); 
//     }
//   }, [email, navigate]);

//   // Handle the countdown timer
//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   // Handle individual OTP input changes
//   const handleChange = (index, value) => {
//     if (isNaN(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value.substring(value.length - 1);
//     setOtp(newOtp);

//     // Auto-focus next input
//     if (value && index < 5) {
//       inputRefs.current[index + 1].focus();
//     }
//   };

//   // Handle backspace to focus previous input
//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) {
//       inputRefs.current[index - 1].focus();
//     }
//   };

//   // ==========================================
//   // API INTEGRATION: VERIFY OTP
//   // ==========================================
//   const handleVerify = async (e) => {
//     e.preventDefault();
//     const code = otp.join('');
    
//     if (code.length < 6) {
//       toast.error("Please enter the full 6-digit code");
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const response = await fetch(`${API_URL}/api/auth/verify-email`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, otp: code }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Verification failed");
//       }

//       // Success! Save the token (Update your AuthContext here if you have one)
//       localStorage.setItem('accessToken', data.accessToken);
      
//       toast.success("Identity Verified! Welcome to your diary.");
//       navigate('/profile'); 

//     } catch (err) {
//       toast.error(err.message || "Invalid code. Please try again.");
//       setOtp(['', '', '', '', '', '']); // Clear inputs on failure
//       inputRefs.current[0].focus();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ==========================================
//   // API INTEGRATION: RESEND OTP
//   // ==========================================
//   const handleResendOTP = async () => {
//     if (timer > 0 || isResending) return;

//     setIsResending(true);
//     try {
//       const response = await fetch(`${API_URL}/api/auth/resend-otp`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email })
//       });

//       const data = await response.json();

//       if (!response.ok) throw new Error(data.message);

//       toast.success("A new code has been sent to your email!");
//       setTimer(60);
//       setOtp(['', '', '', '', '', '']);
//       inputRefs.current[0].focus();

//     } catch (err) {
//       toast.error(err.message || "Failed to resend code.");
//     } finally {
//       setIsResending(false);
//     }
//   };

//   // If there's no email, don't render the component to prevent errors before the redirect fires
//   if (!email) return null;

//   return (
//     <div className="min-h-screen lg:h-screen bg-gray-50 dark:bg-gray-950 font-['Quicksand'] flex flex-col lg:flex-row overflow-x-hidden">
//       <Toaster position="top-center" richColors theme='system' />

//       {/* SECTION 1: DYNAMIC IMAGE BOX */}
//       <div className="w-full lg:w-1/2 h-[35vh] lg:h-full relative bg-gray-900 shrink-0">
//         <div 
//           className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] hover:scale-105"
//           style={{ backgroundImage: `url(${backgroundImage})` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40" />
        
//         <div className="relative z-10 p-6 lg:p-16 flex flex-col justify-center items-center lg:items-start h-full text-white">
//           <div className="flex items-center gap-3 mb-4">
//             <div className="bg-[#1f7d53] p-1 rounded-lg h-10 w-10 flex items-center justify-center overflow-hidden">
//               <img src={logo} alt="Logo" className='rounded-lg' />
//             </div>
//             <span className="text-xl font-bold tracking-wide font-Eagle">Hearthen</span>
//           </div>
//           <h1 className="text-2xl lg:text-5xl font-bold text-center lg:text-left leading-tight lg:hidden block">
//             Security <span className="text-[#1f7d53]">Verification</span>
//           </h1>
//           <h1 className="text-3xl lg:text-5xl font-bold leading-tight mb-4 hidden lg:block">
//             Protect your <span className="text-[#1f7d53]">art</span>.
//           </h1>
//           <p className="hidden lg:block text-lg text-gray-300 max-w-md">
//             We've sent a unique 6-digit verification code to your email. This ensures your diary stays private and secure.
//           </p>
//         </div>
//       </div>

//       {/* SECTION 2: CONTENT AREA */}
//       <div className="w-full lg:w-1/2 flex flex-col relative z-20 -mt-10 lg:mt-0">
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="flex-1 bg-white dark:bg-gray-950 rounded-t-[2.5rem] lg:rounded-none p-8 lg:p-20 flex flex-col justify-center shadow-2xl lg:shadow-none"
//         >
//           <div className="w-full max-w-md mx-auto">
            
//             <div className="mb-8 text-center lg:text-left">
//               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1f7d53]/10 text-[#1f7d53] text-[10px] font-bold mb-4 uppercase tracking-widest mx-auto lg:mx-0">
//                 <ShieldCheck className="w-3.5 h-3.5" /> Secure Channel
//               </div>
//               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
//                 Check your inbox <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
//               </h2>
//               <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
//                 We sent a 6-digit code to <br />
//                 <span className="text-gray-900 dark:text-white font-bold">{email}</span>
//               </p>
//             </div>

//             <form onSubmit={handleVerify} className="space-y-8">
//               {/* OTP Inputs */}
//               <div className="flex justify-between gap-2 sm:gap-4">
//                 {otp.map((data, index) => (
//                   <input
//                     key={index}
//                     type="text"
//                     maxLength="1"
//                     ref={el => inputRefs.current[index] = el}
//                     value={data}
//                     onChange={e => handleChange(index, e.target.value)}
//                     onKeyDown={e => handleKeyDown(index, e)}
//                     className="w-10 h-12 sm:w-12 sm:h-14 lg:w-14 lg:h-16 text-center text-xl lg:text-2xl font-bold bg-gray-50 dark:bg-gray-800 border-2 border-transparent rounded-xl focus:border-[#1f7d53] focus:bg-white dark:focus:bg-gray-900 focus:ring-4 focus:ring-[#1f7d53]/10 transition-all outline-none text-gray-900 dark:text-white"
//                   />
//                 ))}
//               </div>

//               <div className="space-y-4">
//                 <motion.button
//                   whileHover={{ scale: 1.01 }}
//                   whileTap={{ scale: 0.98 }}
//                   type="submit"
//                   disabled={isLoading}
//                   className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-[#1f7d53]/30 flex items-center justify-center gap-3 transition-all ${
//                     isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1f7d53] hover:bg-[#186642]'
//                   }`}
//                 >
//                   {isLoading ? (
//                     <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   ) : (
//                     <>Verify & Continue <ArrowRight className="w-5 h-5" /></>
//                   )}
//                 </motion.button>

//                 <div className="text-center">
//                   <button
//                     type="button"
//                     disabled={timer > 0 || isResending}
//                     onClick={handleResendOTP}
//                     className={`text-xs flex items-center justify-center gap-2 mx-auto font-bold transition-colors ${
//                       (timer > 0 || isResending) ? 'text-gray-400 cursor-not-allowed' : 'text-[#1f7d53] hover:underline'
//                     }`}
//                   >
//                     <RotateCcw className={`w-3.5 h-3.5 ${timer > 0 || isResending ? '' : 'animate-spin-slow'}`} />
//                     {isResending ? 'Sending...' : (timer > 0 ? `Resend in ${timer}s` : "Resend code")}
//                   </button>
//                 </div>
//               </div>
//             </form>

//             {/* Creative Help Box */}
//             <div className="mt-10 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 flex items-start gap-3">
//               <Mail className="w-5 h-5 text-[#1f7d53] shrink-0" />
//               <div className="text-[11px] text-gray-500 leading-relaxed">
//                 <p>Didn't get the email? Check your <span className="text-gray-800 dark:text-gray-300 font-semibold">Spam folder</span> or try resending. Ensure you used the correct email address.</p>
//               </div>
//             </div>
//           </div>
//         </motion.div>
        
//         {/* Desktop Footer Only */}
//         <div className="hidden lg:block p-8 text-center text-xs text-gray-400">
//            © 2026 Hearthen. Secure Artist Verification.
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmailVerification;



import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Toaster, toast } from "sonner";

import backgroundImage from "../../assets/EmailVerification.jpg";
import BrandLogo from "../../components/common/BrandLogo";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const EmailVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) {
      toast.error("No email found. Please register first.");
      navigate("/register");
    }
  }, [email, navigate]);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = Array(6).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join("");

    if (code.length < 6) {
      toast.error("Please enter the full 6-digit code.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/verify-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: code }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Verification failed");

      localStorage.setItem("accessToken", data.accessToken);
      toast.success("Identity Verified! Welcome to Doxtell.");
      navigate("/profile");
    } catch (err) {
      toast.error(err.message || "Invalid code. Please try again.");
      setOtp(Array(6).fill(""));
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (timer > 0 || isResending) return;

    setIsResending(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      toast.success("A new code has been sent to your email!");
      setTimer(60);
      setOtp(Array(6).fill(""));
      inputRefs.current[0]?.focus();
    } catch (err) {
      toast.error(err.message || "Failed to resend code.");
    } finally {
      setIsResending(false);
    }
  };

  if (!email) return null;

  const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#f2f7fa] dark:bg-[#0b1111] text-[#101c1b] dark:text-[#eef6f8] font-['Quicksand'] transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />

      {/* Ambient Pine-Teal, Royal Blue & Pale Ice Blue Lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#2563eb]/12 dark:bg-[#2563eb]/15 blur-[135px]" />
        <div className="absolute bottom-[-240px] left-[8%] w-[520px] h-[520px] rounded-full bg-[#2a9d84]/15 dark:bg-[#1f7d68]/18 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
        <BrandLogo />
        <Link
          to="/"
          className="text-xs sm:text-sm text-[#526968] dark:text-[#8ea8ab] hover:text-[#1f7d68] dark:hover:text-[#7dd3fc] flex items-center gap-1.5 transition-colors"
        >
          Back to home <ArrowUpRight size={14} />
        </Link>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-14 px-5 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">
        {/* Desktop Left Showcase */}
        <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <div className="flex items-center gap-2.5 mb-7">
              <span className="w-7 h-px bg-[#2563eb] dark:bg-[#5cd1b2]" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#1d6fa5] dark:text-[#bae6fd]">
                Secure Verification
              </span>
            </div>

            <h1 className="text-5xl xl:text-[68px] leading-[1.12] font-semibold font-Playfair tracking-tight">
              Protect your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#1f7d68] via-[#2274a5] to-[#2563eb] dark:from-[#6ee7b7] dark:via-[#7dd3fc] dark:to-[#60a5fa]">
                creative space.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-[#4d6363] dark:text-[#8ea8ab] text-base xl:text-lg leading-relaxed">
              We&apos;ve sent a unique 6-digit verification code to your inbox so your work and profile stay private and secure.
            </p>
          </motion.div>

          {/* Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] xl:h-[340px] flex items-center justify-center my-5"
          >
            <div className="absolute w-64 h-64 bg-[#2563eb]/15 dark:bg-[#2a9d84]/20 blur-[100px] rounded-full" />

            <div className="relative w-[72%] h-[88%] rounded-[45%] overflow-hidden rotate-[-9deg] border border-[#2563eb]/25 dark:border-[#7dd3fc]/20 shadow-[0_15px_70px_rgba(37,99,235,0.14)]">
              <img
                src={backgroundImage}
                alt="Doxtell email verification artwork"
                className="w-full h-full object-cover scale-110"
                style={{ filter: "saturate(0.9) contrast(1.05)" }}
              />
              <div className="absolute inset-0 bg-[#1f7d68]/25 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0b1518]/55 via-transparent to-[#bae6fd]/20" />
            </div>

            <div className="absolute top-7 right-[14%] p-3 rounded-2xl bg-white/70 dark:bg-[#131e1e]/75 backdrop-blur-xl border border-[#cde0e8] dark:border-[#7dd3fc]/20 text-[#2563eb] dark:text-[#6ee7b7] rotate-12">
              <ShieldCheck size={20} />
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-xs text-[#5d7576] dark:text-[#6f898c]">
            <span className="w-8 h-px bg-[#2a9d84]" />
            Verified access to your studio on Doxtell.
          </div>
        </section>

        {/* Mobile Intro Banner */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:hidden relative overflow-hidden rounded-2xl border border-[#cde0e8] dark:border-[#7dd3fc]/15 bg-gradient-to-br from-[#e2eff7] via-[#f2f7fa] to-[#dff0ea] dark:from-[#111d1d] dark:via-[#0f1617] dark:to-[#121c29] px-5 py-6 sm:px-7 sm:py-8"
        >
          <div className="absolute -right-5 -top-8 w-40 h-40 rounded-full bg-[#2563eb]/15 blur-3xl" />
          <img
            src={backgroundImage}
            alt=""
            className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-20 dark:opacity-25 rotate-[-15deg]"
          />
          <div className="relative z-10 max-w-[78%]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1d6fa5] dark:text-[#6ee7b7] mb-3">
              <ShieldCheck size={13} />
              Secure channel
            </div>
            <h1 className="text-3xl sm:text-4xl leading-tight font-semibold font-Playfair">
              Verify your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#1f7d68] to-[#2563eb] dark:from-[#6ee7b7] dark:to-[#93c5fd]">
                creative identity.
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[#4d6363] dark:text-[#8ea8ab] mt-3 leading-relaxed">
              Confirm your email to keep your space safe.
            </p>
          </div>
        </motion.section>

        {/* Right Verification Card */}
        <section className="w-full flex justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[430px] rounded-[22px] sm:rounded-[26px] border border-[#cde0e8] dark:border-[#7dd3fc]/15 bg-white/90 dark:bg-[#111a1a]/80 backdrop-blur-2xl p-5 sm:p-8 lg:p-9 shadow-[0_15px_60px_rgba(16,28,27,0.05)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.45)]"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#1f7d68]/15 to-[#2563eb]/15 border border-[#2563eb]/20 dark:border-[#7dd3fc]/20 text-[#1d6fa5] dark:text-[#7dd3fc] mb-5">
              <Sparkles size={19} />
            </div>

            <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">
              Check your inbox.
            </h2>

            <p className="text-xs sm:text-sm text-[#4d6363] dark:text-[#8ea8ab] mt-2 mb-7 leading-relaxed">
              We sent a 6-digit verification code to{" "}
              <span className="font-semibold text-[#101c1b] dark:text-[#bae6fd] break-all">
                {email}
              </span>
            </p>

            <form onSubmit={handleVerify} className="space-y-6">
              {/* 6-Digit OTP Boxes */}
              <div className="flex justify-between gap-1.5 sm:gap-2.5" onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    ref={(el) => (inputRefs.current[index] = el)}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    disabled={isLoading}
                    className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-xl border outline-none transition-all duration-200 bg-[#f2f7fa] dark:bg-[#0b1111]/85 text-[#101c1b] dark:text-[#eef6f8] disabled:opacity-50 ${
                      digit
                        ? "border-[#1f7d68] dark:border-[#6ee7b7] bg-[#1f7d68]/8 dark:bg-[#6ee7b7]/10"
                        : "border-[#cde0e8] dark:border-[#7dd3fc]/15 focus:border-[#2563eb] dark:focus:border-[#7dd3fc] focus:ring-4 focus:ring-[#2563eb]/10"
                    }`}
                  />
                ))}
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={!isLoading ? { y: -2 } : {}}
                  whileTap={!isLoading ? { scale: 0.99 } : {}}
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-gradient-to-r from-[#1f7d68] to-[#2563eb] hover:from-[#1a6b59] hover:to-[#1d4ed8] dark:from-[#6ee7b7] dark:to-[#93c5fd] dark:hover:from-[#86efac] dark:hover:to-[#bae6fd] text-white dark:text-[#0b1314] font-bold text-sm shadow-lg shadow-[#2563eb]/15 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Continue <ArrowRight size={17} />
                    </>
                  )}
                </motion.button>

                <div className="text-center">
                  <button
                    type="button"
                    disabled={timer > 0 || isResending}
                    onClick={handleResendOTP}
                    className={`text-xs inline-flex items-center justify-center gap-1.5 font-semibold transition-colors ${
                      timer > 0 || isResending
                        ? "text-[#7a9294] dark:text-[#587073] cursor-not-allowed"
                        : "text-[#1d6fa5] dark:text-[#7dd3fc] hover:text-[#1f7d68] dark:hover:text-[#6ee7b7] hover:underline underline-offset-4"
                    }`}
                  >
                    <RotateCcw className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`} />
                    {isResending
                      ? "Sending new code..."
                      : timer > 0
                      ? `Resend code in ${timer}s`
                      : "Resend verification code"}
                  </button>
                </div>
              </div>
            </form>

            {/* Help Note */}
            <div className="mt-7 p-3.5 rounded-xl bg-[#f2f7fa]/90 dark:bg-[#0b1111]/60 border border-[#d6e6ed] dark:border-[#7dd3fc]/10 flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#1f7d68] dark:text-[#6ee7b7] shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#526968] dark:text-[#8ea8ab] leading-relaxed">
                Didn&apos;t receive the email? Check your{" "}
                <span className="font-semibold text-[#101c1b] dark:text-[#e0f2fe]">
                  Spam folder
                </span>{" "}
                or wait for the timer to request a fresh code.
              </p>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-[#cde0e8] dark:border-[#7dd3fc]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-[#5d7576] dark:text-[#6f898c]">
        <span>© {new Date().getFullYear()} Doxtell. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <Link to="/legal" className="hover:text-[#2563eb] dark:hover:text-[#7dd3fc] transition-colors">
            Privacy policy
          </Link>
          <Link to="/legal" className="hover:text-[#2563eb] dark:hover:text-[#7dd3fc] transition-colors">
            Terms of service
          </Link>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1f7d68] to-[#2563eb] dark:from-[#6ee7b7] dark:to-[#93c5fd]" />
            English
          </span>
        </div>
      </footer>
    </div>
  );
};

export default EmailVerification;