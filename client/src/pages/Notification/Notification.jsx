import React, { useState, useMemo, useCallback, memo } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  UserPlus, Heart, MessageCircle, Image as ImageIcon,
  BookOpen, CheckCheck, BellOff,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import Header from '../../components/common/Header';

/* ---------- static config (outside component = created once) ---------- */

const TYPE_ICON = {
  follow: UserPlus,
  like: Heart,
  comment: MessageCircle,
  post: ImageIcon,
  diary: BookOpen,
};

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'follow', label: 'Follows' },
  { id: 'like', label: 'Likes' },
  { id: 'comment', label: 'Comments' },
];

const GROUP_ORDER = ['Today', 'Yesterday', 'Earlier'];

const EMPTY_COPY = {
  all: 'You’re all caught up.',
  unread: 'No unread notifications.',
  follow: 'No new followers yet.',
  like: 'No likes yet.',
  comment: 'No comments yet.',
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 1, type: 'follow', isRead: false, group: 'Today', time: 'now',
    actor: 'Elena R.', action: 'started following you', following: false,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&auto=format&fit=crop&q=60',
  },
  {
    id: 2, type: 'like', isRead: false, group: 'Today', time: '2h',
    actor: 'Sarah Chen', action: 'loved your artwork “Charcoal Study I”',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&auto=format&fit=crop&q=60',
    thumbnail: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=60&w=96',
  },
  {
    id: 3, type: 'comment', isRead: true, group: 'Yesterday', time: '1d',
    actor: 'David Kim', action: 'commented on your diary entry',
    avatar: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=60&w=96',
    previewText: '“Absolutely stunning use of negative space here…”',
  },
  {
    id: 4, type: 'post', isRead: true, group: 'Yesterday', time: '1d',
    actor: 'Marcus T.', action: 'published a new artwork',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&auto=format&fit=crop&q=60',
    thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=60&w=96',
  },
  {
    id: 5, type: 'diary', isRead: true, group: 'Earlier', time: 'Oct 28',
    actor: 'Aarav K.', action: 'shared a diary entry: “Late Night Studio”',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=96&auto=format&fit=crop&q=60',
  },
];

/* ---------- single row (memoized so only changed rows re-render) ---------- */

const NotificationItem = memo(function NotificationItem({
  n, onOpen, onRemove, onToggleFollow,
}) {
  const Icon = TYPE_ICON[n.type] ?? Heart;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(n.id);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      onRemove(n.id);
    }
  };

  return (
    <motion.li
      layout="position"
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="relative overflow-hidden border-b border-zinc-100 bg-zinc-200 last:border-b-0 dark:border-zinc-800 dark:bg-zinc-800"
    >
      {/* revealed while swiping left */}
      <span className="absolute inset-y-0 right-5 flex items-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Remove
      </span>

      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.5, right: 0 }}
        onDragEnd={(_, info) => {
          if (info.offset.x < -90 || info.velocity.x < -500) onRemove(n.id);
        }}
        onClick={() => onOpen(n.id)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`${n.actor} ${n.action}${n.isRead ? '' : ', unread'}`}
        className={`relative flex cursor-pointer items-center gap-3 px-3.5 py-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-400 ${
          n.isRead
            ? 'bg-white dark:bg-zinc-900'
            : 'bg-zinc-50 dark:bg-zinc-800'
        }`}
      >
        {/* avatar + small type badge */}
        <div className="relative shrink-0">
          <img
            src={n.avatar}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-10 w-10 rounded-full bg-zinc-200 object-cover dark:bg-zinc-700"
          />
          <span className="absolute -bottom-0.5 -right-0.5 grid h-[18px] w-[18px] place-items-center rounded-full bg-white ring-2 ring-white dark:bg-zinc-900 dark:ring-zinc-900">
            <Icon size={10} strokeWidth={2.5} className="text-zinc-600 dark:text-zinc-300" />
          </span>
        </div>

        {/* text */}
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-[14px] leading-snug text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">{n.actor}</span>{' '}
            {n.action}
            <span className="ml-1.5 whitespace-nowrap text-xs text-zinc-400 dark:text-zinc-500">
              {n.time}
            </span>
          </p>
          {n.previewText && (
            <p className="mt-0.5 truncate text-[13px] text-zinc-500 dark:text-zinc-500">
              {n.previewText}
            </p>
          )}
        </div>

        {/* trailing: action / thumbnail / unread dot */}
        <div className="flex shrink-0 items-center gap-2.5">
          {n.type === 'follow' && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFollow(n.id);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                n.following
                  ? 'border border-zinc-300 text-zinc-600 dark:border-zinc-600 dark:text-zinc-300'
                  : 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200'
              }`}
            >
              {n.following ? 'Following' : 'Follow back'}
            </button>
          )}
          {n.thumbnail && (
            <img
              src={n.thumbnail}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-11 w-11 rounded-lg bg-zinc-200 object-cover dark:bg-zinc-700"
            />
          )}
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              n.isRead ? 'bg-transparent' : 'bg-zinc-900 dark:bg-white'
            }`}
          />
        </div>
      </motion.div>
    </motion.li>
  );
});

/* ---------- page ---------- */

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const unreadCount = useMemo(
    () => notifications.reduce((sum, n) => sum + (n.isRead ? 0 : 1), 0),
    [notifications]
  );

  // filter + group in one pass, only when inputs change
  const groups = useMemo(() => {
    const visible = notifications.filter((n) => {
      if (filter === 'all') return true;
      if (filter === 'unread') return !n.isRead;
      return n.type === filter;
    });
    return GROUP_ORDER
      .map((label) => ({ label, items: visible.filter((n) => n.group === label) }))
      .filter((g) => g.items.length > 0);
  }, [notifications, filter]);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => (n.isRead ? n : { ...n, isRead: true })));
    toast.success('All marked as read');
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id && !n.isRead ? { ...n, isRead: true } : n))
    );
  }, []);

  const toggleFollow = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, following: !n.following, isRead: true } : n))
    );
  }, []);

  const removeNotification = useCallback((id) => {
    let removed;
    setNotifications((prev) => {
      removed = prev.find((n) => n.id === id);
      return prev.filter((n) => n.id !== id);
    });
    toast('Notification removed', {
      action: {
        label: 'Undo',
        onClick: () =>
          removed &&
          setNotifications((prev) => [...prev, removed].sort((a, b) => a.id - b.id)),
      },
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden font-Quicksand bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        <Toaster position="top-center" theme="system" />
        <Header />

        <main className="mx-auto max-w-3xl px-2 pb-16 pt-20 sm:px-4 sm:pt-24">
          {/* title row */}
          <div className="mb-3 flex items-center justify-between px-1">
            <h1 className="text-xl font-semibold tracking-tight">
              Notifications
              {unreadCount > 0 && (
                <span className="ml-2 align-middle text-sm font-medium text-zinc-400">
                  {unreadCount} new
                </span>
              )}
            </h1>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <CheckCheck size={14} />
                Mark all read
              </button>
            )}
          </div>

          {/* filters: single scrollable row, no wrapping on mobile */}
          <div
            role="tablist"
            aria-label="Filter notifications"
            className="-mx-3 mb-4 flex gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                      : 'bg-zinc-200/60 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800/70 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* list */}
          {groups.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-20 text-center">
              <BellOff size={22} className="text-zinc-300 dark:text-zinc-600" />
              <p className="text-sm text-zinc-500">{EMPTY_COPY[filter]}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {groups.map((group) => (
                <section key={group.label}>
                  <h2 className="mb-1.5 px-1 text-xs font-medium text-zinc-400">
                    {group.label}
                  </h2>
                  <ul className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                    <AnimatePresence initial={false}>
                      {group.items.map((n) => (
                        <NotificationItem
                          key={n.id}
                          n={n}
                          onOpen={markAsRead}
                          onRemove={removeNotification}
                          onToggleFollow={toggleFollow}
                        />
                      ))}
                    </AnimatePresence>
                  </ul>
                </section>
              ))}
            </div>
          )}
        </main>
      </div>
    </MotionConfig>
  );
}



