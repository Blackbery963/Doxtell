import React from "react";
import { motion } from "framer-motion";
import { User, MapPin, Briefcase, Palette, ChevronLeft, AtSign, Sparkles } from "lucide-react";
import { Field, Input, Select, Card, SectionHeader, AvatarUploader, BioTextarea } from "./SharedUI";

const artStyles = ["Abstract","Realism","Impressionism","Surrealism","Minimalism","Pop Art","Digital","Cyberpunk","Traditional","Watercolor","Oil Paint"];
const professions = ["Professional Artist","Hobbyist","Student","Instructor","Illustrator","Designer","Curator","Concept Artist"];

export default function IdentityStep({ profile, handleChange, handleNickname, avatarPreview, handleAvatarChange, onNext }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
      <Card className="p-4 sm:p-5">
        <SectionHeader icon={User} title="Public Identity" desc="How you appear to other artists" />
        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          <AvatarUploader preview={avatarPreview} onFileChange={handleAvatarChange} />
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Nickname">
              <Input icon={AtSign} name="nickname" value={profile.nickname} onChange={handleNickname} placeholder="@yourname" />
            </Field>
            <Field label="Profession">
              <Select icon={Briefcase} name="profession" value={profile.profession} onChange={handleChange} placeholder="Select role" options={professions} />
            </Field>
            <Field label="Location">
              <Input icon={MapPin} name="location" value={profile.location} onChange={handleChange} placeholder="City, Country" />
            </Field>
            <Field label="Primary Style">
              <Select icon={Palette} name="artStyle" value={profile.artStyle} onChange={handleChange} placeholder="Select style" options={artStyles} />
            </Field>
          </div>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <SectionHeader icon={Sparkles} title="Artist Bio" desc="Your story in 200 characters" />
        <BioTextarea value={profile.bio} onChange={handleChange} />
      </Card>

      <div className="flex justify-end pt-2">
        <button onClick={onNext} className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-2.5 bg-rose-900 hover:bg-rose-950 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
          Continue <ChevronLeft size={16} className="rotate-180" />
        </button>
      </div>
    </motion.div>
  );
}