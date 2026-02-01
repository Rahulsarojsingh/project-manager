import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { Plus, Search, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const HomeDashboard = () => {
  const { projects, loading, fetchProjects } = useProjects();
  const { logout, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-[#255294] shadow-xl px-6 md:px-12 py-5 flex justify-between items-center sticky top-0 z-40 border-b border-[#ffffff10]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-[#255294] font-black text-2xl">P</span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-white tracking-tighter">Project Manager</h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">Logged in as</span>
            <span className="text-sm text-white font-black">{user?.email}</span>
          </div>
          <button onClick={logout} className="p-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all border border-red-500/20 group">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl font-black text-[#255294] tracking-tight">My Projects</h2>
            <div className="h-1.5 w-12 bg-[#2ecc71] rounded-full mt-2"></div>
          </div>
          <div className="flex w-full md:w-auto items-center space-x-4">
            <div className="relative flex-grow md:w-80 group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#255294] transition-colors" size={20} />
              <input
                type="text"
                placeholder="Find a project..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-4 w-full bg-white border-2 border-gray-100 rounded-2xl focus:ring-8 focus:ring-blue-50/50 focus:border-[#255294] outline-none transition-all font-bold text-gray-800 shadow-sm"
              />
            </div>
            <Link
              to="/add-project"
              className="flex items-center space-x-2 bg-[#255294] text-white px-8 py-4 rounded-2xl font-black hover:bg-[#1b4382] transition-all shadow-xl shadow-blue-100 hover:-translate-y-1 active:translate-y-0"
            >
              <Plus size={24} />
              <span className="hidden md:inline">New Project</span>
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading projects...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="bg-white p-8 rounded-[2rem] shadow-sm border-2 border-gray-50 hover:border-[#255294] hover:shadow-2xl hover:shadow-blue-100 transition-all group relative overflow-hidden flex flex-col h-full hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[4rem] -mr-16 -mt-16 group-hover:bg-[#255294] transition-colors duration-500 z-0"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-2xl ${project.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-600'} group-hover:bg-white transition-colors`}>
                      <span className="text-[10px] font-black uppercase tracking-widest">{project.status}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 group-hover:text-[#255294] transition-colors mb-3 leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-8 line-clamp-3 font-medium leading-relaxed">{project.description}</p>
                </div>

                <div className="mt-auto relative z-10">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-[10px] uppercase tracking-widest font-black bg-[#255294]/10 text-[#255294] px-3 py-1.5 rounded-xl group-hover:bg-[#255294] group-hover:text-white transition-colors">
                      {project.type}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-black bg-[#2ecc71]/10 text-[#2ecc71] px-3 py-1.5 rounded-xl group-hover:bg-[#2ecc71] group-hover:text-white transition-colors">
                      {project.category}
                    </span>
                  </div>
                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest block mb-1">Client</span>
                      <span className="text-sm text-gray-700 font-black">{project.client}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#255294] group-hover:text-white transition-all transform group-hover:rotate-45">
                      <Plus size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
            {filteredProjects.length === 0 && !loading && (
              <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border-2 border-dashed border-gray-200">
                No projects found. Click "Add Project" to get started.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomeDashboard;
