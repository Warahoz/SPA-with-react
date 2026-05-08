import { useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !about) return;
    onAddProject({ name, about });
    setName("");
    setAbout("");
  };

  return (
    <div className="bg-gray-50 border border-gray-300 rounded-lg p-8 mb-10">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Project</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xl font-medium mb-2">Title</label>
          <input 
            className="w-full p-3 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xl font-medium mb-2">Description</label>
          <textarea 
            className="w-full p-3 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows="4"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
        </div>
        <button className="bg-[#2D2E5F] text-white px-8 py-3 rounded-md font-bold text-lg hover:opacity-90 transition">
          Add Project
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;