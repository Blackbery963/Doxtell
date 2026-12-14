// // // // import React, { useState, useEffect } from 'react';
// // // // import { Link, useNavigate } from 'react-router-dom';
// // // // import { motion } from 'framer-motion';
// // // // import { Mail, Lock, LogIn, Sparkles, AlertCircle } from 'lucide-react';
// // // // import { Toaster, toast } from 'sonner';
// // // // import axios from 'axios';

// // // // import Background from '../../assets/Login.jpg'
// // // // import logo from '../../assets/Logo.jpeg'

// // // // const Login = () => {
// // // //   const navigate = useNavigate();
// // // //   const [formData, setFormData] = useState({
// // // //     email: '',
// // // //     password: '', 
// // // //   });
// // // //   const [error, setError] = useState('');
// // // //   const [isLoading, setIsLoading] = useState(false);

// // // //   useEffect(() => {
// // // //     const checkSession = async () => {
// // // //       // Future session check logic goes here
// // // //     };
// // // //     checkSession();
// // // //   }, [navigate]);

// // // //   const handleInputChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // // //     if (error) setError(''); 
// // // //   };

// // // //   const handleLogin = async (e) => {
// // // //   e.preventDefault();

// // // //   if (!formData.email.trim()) {
// // // //     toast.error('Please enter your email address to log in.');
// // // //     return;
// // // //   }

// // // //   if (!formData.password) {
// // // //     toast.error('Please provide your password.');
// // // //     return;
// // // //   }

// // // //   setIsLoading(true);
// // // //   setError('');

// // // //   try {
// // // //     const response = await axios.post(
// // // //       "http://localhost:3000/api/auth/login",
// // // //       {
// // // //         email: formData.email,
// // // //         password: formData.password
// // // //       },
// // // //       {
// // // //         withCredentials: true
// // // //       }
// // // //     );

// // // //     toast.success(response.data.message);

// // // //     // localStorage.setItem("accessToken", response.data.accessToken);

// // // //     navigate('/auth/2fa/Enable2FA');

// // // //   } catch (err) {
// // // //     const errorMessage =
// // // //       err.response?.data?.message || "Login failed. Please try again.";

// // // //     setError(errorMessage);
// // // //     toast.error(errorMessage);
// // // //   } finally {
// // // //     setIsLoading(false);
// // // //   }
// // // // };

// // // //   const contentVariants = {
// // // //     hidden: { opacity: 0, y: 20 },
// // // //     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-['Quicksand'] relative overflow-x-hidden lg:overflow-hidden lg:flex">
      
// // // //       {/* Sonner Toaster */}
// // // //       <Toaster position="top-center" richColors theme='system' />

// // // //       {/* SECTION 1: MOBILE BACKGROUND */}
// // // //       <div className="lg:hidden absolute top-0 left-0 w-full h-[35vh] z-0">
// // // //         <div 
// // // //           className="absolute inset-0 bg-cover bg-center"
// // // //           style={{ backgroundImage: `url(${Background || 'https://via.placeholder.com/800x600'})` }}
// // // //         />
// // // //         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent" />
        
// // // //         <div className="absolute inset-0 flex flex-col items-center justify-center pb-12 text-white">
// // // //           <div className="bg-[#1f7d53] p-1 rounded-lg h-10 w-10 flex items-center justify-center overflow-hidden">
// // // //             <img src={logo} alt="Logo" className='rounded-lg' />
// // // //           </div>
// // // //           <motion.h1 
// // // //             initial={{ opacity: 0, y: 10 }}
// // // //             animate={{ opacity: 1, y: 0 }}
// // // //             transition={{ delay: 0.3 }}
// // // //             className="text-2xl font-bold font-Eagle tracking-wide drop-shadow-md"
// // // //           >
// // // //             Hearthen
// // // //           </motion.h1>
// // // //         </div>
// // // //       </div>

// // // //       {/* SECTION 2: DESKTOP SIDEBAR */}
// // // //       <div className="hidden lg:flex lg:w-1/2 relative bg-gray-950 overflow-hidden">
// // // //         <div 
// // // //           className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-[20s] hover:scale-105"
// // // //           style={{ backgroundImage: `url(${Background || 'https://via.placeholder.com/1920x1080'})` }}
// // // //         />
// // // //         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
// // // //         <div className="relative z-10 w-full p-16 flex flex-col justify-between h-full text-white">
// // // //           <div className="flex items-center gap-3">
// // // //             <div className="bg-[#1f7d53] p-1 rounded-lg h-10 w-10 flex items-center justify-center overflow-hidden">
// // // //               <img src={logo} alt="Logo" className='rounded-lg' />
// // // //             </div>
// // // //             <span className="text-xl font-bold tracking-wide font-Eagle">Hearthen</span>
// // // //           </div>

// // // //           <div className="max-w-md">
// // // //             <h1 className="text-5xl font-bold leading-tight mb-6 font-Quicksand">
// // // //               Welcome back to your <span className="text-[#1f7d53]">studio</span>.
// // // //             </h1>
// // // //             <p className="text-lg text-gray-300 leading-relaxed font-Quicksand">
// // // //               "Every artist was first an amateur." Continue your journey where you left off.
// // // //             </p>
// // // //           </div>
          
// // // //           <div className="text-sm text-gray-400 font-Quicksand">
// // // //             © 2025 Hearthen.
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* SECTION 3: FORM CONTENT */}
// // // //       <div className="w-full lg:w-1/2 flex flex-col relative z-10">
        
// // // //         <div className="h-[28vh] lg:hidden" />

// // // //         <motion.div 
// // // //           variants={contentVariants}
// // // //           initial="hidden"
// // // //           animate="visible"
// // // //           className="flex-1 bg-white dark:bg-gray-950 rounded-t-[2.5rem] lg:rounded-none shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] lg:shadow-none p-6 sm:p-10 lg:p-20 flex flex-col justify-center"
// // // //         >
// // // //           <div className="w-full max-w-md mx-auto">
            
// // // //             <div className="mb-8 lg:mb-10 text-center lg:text-left">
// // // //               <div className="lg:hidden w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6" /> 
              
// // // //               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2 font-Playfair">
// // // //                 Log In <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
// // // //               </h2>
// // // //               <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm lg:text-base font-Quicksand">
// // // //                 Enter your credentials to access your account.
// // // //               </p>
// // // //             </div>

// // // //             {error && (
// // // //               <motion.div 
// // // //                 initial={{ opacity: 0, height: 0 }} 
// // // //                 animate={{ opacity: 1, height: 'auto' }}
// // // //                 className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3"
// // // //               >
// // // //                 <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
// // // //                 <p className="text-sm text-red-600 dark:text-red-300 font-medium font-Quicksand">{error}</p>
// // // //               </motion.div>
// // // //             )}

// // // //             <form onSubmit={handleLogin} className="space-y-5">
              
// // // //               <div className="group">
// // // //                 <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Email</label>
// // // //                 <div className="relative">
// // // //                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
// // // //                   <input
// // // //                     type="email"
// // // //                     name="email"
// // // //                     value={formData.email}
// // // //                     onChange={handleInputChange}
// // // //                     placeholder="artist@example.com"
// // // //                     disabled={isLoading}
// // // //                     /* 'required' attribute has been removed so Sonner can handle the error */
// // // //                     className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200 font-Quicksand"
// // // //                   />
// // // //                 </div>
// // // //               </div>

// // // //               <div className="group">
// // // //                 <div>
// // // //                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Password</label>
// // // //                   <div className="relative">
// // // //                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
// // // //                     <input
// // // //                       type="password"
// // // //                       name="password"
// // // //                       value={formData.password}
// // // //                       onChange={handleInputChange}
// // // //                       placeholder="••••••••"
// // // //                       disabled={isLoading}
// // // //                       /* 'required' attribute has been removed so Sonner can handle the error */
// // // //                       className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200 font-Quicksand"
// // // //                     />
// // // //                   </div>
// // // //                 </div>
// // // //                 <div className="flex items-center justify-between mt-1.5 hover:underline ">
// // // //                   <Link 
// // // //                     to="/auth/forgot-password" 
// // // //                     className="text-xs sm:text-sm font-semibold text-[#1f7d53] hover:underline hover:text-[#155a3b] transition-colors "
// // // //                   >
// // // //                     Forgot Password?
// // // //                   </Link>
// // // //                 </div>
// // // //               </div>

// // // //               <motion.button
// // // //                 whileHover={{ scale: 1.01 }}
// // // //                 whileTap={{ scale: 0.98 }}
// // // //                 type="submit"
// // // //                 disabled={isLoading}
// // // //                 className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-[#1f7d53]/20 flex items-center justify-center gap-2 transition-all font-Quicksand text-lg mt-4 ${
// // // //                   isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1f7d53] hover:bg-[#186642] hover:shadow-[#1f7d53]/40'
// // // //                 }`}
// // // //               >
// // // //                 {isLoading ? (
// // // //                   <div className="flex items-center gap-2">
// // // //                     <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// // // //                     <span>Signing In...</span>
// // // //                   </div>
// // // //                 ) : (
// // // //                   <>
// // // //                     Sign In
// // // //                     <LogIn className="w-5 h-5" />
// // // //                   </>
// // // //                 )}
// // // //               </motion.button>
// // // //             </form>

// // // //             <motion.div 
// // // //               variants={contentVariants} 
// // // //               className="mt-8 text-center"
// // // //             >
// // // //               <p className="text-gray-500 dark:text-gray-400 font-Quicksand">
// // // //                 Don't have an account yet?{' '}
// // // //                 <Link to="/auth/signup" className="text-[#1f7d53] font-bold hover:underline">
// // // //                   Create Account
// // // //                 </Link>
// // // //               </p>
// // // //             </motion.div>
            
// // // //             <div className="h-8 lg:hidden" />
// // // //           </div>
// // // //         </motion.div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Login;







// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Mail,
//   Lock,
//   LogIn,
//   Eye,
//   EyeOff,
//   AlertCircle,
//   ArrowUpRight,
//   Sparkles,
// } from "lucide-react";
// import { Toaster, toast } from "sonner";
// import axios from "axios";

// import Background from "../../assets/Login.jpg";
// import logo from "../../assets/Logo.jpeg";

// const API_URL =
//   import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// const Login = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     if (error) setError("");
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!formData.email.trim()) {
//       toast.error("Please enter your email address.");
//       return;
//     }

//     if (!formData.password) {
//       toast.error("Please provide your password.");
//       return;
//     }

//     setIsLoading(true);
//     setError("");

//     try {
//       const response = await axios.post(
//         `${API_URL}/api/auth/login`,
//         {
//           email: formData.email.trim(),
//           password: formData.password,
//         },
//         {
//           withCredentials: true,
//         }
//       );

//       toast.success(response.data.message);

//       navigate("/auth/2fa/Enable2FA");
//     } catch (err) {
//       const errorMessage =
//         err.response?.data?.message ||
//         "Login failed. Please try again.";

//       setError(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fadeUp = {
//     hidden: { opacity: 0, y: 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.65,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#090910] text-white font-['Quicksand'] selection:bg-violet-400/30">

//       <Toaster position="top-center" richColors theme="dark" />

//       {/* Ambient background */}

//       <div className="fixed inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-64 right-[-10%] w-[650px] h-[650px] rounded-full bg-violet-700/10 blur-[150px]" />

//         <div className="absolute -bottom-80 left-[15%] w-[600px] h-[600px] rounded-full bg-indigo-600/[0.08] blur-[150px]" />

//         <div className="absolute inset-0 opacity-[0.025]"
//           style={{
//             backgroundImage:
//               "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
//             backgroundSize: "24px 24px",
//           }}
//         />
//       </div>

//       {/* Main layout */}

//       <div className="relative z-10 min-h-screen max-w-[1600px] mx-auto flex flex-col px-4 sm:px-8 lg:px-14">

//         {/* Header */}

//         <header className="h-20 flex items-center justify-between shrink-0">

//           <Link to="/" className="flex items-center gap-3 group">

//             <div className="w-9 h-9 rounded-xl overflow-hidden border border-white/10 bg-white/5 p-1">
//               <img
//                 src={logo}
//                 alt="Doxtell"
//                 className="w-full h-full object-cover rounded-lg"
//               />
//             </div>

//             <span className="text-xl font-bold tracking-wide font-Eagle">
//               Doxtell
//             </span>

//           </Link>

//           <Link
//             to="/"
//             className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors"
//           >
//             Back to home
//             <ArrowUpRight size={15} />
//           </Link>

//         </header>

//         {/* Content */}

//         <main className="flex-1 grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-12 lg:gap-16 py-10 lg:py-12">

//           {/* LEFT SIDE */}

//           <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">

//             <motion.div
//               variants={fadeUp}
//               initial="hidden"
//               animate="visible"
//             >

//               <div className="flex items-center gap-2 mb-7">
//                 <span className="w-7 h-px bg-violet-400" />

//                 <span className="text-[10px] uppercase tracking-[0.28em] text-violet-300 font-semibold">
//                   A different kind of social space
//                 </span>
//               </div>

//               <h1 className="text-5xl xl:text-[68px] leading-[1.12] tracking-tight font-semibold font-Playfair">
//                 Your world.
//                 <br />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-indigo-300">
//                   Your perspective.
//                 </span>
//               </h1>

//               <p className="mt-6 max-w-md text-zinc-400 text-base xl:text-lg leading-relaxed">
//                 Explore creativity, discover new perspectives,
//                 and connect with people who see the world
//                 differently.
//               </p>

//             </motion.div>

//             {/* Artwork */}

//             <motion.div
//               initial={{ opacity: 0, scale: 0.85, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               transition={{ duration: 1, delay: 0.25 }}
//               className="relative mt-8 h-[300px] xl:h-[340px] w-full flex items-center justify-center"
//             >

//               {/* Glow */}

//               <div className="absolute w-64 h-64 bg-violet-600/20 rounded-full blur-[100px]" />

//               {/* Artwork image */}

//               <div className="relative w-[75%] h-[90%] overflow-hidden rounded-[48%] rotate-[-9deg] border border-violet-300/20 shadow-[0_0_80px_rgba(139,92,246,0.16)]">

//                 <img
//                   src={Background}
//                   alt="Creative visual artwork"
//                   className="w-full h-full object-cover scale-110"
//                   style={{
//                     filter: "saturate(0.85) hue-rotate(225deg) brightness(0.85)",
//                   }}
//                 />

//                 <div className="absolute inset-0 bg-violet-600/20 mix-blend-color" />

//                 <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/50 via-transparent to-indigo-300/10" />

//               </div>

//               {/* Floating details */}

//               <div className="absolute top-6 right-[12%] w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl flex items-center justify-center text-violet-300 rotate-12">
//                 <Sparkles size={21} />
//               </div>

//               <div className="absolute bottom-8 left-[8%] w-16 h-16 rounded-full border border-violet-300/20 bg-violet-500/10 blur-[1px]" />

//             </motion.div>

//             <div className="flex items-center gap-3 text-xs text-zinc-500">
//               <span className="w-8 h-px bg-violet-400/60" />
//               More than a feed. A world of creativity.
//             </div>

//           </section>

//           {/* RIGHT SIDE */}

//           <section className="w-full flex justify-center">

//             {/* Mobile heading */}

//             <div className="w-full max-w-[430px]">

//               <motion.div
//                 variants={fadeUp}
//                 initial="hidden"
//                 animate="visible"
//                 className="lg:hidden mb-9"
//               >
//                 <div className="flex items-center gap-2 text-violet-300 text-[10px] uppercase tracking-[0.25em] mb-4">
//                   <Sparkles size={13} />
//                   Your creative space
//                 </div>

//                 <h1 className="text-4xl font-semibold font-Playfair leading-tight">
//                   Your world.
//                   <span className="block text-violet-300">
//                     Your perspective.
//                   </span>
//                 </h1>

//                 <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
//                   A space for creativity, inspiration and
//                   everything worth sharing.
//                 </p>
//               </motion.div>

//               {/* Login card */}

//               <motion.div
//                 variants={fadeUp}
//                 initial="hidden"
//                 animate="visible"
//                 className="relative rounded-[26px] border border-white/[0.12] bg-white/[0.035] backdrop-blur-2xl shadow-[0_25px_100px_rgba(0,0,0,0.35)] p-6 sm:p-9"
//               >

//                 {/* Card glow */}

//                 <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />

//                 {/* Heading */}

//                 <div className="mb-8">

//                   <div className="w-10 h-10 rounded-xl border border-violet-300/20 bg-violet-400/10 flex items-center justify-center text-violet-300 mb-5">
//                     <Sparkles size={19} />
//                   </div>

//                   <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
//                     Welcome back.
//                   </h2>

//                   <p className="text-sm text-zinc-400 mt-2">
//                     Sign in to continue your journey on Doxtell.
//                   </p>

//                 </div>

//                 {/* Error */}

//                 <AnimatePresence>
//                   {error && (
//                     <motion.div
//                       initial={{ opacity: 0, height: 0, y: -5 }}
//                       animate={{ opacity: 1, height: "auto", y: 0 }}
//                       exit={{ opacity: 0, height: 0 }}
//                       className="overflow-hidden mb-5"
//                     >
//                       <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5">
//                         <AlertCircle size={17} className="text-red-400 shrink-0 mt-0.5" />
//                         <p className="text-xs text-red-300">
//                           {error}
//                         </p>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>

//                 {/* Form */}

//                 <form onSubmit={handleLogin} className="space-y-5">

//                   {/* Email */}

//                   <div>
//                     <label
//                       htmlFor="email"
//                       className="block text-xs font-semibold text-zinc-300 mb-2"
//                     >
//                       Email address
//                     </label>

//                     <div className="relative group">

//                       <Mail
//                         size={17}
//                         className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-violet-300 transition-colors"
//                       />

//                       <input
//                         id="email"
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         placeholder="you@example.com"
//                         autoComplete="email"
//                         disabled={isLoading}
//                         className="w-full h-12 pl-11 pr-4 rounded-xl bg-black/20 border border-white/[0.10] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-400/60 focus:ring-4 focus:ring-violet-400/[0.08] transition-all disabled:opacity-50"
//                       />

//                     </div>
//                   </div>

//                   {/* Password */}

//                   <div>

//                     <div className="flex justify-between items-center mb-2">
//                       <label
//                         htmlFor="password"
//                         className="text-xs font-semibold text-zinc-300"
//                       >
//                         Password
//                       </label>
//                     </div>

//                     <div className="relative group">

//                       <Lock
//                         size={17}
//                         className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-violet-300 transition-colors"
//                       />

//                       <input
//                         id="password"
//                         type={showPassword ? "text" : "password"}
//                         name="password"
//                         value={formData.password}
//                         onChange={handleInputChange}
//                         placeholder="Enter your password"
//                         autoComplete="current-password"
//                         disabled={isLoading}
//                         className="w-full h-12 pl-11 pr-12 rounded-xl bg-black/20 border border-white/[0.10] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-400/60 focus:ring-4 focus:ring-violet-400/[0.08] transition-all disabled:opacity-50"
//                       />

//                       <button
//                         type="button"
//                         onClick={() => setShowPassword((prev) => !prev)}
//                         aria-label={showPassword ? "Hide password" : "Show password"}
//                         className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-violet-300 transition-colors"
//                       >
//                         {showPassword ? (
//                           <EyeOff size={17} />
//                         ) : (
//                           <Eye size={17} />
//                         )}
//                       </button>

//                     </div>

//                     <div className="flex justify-end mt-2.5">
//                       <Link
//                         to="/auth/forgot-password"
//                         className="text-xs text-zinc-400 hover:text-violet-300 transition-colors"
//                       >
//                         Forgot password?
//                       </Link>
//                     </div>

//                   </div>

//                   {/* Sign in button */}

//                   <motion.button
//                     whileHover={!isLoading ? { y: -2 } : {}}
//                     whileTap={!isLoading ? { scale: 0.99 } : {}}
//                     type="submit"
//                     disabled={isLoading}
//                     className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-violet-300 hover:bg-violet-200 text-[#171322] font-bold text-sm shadow-[0_5px_25px_rgba(167,139,250,0.15)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {isLoading ? (
//                       <>
//                         <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
//                         Signing in...
//                       </>
//                     ) : (
//                       <>
//                         Sign in
//                         <LogIn size={17} />
//                       </>
//                     )}
//                   </motion.button>

//                 </form>

//                 {/* Signup */}

//                 <div className="mt-6 text-center">
//                   <p className="text-xs text-zinc-400">
//                     New to Doxtell?{" "}
//                     <Link
//                       to="/auth/signup"
//                       className="font-bold text-violet-300 hover:text-violet-200 transition-colors"
//                     >
//                       Create an account
//                     </Link>
//                   </p>
//                 </div>

//               </motion.div>

//               {/* Bottom note */}

//               <div className="mt-5 text-center">
//                 <p className="text-[10px] text-zinc-600 tracking-wide">
//                   Your creative space is waiting for you.
//                 </p>
//               </div>

//             </div>

//           </section>

//         </main>

//         {/* Footer */}

//         <footer className="min-h-[60px] py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/[0.06] text-[10px] text-zinc-500">

//           <span>
//             © {new Date().getFullYear()} Doxtell. All rights reserved.
//           </span>

//           <div className="flex items-center gap-5">
//             <Link
//               to="/legal"
//               className="hover:text-zinc-200 transition-colors"
//             >
//               Privacy policy
//             </Link>

//             <Link
//               to="/legal"
//               className="hover:text-zinc-200 transition-colors"
//             >
//               Terms of service
//             </Link>

//             <span className="flex items-center gap-1.5">
//               <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
//               English
//             </span>
//           </div>

//         </footer>

//       </div>
//     </div>
//   );
// };

// export default Login;




import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Lock, LogIn, Eye, EyeOff,
  AlertCircle, ArrowUpRight, Sparkles,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import axios from "axios";

import Background from "../../assets/Login.jpg";
import logo from "../../assets/Logo.jpeg";
import BrandLogo from "../../components/common/BrandLogo";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const Field = ({ label, icon: Icon, trailing, ...props }) => (
  <div>
    <label htmlFor={props.id} className="block text-xs font-semibold mb-2 text-zinc-600 dark:text-zinc-300">
      {label}
    </label>
    <div className="relative group">
      <Icon size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-violet-500 dark:group-focus-within:text-violet-300 transition-colors" />
      <input
        {...props}
        className="w-full h-12 pl-11 pr-11 rounded-xl bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-violet-400 dark:focus:border-violet-400/60 focus:ring-4 focus:ring-violet-400/10 transition-all disabled:opacity-50"
      />
      {trailing}
    </div>
  </div>
);

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!formData.password) {
      toast.error("Please provide your password.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email: formData.email.trim(),
          password: formData.password,
        },
        { withCredentials: true }
      );

      toast.success(response.data.message);
      navigate("/auth/2fa/Enable2FA");
    } catch (err) {
      const message =
        err.response?.data?.message || "Login failed. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-zinc-50 dark:bg-[#090910] text-zinc-900 dark:text-white font-['Quicksand'] transition-colors duration-300">

      <Toaster position="top-center" richColors theme="system" />

      {/* Ambient lighting */}

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-400/10 dark:bg-violet-700/10 blur-[130px]" />
        <div className="absolute bottom-[-250px] left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-400/10 dark:bg-indigo-600/[0.08] blur-[140px]" />
      </div>

      {/* Header */}

      <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
        <BrandLogo/>

        <Link to="/" className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 hover:text-violet-500 dark:hover:text-violet-300 flex items-center gap-1.5 transition-colors">
          Back to home <ArrowUpRight size={14} />
        </Link>
      </header>

      {/* Main */}

      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-14 px-3 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">

        {/* Desktop introduction */}

        <section className="hidden lg:flex flex-col justify-center max-w-[650px] mx-auto w-full">

          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <div className="flex items-center gap-2 mb-7">
              <span className="w-7 h-px bg-violet-500" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-violet-600 dark:text-violet-300">
                A different kind of social space
              </span>
            </div>

            <h1 className="text-5xl xl:text-6xl leading-[1.12] font-semibold font-Playfair tracking-tight">
              Your world.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-indigo-400 dark:from-violet-300 dark:to-indigo-300">
                Your perspective.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-zinc-500 dark:text-zinc-400 text-base xl:text-lg leading-relaxed">
              Explore creativity, discover new perspectives,
              and connect with people who see the world differently.
            </p>
          </motion.div>

          {/* Artwork */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] xl:h-[340px] flex items-center justify-center my-5"
          >
            <div className="absolute w-64 h-64 bg-violet-400/20 dark:bg-violet-600/20 blur-[100px] rounded-full" />

            <div className="relative w-[72%] h-[88%] rounded-[45%] overflow-hidden rotate-[-9deg] border border-violet-400/30 shadow-[0_15px_70px_rgba(139,92,246,0.15)]">
              <img
                src={Background}
                alt="Doxtell creative artwork"
                className="w-full h-full object-cover scale-110"
                style={{ filter: "saturate(0.9) hue-rotate(225deg)" }}
              />
              <div className="absolute inset-0 bg-violet-500/20 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/40 via-transparent to-indigo-300/10" />
            </div>

            <div className="absolute top-7 right-[14%] p-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] backdrop-blur-xl border border-white/50 dark:border-white/10 text-violet-600 dark:text-violet-300 rotate-12">
              <Sparkles size={20} />
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
            <span className="w-8 h-px bg-violet-400" />
            More than a feed. A world of creativity.
          </div>
        </section>

        {/* Mobile introduction */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:hidden relative overflow-hidden rounded-2xl border border-violet-200/70 dark:border-violet-400/10 bg-gradient-to-br from-violet-100/80 via-zinc-50 to-indigo-100/70 dark:from-violet-950/40 dark:via-zinc-900 dark:to-indigo-950/30 px-5 py-6 sm:px-7 sm:py-8"
        >
          <div className="absolute -right-5 -top-8 w-40 h-40 rounded-full bg-violet-400/20 blur-3xl" />

          <img
            src={Background}
            alt=""
            className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-25 dark:opacity-30 rotate-[-15deg]"
            style={{ filter: "saturate(0.9) hue-rotate(225deg)" }}
          />

          <div className="relative z-10 max-w-[75%]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-violet-600 dark:text-violet-300 mb-3">
              <Sparkles size={13} />
              Your creative space
            </div>

            <h1 className="text-3xl sm:text-4xl leading-tight font-semibold font-Playfair">
              Your world.
              <span className="block text-violet-600 dark:text-violet-300">
                Your perspective.
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
              A space for creativity, inspiration and everything worth sharing.
            </p>
          </div>
        </motion.section>

        {/* Login form */}

        <section className="w-full flex justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[430px] rounded-[22px] sm:rounded-[26px] border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-white/[0.035] backdrop-blur-2xl p-5 sm:p-8 lg:p-9 shadow-[0_15px_60px_rgba(0,0,0,0.04)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.3)]"
          >

            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-violet-100 dark:bg-violet-400/10 border border-violet-200 dark:border-violet-300/20 text-violet-600 dark:text-violet-300 mb-5">
              <Sparkles size={19} />
            </div>

            <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">
              Welcome back.
            </h2>

            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-7">
              Sign in to continue your journey on Doxtell.
            </p>

            {/* Error */}

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-5"
                >
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-xs">
                    <AlertCircle size={16} className="shrink-0" />
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleLogin} className="space-y-5">

              <Field
                id="email"
                label="Email address"
                icon={Mail}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                autoComplete="email"
                disabled={isLoading}
              />

              <div>
                <Field
                  id="password"
                  label="Password"
                  icon={Lock}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={isLoading}
                  trailing={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  }
                />

                <div className="flex justify-end mt-2.5">
                  <Link
                    to="/auth/forgot-password"
                    className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <motion.button
                whileHover={!isLoading ? { y: -2 } : {}}
                whileTap={!isLoading ? { scale: 0.99 } : {}}
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 dark:bg-violet-300 dark:hover:bg-violet-200 text-white dark:text-[#171322] font-bold text-sm shadow-lg shadow-violet-500/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>Sign in <LogIn size={17} /></>
                )}
              </motion.button>

            </form>

            <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-white/[0.08] text-center">
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                New to Doxtell?{" "}
                <Link
                  to="/auth/signup"
                  className="font-bold text-violet-600 dark:text-violet-300 hover:underline underline-offset-4"
                >
                  Create an account
                </Link>
              </p>
            </div>

          </motion.div>
        </section>

      </main>

      {/* Footer */}

      <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-zinc-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-zinc-400 dark:text-zinc-500">

        <span>© {new Date().getFullYear()} Doxtell. All rights reserved.</span>

        <div className="flex items-center gap-5">
          <Link to="/legal" className="hover:text-violet-500 dark:hover:text-violet-300 transition-colors">
            Privacy policy
          </Link>
          <Link to="/legal" className="hover:text-violet-500 dark:hover:text-violet-300 transition-colors">
            Terms of service
          </Link>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            English
          </span>
        </div>

      </footer>
    </div>
  );
};

export default Login;
