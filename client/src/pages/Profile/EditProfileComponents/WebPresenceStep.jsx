import React from "react";
import { motion } from "framer-motion";
import { Globe, Hash, Link2, ChevronLeft, UserCheck } from "lucide-react";
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube, FiFacebook } from "react-icons/fi";
import { Card, SectionHeader, Field, Input, SocialRow } from "./SharedUI";

export default function WebPresenceStep({ profile, handleChange, onBack, onSave, saving }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
      <Card className="p-4 sm:p-5">
        <SectionHeader icon={Globe} title="Web Presence" desc="Where can people find your work?" />
        <div className="space-y-4">
          <Field label="Portfolio Website" hint="Your primary art portfolio or personal site">
            <Input icon={Link2} name="portfolio" value={profile.portfolio} onChange={handleChange} placeholder="https://yourportfolio.com" />
          </Field>
          <Field label="Personal Website">
            <Input icon={Globe} name="website" value={profile.website} onChange={handleChange} placeholder="https://yoursite.com" />
          </Field>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <SectionHeader icon={Hash} title="Social Profiles" desc="Connect your social accounts" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <SocialRow icon={FiTwitter} name="twitter" value={profile.twitter} onChange={handleChange} placeholder="twitter.com/handle" />
          <SocialRow icon={FiInstagram} name="instagram" value={profile.instagram} onChange={handleChange} placeholder="instagram.com/handle" />
          <SocialRow icon={FiLinkedin} name="linkedin" value={profile.linkedin} onChange={handleChange} placeholder="linkedin.com/in/handle" />
          <SocialRow icon={FiYoutube} name="youtube" value={profile.youtube} onChange={handleChange} placeholder="youtube.com/@channel" />
          <SocialRow icon={FiFacebook} name="facebook" value={profile.facebook} onChange={handleChange} placeholder="facebook.com/profile" />
        </div>
      </Card>

      <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
        <button onClick={onBack} className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-2.5 text-sm font-bold text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-colors">
          <ChevronLeft size={16} /> Back
        </button>
        <motion.button
          whileTap={{ scale: 0.95 }} onClick={onSave} disabled={saving}
          className={`w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-2.5 text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg ${
            saving ? "bg-rose-800/60 text-white cursor-not-allowed" : "bg-rose-900 hover:bg-rose-950 text-white hover:-translate-y-0.5"
          }`}
        >
          {saving ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <UserCheck size={16} />}
          {saving ? "Saving…" : "Save & Complete"}
        </motion.button>
      </div>
    </motion.div>
  );
}