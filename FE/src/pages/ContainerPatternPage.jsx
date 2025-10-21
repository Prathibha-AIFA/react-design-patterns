import React, { useEffect, useState } from 'react';
import { fetchTasks, updateTask } from '../services/api';
import Card from '../components/Card';

const ContainerPatternPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data); 
    };
    getTasks();
  }, []);

  const toggleComplete = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task || task.completed) return;

    await updateTask(id, { completed: true });
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: true } : t));
  };

  return (
<div className="page-container">
  <h2>Container/Presentational Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates the Container/Presentational pattern. 
    <br />The container component handles fetching and managing task data, while the Card component is only responsible for displaying tasks. 
    <br />This pattern separates **logic** from **UI**, making the code cleaner and easier to maintain.
  </p>
  {tasks.map(task => (
    <Card key={task.id} task={task} toggleComplete={toggleComplete} />
  ))}
</div>

  );
};

export default ContainerPatternPage;
