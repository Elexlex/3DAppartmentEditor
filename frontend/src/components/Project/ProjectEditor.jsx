import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { updateProject, createObject, getObjects, updateObject, deleteObject, getProject } from '../../api/api';
import Scene from '../3DEditor/Scene';
import Controls from '../3DEditor/Controls';
import FurniturePanel from '../3DEditor/FurniturePanel';
import EditPanel from '../3DEditor/EditPanel';

const ProjectEditor = ({ project, onBack, onLoginClick, onRegisterClick }) => {
  const { t } = useTranslation();
  const [name, setName] = useState(project.name);
  const [objects, setObjects] = useState([]);
  const [wallColor, setWallColor] = useState(project.data?.wallColor || '#808080');
  const [showFurniturePanel, setShowFurniturePanel] = useState(false);
  const [selectedObject, setSelectedObject] = useState(null);
  const [editMode, setEditMode] = useState('move');
  const [projectData, setProjectData] = useState(project);
  const [isLockedToFloor, setIsLockedToFloor] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [copiedObject, setCopiedObject] = useState(null);
  const [mode, setMode] = useState('edit');
  const [error, setError] = useState(null);
  const [theme] = useState(localStorage.getItem('theme') || 'light');
  const [isErrorClosing, setIsErrorClosing] = useState(false);
  const containerRef = useRef(null);
  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        const updatedProject = await getProject(project.id);
        setProjectData(updatedProject);
        setName(updatedProject.name);
        setWallColor(updatedProject.data?.wallColor || '#808080');
      } catch (error) {
        console.error('ProjectEditor: Error fetching project:', error);
        setError(t('project_editor.error_fetch'));
      }
    };

    const fetchObjects = async () => {
      try {
        const data = await getObjects(project.id);
        setObjects(data);
      } catch (error) {
        console.error('ProjectEditor: Помилка отримання об’єктів:', error);
        setError(t('project_editor.error_objects'));
      }
    };

    if (project.id && isLoggedIn) {
      fetchProjectData();
      fetchObjects();
    }
  }, [project.id, isLoggedIn, t]);

  useEffect(() => {
    if (mode !== 'edit') return;

    const handleKeyDown = (event) => {
      console.log('ProjectEditor: KeyDown', {
        code: event.code,
        ctrlKey: event.ctrlKey,
        selectedObject,
        historyLength: history.length,
        historyIndex,
        copiedObject: !!copiedObject,
      });

      if (event.ctrlKey) {
        event.preventDefault();
        if (event.code === 'KeyZ') {
          if (historyIndex > 0 && history.length > 1) {
            const prevState = history[historyIndex - 1];
            console.log('ProjectEditor: Undo', { prevState, historyIndex });
            updateObject(
              prevState.id,
              project.id,
              prevState.position,
              prevState.rotation,
              null,
              prevState.scale
            )
              .then((updatedObject) => {
                setObjects(objects.map((obj) => (obj.id === prevState.id ? updatedObject : obj)));
                setHistoryIndex(historyIndex - 1);
                console.log('ProjectEditor: Undo successful', {
                  updatedObject,
                  newHistoryIndex: historyIndex - 1,
                });
              })
              .catch((error) => {
                console.error('ProjectEditor: Помилка скасування дії:', error);
                setError(t('project_editor.error_undo'));
              });
          } else {
            console.log('ProjectEditor: Undo not possible', {
              historyLength: history.length,
              historyIndex,
            });
          }
        } else if (event.code === 'KeyC') {
          if (selectedObject) {
            const obj = objects.find((o) => o.id === selectedObject);
            if (obj) {
              setCopiedObject({
                furniture: obj.furniture,
                position: { ...obj.position },
                rotation: { ...obj.rotation },
                scale: obj.scale,
                material_id: obj.material_id,
              });
              console.log('ProjectEditor: Copied', { copiedObject: obj });
            } else {
              console.log('ProjectEditor: Copy failed, no object found');
            }
          } else {
            console.log('ProjectEditor: Copy failed, no object selected');
          }
        } else if (event.code === 'KeyV') {
          if (copiedObject) {
            const newPosition = {
              x: copiedObject.position.x + 0.5,
              y: copiedObject.position.y,
              z: copiedObject.position.z + 0.5,
            };
            console.log('ProjectEditor: Pasting', { newPosition, copiedObject });
            createObject(
              project.id,
              copiedObject.furniture.id,
              newPosition,
              copiedObject.rotation,
              copiedObject.material_id,
              copiedObject.scale
            )
              .then((newObject) => {
                setObjects([...objects, newObject]);
                setSelectedObject(newObject.id);
                setEditMode('move');
                console.log('ProjectEditor: Pasted new object', { newObject });
              })
              .catch((error) => {
                console.error('ProjectEditor: Помилка вставки об’єкта:', error);
                setError(t('project_editor.error_paste'));
              });
          } else {
            console.log('ProjectEditor: Paste failed, no copied object');
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [history, historyIndex, objects, selectedObject, copiedObject, project.id, mode, t]);

  const handleSave = async () => {
    try {
      await updateProject(project.id, name, { wallColor });
      onBack();
    } catch (error) {
      console.error('ProjectEditor: Помилка оновлення проєкту:', error);
      setError(t('project_editor.error_save'));
    }
  };

  const handleAddFurniture = async (furniture) => {
    try {
      const position = { x: 0, y: 0.5, z: 0 };
      const rotation = { x: 0, y: 0, z: 0 };
      const scale = 1;
      const newObject = await createObject(
        project.id,
        furniture.id,
        position,
        rotation,
        furniture.default_material_id,
        scale
      );
      setObjects([...objects, newObject]);
      setShowFurniturePanel(false);
    } catch (error) {
      console.error('ProjectEditor: Помилка додавання меблів:', error);
      setError(t('project_editor.error_add_furniture'));
    }
  };

  const handleUpdateObject = async (id, position, rotation, scale) => {
    try {
      const currentObject = objects.find((obj) => obj.id === id);
      if (!currentObject) {
        console.error('ProjectEditor: Об’єкт не знайдено', { id });
        setError(t('project_editor.error_object_not_found'));
        return;
      }

      const prevState = {
        id,
        position: { ...currentObject.position },
        rotation: { ...currentObject.rotation },
        scale: currentObject.scale,
      };

      console.log('ProjectEditor: Updating object', {
        id,
        prevState,
        newState: { position, rotation, scale },
      });

      const updatedObject = await updateObject(id, project.id, position, rotation, null, scale);
      setObjects(objects.map((obj) => (obj.id === id ? updatedObject : obj)));

      const newHistory = [...history.slice(0, historyIndex + 1), prevState].slice(-50);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      console.log('ProjectEditor: History updated', {
        prevState,
        historyLength: newHistory.length,
        historyIndex: newHistory.length - 1,
      });
    } catch (error) {
      console.error('ProjectEditor: Помилка оновлення об’єкта:', error);
      setError(t('project_editor.error_update_object'));
    }
  };

  const handleDeleteObject = async () => {
    try {
      await deleteObject(selectedObject, project.id);
      setObjects(objects.filter((obj) => obj.id !== selectedObject));
      setSelectedObject(null);
      setIsLockedToFloor(false);
    } catch (error) {
      console.error('ProjectEditor: Помилка видалення об’єкта:', error);
      setError(t('project_editor.error_delete_object'));
    }
  };

  const handleSelectObject = (id) => {
    if (selectedObject === id) {
      return;
    }
    setSelectedObject(id);
    setEditMode('move');
    setIsLockedToFloor(false);
  };

  const handleChangeMaterial = (type, color) => {
    if (type === 'wall') {
      setWallColor(color);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    try {
      const furniture = JSON.parse(event.dataTransfer.getData('application/json'));
      handleAddFurniture(furniture);
    } catch (error) {
      console.error('ProjectEditor: Помилка drop:', error);
      setError(t('project_editor.error_drop'));
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleCloseEditPanel = () => {
    setSelectedObject(null);
    setIsLockedToFloor(false);
  };

  const handleErrorClose = () => {
    setIsErrorClosing(true);
    setTimeout(() => {
      setIsErrorClosing(false);
      setError(null);
    }, 300); // Тривалість анімації
  };

  console.log('ProjectEditor: Button classes', {
    login: '!bg-primary-500 dark:!bg-primary-dark-500 text-white px-4 py-2 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold',
    register: '!bg-secondary-500 dark:!bg-secondary-dark-500 text-white px-4 py-2 rounded hover:bg-secondary-600 dark:hover:bg-secondary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold',
    exit: '!bg-primary-500 dark:!bg-primary-dark-500 text-white px-3 py-1 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold',
  });

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen bg-neutral-bg dark:bg-neutral-bg-dark overflow-hidden"
      onDrop={mode === 'edit' && isLoggedIn ? handleDrop : undefined}
      onDragOver={mode === 'edit' && isLoggedIn ? handleDragOver : undefined}
      onClick={() => containerRef.current.focus()}
      tabIndex={0}
    >
      <Scene
        objects={objects}
        onUpdate={mode === 'edit' && isLoggedIn ? handleUpdateObject : undefined}
        onSelect={mode === 'edit' && isLoggedIn ? handleSelectObject : undefined}
        selectedObject={mode === 'edit' && isLoggedIn ? selectedObject : null}
        editMode={editMode}
        project={projectData}
        wallColor={wallColor}
        isLockedToFloor={isLockedToFloor}
        mode={mode}
        theme={theme}
      />
      {error && (
        <div
          className={`absolute top-4 left-1/2 transform -translate-x-1/2 p-2 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 text-error dark:text-error-dark rounded z-10 font-medium ${
            isErrorClosing ? 'animate-slide-out-top' : 'animate-slide-in-top'
          }`}
        >
          {error}
          <button
            className="ml-2 text-error dark:text-error-dark hover:text-error-600 dark:hover:text-error-dark-600 transition font-bold"
            onClick={handleErrorClose}
          >
            ✕
          </button>
        </div>
      )}
      {!isLoggedIn && (
        <div className="absolute top-4 right-4 flex space-x-2 z-10 animate-slide-in-right">
          <button
            onClick={onLoginClick}
            className="!bg-primary-500 dark:!bg-primary-dark-500 text-white px-4 py-2 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
          >
            {t('auth.login')}
          </button>
          <button
            onClick={onRegisterClick}
            className="!bg-secondary-500 dark:!bg-secondary-dark-500 text-white px-4 py-2 rounded hover:bg-secondary-600 dark:hover:bg-secondary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button font-bold"
          >
            {t('auth.register')}
          </button>
        </div>
      )}
      {mode === 'edit' && isLoggedIn && (
        <>
          <div className="absolute top-4 left-4 p-4 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded shadow z-10 animate-slide-in-left">
            <h2 className="text-xl font-bold mb-2 text-neutral-text dark:text-neutral-text-dark">{t('project_editor.title')}</h2>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              placeholder={t('project_editor.project_name')}
              className="w-full max-w-xs p-2 border border-gray-300 dark:border-gray-600 rounded text-neutral-text dark:text-neutral-text-dark placeholder-gray-400 dark:placeholder-gray-500 bg-panel dark:bg-panel-dark focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none"
            />
          </div>
          <Controls
            onAddFurniture={() => setShowFurniturePanel(true)}
            onChangeMaterial={handleChangeMaterial}
            onSave={handleSave}
            onBack={onBack}
            onSwitchToView={() => setMode('view')}
            wallColor={wallColor}
          />
          {showFurniturePanel && (
            <FurniturePanel
              onSelectFurniture={handleAddFurniture}
              onClose={() => setShowFurniturePanel(false)}
            />
          )}
          {selectedObject && (
            <EditPanel
              editMode={editMode}
              setEditMode={setEditMode}
              onDelete={handleDeleteObject}
              isLockedToFloor={isLockedToFloor}
              setIsLockedToFloor={setIsLockedToFloor}
              onClose={handleCloseEditPanel}
            />
          )}
        </>
      )}
      {mode === 'view' && isLoggedIn && (
        <button
          className="absolute top-4 right-4 !bg-primary-500 dark:!bg-primary-dark-500 text-white px-3 py-1 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition shadow-md hover:shadow-lg animate-pulse-button animate-slide-in-right font-bold"
          onClick={() => setMode('edit')}
        >
          {t('project_editor.exit')}
        </button>
      )}
    </div>
  );
};

export default ProjectEditor;