const ProjectObject = require('../models/ProjectObject');

const normalizeVector = (vec) => ({
  x: Number.isFinite(vec?.x) ? vec.x : 0,
  y: Number.isFinite(vec?.y) ? vec.y : 0,
  z: Number.isFinite(vec?.z) ? vec.z : 0,
});

const createObject = async (req, res) => {
  const { projectId, furnitureId, position, rotation, scale, materialId } = req.body;
  const normalizedPosition = normalizeVector(position);
  const normalizedRotation = normalizeVector(rotation);
  try {
    console.log('projectObjectController: Creating object:', { projectId, furnitureId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale });
    const object = await ProjectObject.create(projectId, furnitureId, normalizedPosition, normalizedRotation, materialId, scale);
    res.status(201).json(object);
  } catch (error) {
    console.error('Create object error:', error);
    res.status(500).json({ message: 'Помилка створення об’єкта', error: error.message });
  }
};

const getObjects = async (req, res) => {
  const { projectId } = req.params;
  try {
    console.log('projectObjectController: Fetching objects for project:', projectId);
    const objects = await ProjectObject.findByProjectId(projectId);
    res.json(objects);
  } catch (error) {
    console.error('Get objects error:', error);
    res.status(500).json({ message: 'Помилка отримання об’єктів', error: error.message });
  }
};

const updateObject = async (req, res) => {
  const { id } = req.params;
  const { projectId, position, rotation, scale, materialId } = req.body;
  const normalizedPosition = normalizeVector(position);
  const normalizedRotation = normalizeVector(rotation);
  try {
    console.log('projectObjectController: Updating object:', { id, projectId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale });
    const object = await ProjectObject.update(id, projectId, normalizedPosition, normalizedRotation, materialId, scale);
    if (!object) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    res.json(object);
  } catch (error) {
    console.error('Update object error:', error);
    res.status(500).json({ message: 'Помилка оновлення об’єкта', error: error.message });
  }
};

const deleteObject = async (req, res) => {
  const { id } = req.params;
  const { projectId } = req.body;
  try {
    console.log('projectObjectController: Deleting object:', { id, projectId });
    const object = await ProjectObject.delete(id, projectId);
    if (!object) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    res.json({ message: 'Об’єкт видалено' });
  } catch (error) {
    console.error('Delete object error:', error);
    res.status(500).json({ message: 'Помилка видалення об’єкта', error: error.message });
  }
};

module.exports = { createObject, getObjects, updateObject, deleteObject };