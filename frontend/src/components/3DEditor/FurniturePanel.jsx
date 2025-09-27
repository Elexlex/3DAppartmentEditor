import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getDefaultFurniture, getUserFurniture, uploadFurniture, deleteFurniture } from '../../api/api';

const FurniturePanel = ({ onSelectFurniture, onClose }) => {
  const { t } = useTranslation();
  const [defaultFurniture, setDefaultFurniture] = useState([]);
  const [userFurniture, setUserFurniture] = useState([]);
  const [file, setFile] = useState(null);
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const fetchFurniture = async () => {
      try {
        const defaultData = await getDefaultFurniture();
        const userData = await getUserFurniture();
        console.log('Fetched default furniture:', defaultData);
        console.log('Fetched user furniture:', userData);
        setDefaultFurniture(defaultData);
        setUserFurniture(userData);
        setError(null);
      } catch (error) {
        console.error('Помилка отримання меблів:', error);
        setError(
          error.message === 'No token found. Please log in.' ? t('furniture_panel.error_login') : t('furniture_panel.error_upload')
        );
      }
    };
    fetchFurniture();
  }, [t]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError(null);
  };

  const handleNameChange = (e) => {
    console.log('FurniturePanel: Name input changed:', e.target.value);
    setName(e.target.value);
  };

  const handleUpload = async () => {
    if (!file || !name) {
      setError(t('furniture_panel.error_upload_missing'));
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const newFurniture = await uploadFurniture(file, name, null);
      console.log('Uploaded furniture:', newFurniture);
      setUserFurniture([...userFurniture, newFurniture]);
      setFile(null);
      setName('');
    } catch (error) {
      console.error('Помилка завантаження меблів:', error);
      setError(
        error.message === 'No token found. Please log in.' ? t('furniture_panel.error_login') : t('furniture_panel.error_upload')
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteFurniture = async (id) => {
    try {
      console.log('FurniturePanel: Deleting furniture:', { id });
      await deleteFurniture(id);
      setUserFurniture(userFurniture.filter((item) => item.id !== id));
      console.log('FurniturePanel: Furniture deleted:', { id });
      setError(null);
    } catch (error) {
      console.error('FurniturePanel: Error deleting furniture:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      setError(
        error.message === 'No token found. Please log in.' ? t('furniture_panel.error_login') :
        error.message === 'Furniture not found' ? t('furniture_panel.error_furniture_not_found') :
        error.message === 'Cannot delete default furniture' ? t('furniture_panel.error_cannot_delete_default') :
        error.response?.data?.message === 'Cannot delete furniture because it is used in one or more projects' ? t('furniture_panel.error_furniture_in_use') :
        t('furniture_panel.error_delete_furniture')
      );
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300); // Тривалість анімації
  };

  console.log('FurniturePanel: Button classes', {
    upload: `w-full p-2 rounded text-white transition shadow-md hover:shadow-lg animate-pulse-button font-bold ${isLoading ? 'bg-gray-400' : '!bg-primary-500 dark:!bg-primary-dark-500 hover:bg-primary-600 dark:hover:bg-primary-dark-600'}`,
    close: 'absolute top-2 right-2 text-neutral-text dark:text-neutral-text-dark hover:text-secondary-500 dark:hover:text-secondary-dark-500 transition font-bold',
    furniture: 'p-2 bg-gray-200 dark:bg-gray-700 rounded text-left text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold',
    delete: 'absolute top-2 right-2 text-neutral-text dark:text-neutral-text-dark hover:text-secondary-500 dark:hover:text-secondary-dark-500 transition font-bold',
  });
  console.log('FurniturePanel: Furniture counts', {
    defaultFurniture: defaultFurniture.length,
    userFurniture: userFurniture.length,
  });

  return (
    <div
      className={`absolute top-32 left-4 p-4 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded shadow z-10 w-80 max-h-[70vh] overflow-y-auto ${
        isClosing ? 'animate-slide-out-left' : 'animate-slide-in-left'
      }`}
    >
      <h2 className="text-xl font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('furniture_panel.add_furniture')}</h2>
      <button
        className="absolute top-2 right-2 text-neutral-text dark:text-neutral-text-dark hover:text-secondary-500 dark:hover:text-secondary-dark-500 transition font-bold"
        onClick={handleClose}
      >
        ✕
      </button>

      {error && (
        <div className="mb-4 p-2 bg-error dark:bg-error-dark bg-opacity-10 text-error dark:text-error-dark rounded font-medium">
          {error}
          {error === t('furniture_panel.error_furniture_in_use') && (
            <button
              onClick={() => setError(null)}
              className="ml-2 text-error dark:text-error-dark hover:text-error-600 dark:hover:text-error-dark-600 font-bold"
            >
              {t('furniture_panel.retry')}
            </button>
          )}
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('furniture_panel.upload')}</h3>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          onClick={(e) => e.stopPropagation()}
          placeholder={t('furniture_panel.furniture_name')}
          className="w-full max-w-xs p-2 border border-gray-300 dark:border-gray-600 rounded mb-2 text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
        />
        <input
          type="file"
          accept=".glb"
          onChange={handleFileChange}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded mb-2 text-neutral-text dark:text-neutral-text-dark bg-panel dark:bg-panel-dark"
        />
        <button
          onClick={handleUpload}
          disabled={isLoading}
          className={`w-full p-2 rounded text-white transition shadow-md hover:shadow-lg animate-pulse-button font-bold ${
            isLoading ? 'bg-gray-400' : '!bg-primary-500 dark:!bg-primary-dark-500 hover:bg-primary-600 dark:hover:bg-primary-dark-600'
          }`}
        >
          {isLoading ? `${t('furniture_panel.upload')}...` : t('furniture_panel.upload')}
        </button>
      </div>

      <h3 className="text-lg font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('furniture_panel.default_furniture')}</h3>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {defaultFurniture.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectFurniture(item)}
            className="p-2 bg-gray-200 dark:bg-gray-700 rounded text-left text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
          >
            {item.name}
          </button>
        ))}
      </div>

      <h3 className="text-lg font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('furniture_panel.user_furniture')}</h3>
      <div className="grid grid-cols-2 gap-2">
        {userFurniture.map((item) => (
          <div key={item.id} className="relative">
            <button
              onClick={() => onSelectFurniture(item)}
              className="w-full p-2 bg-gray-200 dark:bg-gray-700 rounded text-left text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
            >
              {item.name}
            </button>
            <button
              onClick={() => handleDeleteFurniture(item.id)}
              className="absolute top-2 right-2 text-neutral-text dark:text-neutral-text-dark hover:text-secondary-500 dark:hover:text-secondary-dark-500 transition font-bold"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FurniturePanel;