import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check } from "lucide-react";
import { Toaster, toast } from "sonner";
import Logo from '../../components/common/Logo.jsx';

// Services
import { getProfileInfo, updateProfile } from "../../service/profile.service";

// Split Step Components
import IdentityStep from "./EditProfileComponents/IdentityStep.jsx";
import InterestsStep from "./EditProfileComponents/InterestsStep.jsx";
import WebPresenceStep from "./EditProfileComponents/WebPresenceStep.jsx";


const STEPS = ["Identity", "Interests", "Web Presence"];

export default function EditProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(0);
  
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [selectedInterests, setSelectedInterests] = useState([]);
  
  const [profile, setProfile] = useState({
    nickname: "", bio: "", location: "", website: "",
    artStyle: "", profession: "", twitter: "", instagram: "", linkedin: "", youtube: "", facebook: "", portfolio: "",
  });

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        const data = await getProfileInfo();
        const userData = data.user || data;
        setProfile({
          nickname: userData.nickname || "", bio: userData.bio || "", location: userData.location || "",
          website: userData.website || "", portfolio: userData.portfolio || "", artStyle: userData.artStyle || "",
          profession: userData.profession || "", twitter: userData.twitter || "", instagram: userData.instagram || "",
          linkedin: userData.linkedin || "", youtube: userData.youtube || "", facebook: userData.facebook || "",
        });
        if (userData.avatar) setAvatarPreview(userData.avatar);
        if (userData.interests && Array.isArray(userData.interests)) setSelectedInterests(userData.interests);
      } catch (error) {
        toast.error("Failed to load profile. Are you logged in?");
      } finally {
        setLoading(false);
      }
    };
    loadProfileData();
  }, []);

  const handleChange = (e) => setProfile(p => ({ ...p, [e.target.name]: e.target.value }));
  
  const handleNickname = (e) => {
    let v = e.target.value.replace(/\s/g, "");
    if (v && !v.startsWith("@")) v = `@${v}`;
    if (v === "@") v = "";
    setProfile(p => ({ ...p, nickname: v }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error("Please select an image file");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image size should be less than 5MB");
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const validateFields = () => {
    if (step === 0 && (!profile.nickname.trim() || profile.nickname.length < 3)) {
      toast.error(profile.nickname ? "Nickname must be at least 3 characters" : "Please enter a nickname");
      return false;
    }
    if (step === 2) {
      const urlFields = ['website', 'portfolio', 'twitter', 'instagram', 'linkedin', 'youtube', 'facebook'];
      for (const field of urlFields) {
        if (profile[field] && !profile[field].startsWith('http')) {
          toast.error(`Please enter a valid URL for ${field} (include http:// or https://)`);
          return false;
        }
      }
    }
    return true;
  };

  const handleNext = (nextStep) => {
    if (validateFields()) {
      setStep(nextStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSave = async () => {
    if (!profile.nickname?.trim()) {
      toast.error("Nickname is required");
      setStep(0);
      return;
    }
    setSaving(true);
    const saveToastId = toast.loading("Saving your profile...");
    try {
      const formData = new FormData();
      Object.keys(profile).forEach(key => { if (profile[key]) formData.append(key, profile[key]); });
      formData.append('interests', JSON.stringify(selectedInterests));
      if (avatarFile) formData.append('profileImage', avatarFile);

      await updateProfile(formData);
      toast.dismiss(saveToastId);
      toast.success("Profile updated successfully!", { duration: 4000, icon: <Check size={16} /> });
      setTimeout(() => navigate("/profile"), 1500);
    } catch (err) {
      toast.dismiss(saveToastId);
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] dark:bg-[#0a0a0a] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-rose-200 dark:border-white/10 border-t-rose-800 dark:border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <Toaster position="top-center" richColors theme="system" />

      <div className="min-h-screen bg-[#f8f9fa] dark:bg-[#0a0a0a] font-['Quicksand'] text-gray-900 dark:text-white transition-colors duration-300 relative overflow-x-hidden">
        {/* Soft Background Gradient (Maroon tint) */}
        <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-rose-50/70 to-transparent dark:from-rose-900/10 pointer-events-none" />

        <header className="sticky top-0 z-40 w-full border-b border-gray-200/50 dark:border-white/[0.05] bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-2xl">
          <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link to="/profile" className="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-300">
                <ChevronLeft size={20} />
              </Link>
              <div className="flex items-center gap-2.5">
                <Logo />
                <h1 className="text-base font-bold tracking-tight">Edit Profile</h1>
              </div>
            </div>
            
            <button onClick={handleSave} disabled={saving} className="hidden sm:block text-sm font-bold text-rose-800 dark:text-rose-400 hover:opacity-70 transition-opacity">
              {saving ? "Saving..." : "Save Now"}
            </button>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-2 py-6 pb-20 relative z-10">
          
          {/* Animated Stepper */}
          <div className="flex p-1 bg-white dark:bg-zinc-900/50 rounded-full mb-6 shadow-sm border border-gray-100 dark:border-white/5 relative">
            {STEPS.map((s, i) => (
              <button
                key={s} onClick={() => { if (i < step || validateFields()) setStep(i); }}
                className={`relative flex-1 py-2 text-[13px] font-bold rounded-full transition-colors z-10 ${
                  step === i ? "text-rose-800 dark:text-rose-400" : "text-gray-500 hover:text-gray-800 dark:text-white/50 dark:hover:text-white"
                }`}
              >
                {step === i && (
                  <motion.div
                    layoutId="activeStep"
                    className="absolute inset-0 bg-rose-50 dark:bg-rose-900/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {s}
              </button>
            ))}
          </div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            {step === 0 && (
              <IdentityStep key="step0" profile={profile} handleChange={handleChange} handleNickname={handleNickname} avatarPreview={avatarPreview} handleAvatarChange={handleAvatarChange} onNext={() => handleNext(1)} />
            )}
            {step === 1 && (
              <InterestsStep key="step1" selectedInterests={selectedInterests} toggleInterest={(tag) => setSelectedInterests(p => p.includes(tag) ? p.filter(t => t !== tag) : [...p, tag])} clearInterests={() => setSelectedInterests([])} onNext={() => handleNext(2)} onBack={() => setStep(0)} />
            )}
            {step === 2 && (
              <WebPresenceStep key="step2" profile={profile} handleChange={handleChange} onBack={() => setStep(1)} onSave={handleSave} saving={saving} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}