const projectObjectController = require('../controllers/projectObjectController');
const ProjectObject = require('../models/ProjectObject');

// Мокуємо модель ProjectObject
jest.mock('../models/ProjectObject');

// Мокуємо базу даних
jest.mock('../db/database', () => ({
  query: jest.fn(),
}));

describe('projectObjectController', () => {
  describe('createObject', () => {
    it('should create a new object and return it', async () => {
      const req = {
        body: {
          projectId: 'project123',
          furnitureId: 'furniture456',
          position: { x: 1, y: 2, z: 3 },
          rotation: { x: 0, y: 90, z: 0 },
          materialId: 'material789',
          scale: 1.5,
        },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockObject = {
        _id: 'object123',
        project_id: 'project123',
        furniture_id: 'furniture456',
        position: { x: 1, y: 2, z: 3 },
        rotation: { x: 0, y: 90, z: 0 },
        material_id: 'material789',
        scale: 1.5,
        furniture: { id: 'furniture456', name: 'Chair' },
      };

      ProjectObject.create.mockResolvedValue(mockObject);

      await projectObjectController.createObject(req, res);

      expect(ProjectObject.create).toHaveBeenCalledWith(
        'project123',
        'furniture456',
        { x: 1, y: 2, z: 3 },
        { x: 0, y: 90, z: 0 },
        'material789',
        1.5
      );
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockObject);
    });

    it('should return 500 on creation error', async () => {
      const req = {
        body: {
          projectId: 'project123',
          furnitureId: 'furniture456',
          position: { x: 1, y: 2, z: 3 },
          rotation: { x: 0, y: 90, z: 0 },
          materialId: 'material789',
          scale: 1.5,
        },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.create.mockRejectedValue(new Error('Database error'));

      await projectObjectController.createObject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка створення об’єкта', error: expect.anything() });
    });
  });

  describe('getObjects', () => {
    it('should return a list of objects for the project', async () => {
      const req = { params: { projectId: 'project123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockObjects = [
        { _id: 'object1', project_id: 'project123', furniture_id: 'furniture456' },
        { _id: 'object2', project_id: 'project123', furniture_id: 'furniture789' },
      ];

      ProjectObject.findByProjectId.mockResolvedValue(mockObjects);

      await projectObjectController.getObjects(req, res);

      expect(ProjectObject.findByProjectId).toHaveBeenCalledWith('project123');
      expect(res.json).toHaveBeenCalledWith(mockObjects);
    });

    it('should return 500 on fetch error', async () => {
      const req = { params: { projectId: 'project123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.findByProjectId.mockRejectedValue(new Error('Database error'));

      await projectObjectController.getObjects(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка отримання об’єктів', error: expect.anything() });
    });
  });

  describe('updateObject', () => {
    it('should update an object and return it', async () => {
      const req = {
        params: { id: 'object123' },
        body: {
          projectId: 'project123',
          position: { x: 2, y: 3, z: 4 },
          rotation: { x: 0, y: 180, z: 0 },
          materialId: 'material789',
          scale: 2.0,
        },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockObject = {
        _id: 'object123',
        project_id: 'project123',
        position: { x: 2, y: 3, z: 4 },
        rotation: { x: 0, y: 180, z: 0 },
        material_id: 'material789',
        scale: 2.0,
      };

      ProjectObject.update.mockResolvedValue(mockObject);

      await projectObjectController.updateObject(req, res);

      expect(ProjectObject.update).toHaveBeenCalledWith(
        'object123',
        'project123',
        { x: 2, y: 3, z: 4 },
        { x: 0, y: 180, z: 0 },
        'material789',
        2.0
      );
      expect(res.json).toHaveBeenCalledWith(mockObject);
    });

    it('should return 404 if object not found', async () => {
      const req = {
        params: { id: 'object123' },
        body: {
          projectId: 'project123',
          position: { x: 2, y: 3, z: 4 },
          rotation: { x: 0, y: 180, z: 0 },
          materialId: 'material789',
          scale: 2.0,
        },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.update.mockResolvedValue(null);

      await projectObjectController.updateObject(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Об’єкт не знайдено' });
    });

    it('should return 500 on update error', async () => {
      const req = {
        params: { id: 'object123' },
        body: {
          projectId: 'project123',
          position: { x: 2, y: 3, z: 4 },
          rotation: { x: 0, y: 180, z: 0 },
          materialId: 'material789',
          scale: 2.0,
        },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.update.mockRejectedValue(new Error('Database error'));

      await projectObjectController.updateObject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка оновлення об’єкта', error: expect.anything() });
    });
  });

  describe('deleteObject', () => {
    it('should delete an object and return success message', async () => {
      const req = {
        params: { id: 'object123' },
        body: { projectId: 'project123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockObject = { _id: 'object123', project_id: 'project123', furniture_id: 'furniture456' };

      ProjectObject.delete.mockResolvedValue(mockObject);

      await projectObjectController.deleteObject(req, res);

      expect(ProjectObject.delete).toHaveBeenCalledWith('object123', 'project123');
      expect(res.json).toHaveBeenCalledWith({ message: 'Об’єкт видалено' });
    });

    it('should return 404 if object not found', async () => {
      const req = {
        params: { id: 'object123' },
        body: { projectId: 'project123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.delete.mockResolvedValue(null);

      await projectObjectController.deleteObject(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Об’єкт не знайдено' });
    });

    it('should return 500 on delete error', async () => {
      const req = {
        params: { id: 'object123' },
        body: { projectId: 'project123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      ProjectObject.delete.mockRejectedValue(new Error('Database error'));

      await projectObjectController.deleteObject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка видалення об’єкта', error: expect.anything() });
    });
  });
});