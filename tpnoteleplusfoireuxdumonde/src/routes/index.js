import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import * as tasks from '../controllers/taskController.js';

const router = Router();

router.get('/', function (req, res) {
    res.status(200).json({
        status: 'API is Working',
        message: 'Welcome!',
    });
});

router.post('/auth/register', async (req, res) => {
    const response = await auth.registerUser(req.body.username, req.body.password);
    res.status(response.status).json(response);
});

router.post('/auth/login', async (req, res) => {
    const response = await auth.loginUser(req.body.username, req.body.password);
    res.status(response.status).json(response);
});

router.get('/tasks', async (req, res) => {
    let response = await tasks.list();
    res.status(response.status).json(response.data);
});

router.get('/tasks/:id', async (req, res) => { 
    let response = await tasks.getTask(req.params.id);
    res.status(response.status).json(response.data);
});

router.post('/tasks', async (req, res) => { 
    let response = await tasks.addTask(req.body);
    res.status(response.status).json(response.data);
});

router.put('/tasks/:id', async (req, res) => { 
    let response = await tasks.updateTask(req.params.id, req.body.title, req.body.description, req.body.completed);
    res.status(response.status).json(response.data);
});

router.delete('/tasks/:id', async (req, res) => { 
    let response = await tasks.removeTask(req.params.id);
    res.status(response.status).json(response.message);
});

export default router;
