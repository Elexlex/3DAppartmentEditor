import React from 'react';
import { useTranslation } from 'react-i18next';
import { deleteProject } from '../../api/api';

const ProjectCard = ({ project, onEdit, onDelete }) => {
  const { t } = useTranslation();

  const handleDelete = async () => {
    try {
      console.log('ProjectCard: Deleting project:', project.id);
      await deleteProject(project.id);
      console.log('ProjectCard: Project deleted:', project.id);
      onDelete(project.id);
    } catch (error) {
      console.error('ProjectCard: Помилка видалення проєкту:', error.message);
    }
  };

  return (
    <div className="p-4 bg-panel dark:bg-panel-dark rounded shadow flex justify-between items-center">
      <div>
        <h3 className="text-lg font-bold text-neutral-text dark:text-neutral-text-dark">{project.name}</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500">
          {t('project_list.updated')}: {new Date(project.updated_at).toLocaleDateString()}
        </p>
      </div>
      <div>
        <button
          onClick={() => onEdit(project)}
          className="!bg-primary-500 dark:!bg-primary-dark-500 text-white px-3 py-1 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition mr-2 font-bold"
        >
          {t('project_list.edit')}
        </button>
        <button
          onClick={handleDelete}
          className="!bg-error-500 dark:!bg-error-dark-500 text-white px-3 py-1 rounded hover:bg-error-600 dark:hover:bg-error-dark-600 transition font-bold"
        >
          {t('project_list.delete')}
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;