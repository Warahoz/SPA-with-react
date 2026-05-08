const ProjectList = ({ projects }) => {
  return (
    <div className="bg-white">
      {projects.length > 0 ? (
        projects.map((project, index) => (
          <div key={project.id} className="flex items-center gap-6 p-6 border-b border-gray-100 last:border-none">
            {/* Number Box */}
            <div className="w-20 h-20 bg-[#B8C0C9] rounded-xl flex items-center justify-center text-3xl font-bold text-white shrink-0">
              {index + 1}
            </div>
            {/* Project Text */}
            <div>
              <h3 className="text-2xl font-bold text-black mb-1">{project.name}</h3>
              <p className="text-gray-600 text-lg">{project.about}</p>
            </div>
          </div>
        ))
      ) : (
        <div className="p-10 text-center text-gray-500">No projects found.</div>
      )}
    </div>
  );
};

export default ProjectList;