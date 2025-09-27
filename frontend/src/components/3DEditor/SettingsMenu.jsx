import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const SettingsMenu = ({ isLoggedIn, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const { i18n, t } = useTranslation();

  useEffect(() => {
    document.documentElement.className = theme === 'dark' ? 'dark' : '';
    localStorage.setItem('theme', theme);
  }, [theme]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="absolute top-4 left-4 z-20">
      <button
        onClick={toggleMenu}
        className="!bg-primary-500 dark:!bg-primary-dark-500 text-white px-4 py-2 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
      >
        {t('settings.settings')}
      </button>
      {isOpen && (
        <div
          className="mt-2 p-4 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded shadow w-64 animate-slide-in-top"
        >
          <div className="mb-4">
            <label className="block text-sm font-bold text-neutral-text dark:text-neutral-text-dark mb-1">
              {t('settings.theme')}
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark bg-panel dark:bg-panel-dark focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
            >
              <option value="light">{t('settings.light')}</option>
              <option value="dark">{t('settings.dark')}</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold text-neutral-text dark:text-neutral-text-dark mb-1">
              {t('settings.language')}
            </label>
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark bg-panel dark:bg-panel-dark focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
            >
              <option value="uk">Українська</option>
              <option value="en">English</option>
            </select>
          </div>
          {isLoggedIn && (
            <button
              onClick={onLogout}
              className="!bg-error-500 dark:!bg-error-dark-500 text-white px-4 py-2 rounded hover:bg-error-600 dark:hover:bg-error-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button w-full font-bold"
            >
              {t('settings.logout')}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SettingsMenu;