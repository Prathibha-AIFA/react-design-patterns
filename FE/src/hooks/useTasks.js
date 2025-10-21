import { useState, useEffect } from 'react';
import { fetchTasks, updateTask } from '../services/api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data);
    };
    getTasks();
  }, []);

  const toggleComplete = async (id, completed) => {
    await updateTask(id, { completed: !completed });
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !completed } : t));
  };

  return { tasks, toggleComplete };
};
