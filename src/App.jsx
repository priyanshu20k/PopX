import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import LoginScreen from './components/LoginScreen.jsx';
import SignupScreen from './components/SignupScreen.jsx';
import SettingsScreen from './components/SettingsScreen.jsx';

export default function App() {
  const [screen, setScreen] = useState('welcome');
  
  const [userInfo, setUserInfo] = useState({
    fullName: 'Marry Doe',
    phoneNumber: 'Marry Doe',
    emailAddress: 'Marry@Gmail.Com',
    password: 'Marry Doe',
    companyName: 'Marry Doe',
    isAgency: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150'
  });

  const onRegister = (newData) => {
    setUserInfo(newData);
    setScreen('settings');
  };

  const onLogin = (userEmail, userName) => {
    setUserInfo((old) => ({
      ...old,
      emailAddress: userEmail,
      fullName: userName,
    }));
    setScreen('settings');
  };

  const onExit = () => {
    setScreen('welcome');
  };

  return (
    <div className="min-h-screen w-screen bg-[#f0f2f5] flex items-center justify-center font-sans antialiased select-none p-4">
      <div className="w-full max-w-[375px] h-[667px] bg-white shadow-2xl rounded-2xl border border-gray-100 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-hidden relative bg-white">
          {screen === 'welcome' && (
            <WelcomeScreen
              goSignup={() => setScreen('signup')}
              goLogin={() => setScreen('login')}
            />
          )}
          {screen === 'login' && (
            <LoginScreen
              goBack={() => setScreen('welcome')}
              onLogin={onLogin}
            />
          )}
          {screen === 'signup' && (
            <SignupScreen
              goBack={() => setScreen('welcome')}
              onRegister={onRegister}
            />
          )}
          {screen === 'settings' && (
            <SettingsScreen
              user={userInfo}
              onExit={onExit}
            />
          )}
        </div>
      </div>
    </div>
  );
}
