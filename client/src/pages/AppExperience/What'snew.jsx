import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Sparkles, Zap, Wrench, ShieldCheck,
  Smartphone, CheckCircle2, Calendar, ChevronDown,
  ChevronUp, ArrowUpRight,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';

import Header from '../../components/common/Header.jsx';

const FILTERS = [
  { id: 'all', label: 'All Updates' },
  { id: 'feature', label: 'New Features' },
  { id: 'improvement', label: 'Improvements' },
  { id: 'fix', label: 'Fixes' },
];

const TAG_STYLES = {
  feature: {
    label: 'New',
    icon: Sparkles,
    badge: 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950',
  },
  improvement: {
    label: 'Improved',
    icon: Zap,
    badge: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  },
  fix: {
    label: 'Fixed',
    icon: Wrench,
    badge: 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800/70 dark:text-zinc-400',
  },
};

const RELEASES = [
  {
    version: '2.4.0',
    date: 'December 2026',
    title: 'Control Center & Web App Experience',
    summary:
      'A redesigned Bento settings hub, installable Progressive Web App support, and sharper dark mode contrast across every screen.',
    isLatest: true,
    highlights: [
      {
        icon: ShieldCheck,
        title: 'Live Security Posture',
        desc: 'Track 2FA and account privacy at a glance inside Settings.',
      },
      {
        icon: Smartphone,
        title: 'Installable Web App',
        desc: 'Launch Doxtell full-screen from your home screen with offline caching.',
        link: '/install',
        linkLabel: 'Install now',
      },
    ],
    changes: [
      {
        type: 'feature',
        title: 'Bento Control Center in Settings',
        desc: 'Instant search with the "/" shortcut, category pills, and one-tap theme switching.',
      },
      {
        type: 'feature',
        title: 'Dedicated PWA Installation Hub',
        desc: 'One-click browser install on Chromium devices plus guided home-screen steps for iOS.',
      },
      {
        type: 'improvement',
        title: 'Uniform Community Cards',
        desc: 'Consistent card heights and cleaner popover layering in the Community Hub.',
      },
      {
        type: 'fix',
        title: 'Modal Keyboard Accessibility',
        desc: 'Pressing Escape now cleanly dismisses language and confirmation dialogs.',
      },
    ],
  },
  {
    version: '2.3.0',
    date: 'November 2026',
    title: 'Distraction-Free Reading & Galleries',
    summary:
      'Faster Bento media grids, smoother page transitions, and refined typography for long-form diaries.',
    isLatest: false,
    highlights: [],
    changes: [
      {
        type: 'feature',
        title: 'Multi-Step Publish Bar',
        desc: 'Floating bottom bar with live loading, disabled, and published states.',
      },
      {
        type: 'improvement',
        title: 'Faster Media Loading',
        desc: 'Reduced initial bundle size and lazy-loaded gallery thumbnails.',
      },
      {
        type: 'fix',
        title: 'Header Layering on Community Pages',
        desc: 'Resolved logo z-index overlap against full-bleed cover banners.',
      },
    ],
  },
  {
    version: '2.2.0',
    date: 'October 2026',
    title: 'Welcome to Doxtell',
    summary:
      'New brand identity, custom REST API migration, and upgraded session security.',
    isLatest: false,
    highlights: [],
    changes: [
      {
        type: 'feature',
        title: 'Two-Factor Authentication Flow',
        desc: 'Added authenticator app setup and active device session monitoring.',
      },
      {
        type: 'improvement',
        title: 'Monochromatic Zinc Theme',
        desc: 'Unified light and dark palettes with softer surface borders.',
      },
    ],
  },
];

const WhatsNew = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedVersions, setExpandedVersions] = useState({ '2.4.0': true, '2.3.0': true });
  const [acknowledged, setAcknowledged] = useState(false);

  const toggleVersion = (version) => {
    setExpandedVersions((prev) => ({ ...prev, [version]: !prev[version] }));
  };

  const latestRelease = RELEASES[0];

  const filteredReleases = RELEASES.map((release) => ({
    ...release,
    changes:
      activeFilter === 'all'
        ? release.changes
        : release.changes.filter((c) => c.type === activeFilter),
  })).filter((release) => release.changes.length > 0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pb-24 pt-8">
        {/* Back Link */}
        <Link
          to="/settings"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={15} />
          Back to Settings
        </Link>

        {/* --- HERO SPOTLIGHT (LATEST RELEASE) --- */}
        <section className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 dark:bg-zinc-900/10 px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 dark:bg-emerald-600 animate-pulse" />
              Latest Release • v{latestRelease.version}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs opacity-70">
              <Calendar size={13} />
              {latestRelease.date}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-5">
            {latestRelease.title}
          </h1>
          <p className="text-sm opacity-75 mt-2 max-w-xl leading-relaxed">
            {latestRelease.summary}
          </p>

          {/* Mini Feature Bento inside Hero */}
          {latestRelease.highlights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              {latestRelease.highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/10 dark:bg-zinc-900/5 border border-white/10 dark:border-zinc-900/10 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <Icon size={18} className="opacity-90 mb-2.5" />
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs opacity-70 mt-1">{item.desc}</p>
                    </div>
                    {item.link && (
                      <Link
                        to={item.link}
                        className="inline-flex items-center gap-1 text-xs font-semibold mt-3 underline underline-offset-4 opacity-90 hover:opacity-100"
                      >
                        {item.linkLabel}
                        <ArrowUpRight size={13} />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Reaction / Feedback Action */}
          <div className="mt-6 pt-5 border-t border-white/10 dark:border-zinc-900/10 flex items-center justify-between gap-4">
            <span className="text-xs opacity-65">Enjoying the v{latestRelease.version} update?</span>
            <button
              type="button"
              onClick={() => {
                setAcknowledged(true);
                toast.success('Thanks for the feedback!');
              }}
              disabled={acknowledged}
              className={`
                inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all
                ${acknowledged
                  ? 'bg-emerald-500/20 text-emerald-300 dark:text-emerald-700 cursor-default'
                  : 'bg-white text-zinc-950 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800'}
              `}
            >
              <CheckCircle2 size={14} />
              {acknowledged ? 'Noted' : 'Love it'}
            </button>
          </div>
        </section>

        {/* --- FILTER PILLS --- */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`
                  shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all
                  ${isActive
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}
                `}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* --- RELEASE CHANGELOG TIMELINE --- */}
        <div className="space-y-5">
          {filteredReleases.map((release) => {
            const isOpen = expandedVersions[release.version] ?? false;
            return (
              <article
                key={release.version}
                className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden"
              >
                {/* Release Header */}
                <button
                  type="button"
                  onClick={() => toggleVersion(release.version)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="rounded-xl bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 text-xs font-bold font-mono shrink-0">
                      v{release.version}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold truncate">{release.title}</h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{release.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-zinc-400">
                    <span className="hidden sm:inline text-xs font-medium">
                      {release.changes.length} {release.changes.length === 1 ? 'change' : 'changes'}
                    </span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {/* Change List */}
                {isOpen && (
                  <div className="border-t border-zinc-100 dark:border-zinc-800/80 divide-y divide-zinc-100 dark:divide-zinc-800/70">
                    {release.changes.map((change, idx) => {
                      const tag = TAG_STYLES[change.type];
                      const TagIcon = tag.icon;
                      return (
                        <div key={idx} className="px-5 py-4 flex items-start gap-3.5">
                          <span
                            className={`
                              mt-0.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5
                              text-[10px] font-bold uppercase tracking-wide shrink-0
                              ${tag.badge}
                            `}
                          >
                            <TagIcon size={10} />
                            {tag.label}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {change.title}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                              {change.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default WhatsNew;