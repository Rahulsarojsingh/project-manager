import React, { createContext, useContext, useState } from 'react';
import api from '../services/api';

const ProjectContext = createContext(undefined);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects', error);
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (projectData) => {
    const response = await api.post('/api/projects', projectData);
    setProjects((prev) => [...prev, response.data]);
    return response.data;
  };

  return (
    <ProjectContext.Provider value={{ projects, loading, fetchProjects, addProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
