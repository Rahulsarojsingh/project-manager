import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, FileText, X } from 'lucide-react';

const UploadDocuments = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

    setUploading(true);
    try {
      await api.post(`/api/projects/${id}/documents`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate(`/project/${id}`);
    } catch (err) {
      console.error('Upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-xl mx-auto">
        <button
          onClick={() => navigate(`/project/${id}`)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 text-sm font-medium"
        >
          <ArrowLeft size={18} className="mr-1" />
          Back to Project
        </button>

        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload Project Documents</h2>
          
          <form onSubmit={handleUpload} className="space-y-6">
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-purple-400 transition cursor-pointer relative">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".pdf,.doc,.docx,.txt,.xlsx,.xls,.ppt,.pptx"
              />
              <div className="space-y-4">
                <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <FileText className="text-purple-600" size={32} />
                </div>
                <div className="text-gray-600">
                  <span className="font-semibold text-purple-600">Click to upload</span> or drag and drop
                </div>
                <p className="text-xs text-gray-400">PDF, Office, TXT up to 100MB per file</p>
              </div>
            </div>

            {files.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-700">Selected Files ({files.length})</p>
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FileText size={16} className="text-gray-400 mr-2" />
                      <span className="text-xs font-medium text-gray-700 truncate max-w-[200px]">{file.name}</span>
                    </div>
                    <button type="button" onClick={() => removeFile(idx)} className="text-gray-400 hover:text-red-500">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="submit"
              disabled={files.length === 0 || uploading}
              className={`w-full py-3 rounded-lg font-semibold transition shadow-lg ${
                files.length === 0 || uploading
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-200'
              }`}
            >
              {uploading ? `Uploading ${files.length} files...` : 'Confirm Upload'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadDocuments;
