const projectController = require('../controllers/projectController');
const Project = require('../models/Project');

// Мокуємо модель Project
jest.mock('../models/Project');

// Мокуємо базу даних
jest.mock('../db/database', () => ({
  query: jest.fn(),
}));

describe('projectController', () => {
  describe('createProject', () => {
    it('should create a new project and return it', async () => {
      const req = {
        body: { name: 'Test Project', data: {}, layout_id: 'room1' },
        user: { id: 'user123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockProject = {
        _id: 'project123',
        name: 'Test Project',
        data: {},
        layout_id: 'room1',
        userId: 'user123',
      };

      Project.create.mockResolvedValue(mockProject);

      await projectController.createProject(req, res);

      expect(Project.create).toHaveBeenCalledWith('user123', 'Test Project', {}, 'room1');
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockProject);
    });

    it('should return 500 on creation error', async () => {
      const req = {
        body: { name: 'Test Project', data: {}, layout_id: 'room1' },
        user: { id: 'user123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.create.mockRejectedValue(new Error('Database error'));

      await projectController.createProject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка створення проєкту', error: expect.anything() });
    });
  });

  describe('getProjects', () => {
    it('should return a list of projects for the user', async () => {
      const req = { user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockProjects = [
        { _id: 'project1', name: 'Project 1', userId: 'user123' },
        { _id: 'project2', name: 'Project 2', userId: 'user123' },
      ];

      Project.findByUserId.mockResolvedValue(mockProjects);

      await projectController.getProjects(req, res);

      expect(Project.findByUserId).toHaveBeenCalledWith('user123');
      expect(res.json).toHaveBeenCalledWith(mockProjects);
    });

    it('should return 500 on fetch error', async () => {
      const req = { user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.findByUserId.mockRejectedValue(new Error('Database error'));

      await projectController.getProjects(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка отримання проєктів', error: expect.anything() });
    });
  });

  describe('getProject', () => {
    it('should return a project by ID', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockProject = { _id: 'project123', name: 'Project 1', userId: 'user123' };

      Project.findById.mockResolvedValue(mockProject);

      await projectController.getProject(req, res);

      expect(Project.findById).toHaveBeenCalledWith('project123', 'user123');
      expect(res.json).toHaveBeenCalledWith(mockProject);
    });

    it('should return 404 if project not found', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.findById.mockResolvedValue(null);

      await projectController.getProject(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Проєкт не знайдено' });
    });

    it('should return 500 on fetch error', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.findById.mockRejectedValue(new Error('Database error'));

      await projectController.getProject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка отримання проєкту', error: expect.anything() });
    });
  });

  describe('updateProject', () => {
    it('should update a project and return it', async () => {
      const req = {
        params: { id: 'project123' },
        body: { name: 'Updated Project', data: {} },
        user: { id: 'user123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockProject = { _id: 'project123', name: 'Updated Project', data: {}, userId: 'user123' };

      Project.update.mockResolvedValue(mockProject);

      await projectController.updateProject(req, res);

      expect(Project.update).toHaveBeenCalledWith('project123', 'user123', 'Updated Project', {});
      expect(res.json).toHaveBeenCalledWith(mockProject);
    });

    it('should return 404 if project not found', async () => {
      const req = {
        params: { id: 'project123' },
        body: { name: 'Updated Project', data: {} },
        user: { id: 'user123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.update.mockResolvedValue(null);

      await projectController.updateProject(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Проєкт не знайдено' });
    });

    it('should return 500 on update error', async () => {
      const req = {
        params: { id: 'project123' },
        body: { name: 'Updated Project', data: {} },
        user: { id: 'user123' },
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.update.mockRejectedValue(new Error('Database error'));

      await projectController.updateProject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка оновлення проєкту', error: expect.anything() });
    });
  });

  describe('deleteProject', () => {
    it('should delete a project and return success message', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockProject = { _id: 'project123', name: 'Project 1', userId: 'user123' };

      Project.delete.mockResolvedValue(mockProject);

      await projectController.deleteProject(req, res);

      expect(Project.delete).toHaveBeenCalledWith('project123', 'user123');
      expect(res.json).toHaveBeenCalledWith({ message: 'Проєкт видалено' });
    });

    it('should return 404 if project not found', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.delete.mockResolvedValue(null);

      await projectController.deleteProject(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Проєкт не знайдено' });
    });

    it('should return 500 on delete error', async () => {
      const req = { params: { id: 'project123' }, user: { id: 'user123' } };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      Project.delete.mockRejectedValue(new Error('Database error'));

      await projectController.deleteProject(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Помилка видалення проєкту', error: expect.anything() });
    });
  });
});