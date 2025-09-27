import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const EditPanel = ({ editMode, setEditMode, onDelete, isLockedToFloor, setIsLockedToFloor, onClose }) => {
  const { t } = useTranslation();
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300); // Тривалість анімації
  };

  return (
    <div
      className={`absolute bottom-4 right-4 p-4 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded shadow z-10 ${
        isClosing ? 'animate-slide-out-right-bottom' : 'animate-slide-in-right-bottom'
      }`}
    >
      <h3 className="text-lg font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('project_editor.edit_object')}</h3>
      <div className="flex space-x-2 mb-2">
        <button
          className={`px-3 py-1 rounded transition shadow-md hover:shadow-lg animate-pulse-button font-bold ${
            editMode === 'move' ? '!bg-primary-500 dark:!bg-primary-dark-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
          onClick={() => setEditMode('move')}
        >
          {t('project_editor.move')}
        </button>
        <button
          className={`px-3 py-1 rounded transition shadow-md hover:shadow-lg animate-pulse-button font-bold ${
            editMode === 'rotate' ? '!bg-primary-500 dark:!bg-primary-dark-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
          onClick={() => setEditMode('rotate')}
        >
          {t('project_editor.rotate')}
        </button>
        <button
          className={`px-3 py-1 rounded transition shadow-md hover:shadow-lg animate-pulse-button font-bold ${
            editMode === 'scale' ? '!bg-primary-500 dark:!bg-primary-dark-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-neutral-text dark:text-neutral-text-dark hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
          onClick={() => setEditMode('scale')}
        >
          {t('project_editor.scale')}
        </button>
      </div>
      <div className="flex flex-col space-y-2 mb-2">
        <label className="flex items-center space-x-2 text-neutral-text dark:text-neutral-text-dark">
          <input
            type="checkbox"
            checked={isLockedToFloor}
            onChange={(e) => setIsLockedToFloor(e.target.checked)}
            className="form-checkbox text-primary-500 dark:text-primary-dark-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
          />
          <span className="font-bold">{t('project_editor.lock_to_floor')}</span>
        </label>
      </div>
      <div className="flex space-x-2">
        <button
          className="!bg-error-500 dark:!bg-error-dark-500 text-white px-3 py-1 rounded hover:bg-error-600 dark:hover:bg-error-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
          onClick={onDelete}
        >
          {t('project_editor.delete')}
        </button>
        <button
          className="!bg-gray-500 dark:!bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-600 dark:hover:bg-gray-700 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
          onClick={handleClose}
        >
          {t('project_editor.close')}
        </button>
      </div>
    </div>
  );
};

export default EditPanel;