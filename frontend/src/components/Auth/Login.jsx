import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { login } from '../../api/api';

const Login = ({ onLogin, onRegisterClick, setToken }) => { // Додай setToken
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(email, password);
      console.log('Login response:', response);
      if (response.token) {
        localStorage.setItem('token', response.token); // Зберігаємо локально
        if (setToken) setToken(response.token); // Передаємо через пропс
        onLogin();
      }
    } catch (err) {
      setError(err.response?.data?.message || t('auth.error_login'));
    }
  };

  const handleRegisterClick = () => {
    console.log('Login: Register button clicked');
    if (typeof onRegisterClick === 'function') {
      onRegisterClick();
    } else {
      console.warn('Login: onRegisterClick is not a function');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-panel dark:bg-panel-dark rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-neutral-text dark:text-neutral-text-dark">{t('auth.login')}</h2>
      {error && <p className="text-error dark:text-error-dark mb-4 font-medium">{error}</p>}
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('auth.email')}
          className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t('auth.password')}
          className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark"
        />
        <button
          onClick={handleSubmit}
          className="!bg-success-500 dark:!bg-success-dark-500 text-white p-2 rounded hover:bg-success-600 dark:hover:bg-success-dark-600 transition w-full font-bold"
        >
          {t('auth.submit_login')}
        </button>
        <button
          onClick={handleRegisterClick}
          className="!bg-secondary-500 dark:!bg-secondary-dark-500 text-white p-2 mt-4 rounded hover:bg-secondary-600 dark:hover:bg-secondary-dark-600 transition w-full font-bold"
        >
          {t('auth.register')}
        </button>
      </div>
    </div>
  );
};

export default Login;