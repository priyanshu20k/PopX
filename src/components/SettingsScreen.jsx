import React from 'react';

export default function SettingsScreen({ user, onExit }) {
  const defaultPic = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150';
  const pic = user.avatarUrl || defaultPic;

  return (
    <div className="flex flex-col h-full bg-[#f7f8fa]">
      <div className="bg-white px-6 py-5 border-b border-gray-100 shrink-0 flex items-center justify-between">
        <h2 id="settings-title" className="text-[18px] font-extrabold text-[#1c1c1c] tracking-tight">
          Account Settings
        </h2>
        
        <button
          id="settings-logout-btn"
          onClick={onExit}
          className="text-xs text-[#6c1fff] hover:text-red-500 font-bold px-2 py-1 rounded transition-colors cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div className="flex-1 bg-[#f7f8fa]">
        <div className="bg-white px-6 pt-7 pb-6 space-y-6">
          <div className="flex items-center gap-4.5">
            <div className="relative">
              <img
                src={pic}
                alt={user.fullName}
                referrerPolicy="no-referrer"
                className="w-[76px] h-[76px] rounded-full object-cover border border-gray-100 shadow-sm"
              />
              <div className="absolute bottom-0 right-0 bg-[#6c1fff] text-white w-[23px] h-[23px] rounded-full flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                >
                  <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" />
                  <path
                    fillRule="evenodd"
                    d="M9.344 3.071a2.186 2.186 0 011.814-1.071h1.684c.73 0 1.41.4 1.814 1.071l1.05 1.75a.75.75 0 00.642.365h3.156A2.25 2.25 0 0122 6.438v11.312A2.25 2.25 0 0119.75 20H4.25A2.25 2.25 0 012 17.75V6.437A2.25 2.25 0 014.25 4.19h3.156a.75.75 0 00.642-.365l1.05-1.75zM12 7.5a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-0.5">
              <h3 className="text-[17px] font-bold text-[#1c1c1c] leading-tight tracking-tight">
                {user.fullName}
              </h3>
              <p className="text-[13px] text-[#8d8d8d] font-medium">
                {user.emailAddress}
              </p>
            </div>
          </div>

          <div className="text-[14px] text-[#7c7c7c] leading-relaxed font-normal text-left">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </div>
        </div>

        <div className="bg-white">
          <div className="border-t-[1.5px] border-dashed border-[#e0e0e0] w-full" />
        </div>

        <div className="flex-1 h-full bg-[#f7f8fa]" />
      </div>
    </div>
  );
}
