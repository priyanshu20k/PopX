import React, { useState } from 'react';

export default function SignupScreen({ onRegister, goBack }) {
  const [name, setName] = useState('Marry Doe');
  const [phone, setPhone] = useState('Marry Doe');
  const [email, setEmail] = useState('Marry Doe');
  const [pass, setPass] = useState('Marry Doe');
  const [company, setCompany] = useState('Marry Doe');
  const [agency, setAgency] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const save = (e) => {
    e.preventDefault();
    if (!name || !phone || !email || !pass) {
      setErrorMsg('Please fill in all fields!');
      return;
    }

    const avatarUrl = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150';

    onRegister({
      fullName: name,
      phoneNumber: phone,
      emailAddress: email.includes('@') ? email : 'Marry@Gmail.Com',
      password: pass,
      companyName: company,
      isAgency: agency,
      avatarUrl,
    });
  };

  const reset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setPass('');
    setCompany('');
    setAgency(true);
    setErrorMsg('');
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 pb-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <button
          id="signup-back-btn"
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
        
        <button
          id="signup-clear-btn"
          onClick={reset}
          className="text-xs text-gray-400 hover:text-red-500 font-medium cursor-pointer"
        >
          Clear Fields
        </button>
      </div>

      <div className="flex-1 space-y-5">
        <div className="space-y-1">
          <h2 className="text-[28px] font-extrabold text-[#1c1c1c] tracking-tight leading-tight">
            Create your<br />PopX account
          </h2>
        </div>

        <form onSubmit={save} className="space-y-5">
          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-2.5 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[11px] font-medium text-[#6c1fff]">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              id="signup-fullname-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrorMsg('');
              }}
              required
              className="w-full bg-transparent text-[14px] text-gray-800 focus:outline-none"
            />
          </div>

          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-2.5 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[11px] font-medium text-[#6c1fff]">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              id="signup-phone-input"
              type="text"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrorMsg('');
              }}
              required
              className="w-full bg-transparent text-[14px] text-gray-800 focus:outline-none"
            />
          </div>

          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-2.5 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[11px] font-medium text-[#6c1fff]">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              id="signup-email-input"
              type="text"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg('');
              }}
              required
              className="w-full bg-transparent text-[14px] text-gray-800 focus:outline-none"
            />
          </div>

          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-2.5 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[11px] font-medium text-[#6c1fff]">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              id="signup-password-input"
              type="text"
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                setErrorMsg('');
              }}
              required
              className="w-full bg-transparent text-[14px] text-gray-800 focus:outline-none"
            />
          </div>

          <div className="relative border border-[#cbcbcb] focus-within:border-[#6c1fff] focus-within:ring-1 focus-within:ring-[#6c1fff] rounded-[6px] px-3.5 py-2.5 bg-white">
            <label className="absolute left-2.5 -top-2.5 bg-white px-1.5 text-[11px] font-medium text-[#6c1fff]">
              Company name
            </label>
            <input
              id="signup-company-input"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full bg-transparent text-[14px] text-gray-800 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[14px] font-medium text-[#1c1c1c]">
              Are you an Agency?<span className="text-red-500">*</span>
            </label>
            
            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  id="signup-agency-yes"
                  type="radio"
                  name="isAgency"
                  checked={agency === true}
                  onChange={() => setAgency(true)}
                  className="hidden"
                />
                <div className="relative flex items-center justify-center">
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                    agency === true ? 'border-[#6c1fff]' : 'border-gray-300'
                  }`}>
                    {agency === true && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#6c1fff]" />
                    )}
                  </div>
                </div>
                <span className="text-[14px] text-[#1d1d1d]">Yes</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  id="signup-agency-no"
                  type="radio"
                  name="isAgency"
                  checked={agency === false}
                  onChange={() => setAgency(false)}
                  className="hidden"
                />
                <div className="relative flex items-center justify-center">
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                    agency === false ? 'border-[#6c1fff]' : 'border-gray-300'
                  }`}>
                    {agency === false && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#6c1fff]" />
                    )}
                  </div>
                </div>
                <span className="text-[14px] text-[#1d1d1d]">No</span>
              </label>
            </div>
          </div>

          {errorMsg && (
            <p className="text-red-500 text-xs mt-1">{errorMsg}</p>
          )}

          <div className="pt-4 pb-2">
            <button
              id="signup-submit-btn"
              type="submit"
              className="w-full bg-[#6c1fff] hover:bg-[#5a14db] text-white font-semibold py-3.5 px-4 rounded-md text-[15px] transition-all cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
