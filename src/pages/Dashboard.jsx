import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTask } from '../context/TaskContext';

const Dashboard = () => {
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { tasks, filterTasks, searchTasks } = useTask();

  // Apply both search and filter
  const getDisplayedTasks = () => {
    let filtered = filterStatus === 'All' ? tasks : filterTasks(filterStatus);
    if (searchQuery.trim()) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  const displayedTasks = getDisplayedTasks();

  return (
    <div className="container">
      <div className="dashboard">
        {/* Task Form Section */}
        <div className="dashboard-section">
          <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
          <TaskForm
            editingTask={editingTask}
            setEditingTask={setEditingTask}
          />
        </div>

        {/* Task List Section */}
        <div className="dashboard-section">
          <h2>My Tasks ({displayedTasks.length})</h2>

          {/* Search & Filter */}
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Task List */}
          {displayedTasks.length === 0 ? (
            <div className="empty-state">
              <p>
                {tasks.length === 0
                  ? 'No tasks yet. Create one to get started!'
                  : 'No tasks match your search or filter.'}
              </p>
            </div>
          ) : (
            <TaskList
              tasks={displayedTasks}
              onEdit={setEditingTask}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;