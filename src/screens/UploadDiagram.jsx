import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';

const UploadDiagram = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      await api.post(`/api/projects/${id}/diagrams`, formData, {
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
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload Architecture Diagram</h2>
          
          <form onSubmit={handleUpload} className="space-y-6">
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-400 transition cursor-pointer relative">
              <input
                type="file"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".png,.jpg,.jpeg,.svg,.pdf"
              />
              <div className="space-y-4">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <ImageIcon className="text-blue-600" size={32} />
                </div>
                {file ? (
                  <div className="text-sm font-semibold text-blue-600">{file.name}</div>
                ) : (
                  <>
                    <div className="text-gray-600">
                      <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                    </div>
                    <p className="text-xs text-gray-400">PNG, JPG, SVG, PDF up to 50MB</p>
                  </>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={!file || uploading}
              className={`w-full py-3 rounded-lg font-semibold transition shadow-lg ${
                !file || uploading
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
              }`}
            >
              {uploading ? 'Uploading...' : 'Confirm Upload'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadDiagram;
