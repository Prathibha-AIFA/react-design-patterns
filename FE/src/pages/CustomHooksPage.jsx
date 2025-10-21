import React from 'react';
import { useTasks } from '../hooks/useTasks';
import Card from '../components/Card';

export const useTasksOdd = () => {
  const { tasks, toggleComplete: originalToggle } = useTasks();

  // Filter odd ID tasks only
  const oddTasks = tasks.filter(t => t.id % 2 !== 0);

  const toggleComplete = async (id) => {
    const task = oddTasks.find(t => t.id === id);
    if (!task || task.completed) return;
    await originalToggle(id); // use custom hook's toggle
  };

  return { tasks: oddTasks, toggleComplete };
};

const CustomHooksPage = () => {
  const { tasks, toggleComplete } = useTasksOdd();

  return (
<div className="page-container">
  <h2>Custom Hook Pattern</h2>
  <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem' }}>
    This page demonstrates the Custom Hook pattern. 
    <br />Custom hooks allow you to extract and reuse stateful logic across components. 
    <br />Here, useTasks handles fetching and toggling tasks, keeping the component clean and focused on rendering.
  </p>
  {tasks.map(task => (
    <Card key={task.id} task={task} toggleComplete={toggleComplete} />
  ))}
</div>

  );
};

export default CustomHooksPage;
