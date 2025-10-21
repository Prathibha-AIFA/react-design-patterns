import React, { useEffect, useState } from 'react';
import { fetchTasks, updateTask } from '../services/api';

const ConditionalRenderingPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data); // all tasks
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
  <h2>Conditional Rendering Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates conditional rendering in React. 
    <br />UI elements change dynamically based on the state or props. 
    <br />Here, completed tasks are displayed with a light green background and pending tasks have a normal style, showing how React can render different content conditionally.
  </p>
  {tasks.map(task => (
    <div
      key={task.id}
      className="card"
      style={{ backgroundColor: task.completed ? '#d4edda' : '#fafafa' }}
    >
      <h4>{task.title}</h4>
      {task.completed ? (
        <p style={{ color: 'green' }}>✅ Completed</p>
      ) : (
        <p style={{ color: 'orange' }}>⏳ Pending</p>
      )}
      <button
        onClick={() => toggleComplete(task.id)}
        disabled={task.completed}
      >
        {task.completed ? 'Completed' : 'Mark Complete'}
      </button>
    </div>
  ))}
</div>

  );
};

export default ConditionalRenderingPage;
