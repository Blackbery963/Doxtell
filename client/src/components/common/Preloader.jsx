// import React from 'react';
// import { motion } from 'framer-motion';
// import BrandLogo from './Logo.jsx';

// const Preloader = () => {
//   return (
//     <motion.div
//       initial={{ y: 0 }}
//       exit={{
//         y: '-100%',
//         transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
//       }}
//       className="fixed inset-0 z-101 flex flex-col items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
//     >
//       {/* Inner content fades out slightly ahead of the curtain */}
//       <motion.div
//         initial={{ opacity: 0, y: 8 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -16, transition: { duration: 0.25, ease: 'easeIn' } }}
//         transition={{ duration: 0.4, ease: 'easeOut' }}
//         className="flex flex-col items-center"
//       >
//         <motion.div
//           animate={{ opacity: [0.65, 1, 0.65] }}
//           transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
//           className="mb-4 flex h-12 w-12 items-center justify-center text-zinc-900 dark:text-zinc-100"
//         >
//           <BrandLogo className="h-full w-full" />
//         </motion.div>

//         <h1 className="font-Eagle text-xl font-bold tracking-[0.22em] text-zinc-900 dark:text-zinc-100">
//           Doxtell
//         </h1>

//         <div className="mt-6 h-[2px] w-32 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
//           <motion.div
//             initial={{ x: '-100%' }}
//             animate={{ x: '200%' }}
//             transition={{
//               duration: 1.3,
//               repeat: Infinity,
//               ease: [0.4, 0, 0.2, 1],
//             }}
//             className="h-full w-1/2 rounded-full bg-zinc-900 dark:bg-zinc-100"
//           />
//         </div>
//       </motion.div>

//       <motion.p
//         exit={{ opacity: 0, transition: { duration: 0.2 } }}
//         className="absolute bottom-8 text-[11px] font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-600"
//       >
//         Doxtell Inc.
//       </motion.p>
//     </motion.div>
//   );
// };

// export default Preloader;




// // import React from 'react';
// // import { motion, useReducedMotion } from 'framer-motion';
// // import BrandLogo from './Logo.jsx';

// // const NAME = 'Doxtell';

// // const Preloader = () => {
// //   const reduce = useReducedMotion();

// //   return (
// //     <motion.div
// //       role="status"
// //       aria-live="polite"
// //       initial={{ opacity: 1 }}
// //       exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
// //       className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
// //     >
// //       <span className="sr-only">Loading</span>

// //       {/* Logo inside a slowly turning ring */}
// //       <motion.div
// //         initial={reduce ? false : { opacity: 0, scale: 0.92 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         transition={{ duration: 0.45, ease: 'easeOut' }}
// //         className="relative grid h-16 w-16 place-items-center"
// //       >
// //         <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
// //           <circle cx="32" cy="32" r="30" fill="none" strokeWidth="1.5" className="stroke-zinc-200 dark:stroke-zinc-800" />
// //         </svg>

// //         <motion.div
// //           aria-hidden="true"
// //           className="absolute inset-0"
// //           animate={reduce ? undefined : { rotate: 360 }}
// //           transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
// //         >
// //           <svg viewBox="0 0 64 64" className="h-full w-full">
// //             <circle
// //               cx="32"
// //               cy="32"
// //               r="30"
// //               fill="none"
// //               strokeWidth="1.5"
// //               strokeLinecap="round"
// //               strokeDasharray="46 143"
// //               className="stroke-zinc-900 dark:stroke-zinc-100"
// //             />
// //           </svg>
// //         </motion.div>

// //         <motion.div
// //           animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
// //           transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
// //           className="h-6 w-6 text-zinc-900 dark:text-zinc-100"
// //         >
// //           <BrandLogo className="h-full w-full" />
// //         </motion.div>
// //       </motion.div>

// //       {/* Brand name, letters settle in one by one */}
// //       <h1 aria-label={NAME} className="mt-6 flex font-Eagle text-xl font-bold tracking-[0.22em] text-zinc-900 dark:text-zinc-100">
// //         {NAME.split('').map((ch, i) => (
// //           <motion.span
// //             key={i}
// //             aria-hidden="true"
// //             initial={reduce ? false : { opacity: 0, y: 6 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.35, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
// //           >
// //             {ch}
// //           </motion.span>
// //         ))}
// //       </h1>

// //       <p className="absolute bottom-8 text-[11px] font-medium text-zinc-400 dark:text-zinc-600">Doxtell Inc.</p>
// //     </motion.div>
// //   );
// // };

// // export default Preloader;






import React, { useEffect } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import BrandLogo from "./Logo.jsx";

const EASE = [0.76, 0, 0.24, 1];
const NAME = "Doxtell".split("");

const panel =
  "absolute inset-x-0 h-1/2 bg-zinc-50 dark:bg-zinc-950";

const Preloader = () => {
  const reduceMotion = useReducedMotion();

  const progress = useMotionValue(0);

  const count = useTransform(progress, (v) =>
    String(Math.round(v)).padStart(3, "0")
  );

  useEffect(() => {
    if (reduceMotion) {
      progress.set(100);
      return;
    }

    const controls = animate(progress, 100, {
      duration: 3,
      ease: [0.65, 0, 0.35, 1],
    });

    return () => controls.stop();
  }, [progress, reduceMotion]);

  const exitTransition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.85, ease: EASE };

  return (
    <motion.div
      className="fixed inset-0 z-[101] overflow-hidden bg-zinc-50 dark:bg-zinc-950"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 1,
        transition: { duration: 0.9 },
      }}
    >
      {/* Top panel */}
      <motion.div
        initial={{ y: 0 }}
        exit={{
          y: "-100%",
          transition: {
            ...exitTransition,
            delay: reduceMotion ? 0 : 0.25,
          },
        }}
        className={`${panel} top-0`}
      >
        <p className="absolute left-6 top-6 text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 sm:left-10 sm:top-8">
          Loading
        </p>
      </motion.div>

      {/* Bottom panel */}
      <motion.div
        initial={{ y: 0 }}
        exit={{
          y: "100%",
          transition: {
            ...exitTransition,
            delay: reduceMotion ? 0 : 0.1,
          },
        }}
        className={`${panel} bottom-0`}
      >
        <p className="absolute bottom-6 left-6 text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 sm:bottom-8 sm:left-10">
          Doxtell Inc.
        </p>

        <motion.p className="absolute bottom-6 right-6 font-mono text-[11px] tabular-nums tracking-widest text-zinc-400 dark:text-zinc-600 sm:bottom-8 sm:right-10">
          {count}
        </motion.p>
      </motion.div>

      {/* Center branding */}
      <motion.div
        exit={{
          opacity: 0,
          scale: 0.88,
          filter: "blur(8px)",
          transition: {
            duration: reduceMotion ? 0.01 : 0.45,
            ease: "easeIn",
          },
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-zinc-900 dark:text-zinc-100"
      >
        {/* Logo reveal */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.85,
            y: 12,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.9,
            ease: EASE,
          }}
        >
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { scale: [1, 1.035, 1] }
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.9,
            }}
            className="mb-5 h-12 w-12"
          >
            <BrandLogo className="h-full w-full" />
          </motion.div>
        </motion.div>

        {/* Wordmark */}
        <h1
          aria-label="Doxtell"
          className="flex overflow-hidden font-Eagle text-xl font-bold tracking-[0.22em]"
        >
          {NAME.map((char, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="inline-block overflow-hidden py-0.5"
            >
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0.01 : 0.65,
                  ease: EASE,
                  delay: reduceMotion ? 0 : 0.35 + i * 0.07,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: reduceMotion ? 0 : 0.9,
          }}
          className="mt-2 text-[10px] tracking-[0.12em] text-zinc-400 dark:text-zinc-500"
        >
          Your creative space
        </motion.p>

        {/* Progress line */}
        <div className="mt-7 h-px w-28 overflow-hidden bg-zinc-200 dark:bg-zinc-800">
          <motion.div
            style={{
              scaleX: useTransform(progress, [0, 100], [0, 1]),
            }}
            className="h-full origin-left bg-zinc-900 dark:bg-zinc-100"
          />
        </div>
      </motion.div>

      {/* Closing seam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 0, opacity: 0 }}
        exit={{
          scaleX: 1,
          opacity: [0, 1, 1, 0],
          transition: {
            scaleX: {
              duration: reduceMotion ? 0.01 : 0.55,
              ease: EASE,
            },
            opacity: {
              duration: reduceMotion ? 0.01 : 0.75,
              times: [0, 0.15, 0.65, 1],
            },
          },
        }}
        className="absolute inset-x-0 top-1/2 z-20 h-px origin-center bg-zinc-900 dark:bg-zinc-100"
      />
    </motion.div>
  );
};

export default Preloader;
