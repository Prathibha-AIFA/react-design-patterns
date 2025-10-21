import React from 'react';

const Card = ({ task, toggleComplete }) => {
  return (
    <div className="card">
      <h4>{task.title}</h4>
      <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
      <button
        onClick={() => toggleComplete(task.id)}
        disabled={task.completed}  // Disable if task is completed
      >
        {task.completed ? 'Completed' : 'Mark Complete'}
      </button>
    </div>
  );
};

export default Card;
