import React from 'react';
import { useTask } from '../context/TaskContext';

const TaskItem = ({ task, onEdit }) => {
  const { deleteTask, updateTask } = useTask();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const handleToggleStatus = () => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    updateTask(task.id, {
      title: task.title,
      description: task.description,
      status: newStatus,
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <li className={`task-item ${task.status === 'Completed' ? 'completed' : ''}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-status ${task.status.toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className="task-date">Created: {formatDate(task.createdDate)}</span>
        <div className="task-actions">
          <button
            className="btn-warning"
            onClick={handleToggleStatus}
            title={task.status === 'Pending' ? 'Mark as completed' : 'Mark as pending'}
          >
            {task.status === 'Pending' ? 'Complete' : 'Undo'}
          </button>
          <button
            className="btn-secondary"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            Edit
          </button>
          <button
            className="btn-danger"
            onClick={handleDelete}
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
};

export default TaskItem;
