import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    MessageCircle,
    ArrowUpRight,
    X,
    MoreHorizontal,
    Search,
    ChevronDown,
    Edit3,
    ChevronUp
} from "lucide-react";

export default function MiniChatBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Temporary mock data
    const conversations = [
        { id: 1, name: "Sarah Jenkins", avatar: "https://i.pravatar.cc/150?u=4", message: "Hey! Loved your latest creation.", time: "2m", unread: 2, online: true },
        { id: 2, name: "Alex Morgan", avatar: "https://i.pravatar.cc/150?u=1", message: "We should collaborate sometime!", time: "15m", unread: 1, online: true },
        { id: 3, name: "David Wilson", avatar: "https://i.pravatar.cc/150?u=8", message: "Thanks for sharing this.", time: "1h", unread: 0, online: false },
        { id: 4, name: "Emily Rose", avatar: "https://i.pravatar.cc/150?u=5", message: "That looks amazing!", time: "3h", unread: 0, online: true }
    ];

    const unreadCount = conversations.reduce((total, chat) => total + chat.unread, 0);
    const activeUsers = conversations.filter(chat => chat.online);
    const filteredChats = conversations.filter(chat => chat.name.toLowerCase().includes(searchQuery.toLowerCase()));

    // Animation Variants
    const panelVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.95, transformOrigin: "bottom right" },
        visible: { 
            opacity: 1, y: 0, scale: 1, 
            transition: { type: "spring", stiffness: 400, damping: 30, mass: 0.8 } 
        },
        exit: { 
            opacity: 0, y: 15, scale: 0.95, 
            transition: { duration: 0.2, ease: "easeOut" } 
        }
    };

    const listVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <div className="hidden lg:block fixed bottom-6 right-6 z-[100] font-Quicksand">

            {/* EXPANDED CONVERSATION PANEL */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={panelVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute bottom-[80px] right-0 w-[380px] flex flex-col overflow-hidden rounded-[24px] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl border border-zinc-200/80 dark:border-white/10 shadow-2xl shadow-zinc-200/50 dark:shadow-black/60"
                    >
                        {/* PANEL HEADER */}
                        <div className="px-5 pt-5 pb-3">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                                            Messages
                                        </h3>
                                        {unreadCount > 0 && (
                                            <span className="flex h-5 items-center rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 px-2 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                                                {unreadCount} new
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {/* <button aria-label="New message" className="grid h-8 w-8 place-items-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                                        <Edit3 size={15} />
                                    </button>
                                    <button aria-label="More options" className="grid h-8 w-8 place-items-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                                        <MoreHorizontal size={15} />
                                    </button> */}
                                    <button onClick={() => setIsOpen(false)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                                        <X size={15} />
                                    </button>
                                </div>
                            </div>

                            {/* SEARCH */}
                            <div className="group flex h-10 items-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 px-3 ring-1 ring-transparent focus-within:ring-zinc-300 dark:focus-within:ring-zinc-700 transition-all">
                                <Search size={16} className="text-zinc-400 group-focus-within:text-zinc-600 dark:group-focus-within:text-zinc-300" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search messages..."
                                    className="w-full bg-transparent text-[13px] text-zinc-800 placeholder:text-zinc-500 outline-none dark:text-zinc-200 dark:placeholder:text-zinc-500"
                                />
                            </div>
                        </div>

                        {/* ONLINE USERS (Horizontal Scroll) */}
                        {!searchQuery && (
                            <div className="px-5 py-2">
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Active Now</span>
                                </div>
                                <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                    {activeUsers.map(user => (
                                        <Link key={`online-${user.id}`} to="/chat" className="group flex flex-col items-center gap-1.5 shrink-0">
                                            <div className="relative">
                                                <div className="rounded-full p-[2px] bg-gradient-to-tr from-emerald-400 to-teal-500 transition-transform duration-300 group-hover:scale-105">
                                                    <img src={user.avatar} alt={user.name} className="h-12 w-12 rounded-full border-2 border-white object-cover dark:border-zinc-950" />
                                                </div>
                                                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-zinc-950" />
                                            </div>
                                            <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">{user.name.split(" ")[0]}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* CONVERSATION LIST */}
                        <div className="flex-1 overflow-y-auto max-h-[40vh] px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {!searchQuery && (
                                <div className="px-2 pb-2 pt-1 flex justify-between items-center">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Recent</span>
                                </div>
                            )}
                            <motion.div variants={listVariants} initial="hidden" animate="visible" className="flex flex-col gap-1">
                                {filteredChats.length === 0 ? (
                                    <div className="py-8 text-center text-sm text-zinc-500">No conversations found.</div>
                                ) : (
                                    filteredChats.map(chat => (
                                        <motion.div key={chat.id} variants={itemVariants}>
                                            <Link to="/chat" className="group flex items-center gap-3 p-2.5 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
                                                {/* AVATAR */}
                                                <div className="relative shrink-0">
                                                    <img src={chat.avatar} alt={chat.name} className="h-12 w-12 rounded-full object-cover" />
                                                    {chat.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-zinc-950" />}
                                                </div>
                                                
                                                {/* MESSAGE */}
                                                <div className="flex flex-1 flex-col overflow-hidden">
                                                    <div className="flex items-center justify-between">
                                                        <span className="truncate text-[13px] font-bold text-zinc-900 dark:text-zinc-100">{chat.name}</span>
                                                        <span className="shrink-0 text-[10px] font-medium text-zinc-400">{chat.time}</span>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-2 mt-0.5">
                                                        <span className={`truncate text-[12px] ${chat.unread > 0 ? "font-semibold text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"}`}>
                                                            {chat.message}
                                                        </span>
                                                        {chat.unread > 0 && (
                                                            <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white shadow-sm">
                                                                {chat.unread}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))
                                )}
                            </motion.div>
                        </div>

                        {/* PANEL FOOTER */}
                        <div className="border-t border-zinc-100 bg-zinc-50/50 p-3 dark:border-white/10 dark:bg-zinc-900/30">
                            <Link to="/chat" className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 text-[13px] font-semibold text-white shadow-md transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
                                View Full Inbox <ChevronUp size={16} />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* COMPACT FLOATING DOCK */}
            <motion.button
                type="button"
                onClick={() => setIsOpen(prev => !prev)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="group relative flex h-14 items-center gap-3 rounded-full border border-zinc-200/80 bg-white/95 px-3 pr-4 shadow-xl shadow-zinc-200/50 backdrop-blur-2xl transition-all duration-300 dark:border-white/10 dark:bg-zinc-900/95 dark:shadow-black/50"
            >
                {/* ICON */}
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-800 transition-colors group-hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:bg-zinc-700">
                    <MessageCircle size={18} strokeWidth={2} />
                    {unreadCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 animate-pulse rounded-full border-2 border-white bg-indigo-500 dark:border-zinc-900" />
                    )}
                </div>

                {/* LABEL */}
                <div className="flex flex-col text-left mr-2">
                    <div className="flex items-center gap-1.5">
                        <span className="text-[13px] font-bold tracking-tight text-zinc-900 dark:text-white">Messages</span>
                        {unreadCount > 0 && (
                            <span className="flex h-[18px] items-center rounded-full bg-indigo-500/10 px-1.5 text-[10px] font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                                {unreadCount}
                            </span>
                        )}
                    </div>
                </div>

                {/* AVATARS */}
                <div className="flex items-center -space-x-2 border-l border-zinc-200 pl-3 dark:border-zinc-700">
                    {activeUsers.slice(0, 3).map((user, i) => (
                        <img
                            key={`dock-${user.id}`}
                            src={user.avatar}
                            alt=""
                            className="h-7 w-7 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-900"
                            style={{ zIndex: 3 - i }}
                        />
                    ))}
                </div>

                {/* TOGGLE ICON */}
                <div className="ml-1 text-zinc-400 transition-transform duration-300 group-hover:text-zinc-800 dark:group-hover:text-zinc-200">
                    {isOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                </div>
            </motion.button>
        </div>
    );
}