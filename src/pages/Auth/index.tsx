import React from 'react'
import SignUpPage from './SignUp';
import LoginPage from './Login';
import { useState } from 'react';
import { motion } from 'motion/react';

const AuthPage = () => {
  const [authPage, setAuthPage] = useState<"login" | "signup">("login");
  return (
    <div className='relative flex items-center justify-center p-4 h-screen'>
        <a
        href="/"
        className={`absolute top-6 left-6 flex items-center gap-2  transition-colors z-100 ${authPage === 'login' ? 'text-white hover:text-gray-700' : ' text-gray-700 hover:text-gray-500'} `}
      >
        <h1 className="text-2xl font-bold">Triply</h1>
      </a>
        <ImageWrapper authPage={authPage} />
        <SignUpPage setAuthPage={setAuthPage} />
        <LoginPage setAuthPage={setAuthPage} />
    </div>
  )
}

export default AuthPage

const ImageWrapper = ({ authPage }: { authPage: "login" | "signup" }) => {
  return (
        <motion.div
  className={`absolute  w-[calc(50%-1rem)] overflow-hidden rounded-xl shadow-2xl h-[calc(100%-2rem)] `}
  animate={{
    left: authPage === "login" ? "1rem" : "50%",
  }}
   transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
>

      <img
        src="/login-bg-2.jpg"
        alt="logo"
        className="w-full h-full object-cover"
      />

      
    </motion.div>
  );
};
