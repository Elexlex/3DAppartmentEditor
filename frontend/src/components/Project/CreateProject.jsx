import React, { useState, useEffect } from 'react';
import { createProject, getLayouts } from '../../api/api';

const CreateProject = ({ onBack }) => {
  const [name, setName] = useState('');
  const [layouts, setLayouts] = useState([]);
  const [selectedLayout, setSelectedLayout] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLayouts = async () => {
      try {
        const data = await getLayouts();
        console.log('CreateProject: Fetched layouts:', data);
        setLayouts(data);
        if (data.length > 0) {
          setSelectedLayout(data[0].id.toString());
          console.log('CreateProject: Set default layout:', data[0].id);
        } else {
          setError('Немає доступних макетів');
        }
      } catch (error) {
        console.error('CreateProject: Помилка отримання макетів:', error);
        setError('Помилка отримання макетів');
      }
    };
    fetchLayouts();
  }, []);

  const handleCreate = async () => {
    if (!name) {
      setError('Вкажіть назву проєкту');
      return;
    }
    if (!selectedLayout) {
      setError('Виберіть макет квартири');
      return;
    }
    try {
      console.log('CreateProject: Creating project with layout_id:', selectedLayout);
      const data = {
        ambientIntensity: 0.5,
        pointIntensity: 1,
        wallColor: '#ffffff',
      };
      const newProject = await createProject(name, data, parseInt(selectedLayout));
      console.log('CreateProject: Project created:', newProject);
      onBack();
    } catch (error) {
      console.error('CreateProject: Помилка створення проєкту:', error);
      setError(error.message === 'No token found. Please log in.' ? 'Будь ласка, увійдіть у систему' : 'Помилка створення проєкту');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-neutral-bg">
      <div className="p-6 bg-panel rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-neutral-text">Створити проєкт</h2>
        {error && (
          <div className="mb-4 p-2 bg-error bg-opacity-10 text-error rounded font-medium">
            {error}
          </div>
        )}
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1 text-neutral-text">Назва проєкту</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Назва проєкту"
            className="w-full p-2 border border-gray-300 rounded text-neutral-text placeholder-gray-400"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1 text-neutral-text">Макет квартири</label>
          <select
            value={selectedLayout}
            onChange={(e) => {
              setSelectedLayout(e.target.value);
              console.log('CreateProject: Selected layout:', e.target.value);
            }}
            className="w-full p-2 border border-gray-300 rounded text-neutral-text"
          >
            <option value="">Виберіть макет</option>
            {layouts.map((layout) => (
              <option key={layout.id} value={layout.id}>
                {layout.name} ({layout.room_count} кімнат)
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handleCreate}
          className="w-full bg-success-500 text-white p-2 rounded hover:bg-success-600 transition font-bold"
        >
          Створити
        </button>
        <button
          onClick={onBack}
          className="w-full mt-2 bg-gray-500 text-white p-2 rounded hover:bg-gray-600 transition font-bold"
        >
          Назад
        </button>
      </div>
    </div>
  );
};

export default CreateProject;