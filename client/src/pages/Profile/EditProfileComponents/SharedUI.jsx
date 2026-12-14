import React, { useRef } from "react";
import { User, Camera, ChevronLeft } from "lucide-react";

export const Field = ({ label, children, hint }) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-white/50 font-['Quicksand'] pl-1">
      {label}
    </label>
    {children}
    {hint && <p className="text-[10px] text-gray-400 dark:text-white/30 font-['Quicksand'] pl-1 mt-0.5">{hint}</p>}
  </div>
);

export const Input = ({ icon: Icon, prefix, ...props }) => (
  <div className="relative flex items-center group w-full">
    {Icon && (
      <div className="absolute left-3.5 text-gray-400 dark:text-white/30 group-focus-within:text-rose-800 dark:group-focus-within:text-rose-400 transition-colors">
        <Icon size={16} />
      </div>
    )}
    {prefix && (
      <span className="absolute left-3.5 text-gray-400 dark:text-white/30 text-sm font-semibold select-none pointer-events-none font-['Quicksand']">
        {prefix}
      </span>
    )}
    <input
      {...props}
      className={`w-full bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/10 rounded-xl py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/20 focus:outline-none focus:border-rose-800/50 focus:ring-2 focus:ring-rose-800/10 transition-all font-['Quicksand'] shadow-sm ${
        Icon || prefix ? "pl-9 pr-3.5" : "px-3.5"
      }`}
    />
  </div>
);

export const Select = ({ icon: Icon, options, placeholder, ...props }) => (
  <div className="relative group w-full">
    {Icon && (
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-white/30 group-focus-within:text-rose-800 dark:group-focus-within:text-rose-400 transition-colors z-10 pointer-events-none">
        <Icon size={16} />
      </div>
    )}
    <select
      {...props}
      className="w-full appearance-none bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-9 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-rose-800/50 focus:ring-2 focus:ring-rose-800/10 transition-all cursor-pointer font-['Quicksand'] shadow-sm"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
      <ChevronLeft size={16} className="-rotate-90" />
    </div>
  </div>
);

export const Card = ({ children, className = "" }) => (
  <div className={`bg-white/80 dark:bg-zinc-900/50 backdrop-blur-xl border border-white dark:border-white/5 rounded-2xl relative overflow-hidden shadow-sm dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] ${className}`}>
    {children}
  </div>
);

export const SectionHeader = ({ icon: Icon, title, desc }) => (
  <div className="flex items-center gap-3 mb-5">
    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-rose-50 dark:bg-rose-900/20 text-rose-800 dark:text-rose-400">
      <Icon size={18} />
    </div>
    <div>
      <h3 className="text-base font-bold text-gray-900 dark:text-white font-['Quicksand'] leading-tight">{title}</h3>
      <p className="text-xs text-gray-500 dark:text-white/40 mt-0.5 font-['Quicksand']">{desc}</p>
    </div>
  </div>
);

export const AvatarUploader = ({ preview, onFileChange }) => {
  const ref = useRef();
  return (
    <div className="flex flex-col items-center gap-2.5 flex-shrink-0 w-full sm:w-auto">
      <div className="relative group cursor-pointer" onClick={() => ref.current?.click()}>
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-white dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 shadow-md transition-transform group-hover:scale-105 duration-300">
          {preview ? (
            <img src={preview} alt="avatar" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 dark:text-white/20"><User size={36} strokeWidth={1.5} /></div>
          )}
        </div>
        <div className="absolute inset-0 rounded-2xl bg-rose-900/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Camera size={22} className="text-white drop-shadow-md" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-rose-800 text-white border-2 border-white dark:border-zinc-900 flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
          <Camera size={14} />
        </div>
      </div>
      <p className="text-[10px] text-gray-500 dark:text-white/50 font-['Quicksand'] font-semibold tracking-wider">CHANGE AVATAR</p>
      <input ref={ref} type="file" name="avatar" accept="image/*" className="hidden" onChange={onFileChange} />
    </div>
  );
};

export const SocialRow = ({ icon: Icon, name, placeholder, value, onChange }) => (
  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/10 focus-within:border-rose-800/50 focus-within:ring-2 focus-within:ring-rose-800/10 transition-all w-full shadow-sm">
    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-white/70">
      <Icon size={14} />
    </div>
    <input
      type="text" name={name} value={value} onChange={onChange}
      placeholder={placeholder}
      className="flex-1 min-w-0 bg-transparent text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25 focus:outline-none font-['Quicksand'] px-1"
    />
  </div>
);

export const BioTextarea = ({ value, onChange }) => {
  const max = 200;
  const safeValue = value || "";
  const pct = Math.min((safeValue.length / max) * 100, 100);
  const over = safeValue.length > max;
  return (
    <div className="relative w-full">
      <textarea
        name="bio" value={safeValue} onChange={onChange} rows={3} maxLength={max + 20}
        placeholder="Tell the world about your artistic journey…"
        className="w-full bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/20 focus:outline-none focus:border-rose-800/50 focus:ring-2 focus:ring-rose-800/10 transition-all resize-none font-['Quicksand'] leading-relaxed shadow-sm"
      />
      <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-white/90 dark:bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-gray-100 dark:border-white/10">
        <div className="w-12 h-1 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${over ? "bg-red-500" : pct > 80 ? "bg-amber-500" : "bg-rose-800"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className={`text-[10px] font-bold font-['Quicksand'] ${over ? "text-red-500" : "text-gray-500 dark:text-white/40"}`}>
          {max - safeValue.length}
        </span>
      </div>
    </div>
  );
};