import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft, ArrowDown, Download, CheckCircle2, Smartphone, Monitor,
  Share, PlusSquare, WifiOff, RefreshCw, Maximize2, MoreVertical,
  Globe, HardDrive, Settings as SettingsIcon, Sparkles, X, Wifi,
  QrCode, Copy, Check,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';

import Header from '../../components/common/Header.jsx';

const PWA_BENEFITS = [
  {
    icon: Maximize2,
    title: 'Full-Screen Focus',
    desc: 'Runs in its own clean window without browser tabs, bookmarks, or URL bars.',
  },
  {
    icon: HardDrive,
    title: 'Featherweight Footprint',
    desc: 'Uses a fraction of the storage of a native app—no heavy app store downloads.',
  },
  {
    icon: WifiOff,
    title: 'Works on Spotty Networks',
    desc: 'Core layouts and cached assets stay accessible even when your connection drops.',
  },
  {
    icon: RefreshCw,
    title: 'Always Up to Date',
    desc: 'Every Doxtell update ships silently in the background with zero manual patching.',
  },
];

const INSTALL_FLOW_STEPS = [
  {
    icon: SettingsIcon,
    title: 'Go to Settings',
    desc: 'Open your Doxtell Settings page from the navigation menu.',
  },
  {
    icon: Sparkles,
    title: 'Open App Experience',
    desc: 'Scroll to the App Experience section and tap "Install Web App".',
  },
  {
    icon: Download,
    title: 'Download for your device',
    desc: 'Choose Desktop, Android, or iPhone / iPad below to install instantly.',
  },
];

const PLATFORMS = [
  {
    id: 'desktop',
    name: 'Desktop',
    subtitle: 'Windows, macOS & Linux',
    browsers: 'Chrome • Edge • Brave',
    buttonLabel: 'Download for Desktop',
    icon: Monitor,
    supportsQR: false,
    manualSteps: [
      { icon: Download, text: 'Click the install icon on the right side of your browser address bar.' },
      { icon: MoreVertical, text: 'Or open the browser menu and select "Install Doxtell".' },
      { icon: CheckCircle2, text: 'Confirm to pin Doxtell to your dock, taskbar, or app launcher.' },
    ],
  },
  {
    id: 'android',
    name: 'Android',
    subtitle: 'Phones & Tablets',
    browsers: 'Chrome • Brave • Edge',
    buttonLabel: 'Download for Android',
    icon: Smartphone,
    supportsQR: true,
    manualSteps: [
      { icon: MoreVertical, text: 'Tap the three-dot menu in the top-right corner of your browser.' },
      { icon: Download, text: 'Tap "Install app" or "Add to Home screen".' },
      { icon: CheckCircle2, text: 'Tap "Install" to add Doxtell directly to your app drawer.' },
    ],
  },
  {
    id: 'ios',
    name: 'iPhone / iPad',
    subtitle: 'iOS & iPadOS',
    browsers: 'Safari • iOS Browsers',
    buttonLabel: 'Download for iOS',
    icon: Smartphone,
    supportsQR: true,
    manualSteps: [
      { icon: Share, text: 'Tap the Share button in the Safari toolbar.' },
      { icon: PlusSquare, text: 'Scroll down and tap "Add to Home Screen".' },
      { icon: CheckCircle2, text: 'Tap "Add" in the top-right corner to place Doxtell on your home screen.' },
    ],
  },
];

const detectPlatform = () => {
  const ua = window.navigator.userAgent.toLowerCase();
  const isIOS =
    /iphone|ipad|ipod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/android/.test(ua)) return 'android';
  return 'desktop';
};

const InstallApp = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(() => window.__deferredPWAEvent || null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [installingId, setInstallingId] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [highlightDownload, setHighlightDownload] = useState(false);

  // Modal state: { platform, tab: 'qr' | 'steps' }
  const [modalState, setModalState] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const currentPlatform = detectPlatform();
  const isDesktopVisitor = currentPlatform === 'desktop';
  const downloadSectionRef = useRef(null);

  // Deep link encoded inside the QR code so mobile scanners jump straight to downloads
  const mobileInstallUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/install#download`
      : 'https://doxtell.com/install#download';

  useEffect(() => {
    const checkStandalone = () => {
      const standaloneMedia = window.matchMedia('(display-mode: standalone)').matches;
      const iosStandalone = window.navigator.standalone === true;
      setIsInstalled(standaloneMedia || iosStandalone);
    };
    checkStandalone();

    // Auto-scroll when arriving via QR code (#download)
    if (window.location.hash === '#download') {
      const timer = setTimeout(() => {
        downloadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightDownload(true);
        setTimeout(() => setHighlightDownload(false), 1400);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      window.__deferredPWAEvent = e;
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      window.__deferredPWAEvent = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
      toast.success('Doxtell is installed! You can now launch it like a native app.');
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalState(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToDownloads = () => {
    downloadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlightDownload(true);
    setTimeout(() => setHighlightDownload(false), 1400);
  };

  const openModal = (platform, defaultTab = 'steps') => {
    setCopiedLink(false);
    setModalState({ platform, tab: defaultTab });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(mobileInstallUrl);
      setCopiedLink(true);
      toast.success('Install link copied to clipboard');
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      toast.error('Could not copy link');
    }
  };

  const handlePlatformDownload = async (platform) => {
    const isCurrentDevice = platform.id === currentPlatform;

    if (isCurrentDevice && isInstalled) {
      toast.success(`Doxtell is already installed on this ${platform.name} device.`);
      return;
    }

    // Trigger native browser install prompt when on the matching device
    if (isCurrentDevice && deferredPrompt) {
      setInstallingId(platform.id);
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
          toast.success('Installing Doxtell...');
        } else {
          toast.info('Installation cancelled. You can install anytime from here.');
        }

        window.__deferredPWAEvent = null;
        setDeferredPrompt(null);
      } catch {
        openModal(platform, 'steps');
      } finally {
        setInstallingId(null);
      }
      return;
    }

    // Desktop clicking a mobile card -> default to QR code tab
    if (isDesktopVisitor && platform.supportsQR) {
      openModal(platform, 'qr');
      return;
    }

    // Otherwise open manual install steps for that platform
    openModal(platform, 'steps');
  };

  const showQRTabInModal =
    modalState && modalState.platform.supportsQR && modalState.platform.id !== currentPlatform;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />
      <Header />

      <main className="max-w-3xl mx-auto px-2 sm:px-6 pb-24 pt-8 space-y-8">
        {/* Back Navigation */}
        <Link
          to="/settings"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={15} />
          Back to Settings
        </Link>

        {/* ============================================================
            SECTION 1: WHAT IS A PWA? + SKIP TO DOWNLOAD BUTTON
           ============================================================ */}
        <section className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
              <Globe size={12} />
              What is a Web App (PWA)?
            </div>

            <button
              type="button"
              onClick={scrollToDownloads}
              className="
                inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold
                bg-zinc-900 text-white hover:bg-zinc-800
                dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200
                transition-all cursor-pointer shadow-sm
              "
            >
              Download App
              <ArrowDown size={13} />
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-5">
            A website that works like a native app.
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed max-w-2xl">
            A{' '}
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              Progressive Web App (PWA)
            </span>{' '}
            lets your browser install Doxtell directly onto your phone or computer. You get a real
            home-screen icon and a distraction-free full-screen window—without visiting an app store
            or losing hundreds of megabytes of storage.
          </p>

          {/* Visual Comparison: Browser Tab vs. Standalone Web App */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
            <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Browser Tab
                </span>
                <span className="text-[10px] font-medium text-zinc-400">URL bar &amp; tabs</span>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2.5 space-y-2 opacity-75">
                <div className="flex items-center gap-1.5 pb-1.5 border-b border-zinc-100 dark:border-zinc-800">
                  <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <div className="ml-1 h-3.5 flex-1 rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 flex items-center text-[9px] font-mono text-zinc-400">
                    doxtell.com
                  </div>
                </div>
                <div className="h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800/70" />
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-900/15 dark:border-white/15 bg-zinc-50 dark:bg-zinc-950 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  Doxtell Web App
                </span>
                <span className="rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-semibold">
                  Standalone
                </span>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2.5 space-y-2 shadow-sm">
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5">
                    <div className="h-4 w-4 rounded-md bg-zinc-900 dark:bg-white text-[9px] font-black text-white dark:text-zinc-950 flex items-center justify-center">
                      D
                    </div>
                    <span className="text-[10px] font-bold">Doxtell</span>
                  </div>
                  <span className="text-[9px] text-zinc-400">Full Screen</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="col-span-2 h-10 rounded-lg bg-zinc-200/70 dark:bg-zinc-800" />
                  <div className="h-10 rounded-lg bg-zinc-200/40 dark:bg-zinc-800/50" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: BENEFITS
           ============================================================ */}
        <section>
          <div className="px-1 mb-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Benefits
            </p>
            <h2 className="text-lg font-bold tracking-tight mt-0.5">
              Why use Doxtell as an app
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PWA_BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 mb-3.5">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECTION 4: DIRECT PLATFORM DOWNLOAD CARDS (WITH QR)
           ============================================================ */}
        <section
          id="download"
          ref={downloadSectionRef}
          className={`
            rounded-3xl border border-zinc-200/80 dark:border-zinc-800
            bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-sm transition-all duration-500
            ${highlightDownload ? 'ring-2 ring-zinc-900 dark:ring-white' : ''}
          `}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Download Doxtell
              </p>
              <h2 className="text-xl font-bold tracking-tight mt-0.5">
                Choose your platform
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
              {isOnline ? (
                <>
                  <Wifi size={13} className="text-emerald-500" />
                  Ready • v2.4.0
                </>
              ) : (
                <>
                  <WifiOff size={13} className="text-amber-500" />
                  Offline Mode
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon;
              const isCurrent = platform.id === currentPlatform;
              const isInstalledHere = isCurrent && isInstalled;
              const isLoading = installingId === platform.id;
              const canShowQRBadge = isDesktopVisitor && platform.supportsQR;

              return (
                <div
                  key={platform.id}
                  className={`
                    rounded-2xl p-4 flex flex-col justify-between border transition-all
                    ${isCurrent
                      ? 'border-zinc-900 dark:border-zinc-200 bg-zinc-50 dark:bg-zinc-800/50'
                      : 'border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40'}
                  `}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div
                        className={`
                          flex h-10 w-10 items-center justify-center rounded-xl
                          ${isCurrent
                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                            : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'}
                        `}
                      >
                        <Icon size={18} />
                      </div>

                      {isCurrent ? (
                        <span className="rounded-full bg-zinc-900/10 dark:bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-zinc-800 dark:text-zinc-200">
                          Your Device
                        </span>
                      ) : canShowQRBadge ? (
                        <button
                          type="button"
                          onClick={() => openModal(platform, 'qr')}
                          aria-label={`Scan QR code for ${platform.name}`}
                          className="
                            inline-flex items-center gap-1 rounded-full px-2.5 py-1
                            text-[10px] font-semibold border border-zinc-200 dark:border-zinc-700
                            bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300
                            hover:border-zinc-900 hover:text-zinc-900
                            dark:hover:border-zinc-300 dark:hover:text-white
                            transition-colors cursor-pointer
                          "
                        >
                          <QrCode size={11} />
                          Scan QR
                        </button>
                      ) : null}
                    </div>

                    <h3 className="text-base font-bold">{platform.name}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {platform.subtitle}
                    </p>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2">
                      {platform.browsers}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlatformDownload(platform)}
                    disabled={isLoading}
                    className={`
                      mt-5 w-full inline-flex items-center justify-center gap-2
                      rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer
                      disabled:opacity-60
                      ${isInstalledHere
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        : isCurrent
                          ? 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 shadow-sm'
                          : 'bg-white text-zinc-900 border border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'}
                    `}
                  >
                    {isInstalledHere ? (
                      <>
                        <CheckCircle2 size={15} />
                        Installed
                      </>
                    ) : canShowQRBadge ? (
                      <>
                        <QrCode size={14} />
                        Get on {platform.name}
                      </>
                    ) : (
                      <>
                        <Download size={14} />
                        {isLoading ? 'Installing...' : platform.buttonLabel}
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* ============================================================
          QR CODE & INSTALL STEPS MODAL
         ============================================================ */}
      {modalState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="platform-guide-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setModalState(null)}
          />

          <div className="relative w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h3 id="platform-guide-title" className="text-base font-bold">
                  Install on {modalState.platform.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {modalState.platform.browsers}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalState(null)}
                aria-label="Close modal"
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Segmented Tab Switcher (only when QR view applies) */}
            {showQRTabInModal && (
              <div className="px-5 pt-4">
                <div className="grid grid-cols-2 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1">
                  <button
                    type="button"
                    onClick={() => setModalState((prev) => ({ ...prev, tab: 'qr' }))}
                    className={`
                      inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all cursor-pointer
                      ${modalState.tab === 'qr'
                        ? 'bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'}
                    `}
                  >
                    <QrCode size={14} />
                    Scan QR Code
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalState((prev) => ({ ...prev, tab: 'steps' }))}
                    className={`
                      inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all cursor-pointer
                      ${modalState.tab === 'steps'
                        ? 'bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'}
                    `}
                  >
                    <Smartphone size={14} />
                    Install Steps
                  </button>
                </div>
              </div>
            )}

            {/* Modal Body */}
            <div className="p-5">
              {showQRTabInModal && modalState.tab === 'qr' ? (
                <div className="flex flex-col items-center text-center">
                  {/* Always keep a white quiet zone around QR for camera reliability */}
                  <div className="rounded-2xl bg-white p-4 border border-zinc-200 shadow-sm">
                    <QRCodeSVG
                      value={mobileInstallUrl}
                      size={176}
                      bgColor="#ffffff"
                      fgColor="#09090b"
                      level="M"
                    />
                  </div>

                  <p className="text-sm font-semibold mt-4">
                    Point your {modalState.platform.name} camera to scan
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs leading-relaxed">
                    Opens this install page directly on your phone so you can add Doxtell to your
                    home screen in seconds.
                  </p>

                  {/* Copy Link Fallback */}
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="
                      mt-4 w-full inline-flex items-center justify-center gap-2
                      rounded-2xl border border-zinc-200 dark:border-zinc-700
                      bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800
                      py-2.5 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-200
                      transition-colors cursor-pointer
                    "
                  >
                    {copiedLink ? (
                      <>
                        <Check size={14} className="text-emerald-500" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy Install Link
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <ol className="space-y-3">
                  {modalState.platform.manualSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    return (
                      <li
                        key={idx}
                        className="flex items-center gap-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 p-3.5"
                      >
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold">
                          {idx + 1}
                        </div>
                        <StepIcon size={16} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
                        <span className="text-sm text-zinc-800 dark:text-zinc-200">
                          {step.text}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}

              <button
                type="button"
                onClick={() => setModalState(null)}
                className="mt-5 w-full rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstallApp;

