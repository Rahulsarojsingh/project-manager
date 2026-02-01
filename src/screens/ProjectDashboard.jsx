import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Upload, FileText, Image as ImageIcon, Download } from 'lucide-react';

const ProjectDashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [diagrams, setDiagrams] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, diagRes, docRes] = await Promise.all([
          api.get(`/api/projects/${id}`),
          api.get(`/api/files/${id}/diagrams`),
          api.get(`/api/files/${id}/documents`)
        ]);
        setProject(projRes.data);
        setDiagrams(diagRes.data);
        setDocuments(docRes.data);
      } catch (err) {
        console.error('Error fetching project details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading project...</div>;
  if (!project) return <div className="p-8 text-center">Project not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <nav className="bg-[#255294] shadow-xl px-6 md:px-12 py-5 flex justify-between items-center sticky top-0 z-40 border-b border-[#ffffff10] mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/home')}
            className="p-3 bg-white/10 hover:bg-white text-white hover:text-[#255294] rounded-xl transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <span className="text-[10px] text-blue-200 font-black uppercase tracking-widest leading-none mb-1">Project Details</span>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tighter leading-none">{project.name}</h1>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Project Details Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-2 border-gray-50">
              <div className="mb-8">
                <h2 className="text-xl font-black text-[#255294] mb-3">About Project</h2>
                <div className="h-1 w-8 bg-[#2ecc71] rounded-full"></div>
              </div>
              <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8">{project.description}</p>
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest block mb-2">Client</span>
                  <div className="p-4 bg-gray-50 rounded-2xl font-black text-[#255294] text-sm">{project.client}</div>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest block mb-2">Category</span>
                  <div className="p-4 bg-gray-50 rounded-2xl font-black text-[#2ecc71] text-sm">{project.category}</div>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest block mb-2">Status</span>
                  <div className={`p-4 rounded-2xl font-black text-sm ${project.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-600'}`}>
                    {project.status}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Diagrams Section */}
            <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border-2 border-gray-50">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                <div>
                  <h3 className="text-2xl font-black text-[#255294] flex items-center tracking-tight">
                    <ImageIcon className="mr-3 text-[#2ecc71]" size={28} />
                    Architecture Diagrams
                  </h3>
                  <p className="text-gray-400 text-xs font-bold mt-1">Visual project blueprints and diagrams</p>
                </div>
                <Link
                  to={`/project/${id}/upload-diagram`}
                  className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-[#2ecc71] text-white px-6 py-4 rounded-2xl hover:bg-[#27ae60] transition-all shadow-xl shadow-green-100 font-black text-sm"
                >
                  <Upload size={20} />
                  <span>Upload New</span>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {diagrams.map(file => (
                  <div key={file.id} className="group bg-gray-50 rounded-[2rem] p-6 hover:bg-white border-2 border-transparent hover:border-[#2ecc71] transition-all relative overflow-hidden shadow-sm hover:shadow-xl hover:shadow-green-50">
                    <div className="aspect-square bg-white rounded-2xl flex items-center justify-center mb-4 shadow-inner group-hover:scale-105 transition-transform duration-500">
                      <ImageIcon className="text-gray-200 group-hover:text-[#2ecc71] transition-colors" size={48} />
                    </div>
                    <p className="text-sm font-black text-gray-700 truncate mb-1">{file.filename}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{(file.size / 1024).toFixed(1)} KB</p>
                    <button className="absolute top-4 right-4 p-2 bg-white shadow-md rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-[#2ecc71] hover:text-white">
                      <Download size={16} />
                    </button>
                  </div>
                ))}
                {diagrams.length === 0 && (
                  <div className="col-span-full py-16 text-center bg-gray-50 rounded-[2.5rem] border-4 border-dashed border-gray-100">
                    <div className="bg-white w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <ImageIcon className="text-gray-200" size={32} />
                    </div>
                    <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No diagrams uploaded yet</p>
                  </div>
                )}
              </div>
            </section>

            {/* Documents Section */}
            <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border-2 border-gray-50">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                <div>
                  <h3 className="text-2xl font-black text-[#255294] flex items-center tracking-tight">
                    <FileText className="mr-3 text-blue-500" size={28} />
                    Project Documents
                  </h3>
                  <p className="text-gray-400 text-xs font-bold mt-1">Official reports and documentation</p>
                </div>
                <Link
                  to={`/project/${id}/upload-documents`}
                  className="w-full sm:w-auto flex justify-center items-center space-x-2 bg-blue-600 text-white px-6 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 font-black text-sm"
                >
                  <Upload size={20} />
                  <span>Upload New</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {documents.map(file => (
                  <div key={file.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl hover:bg-white border-2 border-transparent hover:border-blue-600 transition-all group shadow-sm hover:shadow-xl hover:shadow-blue-50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                        <FileText className="text-blue-500" size={24} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-black text-gray-800 truncate">{file.filename}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button className="p-3 bg-white shadow-md rounded-xl text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                      <Download size={20} />
                    </button>
                  </div>
                ))}
                {documents.length === 0 && (
                  <div className="col-span-full py-16 text-center bg-gray-50 rounded-[2.5rem] border-4 border-dashed border-gray-100">
                    <div className="bg-white w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <FileText className="text-gray-200" size={32} />
                    </div>
                    <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No documents uploaded yet</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
