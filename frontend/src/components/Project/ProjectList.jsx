import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getProjects, createProject, getLayouts } from '../../api/api';
import ProjectCard from './ProjectCard';
import { useAuth } from '../../context/AuthContext';

const ProjectList = ({ onSelectProject, onCreateProject }) => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [newProjectName, setNewProjectName] = useState('');
  const [layouts, setLayouts] = useState([]);
  const [selectedLayout, setSelectedLayout] = useState('');
  const [error, setError] = useState(null);
  const { token } = useAuth(); 
  const isLoggedIn = !!token; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, layoutsData] = await Promise.all([
          getProjects(),
          getLayouts(),
        ]);
        console.log('ProjectList: Fetched projects:', projectsData);
        console.log('ProjectList: Fetched layouts:', layoutsData);

        if (Array.isArray(projectsData)) {
          setProjects(projectsData);
        } else {
          console.warn('Projects data is not an array:', projectsData);
          setProjects([]);
        }

        if (Array.isArray(layoutsData) && layoutsData.length > 0) {
          setLayouts(layoutsData);
          setSelectedLayout(layoutsData[0].id.toString());
          console.log('ProjectList: Set default layout:', layoutsData[0].id);
        } else {
          console.warn('Layouts data is empty or not an array:', layoutsData);
          setLayouts([]);
          setError(t('project_list.error'));
        }
      } catch (error) {
        console.error('Помилка отримання даних:', error);
        setError(t('project_list.error'));
      }
    };
    fetchData();
  }, [t]);

  const handleCreate = async () => {
    if (!newProjectName) {
      setError(t('project_list.error_name'));
      return;
    }
    if (!selectedLayout) {
      setError(t('project_list.error_layout'));
      return;
    }
    try {
      console.log('ProjectList: Creating project with layout_id:', selectedLayout);
      const data = {
        ambientIntensity: 0.5,
        pointIntensity: 1,
        wallColor: '#ffffff',
      };
      const project = await createProject(newProjectName, data, parseInt(selectedLayout));
      console.log('ProjectList: Project created:', project);
      setProjects([...projects, project]);
      setNewProjectName('');
      setError(null);
    } catch (error) {
      console.error('Помилка створення проєкту:', error);
      setError(t('project_list.error_create'));
    }
  };

  const handleDelete = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-neutral-bg dark:bg-neutral-bg-dark">
      <h2 className="text-2xl font-bold mb-4 text-neutral-text dark:text-neutral-text-dark">{t('project_list.title')}</h2>
      {error && (
        <div className="mb-4 p-2 bg-error dark:bg-error-dark bg-opacity-10 text-error dark:text-error-dark rounded font-medium">
          {error}
        </div>
      )}
      <div className="mb-6 flex space-x-2">
        <input
          type="text"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          placeholder={t('project_list.new_project')}
          className="p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark"
        />
        <select
          value={selectedLayout}
          onChange={(e) => {
            setSelectedLayout(e.target.value);
            console.log('ProjectList: Selected layout:', e.target.value);
          }}
          className="p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark bg-panel dark:bg-panel-dark"
          disabled={layouts.length === 0}
        >
          <option value="">{t('project_list.select_layout')}</option>
          {Array.isArray(layouts) && layouts.map((layout) => (
            <option key={layout.id} value={layout.id}>
              {layout.name} ({layout.room_count} {t('project_list.rooms')})
            </option>
          ))}
        </select>
        <button
          onClick={isLoggedIn ? handleCreate : onCreateProject}
          className={`px-4 py-2 rounded text-white transition font-bold ${
            isLoggedIn ? '!bg-success-500 dark:!bg-success-dark-500 hover:bg-success-600 dark:hover:bg-success-dark-600' : 'bg-gray-400 cursor-not-allowed'
          }`}
          disabled={!isLoggedIn || !selectedLayout}
        >
          {t('project_list.create')}
        </button>
      </div>
      <div className="space-y-4">
        {Array.isArray(projects) && projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onEdit={onSelectProject}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectList;