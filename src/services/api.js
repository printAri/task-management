// This file acts as a centralized place for database integration [cite: 51]
// Replace these mock functions with actual fetch() calls to your backend or Firebase sdk methods.

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const loginUser = async (credentials) => {
  // Example REST call:
  // const res = await fetch(`${API_URL}/auth/login`, { method: 'POST', body: JSON.stringify(credentials) });
  // return res.json();
  
  // Mock return:
  return { user: { id: 1, email: credentials.email, token: 'mock-jwt-token' } };
};

export const fetchTasks = async () => {
  // return fetch(`${API_URL}/tasks`).then(res => res.json());
  return []; // Mock return
};

export const createTask = async (taskData) => {
  // POST to /tasks
  console.log("Task Created", taskData);
};

export const updateTask = async (id, taskData) => {
  // PUT to /tasks/:id
  console.log("Task Updated", id, taskData);
};

export const deleteTask = async (id) => {
  // DELETE to /tasks/:id
  console.log("Task Deleted", id);
};