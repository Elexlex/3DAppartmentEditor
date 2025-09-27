import React, { useState } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProjectList from './components/Project/ProjectList';
import ProjectEditor from './components/Project/ProjectEditor';
import CreateProject from './components/Project/CreateProject';
import SettingsMenu from './components/3DEditor/SettingsMenu';
import './i18n';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showCreateProject, setShowCreateProject] = useState(false);

  const handleAuth = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    setShowRegister(false);
    console.log('App: Auth handled', { isLoggedIn: true, showLogin: false, showRegister: false });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setSelectedProject(null);
    setShowLogin(true);
    console.log('App: Logout handled', { isLoggedIn: false, showLogin: true, showRegister: false });
  };

  const handleProjectCreated = () => {
    setShowCreateProject(false);
    setSelectedProject(null);
    console.log('App: Project created', { showCreateProject: false, selectedProject: null });
  };

  const handleSelectProject = (project) => {
    if (isLoggedIn) {
      setSelectedProject(project);
      console.log('App: Project selected', { projectId: project.id });
    } else {
      setShowLogin(true);
      console.log('App: Show login for project selection', { showLogin: true });
    }
  };

  const handleCreateProject = () => {
    if (isLoggedIn) {
      setShowCreateProject(true);
      console.log('App: Show create project', { showCreateProject: true });
    } else {
      setShowLogin(true);
      console.log('App: Show login for project creation', { showLogin: true });
    }
  };

  const handleShowRegister = () => {
    setShowRegister(true);
    setShowLogin(false);
    console.log('App: Show register', { showRegister: true, showLogin: false });
  };

  const handleShowLogin = () => {
    setShowLogin(true);
    setShowRegister(false);
    console.log('App: Show login', { showLogin: true, showRegister: false });
  };

  return (
    <div className="min-h-screen bg-neutral-bg dark:bg-neutral-bg-dark flex flex-col">
      {!showLogin && !showRegister && !showCreateProject && !selectedProject && (
        <SettingsMenu
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}
      {!isLoggedIn && !showLogin && !showRegister && (
        <div className="absolute top-4 right-4 flex space-x-2 z-10">
          <button
            onClick={handleShowLogin}
            className="!bg-primary-500 dark:!bg-primary-dark-500 text-white px-4 py-2 rounded hover:bg-primary-600 dark:hover:bg-primary-dark-600 transition"
          >
            Увійти
          </button>
          <button
            onClick={handleShowRegister}
            className="!bg-secondary-500 dark:!bg-secondary-dark-500 text-white px-4 py-2 rounded hover:bg-secondary-600 dark:hover:bg-secondary-dark-600 transition"
          >
            Зареєструватися
          </button>
        </div>
      )}
      {showLogin && !isLoggedIn ? (
        <div className="flex-1 flex items-center justify-center">
          <Login
            onLogin={handleAuth}
            onRegisterClick={handleShowRegister}
          />
        </div>
      ) : showRegister && !isLoggedIn ? (
        <div className="flex-1 flex items-center justify-center">
          <Register
            onRegister={handleAuth}
            onLoginClick={handleShowLogin}
          />
        </div>
      ) : showCreateProject && isLoggedIn ? (
        <CreateProject onBack={handleProjectCreated} />
      ) : selectedProject ? (
        <ProjectEditor
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
          onLoginClick={handleShowLogin}
          onRegisterClick={handleShowRegister}
        />
      ) : (
        <ProjectList
          onSelectProject={handleSelectProject}
          onCreateProject={handleCreateProject}
        />
      )}
    </div>
  );
};

export default App;