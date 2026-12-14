import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Moon, Sun, Globe, Download, Sparkles, ShieldCheck, ShieldAlert,
  Smartphone, Bell, Lock, HelpCircle, FileText, Scale,
  ChevronRight, ExternalLink, LogOut, Cookie, LifeBuoy,
  Info, HardDrive, X, Check, Search, ArrowUpRight,
} from 'lucide-react';
import { FiInstagram, FiLinkedin, FiTwitter, FiYoutube } from 'react-icons/fi';
import axios from 'axios';
import { toast, Toaster } from 'sonner';
import LogoutModel from '../../components/models/model.logout';
import { useTheme } from '../../context/Theme.context.jsx';
import Header from '../../components/common/Header.jsx';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const LANGUAGES = [
  { code: 'en-US', name: 'English (US)', native: 'English', short: 'EN' },
  { code: 'fr', name: 'French', native: 'Français', short: 'FR' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', short: 'हि' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', short: 'বা' },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'app', label: 'App' },
  { id: 'support', label: 'Support & Legal' },
];

// --- Extracted Reusable Components (prevents remounting on state updates) ---

const Toggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={(e) => {
      e.stopPropagation();
      e.preventDefault();
      onChange(!checked);
    }}
    className={`
      relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full
      transition-colors duration-200 focus:outline-none focus-visible:ring-2
      focus-visible:ring-zinc-900 dark:focus-visible:ring-white focus-visible:ring-offset-2
      dark:focus-visible:ring-offset-zinc-900
      ${checked ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-zinc-700'}
    `}
  >
    <span
      className={`
        pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-sm
        transition-transform duration-200
        ${checked
          ? 'translate-x-6 bg-white dark:bg-zinc-900'
          : 'translate-x-1 bg-white dark:bg-zinc-300'}
      `}
    />
  </button>
);

const SettingRow = ({
  icon: Icon,
  label,
  subLabel,
  action,
  badge,
  isDestructive,
  hasChevron = true,
  onClick,
  to,
}) => {
  const content = (
    <>
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`
            flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors
            ${isDestructive
              ? 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400'
              : 'bg-zinc-100 text-zinc-700 group-hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-700'}
          `}
        >
          <Icon size={18} strokeWidth={1.75} />
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium truncate ${
                isDestructive
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-zinc-900 dark:text-zinc-100'
              }`}
            >
              {label}
            </span>
            {badge && (
              <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
                {badge}
              </span>
            )}
          </div>
          {subLabel && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
              {subLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0 ml-3">
        {action}
        {hasChevron && !action && (
          <ChevronRight
            size={16}
            className="text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-zinc-600"
          />
        )}
      </div>
    </>
  );

  const rowClasses = `
    group flex items-center justify-between px-4 py-3.5
    bg-white dark:bg-zinc-900/90
    border-b border-zinc-100 dark:border-zinc-800/80 last:border-0
    transition-colors hover:bg-zinc-50/90 dark:hover:bg-zinc-800/50
    ${to || onClick ? 'cursor-pointer' : ''}
  `;

  if (to) {
    return (
      <Link to={to} className={rowClasses}>
        {content}
      </Link>
    );
  }

  return (
    <div onClick={onClick} className={rowClasses}>
      {content}
    </div>
  );
};

const SocialLink = ({ icon: Icon, label, href = '#' }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="
      p-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800
      bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400
      hover:border-zinc-900 hover:bg-zinc-900 hover:text-white
      dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-900
      transition-all duration-200
    "
  >
    <Icon size={17} strokeWidth={2} />
  </a>
);

// --- Main Settings Page ---

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  // Preferences State
  const [notifications, setNotifications] = useState(true);
  const [privateAccount, setPrivateAccount] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  // UI & Modal State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  // Initialize language from browser locale
  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    const matched = LANGUAGES.find((l) => browserLang.startsWith(l.code.split('-')[0]));
    if (matched) setLanguage(matched);
  }, []);

  // Keyboard shortcuts: "/" focuses search, "Escape" closes language modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isLangModalOpen) {
        setIsLangModalOpen(false);
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLangModalOpen]);

  // Dynamic Security Score for the Bento card
  const securityScore = useMemo(() => {
    let score = 40;
    if (twoFactor) score += 35;
    if (privateAccount) score += 25;
    return score;
  }, [twoFactor, privateAccount]);

  const securityMeta = useMemo(() => {
    if (securityScore >= 90) {
      return {
        label: 'Fortified',
        color: 'text-emerald-600 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        icon: ShieldCheck,
      };
    }
    if (securityScore >= 65) {
      return {
        label: 'Protected',
        color: 'text-amber-600 dark:text-amber-400',
        bar: 'bg-amber-500',
        icon: ShieldCheck,
      };
    }
    return {
      label: 'Needs Review',
      color: 'text-rose-600 dark:text-rose-400',
      bar: 'bg-rose-500',
      icon: ShieldAlert,
    };
  }, [securityScore]);

  const SecurityIcon = securityMeta.icon;

  // Logout Handler (preserved from original)
  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      await axios.post(`${API_URL}/api/auth/logout`, {}, { withCredentials: true });
      localStorage.removeItem('accessToken');
      toast.success('Logged out successfully. See you next time!');
      setIsLogoutModalOpen(false);
      navigate('/auth/login');
    } catch (error) {
      toast.error('Failed to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Structured Settings Data (enables instant search + category filtering)
  const sections = [
    {
      id: 'security',
      title: 'Account & Security',
      items: [
        {
          id: '2fa',
          icon: ShieldCheck,
          label: 'Two-Factor Authentication',
          subLabel: twoFactor ? 'Active • Authenticator protected' : 'Add an extra security layer',
          badge: twoFactor ? 'ON' : undefined,
          action: (
            <div className="flex items-center gap-3">
              <Link
                to="/auth/2fa/enable2fa"
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white underline-offset-4 hover:underline"
              >
                Configure
              </Link>
              <Toggle
                checked={twoFactor}
                onChange={(val) => {
                  setTwoFactor(val);
                  toast.info(val ? 'Two-Factor Auth enabled' : 'Two-Factor Auth paused');
                }}
                label="Toggle Two-Factor Authentication"
              />
            </div>
          ),
          hasChevron: false,
        },
        {
          id: 'sessions',
          icon: Smartphone,
          label: 'Active Sessions',
          subLabel: 'iPhone 15 Pro • Kolkata',
          to: '/check-password',
        },
        {
          id: 'private',
          icon: Lock,
          label: 'Private Account',
          subLabel: privateAccount
            ? 'Only approved followers see your activity'
            : 'Anyone on Doxtell can view your profile',
          onClick: () => setPrivateAccount((prev) => !prev),
          action: (
            <Toggle
              checked={privateAccount}
              onChange={setPrivateAccount}
              label="Toggle Private Account"
            />
          ),
          hasChevron: false,
        },
        {
          id: 'storage',
          icon: HardDrive,
          label: 'Data & Storage',
          subLabel: 'Manage cached files and downloads',
          to: '/settings/storage',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy & Notifications',
      items: [
        {
          id: 'notifications',
          icon: Bell,
          label: 'Push Notifications',
          subLabel: notifications ? 'Alerts and activity updates enabled' : 'All alerts muted',
          onClick: () => setNotifications((prev) => !prev),
          action: (
            <Toggle
              checked={notifications}
              onChange={setNotifications}
              label="Toggle Push Notifications"
            />
          ),
          hasChevron: false,
        },
        {
          id: 'cookies',
          icon: Cookie,
          label: 'Cookie Preferences',
          subLabel: 'Customize tracking and analytics consent',
          to: '/settings/cookies',
        },
        {
          id: 'download-data',
          icon: Download,
          label: 'Download Your Data',
          subLabel: 'Export a copy of your Doxtell archive',
          to: '/settings/download-data',
        },
      ],
    },
    {
      id: 'app',
      title: 'App Experience',
      items: [
        {
          id: 'install',
          icon: Download,
          label: 'Install Web App',
          subLabel: 'Add Doxtell to your home screen for offline access',
          to: '/install',
        },
        {
          id: 'whats-new',
          icon: Sparkles,
          label: "What's New",
          subLabel: 'Version 2.4.0 changelog & highlights',
          to: '/whats-new',
          badge: 'v2.4.0',
        },
      ],
    },
    {
      id: 'support',
      title: 'Support & Legal',
      items: [
        { id: 'help', icon: LifeBuoy, label: 'Help Center', to: '/help' },
        { id: 'faqs', icon: HelpCircle, label: 'FAQs', to: '/faqs' },
        { id: 'about', icon: Info, label: 'About Doxtell', to: '/about' },
        {
          id: 'privacy-policy',
          icon: FileText,
          label: 'Privacy Policy',
          to: '/legal/privacy',
          action: <ExternalLink size={15} className="text-zinc-400" />,
          hasChevron: false,
        },
        {
          id: 'terms',
          icon: Scale,
          label: 'Terms of Service',
          to: '/legal/terms',
          action: <ExternalLink size={15} className="text-zinc-400" />,
          hasChevron: false,
        },
      ],
    },
  ];

  // Filter logic: search overrides category tab so results are never hidden
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSections = sections
    .filter((section) => normalizedQuery || activeCategory === 'all' || section.id === activeCategory)
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        if (!normalizedQuery) return true;
        return (
          item.label.toLowerCase().includes(normalizedQuery) ||
          (item.subLabel && item.subLabel.toLowerCase().includes(normalizedQuery)) ||
          section.title.toLowerCase().includes(normalizedQuery)
        );
      }),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />
      <Header />

      <main className="max-w-3xl mx-auto px-2 sm:px-6 pb-24 pt-24">
        {/* --- PAGE TITLE & SEARCH BAR --- */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              Control Center
            </p>
            <h1 className="text-3xl font-bold tracking-tight mt-1">Settings</h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search settings..."
              className="
                w-full rounded-2xl border border-zinc-200 dark:border-zinc-800
                bg-white dark:bg-zinc-900 py-2.5 pl-10 pr-10 text-sm
                placeholder:text-zinc-400 dark:placeholder:text-zinc-500
                focus:border-zinc-900 dark:focus:border-zinc-500 focus:outline-none
                transition-colors shadow-sm
              "
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X size={15} />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 items-center rounded-md border border-zinc-200 dark:border-zinc-700 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* --- BENTO QUICK-CONTROL DECK (hidden while searching) --- */}
        {!normalizedQuery && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 mb-8">
            {/* Tile 1: Appearance Studio */}
            <button
              type="button"
              onClick={toggleTheme}
              className="
                sm:col-span-5 group relative overflow-hidden rounded-3xl p-5 text-left
                border border-zinc-200/80 dark:border-zinc-800
                bg-white dark:bg-zinc-900 shadow-sm
                hover:border-zinc-300 dark:hover:border-zinc-700 transition-all
              "
            >
              <div className="flex items-start justify-between">
                <div
                  className={`
                    flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300
                    ${theme === 'dark'
                      ? 'bg-indigo-500/15 text-indigo-400'
                      : 'bg-amber-500/15 text-amber-500'}
                  `}
                >
                  {theme === 'dark' ? <Moon size={22} /> : <Sun size={22} />}
                </div>
                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
                  Switch
                </span>
              </div>
              <div className="mt-6">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Appearance</p>
                <p className="text-base font-bold mt-0.5">
                  {theme === 'dark' ? 'Obsidian Dark' : 'Daylight Crisp'}
                </p>
              </div>
            </button>

            {/* Tile 2: Live Security Posture */}
            <div
              className="
                sm:col-span-7 rounded-3xl p-5
                border border-zinc-200/80 dark:border-zinc-800
                bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between
              "
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Security Posture
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <SecurityIcon size={18} className={securityMeta.color} />
                    <span className="text-base font-bold">{securityMeta.label}</span>
                  </div>
                </div>
                <span className={`text-2xl font-extrabold tabular-nums ${securityMeta.color}`}>
                  {securityScore}%
                </span>
              </div>

              <div className="mt-5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${securityMeta.bar}`}
                    style={{ width: `${securityScore}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {securityScore === 100
                    ? '2FA and Private Account are both active.'
                    : 'Enable 2FA and Private Account below to reach 100%.'}
                </p>
              </div>
            </div>

            {/* Tile 3: Language Card */}
            <button
              type="button"
              onClick={() => setIsLangModalOpen(true)}
              className="
                sm:col-span-6 group relative overflow-hidden rounded-3xl p-5 text-left
                border border-zinc-200/80 dark:border-zinc-800
                bg-white dark:bg-zinc-900 shadow-sm
                hover:border-zinc-300 dark:hover:border-zinc-700 transition-all
              "
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-4 text-6xl font-black text-zinc-100 dark:text-zinc-800/70 select-none transition-transform duration-300 group-hover:scale-110"
              >
                {language.short}
              </span>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe size={18} className="text-zinc-500 dark:text-zinc-400" />
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Language
                  </span>
                </div>
                <ChevronRight
                  size={16}
                  className="text-zinc-400 transition-transform group-hover:translate-x-0.5"
                />
              </div>
              <div className="relative mt-4">
                <p className="text-base font-bold">{language.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{language.native}</p>
              </div>
            </button>

            {/* Tile 4: Release Spotlight */}
            <Link
              to="/whats-new"
              className="
                sm:col-span-6 group relative overflow-hidden rounded-3xl p-5
                bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950
                shadow-sm transition-transform hover:-translate-y-0.5
              "
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 dark:bg-zinc-900/10 px-2.5 py-1 text-[11px] font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 dark:bg-sky-600 animate-pulse" />
                  Doxtell v2.4.0
                </span>
                <ArrowUpRight
                  size={18}
                  className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <div className="mt-4">
                <p className="text-base font-bold">See What&apos;s New</p>
                <p className="text-xs opacity-70 mt-0.5">
                  Explore fresh features &amp; performance upgrades
                </p>
              </div>
            </Link>
          </div>
        )}

        {/* --- CATEGORY FILTER PILLS --- */}
        {!normalizedQuery && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 hide-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`
                    shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all
                    ${isActive
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}
                  `}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* --- FILTERED SETTINGS SECTIONS --- */}
        {filteredSections.length > 0 ? (
          <div className="space-y-6">
            {filteredSections.map((section) => (
              <section key={section.id}>
                <h2 className="px-2 mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {section.title}
                </h2>
                <div className="rounded-3xl overflow-hidden shadow-sm border border-zinc-200/80 dark:border-zinc-800">
                  {section.items.map(({ id, ...itemProps }) => (
                    <SettingRow key={id} {...itemProps} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 py-14 text-center">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              No settings match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 text-xs font-semibold text-zinc-900 dark:text-white underline underline-offset-4"
            >
              Clear search
            </button>
          </div>
        )}

        {/* --- DANGER ZONE / LOGOUT --- */}
        {!normalizedQuery && (
          <div className="mt-8 rounded-3xl overflow-hidden shadow-sm border border-red-200/70 dark:border-red-900/40">
            <SettingRow
              onClick={() => setIsLogoutModalOpen(true)}
              icon={LogOut}
              label="Log Out"
              subLabel="Sign out of Doxtell on this device"
              isDestructive
              hasChevron={false}
            />
          </div>
        )}

        <LogoutModel
          isOpen={isLogoutModalOpen}
          onClose={() => setIsLogoutModalOpen(false)}
          onConfirm={handleLogoutConfirm}
          isLoading={isLoggingOut}
        />

        {/* --- FOOTER --- */}
        <footer className="mt-14 pt-8 border-t border-zinc-200/70 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Doxtell v2.4.0</p>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
              Crafted with precision &amp; privacy in mind
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <SocialLink icon={FiInstagram} label="Instagram" />
            <SocialLink icon={FiTwitter} label="Twitter" />
            <SocialLink icon={FiLinkedin} label="LinkedIn" />
            <SocialLink icon={FiYoutube} label="YouTube" />
          </div>
        </footer>
      </main>

      {/* --- LANGUAGE MODAL --- */}
      {isLangModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lang-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsLangModalOpen(false)}
          />

          <div
            className="
              relative w-full max-w-sm bg-white dark:bg-zinc-900
              rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800
              overflow-hidden shadow-2xl flex flex-col max-h-[80vh]
            "
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h3 id="lang-modal-title" className="font-bold text-base">
                  Select Language
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Choose your preferred interface language
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLangModalOpen(false)}
                aria-label="Close language modal"
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto p-2.5 space-y-1">
              {LANGUAGES.map((lang) => {
                const isSelected = language.code === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang);
                      setIsLangModalOpen(false);
                      toast.success(`Language switched to ${lang.name}`);
                    }}
                    className={`
                      w-full flex items-center justify-between px-4 py-3.5 rounded-2xl
                      transition-colors text-left
                      ${isSelected
                        ? 'bg-zinc-100 dark:bg-zinc-800'
                        : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/50'}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-bold">
                        {lang.short}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold">{lang.name}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          {lang.native}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;


