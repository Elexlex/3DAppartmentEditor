import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { register } from '../../api/api';

const Register = ({ onRegister, onLoginClick }) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { token } = await register(email, password);
      localStorage.setItem('token', token);
      onRegister();
    } catch (err) {
      setError(err.response?.data?.message || t('auth.error_register'));
    }
  };

  const handleLoginClick = () => {
    console.log('Register: Login button clicked');
    if (typeof onLoginClick === 'function') {
      onLoginClick();
    } else {
      console.warn('Register: onLoginClick is not a function');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-panel dark:bg-panel-dark rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-neutral-text dark:text-neutral-text-dark">{t('auth.register')}</h2>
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
          className="!bg-primary-500 dark:!bg-primary-dark-500 text-white p-2 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition w-full font-bold"
        >
          {t('auth.submit_register')}
        </button>
        <button
          onClick={handleLoginClick}
          className="!bg-primary-500 dark:!bg-primary-dark-500 text-white p-2 mt-4 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition w-full font-bold"
        >
          {t('auth.login')}
        </button>
      </div>
    </div>
  );
};

export default Register;