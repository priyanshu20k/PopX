import React from 'react';

export default function WelcomeScreen({ goSignup, goLogin }) {
  return (
    <div className="flex flex-col justify-end h-full p-6 pb-12 bg-white">
      <div className="flex-1 flex items-center justify-center" />

      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-[28px] font-extrabold text-[#1c1c1c] tracking-tight leading-tight">
            Welcome to PopX
          </h1>
          <p className="text-[#8d8d8d] text-[15px] leading-relaxed max-w-[90%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        <div className="flex flex-col gap-3.5 pt-4">
          <button
            id="welcome-create-account-btn"
            onClick={goSignup}
            className="w-full bg-[#6c1fff] hover:bg-[#5a14db] text-white font-semibold py-3.5 px-4 rounded-md text-[15px] transition-all cursor-pointer"
          >
            Create Account
          </button>
          
          <button
            id="welcome-login-btn"
            onClick={goLogin}
            className="w-full bg-[#ebd9fc] hover:bg-[#e1c5f9] text-[#1d1d1d] font-semibold py-3.5 px-4 rounded-md text-[15px] transition-all cursor-pointer"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
