const Project = require('../models/Project');

const createProject = async (req, res) => {
  const { name, data, layout_id } = req.body;
  const userId = req.user.id;
  try {
    const project = await Project.create(userId, name, data, layout_id);
    console.log('Project created:', project);
    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error.message);
    res.status(500).json({ message: 'Помилка створення проєкту', error });
  }
};

const getProjects = async (req, res) => {
  const userId = req.user.id;
  try {
    const projects = await Project.findByUserId(userId);
    console.log('Returning projects:', projects);
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error.message);
    res.status(500).json({ message: 'Помилка отримання проєктів', error });
  }
};

const getProject = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const project = await Project.findById(id, userId);
    if (!project) return res.status(404).json({ message: 'Проєкт не знайдено' });
    console.log('Returning project:', id, project);
    res.json(project);
  } catch (error) {
    console.error('Get project error:', error.message);
    res.status(500).json({ message: 'Помилка отримання проєкту', error });
  }
};

const updateProject = async (req, res) => {
  const { id } = req.params;
  const { name, data } = req.body;
  const userId = req.user.id;
  try {
    const project = await Project.update(id, userId, name, data);
    if (!project) return res.status(404).json({ message: 'Проєкт не знайдено' });
    console.log('Project updated:', project);
    res.json(project);
  } catch (error) {
    console.error('Update project error:', error.message);
    res.status(500).json({ message: 'Помилка оновлення проєкту', error });
  }
};

const deleteProject = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    console.log('Delete project request: id=', id, 'userId=', userId);
    const project = await Project.delete(id, userId);
    if (!project) return res.status(404).json({ message: 'Проєкт не знайдено' });
    console.log('Project deleted:', project);
    res.json({ message: 'Проєкт видалено' });
  } catch (error) {
    console.error('Delete project error:', error.message);
    res.status(500).json({ message: 'Помилка видалення проєкту', error });
  }
};

module.exports = { createProject, getProjects, getProject, updateProject, deleteProject };