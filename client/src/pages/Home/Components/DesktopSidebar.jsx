// // // DesktopSidebar.jsx
// // import { useState, useEffect } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { Link } from "react-router-dom";
// // import { ChevronLeft, ChevronRight, Plus, LogOut } from "lucide-react";

// // import { spring, glassShell, glassSurface, activeItem, hoverItem, divider } from "./Glass";
// // import { BRAND, MAIN_NAV_ITEMS, FEATURE_ITEMS, BOTTOM_ITEMS } from "./Sidebar";

// // const Tooltip = ({ label, danger = false }) => (
// //   <div
// //     className={`
// //       pointer-events-none absolute left-[calc(100%+12px)] z-50
// //       px-2.5 py-1.5 rounded-[10px] whitespace-nowrap
// //       text-[12px] font-bold tracking-tight shadow-lg
// //       ${danger ? "text-red-500" : "text-zinc-900 dark:text-zinc-100"}
// //       ${glassShell}
// //       opacity-0 invisible -translate-x-1.5
// //       group-hover:opacity-100 group-hover:visible group-hover:translate-x-0
// //       transition-all duration-150 ease-out
// //     `}
// //   >
// //     {label}
// //   </div>
// // );

// // const DesktopNavItem = ({ item, isActive, collapsed, onClick, compact = false }) => {
// //   const Icon = item.icon;
// //   const iconSize = compact ? 16 : 18;

// //   return (
// //     <Link
// //       to={item.path}
// //       onClick={onClick}
// //       className={`
// //         group relative flex items-center cursor-pointer outline-none select-none
// //         rounded-2xl transition-colors duration-200
// //         ${collapsed ? "w-full justify-center" : "w-full px-3"}
// //         ${compact ? "h-8" : "h-10"}
// //         ${isActive ? "text-zinc-900 dark:text-white" : `text-zinc-500 dark:text-zinc-400 ${hoverItem}`}
// //       `}
// //     >
// //       {/* Smooth sliding active backdrop */}
// //       {isActive && (
// //         <motion.div
// //           layoutId="desktop-active-pill"
// //           transition={{ type: "spring", stiffness: 420, damping: 32 }}
// //           className={`absolute inset-0 rounded-2xl ${activeItem}`}
// //         />
// //       )}

// //       <Icon
// //         size={iconSize}
// //         strokeWidth={isActive ? 2.4 : 1.8}
// //         className="relative z-10 shrink-0 transition-transform duration-200 group-hover:scale-110"
// //       />

// //       {!collapsed && (
// //         <motion.span
// //           initial={{ opacity: 0, x: -4 }}
// //           animate={{ opacity: 1, x: 0 }}
// //           exit={{ opacity: 0, x: -4 }}
// //           transition={{ duration: 0.16 }}
// //           className={`relative z-10 ml-2.5 text-[13px] whitespace-nowrap leading-none tracking-wide ${
// //             isActive ? "font-bold" : "font-semibold"
// //           }`}
// //         >
// //           {item.label}
// //         </motion.span>
// //       )}

// //       {collapsed && <Tooltip label={item.label} />}
// //     </Link>
// //   );
// // };

// // const CreateAction = ({ collapsed }) => (
// //   <Link to="/upload" className="block px-2 pt-1.5 pb-1">
// //     <motion.div
// //       animate={{
// //         boxShadow: [
// //           "0 0 0px rgba(101, 0, 11, 0)",
// //           `0 0 16px ${BRAND.maroonGlow}`,
// //           "0 0 0px rgba(101, 0, 11, 0)",
// //         ],
// //       }}
// //       transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
// //       whileHover={{ scale: 1.025 }}
// //       whileTap={{ scale: 0.96 }}
// //       style={{ backgroundColor: BRAND.maroon }}
// //       className={`
// //         group relative flex items-center rounded-[16px] cursor-pointer text-white
// //         ${collapsed ? "w-full h-10 justify-center" : "w-full h-11 px-3.5"}
// //       `}
// //     >
// //       <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.22 }}>
// //         <Plus size={19} strokeWidth={2.5} />
// //       </motion.div>

// //       {!collapsed && (
// //         <span className="ml-2.5 text-[13.5px] font-bold font-Quicksand tracking-tight">
// //           Create
// //         </span>
// //       )}

// //       {collapsed && <Tooltip label="Spark something new" />}
// //     </motion.div>
// //   </Link>
// // );

// // const DesktopSidebar = ({ activeId, onSelect, onOpenLogout, pathname }) => {
// //   const [collapsed, setCollapsed] = useState(false);
// //   const [visible, setVisible] = useState(pathname !== "/");

// //   // Reveal after hero scroll on Home; keep immediately visible on inner pages
// //   useEffect(() => {
// //     if (pathname !== "/") {
// //       setVisible(true);
// //       return;
// //     }
// //     const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.45);
// //     onScroll();
// //     window.addEventListener("scroll", onScroll, { passive: true });
// //     return () => window.removeEventListener("scroll", onScroll);
// //   }, [pathname]);

// //   useEffect(() => {
// //     const onResize = () => setCollapsed(window.innerWidth < 1280);
// //     onResize();
// //     window.addEventListener("resize", onResize);
// //     return () => window.removeEventListener("resize", onResize);
// //   }, []);

// //   return (
// //     <AnimatePresence>
// //       {visible && (
// //         <motion.aside
// //           initial={{ x: -20, opacity: 0 }}
// //           animate={{ x: 0, opacity: 1, width: collapsed ? 62 : 212 }}
// //           exit={{ x: -20, opacity: 0 }}
// //           transition={spring.entry}
// //           style={{ height: "calc(100vh - 100px)" }}
// //           className="hidden lg:flex fixed top-[80px] left-4 z-40 flex-col"
// //         >
// //           {/* No overflow-hidden here so collapsed hover tooltips are never clipped */}
// //           <div className={`${glassShell} rounded-[22px] flex flex-col h-full`}>
// //             {/* Header & Collapse Toggle */}
// //             <div
// //               className={`flex items-center h-12 px-3 shrink-0 ${
// //                 collapsed ? "justify-center" : "justify-between"
// //               }`}
// //             >
// //               {!collapsed && (
// //                 <span className="text-[11px] font-black uppercase font-Quicksand tracking-[0.18em] text-zinc-400 dark:text-zinc-500 ml-1 select-none">
// //                   Features
// //                 </span>
// //               )}
// //               <motion.button
// //                 type="button"
// //                 aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
// //                 whileHover={{ scale: 1.08 }}
// //                 whileTap={{ scale: 0.92 }}
// //                 onClick={() => setCollapsed((prev) => !prev)}
// //                 className={`w-7 h-7 flex items-center justify-center rounded-[10px] text-zinc-500 dark:text-zinc-400 cursor-pointer ${glassSurface}`}
// //               >
// //                 {collapsed ? (
// //                   <ChevronRight size={14} strokeWidth={2.5} />
// //                 ) : (
// //                   <ChevronLeft size={14} strokeWidth={2.5} />
// //                 )}
// //               </motion.button>
// //             </div>

// //             <CreateAction collapsed={collapsed} />

// //             {/* Navigation List */}
// //             <div
// //               className="flex-1 overflow-y-auto px-2 pt-1.5 pb-2 space-y-0.5"
// //               style={{ scrollbarWidth: "none" }}
// //             >
// //               {[...MAIN_NAV_ITEMS, ...FEATURE_ITEMS].map((item) => (
// //                 <DesktopNavItem
// //                   key={item.id}
// //                   item={item}
// //                   isActive={activeId === item.id}
// //                   collapsed={collapsed}
// //                   onClick={() => onSelect(item.id)}
// //                 />
// //               ))}
// //             </div>

// //             {/* Bottom Utility Dock */}
// //             <div className="shrink-0 p-2">
// //               <div className={`rounded-[16px] p-1 space-y-0.5 ${glassSurface}`}>
// //                 {BOTTOM_ITEMS.map((item) => (
// //                   <DesktopNavItem
// //                     key={item.id}
// //                     item={item}
// //                     isActive={activeId === item.id}
// //                     collapsed={collapsed}
// //                     onClick={() => onSelect(item.id)}
// //                     compact
// //                   />
// //                 ))}

// //                 <div className={`mx-1 my-0.5 ${divider}`} />

// //                 <button
// //                   type="button"
// //                   onClick={onOpenLogout}
// //                   className={`
// //                     group relative flex items-center cursor-pointer outline-none select-none
// //                     w-full h-8 rounded-2xl text-red-500
// //                     hover:bg-red-500/10 transition-colors duration-200
// //                     ${collapsed ? "justify-center" : "px-3"}
// //                   `}
// //                 >
// //                   <LogOut size={16} strokeWidth={2} className="shrink-0" />
// //                   {!collapsed && (
// //                     <span className="ml-2.5 text-[13px] font-bold whitespace-nowrap tracking-wide">
// //                       Sign Out
// //                     </span>
// //                   )}
// //                   {collapsed && <Tooltip label="Sign Out" danger />}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </motion.aside>
// //       )}
// //     </AnimatePresence>
// //   );
// // };

// // export default DesktopSidebar;


// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Plus,
//   LogOut,
// } from "lucide-react";

// import { spring, divider } from "./Glass";
// import { BRAND, MAIN_NAV_ITEMS, FEATURE_ITEMS, BOTTOM_ITEMS } from "./Sidebar";

// // --------------------------------------------------
// // Tooltip
// // --------------------------------------------------

// const Tooltip = ({ label, danger = false }) => (
//   <div
//     className={`
//       pointer-events-none absolute left-[calc(100%+16px)] z-50
//       rounded-lg border border-zinc-200/80 dark:border-zinc-700/80
//       bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl
//       px-3 py-2 shadow-lg shadow-black/5
//       text-xs font-semibold whitespace-nowrap
//       ${danger ? "text-red-500" : "text-zinc-800 dark:text-zinc-100"}
//       opacity-0 invisible translate-x-1
//       group-hover:opacity-100 group-hover:visible group-hover:translate-x-0
//       transition-all duration-150
//     `}
//   >
//     {label}
//   </div>
// );

// // --------------------------------------------------
// // Navigation Item
// // --------------------------------------------------

// const DesktopNavItem = ({
//   item,
//   isActive,
//   collapsed,
//   onClick,
//   compact = false,
// }) => {
//   const Icon = item.icon;

//   return (
//     <Link
//       to={item.path}
//       onClick={onClick}
//       aria-current={isActive ? "page" : undefined}
//       title={collapsed ? undefined : item.label}
//       className={`
//         group relative flex items-center w-full
//         rounded-xl outline-none select-none
//         transition-colors duration-200
//         ${compact ? "h-9" : "h-10"}
//         ${collapsed ? "justify-center" : "px-3"}
//         ${
//           isActive
//             ? "text-zinc-950 dark:text-white bg-zinc-200/60 dark:bg-zinc-800/65"
//             : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/40 dark:hover:bg-zinc-800/40"
//         }
//       `}
//     >
//       {/* Active indicator */}
//       {isActive && (
//         <motion.span
//           layoutId="desktop-nav-indicator"
//           transition={{ type: "spring", stiffness: 450, damping: 35 }}
//           className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full"
//           style={{ backgroundColor: BRAND.maroon }}
//         />
//       )}

//       <Icon
//         size={compact ? 17 : 18}
//         strokeWidth={isActive ? 2.3 : 1.8}
//         className={`
//           relative z-10 shrink-0
//           transition-transform duration-200
//           group-hover:scale-110
//         `}
//       />

//       {!collapsed && (
//         <span
//           className={`
//             relative z-10 ml-3 text-[13px]
//             whitespace-nowrap tracking-tight
//             ${isActive ? "font-bold" : "font-medium"}
//           `}
//         >
//           {item.label}
//         </span>
//       )}

//       {collapsed && <Tooltip label={item.label} />}
//     </Link>
//   );
// };

// // --------------------------------------------------
// // Create Action
// // --------------------------------------------------

// const CreateAction = ({ collapsed }) => (
//   <Link
//     to="/upload"
//     title={collapsed ? "Create something new" : undefined}
//     className={`
//       group relative flex items-center w-full
//       rounded-xl transition-all duration-200
//       hover:bg-zinc-200/40 dark:hover:bg-zinc-800/40
//       ${collapsed ? "justify-center" : "px-2.5"}
//       h-12 mb-5
//     `}
//   >
//     <motion.div
//       whileHover={{ rotate: 90, scale: 1.08 }}
//       whileTap={{ scale: 0.92 }}
//       className="
//         flex h-8 w-8 shrink-0 items-center justify-center
//         rounded-xl text-white shadow-sm
//       "
//       style={{ backgroundColor: BRAND.maroon }}
//     >
//       <Plus size={19} strokeWidth={2.5} />
//     </motion.div>

//     {!collapsed && (
//       <div className="ml-3 flex flex-col">
//         <span className="text-[13px] font-bold text-zinc-900 dark:text-white">
//           Create
//         </span>
//         <span className="text-[10px] text-zinc-500 dark:text-zinc-500">
//           Share something new
//         </span>
//       </div>
//     )}

//     {collapsed && <Tooltip label="Create something new" />}
//   </Link>
// );

// // --------------------------------------------------
// // Section Label
// // --------------------------------------------------

// const SectionLabel = ({ children, collapsed }) => {
//   if (collapsed) return <div className="h-3" />;

//   return (
//     <p className="px-3 mb-2 mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
//       {children}
//     </p>
//   );
// };

// // --------------------------------------------------
// // Main Sidebar
// // --------------------------------------------------

// const DesktopSidebar = ({
//   activeId,
//   onSelect,
//   onOpenLogout,
//   pathname,
// }) => {
//   const [collapsed, setCollapsed] = useState(false);
//   const [visible, setVisible] = useState(pathname !== "/");

//   // Home page scroll visibility
//   useEffect(() => {
//     if (pathname !== "/") {
//       setVisible(true);
//       return;
//     }

//     const onScroll = () => {
//       setVisible(window.scrollY > window.innerHeight * 0.45);
//     };

//     onScroll();

//     window.addEventListener("scroll", onScroll, { passive: true });

//     return () => window.removeEventListener("scroll", onScroll);
//   }, [pathname]);

//   // Responsive collapse
//   useEffect(() => {
//     const onResize = () => {
//       setCollapsed(window.innerWidth < 1280);
//     };

//     onResize();

//     window.addEventListener("resize", onResize);

//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   return (
//     <AnimatePresence>
//       {visible && (
//         <motion.aside
//           initial={{ x: -14, opacity: 0 }}
//           animate={{
//             x: 0,
//             opacity: 1,
//             width: collapsed ? 64 : 204,
//           }}
//           exit={{ x: -14, opacity: 0 }}
//           transition={spring.entry}
//           style={{ height: "calc(100vh - 100px)" }}
//           className="
//             hidden lg:flex fixed top-[80px] left-4 z-40
//             flex-col
//           "
//         >
//           {/* Main navigation */}
//           <div className="flex h-full min-h-0 flex-col">

//             {/* Header */}
//             <div
//               className={`
//                 flex h-10 shrink-0 items-center mb-5
//                 ${collapsed ? "justify-center" : "justify-between px-2"}
//               `}
//             >
//               {!collapsed && (
//                 <span className="
//                   text-[10px] font-black uppercase
//                   tracking-[0.2em] text-zinc-400
//                   dark:text-zinc-500
//                 ">
//                   Explore
//                 </span>
//               )}

//               <button
//                 type="button"
//                 aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//                 onClick={() => setCollapsed((prev) => !prev)}
//                 className="
//                   flex h-7 w-7 items-center justify-center
//                   rounded-lg text-zinc-400
//                   hover:bg-zinc-200/60 hover:text-zinc-900
//                   dark:hover:bg-zinc-800 dark:hover:text-white
//                   transition-colors
//                 "
//               >
//                 {collapsed ? (
//                   <ChevronRight size={15} />
//                 ) : (
//                   <ChevronLeft size={15} />
//                 )}
//               </button>
//             </div>

//             {/* Create */}
//             <CreateAction collapsed={collapsed} />

//             {/* Scrollable navigation */}
//             <div
//               className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden"
//               style={{ scrollbarWidth: "none" }}
//             >
//               <SectionLabel collapsed={collapsed}>
//                 Discover
//               </SectionLabel>

//               {MAIN_NAV_ITEMS.map((item) => (
//                 <DesktopNavItem
//                   key={item.id}
//                   item={item}
//                   isActive={activeId === item.id}
//                   collapsed={collapsed}
//                   onClick={() => onSelect(item.id)}
//                 />
//               ))}

//               <SectionLabel collapsed={collapsed}>
//                 Your Space
//               </SectionLabel>

//               {FEATURE_ITEMS.map((item) => (
//                 <DesktopNavItem
//                   key={item.id}
//                   item={item}
//                   isActive={activeId === item.id}
//                   collapsed={collapsed}
//                   onClick={() => onSelect(item.id)}
//                 />
//               ))}
//             </div>

//             {/* Bottom utilities */}
//             <div className="shrink-0 pt-3">

//               <div className={`mx-2 mb-3 ${divider}`} />

//               {BOTTOM_ITEMS.map((item) => (
//                 <DesktopNavItem
//                   key={item.id}
//                   item={item}
//                   isActive={activeId === item.id}
//                   collapsed={collapsed}
//                   onClick={() => onSelect(item.id)}
//                   compact
//                 />
//               ))}

//               {/* Sign out */}
//               <button
//                 type="button"
//                 onClick={onOpenLogout}
//                 className={`
//                   group relative flex w-full h-9 items-center
//                   rounded-xl text-red-500
//                   hover:bg-red-500/10
//                   transition-colors duration-200
//                   ${collapsed ? "justify-center" : "px-3"}
//                 `}
//               >
//                 <LogOut size={17} strokeWidth={1.8} />

//                 {!collapsed && (
//                   <span className="ml-3 text-[13px] font-medium">
//                     Sign Out
//                   </span>
//                 )}

//                 {collapsed && <Tooltip label="Sign Out" danger />}
//               </button>
//             </div>
//           </div>

//           {/* Subtle vertical separation */}
//           <div className="
//             absolute right-[-9px] top-3 bottom-3
//             w-px bg-zinc-200/60 dark:bg-zinc-800/60
//             pointer-events-none
//           " />
//         </motion.aside>
//       )}
//     </AnimatePresence>
//   );
// };

// export default DesktopSidebar;




import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  LogOut,
} from "lucide-react";

import { spring } from "./Glass";
import {
  BRAND,
  MAIN_NAV_ITEMS,
  FEATURE_ITEMS,
  BOTTOM_ITEMS,
} from "./Sidebar";

// ------------------------------------------
// Tooltip
// ------------------------------------------

const Tooltip = ({ label, danger = false }) => (
  <div
    className={`
      pointer-events-none absolute left-[calc(100%+14px)] top-1/2
      -translate-y-1/2 z-50
      rounded-lg px-2.5 py-1.5 whitespace-nowrap
      text-xs font-semibold shadow-lg
      bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900
      opacity-0 invisible translate-x-1
      group-hover:opacity-100 group-hover:visible
      group-hover:translate-x-0
      transition-all duration-150
      ${danger ? "!bg-red-600 !text-white" : ""}
    `}
  >
    {label}
  </div>
);

// ------------------------------------------
// Navigation Item
// ------------------------------------------

const DesktopNavItem = ({
  item,
  isActive,
  collapsed,
  onClick,
  compact = false,
}) => {
  const Icon = item.icon;

  return (
    <Link
      to={item.path}
      onClick={onClick}
      title={collapsed ? undefined : item.label}
      className={`
        group relative flex items-center w-full
        outline-none select-none
        transition-colors duration-200
        ${collapsed ? "justify-center" : "px-3"}
        ${compact ? "h-9" : "h-10"}
        ${isActive
          ? "text-zinc-950 dark:text-white"
          : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
        }
      `}
    >
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="desktop-nav-indicator"
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 35,
          }}
          className="absolute left-0 top-[25%] bottom-[25%] w-[2.5px] rounded-full"
          style={{ backgroundColor: BRAND.maroon }}
        />
      )}

      {/* Subtle hover background */}
      <span
        className={`
          absolute inset-0 rounded-xl -z-0
          transition-colors duration-200
          ${isActive
            ? "bg-zinc-100/80 dark:bg-zinc-800/60"
            : "group-hover:bg-zinc-100/70 dark:group-hover:bg-zinc-800/40"
          }
        `}
      />

      <Icon
        size={compact ? 16 : 18}
        strokeWidth={isActive ? 2.3 : 1.8}
        className="relative z-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      {!collapsed && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.16 }}
          className={`
            relative z-10 ml-3 text-[13px]
            tracking-tight whitespace-nowrap
            ${isActive ? "font-bold" : "font-medium"}
          `}
        >
          {item.label}
        </motion.span>
      )}

      {collapsed && <Tooltip label={item.label} />}
    </Link>
  );
};

// ------------------------------------------
// Create Action
// ------------------------------------------

const CreateAction = ({ collapsed }) => (
  <Link
    to="/upload"
    className={`
      group relative flex items-center h-10 mb-4
      rounded-xl transition-colors duration-200
      hover:bg-zinc-100 dark:hover:bg-zinc-800/60
      ${collapsed ? "justify-center" : "px-3"}
    `}
  >
    <motion.div
      whileHover={{ rotate: 90, scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="flex items-center justify-center w-7 h-7 rounded-full text-white shrink-0"
      style={{ backgroundColor: BRAND.maroon }}
    >
      <Plus size={17} strokeWidth={2.5} />
    </motion.div>

    {!collapsed && (
      <span className="ml-3 text-[13px] font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
        Create something
      </span>
    )}

    {collapsed && <Tooltip label="Create something" />}
  </Link>
);

// ------------------------------------------
// Desktop Sidebar
// ------------------------------------------

const DesktopSidebar = ({
  activeId,
  onSelect,
  onOpenLogout,
  pathname,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [visible, setVisible] = useState(pathname !== "/");

  // Home page scroll visibility
  useEffect(() => {
    if (pathname !== "/") {
      setVisible(true);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  // Responsive initial collapse
  useEffect(() => {
    const onResize = () => {
      setCollapsed(window.innerWidth < 1280);
    };

    onResize();

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ x: -16, opacity: 0 }}
          animate={{
            x: 0,
            opacity: 1,
            width: collapsed ? 58 : 204,
          }}
          exit={{ x: -16, opacity: 0 }}
          transition={spring.entry}
          style={{ height: "calc(100vh - 100px)" }}
          className="
            hidden lg:flex fixed top-[80px] left-4 z-40
            flex-col
          "
        >
          <div className="flex flex-col h-full w-full">

            {/* Header */}
            <div
              className={`
                flex items-center h-10 mb-5 shrink-0
                ${collapsed ? "justify-center" : "justify-between px-2"}
              `}
            >
              {!collapsed && (
                <span className="
                  text-[11px] font-bold uppercase
                  tracking-[0.2em]
                  text-zinc-400 dark:text-zinc-500
                  select-none
                ">
                  Explore
                </span>
              )}

              <motion.button
                type="button"
                aria-label={
                  collapsed ? "Expand sidebar" : "Collapse sidebar"
                }
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setCollapsed((prev) => !prev)}
                className="
                  flex items-center justify-center
                  w-7 h-7 rounded-lg
                  text-zinc-500 dark:text-zinc-400
                  hover:bg-zinc-100 dark:hover:bg-zinc-800
                  transition-colors
                "
              >
                {collapsed ? (
                  <ChevronRight size={15} />
                ) : (
                  <ChevronLeft size={15} />
                )}
              </motion.button>
            </div>

            {/* Create */}
            <div className="shrink-0">
              <CreateAction collapsed={collapsed} />
            </div>

            {/* Main Navigation */}
            <nav
              className="
                flex-1 min-h-0 overflow-y-auto
                flex flex-col gap-1
                scrollbar-none
              "
              style={{ scrollbarWidth: "none" }}
            >
              {MAIN_NAV_ITEMS.map((item) => (
                <DesktopNavItem
                  key={item.id}
                  item={item}
                  isActive={activeId === item.id}
                  collapsed={collapsed}
                  onClick={() => onSelect(item.id)}
                />
              ))}

              {/* Feature Separator */}
              {FEATURE_ITEMS.length > 0 && (
                <div className="my-3 mx-3 flex items-center gap-2">
                  {!collapsed && (
                    <>
                      <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                      <span className="
                        text-[9px] font-bold uppercase
                        tracking-[0.16em]
                        text-zinc-400 dark:text-zinc-600
                      ">
                        More
                      </span>
                    </>
                  )}
                  {collapsed && (
                    <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800" />
                  )}
                </div>
              )}

              {FEATURE_ITEMS.map((item) => (
                <DesktopNavItem
                  key={item.id}
                  item={item}
                  isActive={activeId === item.id}
                  collapsed={collapsed}
                  onClick={() => onSelect(item.id)}
                />
              ))}
            </nav>

            {/* Bottom Utilities */}
            <div className="shrink-0 pt-3 mt-2 border-t border-zinc-200/80 dark:border-zinc-800/80">

              {BOTTOM_ITEMS.map((item) => (
                <DesktopNavItem
                  key={item.id}
                  item={item}
                  isActive={activeId === item.id}
                  collapsed={collapsed}
                  onClick={() => onSelect(item.id)}
                  compact
                />
              ))}

              {/* Sign Out */}
              <button
                type="button"
                onClick={onOpenLogout}
                className={`
                  group relative flex items-center w-full h-9
                  mt-1 rounded-xl
                  text-red-500
                  hover:bg-red-500/10
                  transition-colors duration-200
                  ${collapsed ? "justify-center" : "px-3"}
                `}
              >
                <LogOut size={16} strokeWidth={1.9} />

                {!collapsed && (
                  <span className="
                    ml-3 text-[13px] font-semibold
                    whitespace-nowrap
                  ">
                    Sign Out
                  </span>
                )}

                {collapsed && (
                  <Tooltip label="Sign Out" danger />
                )}
              </button>
            </div>

          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default DesktopSidebar;
