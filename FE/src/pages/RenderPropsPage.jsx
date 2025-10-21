import React, { useState, useEffect } from 'react';
import { fetchTasks, updateTask } from '../services/api';
import Card from '../components/Card';

const TaskRender = ({ tasks, children }) => {
  return <div>{tasks.map(task => children(task))}</div>;
};

const RenderPropsPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data.filter(t => t.completed)); // only completed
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
  <h2>Render Props Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates the Render Props pattern. 
    <br />A component takes a function as a prop and calls it to render content. 
    <br />Here, TaskRender passes each task to a function that renders Card components, providing flexibility in UI rendering.
  </p>
  {tasks.map(task => (
    <Card key={task.id} task={task} toggleComplete={toggleComplete} />
  ))}
</div>

  );
};

export default RenderPropsPage;

