import React, { useState } from 'react';

export default function LoginScreen({ onLogin, goBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const canSubmit = email.length > 0 && password.length > 0;

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === '' || password === '') {
      setErrorMsg('Oops, please enter both fields.');
      return;
    }
    
    const fakeName = email.includes('marry') ? 'Marry Doe' : 'Demo User';
    onLogin(email, fakeName);
  };

  const handleDemo = () => {
    setEmail('marry@gmail.com');
    setPassword('password123');
    setErrorMsg('');
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 pb-8">
      <div className="flex items-center mb-6">
        <button
          id="login-back-btn"
          onClick={goBack}
          className="text-gray-600 hover:text-[#6c1fff] p-1 -ml-1 rounded-full cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
      </div>

      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <h2 className="text-[28px] font-extrabold text-[#1c1c1c] tracking-tight leading-tight">
            Signin to your<br />PopX account
          </h2>
          <p className="text-[#8d8d8d] text-[15px] leading-relaxed max-w-[90%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 pt-2">
          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-3 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[12px] font-medium text-[#6c1fff]">
              Email Address
            </label>
            <input
              id="login-email-input"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg('');
              }}
              placeholder="Enter email address"
              className="w-full bg-transparent text-[14px] text-gray-800 placeholder-gray-300 focus:outline-none"
            />
          </div>

          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-3 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[12px] font-medium text-[#6c1fff]">
              Password
            </label>
            <input
              id="login-password-input"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrorMsg('');
              }}
              placeholder="Enter password"
              className="w-full bg-transparent text-[14px] text-gray-800 placeholder-gray-300 focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="text-red-500 text-xs mt-1">{errorMsg}</p>
          )}

          <button
            id="login-submit-btn"
            type="submit"
            className={`w-full font-semibold py-3.5 px-4 rounded-md text-[15px] transition-all cursor-pointer ${
              canSubmit
                ? 'bg-[#6c1fff] text-white'
                : 'bg-[#cbcbcb] text-white cursor-not-allowed'
            }`}
          >
            Login
          </button>
        </form>

        <div className="pt-4 flex flex-col items-center">
          <button
            id="login-demo-btn"
            type="button"
            onClick={handleDemo}
            className="text-xs text-[#6c1fff] hover:underline font-medium cursor-pointer"
          >
            💡 Quick Auto-Fill Demo Credentials
          </button>
        </div>
      </div>
    </div>
  );
}