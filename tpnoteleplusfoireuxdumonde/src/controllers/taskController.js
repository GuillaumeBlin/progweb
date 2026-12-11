import Task from '../models/taskModel.js';
import { getRedis } from '../config/redis.js';

const CACHE_KEY = 'tasks:all';

export async function list() {
  try {
    const tasks = await Task.find();
    await getRedis().setEx(CACHE_KEY, 180, JSON.stringify(tasks));
    return { status: 200, data: tasks };
  } catch (err) {
    return { status: 400, message: "Tasks not found " + err };
  }
}


export async function getTask(id) {
  try {
    const tasks = await Task.find();
    for (const task of tasks) {
      if (task._id.toString() === id) {
        return { status: 200, data: task };
      }
    }
    return { status: 400, message: "Task not found" };
  } catch (err) {
    return { status: 400, message: "Error finding task " + err };
  }
}

export async function addTask(body) {
  try {
    const task = new Task(body);
    await task.save();
    return { status: 200, data: task };
  } catch (err) {
    return { status: 400, message: "Error creating task " + err };
  }
}

export async function updateTask(id, title = null, description = null, completed = null) {
  try {
    const tasks = await Task.find();
    for (const task of tasks) {
      if (task._id.toString() === id) {
        if (title !== null)
          task.title = title;
        if (description !== null)
          task.description = description;
        if (completed !== null)
          task.completed = completed;
        await task.save();
        return { status: 200, data: task };
      }
    }
    return { status: 400, message: "Task not found" };

  } catch (err) {
    return { status: 400, message: "Error updating task " + err };
  }
}

export async function removeTask(id) {
  try {
    const tasks = await Task.find();
    for (const task of tasks) {
      if (task._id.toString() === id) {
        await task.deleteOne();
        return { status: 200, message: "Task deleted successfully" };
      }
    }
    return { status: 400, message: "Task not found" };  
  } catch (err) {
    return { status: 400, message: "Error deleting task " + err };
  }
}
