import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Real-time listener for user's tasks from Firestore
  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      // Query tasks where userId equals current user's ID
      const q = query(collection(db, 'tasks'), where('userId', '==', user.id));

      // Set up real-time listener
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const loadedTasks = [];
        querySnapshot.forEach((doc) => {
          loadedTasks.push({
            id: doc.id,
            ...doc.data(),
            // Convert Firestore timestamps to ISO strings
            createdDate: doc.data().createdDate?.toDate?.()?.toISOString() || new Date().toISOString(),
            updatedDate: doc.data().updatedDate?.toDate?.()?.toISOString() || new Date().toISOString(),
          });
        });
        setTasks(loadedTasks);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err) {
      console.error('Failed to load tasks:', err);
      setError('Failed to load tasks');
      setLoading(false);
    }
  }, [user]);

  const createTask = async (title, description, status = 'Pending') => {
    setError(null);

    if (!title.trim()) {
      setError('Task title is required');
      return false;
    }

    if (!user) {
      setError('You must be logged in to create a task');
      return false;
    }

    try {
      const newTaskData = {
        userId: user.id,
        title: title.trim(),
        description: description.trim(),
        status,
        createdDate: Timestamp.now(),
        updatedDate: Timestamp.now(),
      };

      // Add task to Firestore
      const docRef = await addDoc(collection(db, 'tasks'), newTaskData);
      console.log('Task created with ID:', docRef.id);
      return true;
    } catch (err) {
      console.error('Failed to create task:', err);
      setError('Failed to create task: ' + err.message);
      return false;
    }
  };

  const updateTask = async (id, updatedData) => {
    setError(null);

    if (!updatedData.title.trim()) {
      setError('Task title is required');
      return false;
    }

    try {
      const taskRef = doc(db, 'tasks', id);
      await updateDoc(taskRef, {
        title: updatedData.title.trim(),
        description: updatedData.description.trim(),
        status: updatedData.status,
        updatedDate: Timestamp.now(),
      });
      console.log('Task updated:', id);
      return true;
    } catch (err) {
      console.error('Failed to update task:', err);
      setError('Failed to update task: ' + err.message);
      return false;
    }
  };

  const deleteTask = async (id) => {
    setError(null);

    try {
      const taskRef = doc(db, 'tasks', id);
      await deleteDoc(taskRef);
      console.log('Task deleted:', id);
      return true;
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError('Failed to delete task: ' + err.message);
      return false;
    }
  };

  const getTasks = () => tasks;

  const getTaskById = (id) => tasks.find(task => task.id === id);

  const filterTasks = (status) => {
    if (status === 'All') return tasks;
    return tasks.filter(task => task.status === status);
  };

  const searchTasks = (query) => {
    if (!query.trim()) return tasks;
    const lowerQuery = query.toLowerCase();
    return tasks.filter(
      task =>
        task.title.toLowerCase().includes(lowerQuery) ||
        task.description.toLowerCase().includes(lowerQuery)
    );
  };

  const value = {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    getTasks,
    getTaskById,
    filterTasks,
    searchTasks,
    setError,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
