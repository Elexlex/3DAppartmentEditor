import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const Controls = ({ onAddFurniture, onChangeMaterial, onSave, onBack, onSwitchToView, wallColor }) => {
  const { t } = useTranslation();
  const [isClosing, setIsClosing] = useState(false);
  const [recentColors, setRecentColors] = useState(() => {
    const saved = localStorage.getItem('recentColors');
    try {
      return saved ? JSON.parse(saved) || [] : [];
    } catch {
      return [];
    }
  });
  const [hexInput, setHexInput] = useState(wallColor || '#808080');
  const [hexError, setHexError] = useState(null);
  const colorDebounce = useRef(null);

  useEffect(() => {
    setHexInput(wallColor);
  }, [wallColor]);

  const handleClose = (callback) => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      callback();
    }, 300); // Тривалість анімації
  };

  const updateRecentColors = (color) => {
    const normalizedColor = color.toUpperCase();
    const updatedColors = [normalizedColor, ...recentColors.filter((c) => c !== normalizedColor)].slice(0, 5);
    setRecentColors(updatedColors);
    localStorage.setItem('recentColors', JSON.stringify(updatedColors));
  };

  const handleColorChange = (color) => {
    onChangeMaterial('wall', color);
    setHexInput(color);
    setHexError(null);
    // Затримка для додавання кольору до recentColors
    clearTimeout(colorDebounce.current);
    colorDebounce.current = setTimeout(() => {
      updateRecentColors(color);
    }, 500);
  };

  const handleHexInputChange = (e) => {
    const value = e.target.value;
    setHexInput(value);
    setHexError(null);

    if (value.match(/^#[0-9A-F]{6}$/i)) {
      onChangeMaterial('wall', value);
      updateRecentColors(value);
    } else if (value.length === 7) {
      setHexError(t('controls.invalid_hex'));
    }
  };

  return (
    <div
      className={`absolute top-4 right-4 p-4 max-w-[280px] bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded shadow z-10 ${
        isClosing ? 'animate-slide-out-right' : 'animate-slide-in-right'
      }`}
    >
      <div className="mb-4">
        <label className="block text-sm font-bold text-neutral-text dark:text-neutral-text-dark mb-1">
          {t('project_editor.wall_color')}
        </label>
        <input
          type="color"
          value={wallColor}
          onChange={(e) => handleColorChange(e.target.value)}
          className="w-full h-8 rounded focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none mb-2"
        />
        <input
          type="text"
          value={hexInput}
          onChange={handleHexInputChange}
          placeholder="#FF0000"
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
        />
        {hexError && (
          <p className="mt-1 text-sm font-medium text-error dark:text-error-dark">{hexError}</p>
        )}
        {recentColors.length > 0 && (
          <div className="mt-2">
            <span className="text-sm font-bold text-neutral-text dark:text-neutral-text-dark"></span>
            <div className="flex space-x-2 mt-1">
              {recentColors.map((color) => (
                <button
                  key={color}
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorChange(color)}
                  className="w-6 h-6 rounded-full focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="space-y-3">
        <button
          onClick={() => handleClose(onAddFurniture)}
          className="!bg-primary-500 dark:!bg-primary-dark-500 text-white px-3 py-1 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button w-full font-bold"
        >
          {t('project_editor.add_furniture')}
        </button>
        <button
          onClick={() => handleClose(onSave)}
          className="!bg-success-500 dark:!bg-success-dark-500 text-white px-3 py-1 rounded hover:bg-success-600 dark:hover:bg-success-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button w-full font-bold"
        >
          {t('project_editor.save')}
        </button>
        <button
          onClick={() => handleClose(onBack)}
          className="!bg-gray-500 dark:!bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-600 dark:hover:bg-gray-700 transition shadow-md hover:shadow-lg animate-pulse-button w-full font-bold"
        >
          {t('project_editor.back')}
        </button>
        <button
          onClick={() => handleClose(onSwitchToView)}
          className="!bg-secondary-500 dark:!bg-secondary-dark-500 text-white px-3 py-1 rounded hover:bg-secondary-600 dark:hover:bg-secondary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button w-full font-bold"
        >
          {t('project_editor.view')}
        </button>
      </div>
    </div>
  );
};

export default Controls;