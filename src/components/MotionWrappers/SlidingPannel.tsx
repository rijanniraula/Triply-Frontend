import { motion } from "motion/react";
import { useLocation } from "react-router-dom";

export const SlidingPanel = () => {
  const location = useLocation();
  const isSignup = location.pathname === "/signup";

  return (
    <motion.div
      initial={false}
      animate={{
        x: isSignup ? "100%" : "0%",
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="relative bg-white h-full lg:w-1/2 shadow-2xl overflow-hidden rounded-xl"
    >
      <img
        src="/login-bg-2.jpg"
        alt="logo"
        className="w-full h-full object-cover"
      />
      <a
        href="/"
        className="absolute top-4 left-4 flex items-center gap-2 text-white hover:text-gray-700 transition-colors"
      >
        <h1 className="text-2xl font-bold">Triply</h1>
      </a>
    </motion.div>
  );
};
