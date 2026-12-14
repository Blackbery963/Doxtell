// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { toast, Toaster } from 'sonner';
// import { motion } from 'framer-motion';
// import axios from 'axios'
// import { User, Mail, Phone, Lock, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';
// import backgroundImage from '../../assets/Signup.jpg'
// import Logo from '../../components/common/Logo'

// // api endpoint 

// export const api  = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
//   withCredentials: true
// })

// // ─── Password strength indicator ─────────────────────────────────────────────
// const PasswordStrength = ({ password }) => {
//   if (!password) return null;

//   const checks = [
//     password.length >= 8,
//     /[A-Z]/.test(password),
//     /[a-z]/.test(password),
//     /[0-9]/.test(password),
//     /[^A-Za-z0-9]/.test(password),
//   ];
//   const score = checks.filter(Boolean).length;

//   const levels = [
//     { label: 'Very Weak', colorBar: 'bg-red-500',    colorText: 'text-red-500'    },
//     { label: 'Weak',      colorBar: 'bg-orange-400',  colorText: 'text-orange-400' },
//     { label: 'Fair',      colorBar: 'bg-yellow-400',  colorText: 'text-yellow-500' },
//     { label: 'Good',      colorBar: 'bg-blue-400',    colorText: 'text-blue-500'   },
//     { label: 'Strong',    colorBar: 'bg-[#1f7d53]',   colorText: 'text-[#1f7d53]' },
//   ];

//   const { label, colorBar, colorText } = levels[score - 1] || levels[0];

//   return (
//     <div className="mt-2 px-1 space-y-1.5">
//       <div className="flex gap-1">
//         {levels.map((_, i) => (
//           <div
//             key={i}
//             className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < score ? colorBar : 'bg-gray-200 dark:bg-gray-700'}`}
//           />
//         ))}
//       </div>
//       <div className="flex justify-between items-center">
//         <p className={`text-[11px] font-bold ${colorText}`}>{label}</p>
//         <div className="flex gap-2">
//           {[
//             { ok: checks[0], label: '8+ chars' },
//             { ok: checks[1] && checks[2], label: 'A-z' },
//             { ok: checks[3], label: '0-9' },
//             { ok: checks[4], label: '#!@' },
//           ].map(({ ok, label }) => (
//             <span
//               key={label}
//               className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full transition-all duration-200
//                 ${ok ? 'bg-[#1f7d53]/10 text-[#1f7d53]' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}
//             >
//               {label}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// const Signup = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     phone: '',
//     password: '',
//     confirmPassword: '',
//     agreeToTerms: false,
//   });
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   // --- Validation Logic ---
//   const validateField = (name, value, formData) => {
//     if (name === 'name') return !value.trim() ? 'Name is required' : '';
//     if (name === 'email') {
//       if (!value.trim()) return 'Email is required';
//       return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Invalid email format' : '';
//     }
//     if (name === 'phone') {
//       if (value && !/^\+?[\d\s-]{10,}$/.test(value)) return 'Invalid phone number';
//       return '';
//     }
//     if (name === 'password') {
//       if (!value) return 'Password is required';
//       if (value.length < 8) return 'Minimum 8 characters';
//       const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
//       return !strongPasswordRegex.test(value)
//         ? 'Must include uppercase, lowercase, number, & symbol'
//         : '';
//     }
//     if (name === 'confirmPassword') return value !== formData.password ? 'Passwords do not match' : '';
//     if (name === 'agreeToTerms') return !value ? 'You must agree to the terms' : '';
//     return '';
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     const newValue = type === 'checkbox' ? checked : value;
//     setFormData((prev) => ({ ...prev, [name]: newValue }));
//     setErrors((prev) => ({ ...prev, [name]: validateField(name, newValue, { ...formData, [name]: newValue }) }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     const newErrors = {
//       username: validateField('username', formData.username, formData),
//       email: validateField('email', formData.email, formData),
//       phone: validateField('phone', formData.phone, formData),
//       password: validateField('password', formData.password, formData),
//       confirmPassword: validateField('confirmPassword', formData.confirmPassword, formData),
//       agreeToTerms: validateField('agreeToTerms', formData.agreeToTerms, formData),
//     };

//     setErrors(newErrors);

//     if (Object.values(newErrors).some((error) => error)) {
//       toast.error('Please fix the errors in the form');
//       setIsLoading(false);
//       return;
//     }

//     try {
//       // TODO: Replace this simulated delay with your actual API call to your MERN backend
//       // Example: await axios.post('http://localhost:5000/api/auth/signup', formData);

//       // await new Promise(resolve => setTimeout(resolve, 1500));


//       //  Sennd form data to backend through axios 
//       await api.post( "/api/auth/register", formData, {
//         username: formData.username,
//         email: formData.email,
//         phone: formData.phone,
//         password: formData.password
//       })


//       toast.success('Account created successfully!');
//       navigate('/auth/email-verification', {
//         state: { email: formData.email }
//       });
//     } catch (err) {
//       console.error('Signup error:', err);
//       toast.error(err.response?.data?.message || 'Failed to create account. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const contentVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-['Quicksand'] relative overflow-x-hidden lg:overflow-hidden lg:flex">
//       <Toaster position="top-center" richColors theme='system' />

//       {/* SECTION 1: MOBILE BACKGROUND */}
//       <div className="lg:hidden absolute top-0 left-0 w-full h-[35vh] z-0">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: `url(${backgroundImage || 'https://via.placeholder.com/800x600'})` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent" />
//         <div className="absolute inset-0 flex flex-col items-center justify-center pb-12 text-white">
//           <Logo/>
//           <motion.h1
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//             className="text-xl font-bold font-Eagle tracking-wider shadow-black drop-shadow-lg"
//           >
//             Doxtell
//           </motion.h1>
//         </div>
//       </div>

//       {/* SECTION 2: DESKTOP SIDEBAR */}
//       <div className="hidden lg:flex lg:w-1/2 relative bg-gray-950 overflow-hidden">
//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] hover:scale-105"
//           style={{ backgroundImage: `url(${backgroundImage || 'https://via.placeholder.com/1920x1080'})` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
//         <div className="relative z-10 w-full p-16 flex flex-col justify-between h-full text-white">
//           <div className="flex items-center gap-3">
//             <Logo/>
//             <span className="text-xl font-bold tracking-wider font-Eagle">Doxtell</span>
//           </div>
//           <div className="max-w-md">
//             <h1 className="text-5xl font-bold leading-tight mb-6">
//               Turn your <span className="text-[#1f7d53]">imagination</span> into reality.
//             </h1>
//             <p className="text-lg text-gray-300 leading-relaxed">
//               Join a community of creators. Track your progress, share your masterpieces, and find inspiration every day.
//             </p>
//           </div>
//           <div className="text-sm text-gray-400">
//             © 2025 Hearthen. All rights reserved.
//           </div>
//         </div>
//       </div>

//       {/* SECTION 3: FORM CONTENT */}
//       <div className="w-full lg:w-1/2 flex flex-col relative z-10">
//         <div className="h-[28vh] lg:hidden" />

//         <motion.div
//           variants={contentVariants}
//           initial="hidden"
//           animate="visible"
//           className="flex-1 bg-white dark:bg-gray-950 rounded-t-[2.5rem] lg:rounded-none shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] lg:shadow-none p-6 sm:p-10 lg:p-20 flex flex-col justify-center"
//         >
//           <div className="w-full max-w-lg mx-auto">

//             <div className="mb-8 lg:mb-10 text-center lg:text-left">
//               <div className="lg:hidden w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6" />
//               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center lg:justify-start gap-2">
//                 Create Account <Sparkles className="w-5 h-5 text-[#1f7d53] hidden lg:block" />
//               </h2>
//               <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm lg:text-base">
//                 Join the community and start tracking your art.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-5">

//               {/* Name */}
//               <div className="relative group">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <User className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                 </div>
//                 <input
//                   type="text"
//                   name="username"
//                   value={formData.username}
//                   onChange={handleChange}
//                   placeholder="User Name"
//                   className={`block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border ${errors.username ? 'border-red-400' : 'border-transparent lg:border-gray-200 dark:lg:border-gray-700'} rounded-2xl lg:rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200`}
//                 />
//                 {errors.username && <p className="absolute right-2 top-3.5 text-xs text-red-500 font-medium">{errors.username}</p>}
//               </div>

//               {/* Email */}
//               <div className="relative group">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                 </div>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Email Address"
//                   className={`block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border ${errors.email ? 'border-red-400' : 'border-transparent lg:border-gray-200 dark:lg:border-gray-700'} rounded-2xl lg:rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200`}
//                 />
//                 {errors.email && <p className="absolute right-2 top-3.5 text-xs text-red-500 font-medium">{errors.email}</p>}
//               </div>

//               {/* Phone */}
//               <div className="relative group">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                 </div>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Phone (Optional)"
//                   className={`block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border ${errors.phone ? 'border-red-400' : 'border-transparent lg:border-gray-200 dark:lg:border-gray-700'} rounded-2xl lg:rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200`}
//                 />
//               </div>

//               {/* Password grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                     <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                   </div>
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Password"
//                     className={`block w-full pl-11 pr-10 py-3.5 bg-gray-50 dark:bg-gray-800 border ${errors.password ? 'border-red-400' : 'border-transparent lg:border-gray-200 dark:lg:border-gray-700'} rounded-2xl lg:rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200`}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1"
//                   >
//                     {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                   </button>
//                 </div>

//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                     <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#1f7d53] transition-colors" />
//                   </div>
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     name="confirmPassword"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                     placeholder="Confirm"
//                     className={`block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border ${errors.confirmPassword ? 'border-red-400' : formData.confirmPassword && formData.confirmPassword === formData.password ? 'border-[#1f7d53]' : 'border-transparent lg:border-gray-200 dark:lg:border-gray-700'} rounded-2xl lg:rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-[#1f7d53]/20 focus:border-[#1f7d53] transition-all duration-200`}
//                   />
//                 </div>
//               </div>

//               {/* ── Password strength indicator ── */}
//               <PasswordStrength password={formData.password} />

//               {(errors.password || errors.confirmPassword) && (
//                 <div className="text-xs text-red-500 px-2">
//                   {errors.password && <p>{errors.password}</p>}
//                   {errors.confirmPassword && <p>{errors.confirmPassword}</p>}
//                 </div>
//               )}

//               {/* Terms */}
//               <label className="flex items-start gap-3 p-1 cursor-pointer group">
//                 <div className="relative flex items-center mt-0.5">
//                   <input
//                     type="checkbox"
//                     name="agreeToTerms"
//                     checked={formData.agreeToTerms}
//                     onChange={handleChange}
//                     className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-300 dark:border-gray-600 transition-all checked:border-[#1f7d53] checked:bg-[#1f7d53]"
//                   />
//                   <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100">
//                     <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                       <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   </div>
//                 </div>
//                 <span className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
//                   I agree to the <Link to="/Legal/Terms_Conditions" className="text-[#1f7d53] font-semibold hover:underline">Terms</Link> & <Link to="/Legal/Privacy_Policy" className="text-[#1f7d53] font-semibold hover:underline">Privacy Policy</Link>
//                 </span>
//               </label>
//               {errors.agreeToTerms && <p className="text-xs text-red-500 ml-1">{errors.agreeToTerms}</p>}

//               <motion.button
//                 whileHover={{ scale: 1.01 }}
//                 whileTap={{ scale: 0.98 }}
//                 type="submit"
//                 disabled={isLoading}
//                 className={`w-full py-4 rounded-2xl lg:rounded-xl font-bold text-white shadow-lg shadow-[#1f7d53]/30 flex items-center justify-center gap-3 transition-all ${
//                   isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1f7d53] hover:bg-[#186642] hover:shadow-[#1f7d53]/40'
//                 }`}
//               >
//                 {isLoading ? (
//                   <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                 ) : (
//                   <>Create Account <ArrowRight className="w-5 h-5" /></>
//                 )}
//               </motion.button>
//             </form>

//             <div className="mt-8 text-center">
//               <p className="text-gray-500 dark:text-gray-400 text-sm">
//                 Already have an account?{' '}
//                 <Link to="/auth/login" className="text-[#1f7d53] font-bold hover:underline">
//                   Sign in
//                 </Link>
//               </p>
//             </div>

//             <div className="h-8 lg:hidden" />
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from "sonner";
import axios from "axios";
import {
  User, Mail, Phone, Lock, Eye, EyeOff,
  Sparkles, ArrowRight, AlertCircle, Check,
  ArrowUpRight,
} from "lucide-react";

import backgroundImage from "../../assets/Signup.jpg";
import Logo from "../../components/common/Logo";

// API

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  withCredentials: true,
});

// Shared styles

const inputStyle = (error, success) => `
  w-full h-12 pl-11 pr-11 rounded-xl text-sm
  bg-zinc-50 dark:bg-white/[0.035]
  text-zinc-900 dark:text-white
  placeholder:text-zinc-400 dark:placeholder:text-zinc-600
  border ${error
    ? "border-red-400"
    : success
      ? "border-violet-400"
      : "border-zinc-200 dark:border-white/10"}
  focus:outline-none focus:border-violet-500 dark:focus:border-violet-400
  focus:ring-4 focus:ring-violet-500/10
  transition-all
`;

// Reusable input

const FormField = ({
  label,
  icon: Icon,
  error,
  success,
  trailing,
  ...props
}) => (
  <div className="min-w-0">
    <label
      htmlFor={props.id}
      className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-2"
    >
      {label}
    </label>

    <div className="relative group">
      <Icon
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-violet-500 dark:group-focus-within:text-violet-300 transition-colors"
      />

      <input
        {...props}
        className={inputStyle(error, success)}
      />

      {trailing}
    </div>

    {error && (
      <p className="text-[11px] text-red-500 mt-1.5 ml-1">
        {error}
      </p>
    )}
  </div>
);

// Password strength

const PasswordStrength = ({ password }) => {
  if (!password) return null;

  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const score = checks.filter(Boolean).length;

  const levels = [
    { label: "Very weak", color: "bg-red-500", text: "text-red-500" },
    { label: "Weak", color: "bg-orange-400", text: "text-orange-500" },
    { label: "Fair", color: "bg-yellow-400", text: "text-yellow-600" },
    { label: "Good", color: "bg-indigo-400", text: "text-indigo-500" },
    { label: "Strong", color: "bg-violet-500", text: "text-violet-500" },
  ];

  const level = levels[score - 1] || levels[0];

  return (
    <div className="mt-2 px-1 space-y-2">
      <div className="flex gap-1">
        {levels.map((item, i) => (
          <div
            key={item.label}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i < score
                ? level.color
                : "bg-zinc-200 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div>

      <div className="flex justify-between items-center gap-2">
        <span className={`text-[10px] font-bold ${level.text}`}>
          {level.label}
        </span>

        <div className="flex gap-1.5 flex-wrap justify-end">
          {[
            { ok: checks[0], label: "8+ chars" },
            { ok: checks[1] && checks[2], label: "A-z" },
            { ok: checks[3], label: "0-9" },
            { ok: checks[4], label: "#!@" },
          ].map(({ ok, label }) => (
            <span
              key={label}
              className={`text-[9px] font-semibold px-1.5 py-1 rounded-md ${
                ok
                  ? "bg-violet-500/10 text-violet-600 dark:text-violet-300"
                  : "bg-zinc-100 dark:bg-white/5 text-zinc-400"
              }`}
            >
              {ok && <Check size={9} className="inline mr-0.5" />}
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Signup page

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation

  const validateField = (name, value, data) => {
    if (name === "username") {
      return !value.trim() ? "Username is required" : "";
    }

    if (name === "email") {
      if (!value.trim()) return "Email is required";

      return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? "Invalid email address"
        : "";
    }

    if (name === "phone") {
      return value && !/^\+?[\d\s-]{10,}$/.test(value)
        ? "Invalid phone number"
        : "";
    }

    if (name === "password") {
      if (!value) return "Password is required";
      if (value.length < 8) return "Minimum 8 characters";

      const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

      return !strongPassword.test(value)
        ? "Include uppercase, lowercase, number and symbol"
        : "";
    }

    if (name === "confirmPassword") {
      if (!value) return "Please confirm your password";

      return value !== data.password
        ? "Passwords do not match"
        : "";
    }

    if (name === "agreeToTerms") {
      return !value ? "You must agree to the terms" : "";
    }

    return "";
  };

  // Input changes

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    const updatedData = {
      ...formData,
      [name]: newValue,
    };

    setFormData(updatedData);

    setErrors((prev) => {
      const next = {
        ...prev,
        [name]: validateField(name, newValue, updatedData),
      };

      // Revalidate confirmation if password changes
      if (name === "password" && updatedData.confirmPassword) {
        next.confirmPassword = validateField(
          "confirmPassword",
          updatedData.confirmPassword,
          updatedData
        );
      }

      return next;
    });
  };

  // Submit

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    Object.entries(formData).forEach(([name, value]) => {
      newErrors[name] = validateField(name, value, formData);
    });

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      toast.error("Please fix the errors in the form.");
      return;
    }

    setIsLoading(true);

    try {
      await api.post("/api/auth/register", formData);

      toast.success("Account created successfully!");

      navigate("/auth/email-verification", {
        state: { email: formData.email },
      });
    } catch (err) {
      console.error("Signup error:", err);

      toast.error(
        err.response?.data?.message ||
        "Failed to create account. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-zinc-50 dark:bg-[#090910] text-zinc-900 dark:text-white font-['Quicksand'] transition-colors duration-300">

      <Toaster position="top-center" richColors theme="system" />

      {/* Ambient background */}

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-400/10 dark:bg-indigo-700/10 blur-[130px]" />
        <div className="absolute -bottom-64 left-[10%] w-[500px] h-[500px] rounded-full bg-violet-400/10 dark:bg-violet-700/10 blur-[140px]" />
      </div>

      {/* Header */}

      <header className="relative z-20 h-[68px] sm:h-20 px-5 sm:px-10 lg:px-14 flex items-center justify-between max-w-[1600px] w-full mx-auto shrink-0">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-Eagle font-bold text-lg tracking-wide">
            Doxtell
          </span>
        </Link>

        <Link
          to="/auth/login"
          className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-300 flex items-center gap-1.5 transition-colors"
        >
          Sign in <ArrowUpRight size={14} />
        </Link>
      </header>

      {/* Main layout */}

      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-8 lg:gap-14 px-3 sm:px-10 lg:px-14 py-5 sm:py-8 lg:py-10">

        {/* Desktop introduction */}

        <section className="hidden lg:flex flex-col justify-center max-w-[620px] mx-auto w-full">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-2 mb-7">
              <span className="w-7 h-px bg-indigo-500" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-indigo-600 dark:text-indigo-300">
                A space for your imagination
              </span>
            </div>

            <h1 className="text-5xl xl:text-6xl leading-[1.12] font-semibold font-Playfair tracking-tight">
              Make something
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-400 dark:from-indigo-300 dark:to-violet-300">
                worth sharing.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-zinc-500 dark:text-zinc-400 text-base xl:text-lg leading-relaxed">
              Discover new perspectives, share your creativity
              and find inspiration in a community that celebrates
              imagination.
            </p>
          </motion.div>

          {/* Artwork */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[290px] xl:h-[340px] flex items-center justify-center my-5"
          >
            <div className="absolute w-64 h-64 rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-[100px]" />

            <div className="relative w-[72%] h-[90%] rounded-[45%] overflow-hidden rotate-[8deg] border border-indigo-400/30 shadow-[0_15px_70px_rgba(99,102,241,0.15)]">
              <img
                src={backgroundImage}
                alt="Doxtell creative artwork"
                className="w-full h-full object-cover scale-110"
                style={{
                  filter: "saturate(0.95) hue-rotate(235deg)",
                }}
              />

              <div className="absolute inset-0 bg-indigo-500/20 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 via-transparent to-violet-300/10" />
            </div>

            <div className="absolute top-5 right-[15%] p-3 rounded-2xl bg-white/60 dark:bg-white/[0.05] backdrop-blur-xl border border-white/50 dark:border-white/10 text-indigo-600 dark:text-indigo-300 -rotate-12">
              <Sparkles size={20} />
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
            <span className="w-8 h-px bg-indigo-400" />
            Every great journey starts somewhere.
          </div>
        </section>

        {/* Mobile introduction */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:hidden relative overflow-hidden rounded-2xl border border-indigo-200/70 dark:border-indigo-400/10 bg-gradient-to-br from-indigo-100/80 via-zinc-50 to-violet-100/70 dark:from-indigo-950/40 dark:via-zinc-900 dark:to-violet-950/30 px-5 py-6 sm:px-7 sm:py-8"
        >
          <img
            src={backgroundImage}
            alt=""
            className="absolute right-[-15px] bottom-[-20px] w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-full opacity-25 dark:opacity-30 rotate-12"
            style={{ filter: "saturate(0.95) hue-rotate(235deg)" }}
          />

          <div className="relative z-10 max-w-[78%]">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-indigo-600 dark:text-indigo-300 mb-3">
              <Sparkles size={13} />
              Begin something new
            </div>

            <h1 className="text-3xl sm:text-4xl leading-tight font-semibold font-Playfair">
              Make something
              <span className="block text-indigo-600 dark:text-indigo-300">
                worth sharing.
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
              Your creativity deserves a place to grow.
            </p>
          </div>
        </motion.section>

        {/* Signup card */}

        <section className="w-full flex justify-center">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[490px] rounded-[22px] sm:rounded-[26px] border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-white/[0.035] backdrop-blur-2xl p-5 sm:p-7 lg:p-8 shadow-[0_15px_60px_rgba(0,0,0,0.04)] dark:shadow-[0_25px_100px_rgba(0,0,0,0.3)]"
          >

            {/* Heading */}

            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-100 dark:bg-indigo-400/10 border border-indigo-200 dark:border-indigo-300/20 text-indigo-600 dark:text-indigo-300 mb-4">
              <Sparkles size={19} />
            </div>

            <h2 className="text-2xl sm:text-[28px] font-semibold font-Playfair">
              Create your account.
            </h2>

            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
              Your next creative chapter starts here.
            </p>

            {/* Form */}

            <form onSubmit={handleSubmit} className="space-y-4">

              <FormField
                id="username"
                label="Username"
                icon={User}
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                autoComplete="username"
                error={errors.username}
                disabled={isLoading}
              />

              <FormField
                id="email"
                label="Email address"
                icon={Mail}
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                error={errors.email}
                disabled={isLoading}
              />

              <FormField
                id="phone"
                label="Phone number (optional)"
                icon={Phone}
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                autoComplete="tel"
                error={errors.phone}
                disabled={isLoading}
              />

              {/* Password fields */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <FormField
                  id="password"
                  label="Password"
                  icon={Lock}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  autoComplete="new-password"
                  error={errors.password}
                  disabled={isLoading}
                  trailing={
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-300"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />

                <FormField
                  id="confirmPassword"
                  label="Confirm password"
                  icon={Lock}
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                  error={errors.confirmPassword}
                  success={
                    formData.confirmPassword &&
                    formData.password === formData.confirmPassword &&
                    !errors.confirmPassword
                  }
                  disabled={isLoading}
                  trailing={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-300"
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />

              </div>

              <PasswordStrength password={formData.password} />

              {/* Terms */}

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">

                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="mt-0.5 w-4 h-4 shrink-0 accent-violet-600 cursor-pointer"
                  />

                  <span className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                    I agree to the{" "}
                    <Link
                      to="/Legal/Terms_Conditions"
                      className="font-semibold text-indigo-600 dark:text-indigo-300 hover:underline"
                    >
                      Terms
                    </Link>
                    {" "}and{" "}
                    <Link
                      to="/Legal/Privacy_Policy"
                      className="font-semibold text-indigo-600 dark:text-indigo-300 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </span>

                </label>

                {errors.agreeToTerms && (
                  <p className="text-[11px] text-red-500 mt-2">
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>

              {/* Submit */}

              <motion.button
                whileHover={!isLoading ? { y: -2 } : {}}
                whileTap={!isLoading ? { scale: 0.99 } : {}}
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-xl flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-300 dark:hover:bg-indigo-200 text-white dark:text-[#171322] font-bold text-sm shadow-lg shadow-indigo-500/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight size={17} />
                  </>
                )}
              </motion.button>

            </form>

            {/* Login link */}

            <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-white/[0.08] text-center">
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Already have an account?{" "}
                <Link
                  to="/auth/login"
                  className="font-bold text-indigo-600 dark:text-indigo-300 hover:underline underline-offset-4"
                >
                  Sign in
                </Link>
              </p>
            </div>

          </motion.div>
        </section>

      </main>

      {/* Footer */}

      <footer className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-5 border-t border-zinc-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-zinc-400 dark:text-zinc-500">

        <span>
          © {new Date().getFullYear()} Doxtell. All rights reserved.
        </span>

        <div className="flex items-center gap-5">
          <Link
            to="/Legal/Privacy_Policy"
            className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
          >
            Privacy policy
          </Link>

          <Link
            to="/Legal/Terms_Conditions"
            className="hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
          >
            Terms of service
          </Link>

          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            English
          </span>
        </div>

      </footer>

    </div>
  );
};

export default Signup;
