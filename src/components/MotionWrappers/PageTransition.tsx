"use client";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = useLocation();

  // Only animate between /login and /signup
  const shouldAnimate =
    pathname.pathname === "/login" || pathname.pathname === "/signup";

  return (
    <AnimatePresence mode="wait">
      <div className="relative w-full h-screen overflow-hidden">
        {shouldAnimate && (
          <motion.svg
            key={pathname.pathname}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full text-white"
          >
            <motion.path
              initial={{
                d:
                  pathname.pathname === "/login"
                    ? "M0,0 L100,0 L100,100 L0,100Z" // Square
                    : "M50,0 Q100,50 50,100 Q0,50 50,0Z", // Circle-ish blob
              }}
              animate={{
                d:
                  pathname.pathname === "/login"
                    ? "M50,0 Q100,50 50,100 Q0,50 50,0Z" // morph into blob
                    : "M0,0 L100,0 L100,100 L0,100Z", // morph back to square
              }}
              transition={{ duration: 1, ease: "easeInOut" }}
              fill="currentColor"
            />
          </motion.svg>
        )}

        <motion.div
          key={pathname.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 h-full"
        >
          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
