import React, { useState, useEffect } from 'react';
import { fetchTasks, updateTask } from '../services/api';

const TaskList = ({ children }) => <div>{children}</div>;
const TaskItem = ({ task, toggleComplete }) => (
  <div className="card">
    <h4>{task.title}</h4>
    <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
    <button
      onClick={() => toggleComplete(task.id)}
      disabled={task.completed}
    >
      {task.completed ? 'Completed' : 'Mark Complete'}
    </button>
  </div>
);

const CompoundPatternPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data.filter(t => t.id % 2 === 0)); // even IDs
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
  <h2>Compound Component Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates the Compound Component pattern. 
    <br />Compound components allow multiple child components to work together under a single parent component. 
    <br />Here, TaskList is the parent and TaskItem is the child, making the structure reusable and organized.
  </p>
  {tasks.map(task => (
    <TaskItem key={task.id} task={task} toggleComplete={toggleComplete} />
  ))}
</div>

  );
};

export default CompoundPatternPage;
