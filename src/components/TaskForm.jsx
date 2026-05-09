import React, { useState, useEffect } from 'react';
import { useTask } from '../context/TaskContext';

const TaskForm = ({ editingTask, setEditingTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
  });

  const { createTask, updateTask, error, setError } = useTask();

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'Pending',
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (editingTask) {
      const success = updateTask(editingTask.id, formData);
      if (success) {
        setEditingTask(null);
        setFormData({ title: '', description: '', status: 'Pending' });
      }
    } else {
      const success = createTask(formData.title, formData.description, formData.status);
      if (success) {
        setFormData({ title: '', description: '', status: 'Pending' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label htmlFor="title">Task Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Enter task description (optional)"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingTask ? 'Update Task' : 'Create Task'}
        </button>
        {editingTask && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setEditingTask(null);
              setFormData({ title: '', description: '', status: 'Pending' });
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;