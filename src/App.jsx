import React, { useState } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import Search from './components/Search';

const App = () => {

  const [projects, setProjects] = useState([
    { id: 1, name: "Project 1", about: "Description of the project", url: "#" },
    { id: 2, name: "Project 2", about: "Description of the project", url: "#" },
    { id: 3, name: "Project 3", about: "Description of the project", url: "#" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 pb-20">
      <Header />
      <main className="max-w-2xl mx-auto px-4">
       
        <ProjectForm onAddProject={addProject} />
        
        <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm">
          <div className="p-4 bg-gray-50 border-b border-gray-300">
            <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
          <ProjectList projects={filteredProjects} />
        </div>
      </main>
    </div>
  );
};

export default App;