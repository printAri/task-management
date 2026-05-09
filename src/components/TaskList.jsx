import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks = [], onEdit }) => {
  if (!tasks || tasks.length === 0) {
    return <p>No tasks to display.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default TaskList;
