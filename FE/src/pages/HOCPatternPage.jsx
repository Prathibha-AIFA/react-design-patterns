import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import { fetchTasks, updateTask } from '../services/api';

const withToggle = (Component) => ({ tasks, setTasks }) => {
  const toggleComplete = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task || task.completed) return;

    await updateTask(id, { completed: true });
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: true } : t));
  };

  return <Component tasks={tasks} toggleComplete={toggleComplete} />;
};

const TaskList = ({ tasks, toggleComplete }) => (
<div className="page-container">
  <h2>Higher-Order Component (HOC) Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates the HOC pattern. 
    <br />A HOC is a function that takes a component and returns a new component with added functionality. 
    <br />Here, it wraps TaskList and provides toggleComplete functionality, allowing code reuse across different components.
  </p>
  {tasks.map(task => (
    <Card key={task.id} task={task} toggleComplete={toggleComplete} />
  ))}
</div>

);

const WrappedTaskList = withToggle(TaskList);

const HOCPatternPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const data = await fetchTasks();
      setTasks(data.filter(t => !t.completed)); // only pending
    };
    getTasks();
  }, []);

  return <WrappedTaskList tasks={tasks} setTasks={setTasks} />;
};

export default HOCPatternPage;
