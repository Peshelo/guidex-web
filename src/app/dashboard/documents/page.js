// src/app/dashboard/documents/page.js
'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  Upload,
  Trash2,
  Download,
  Search,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  File,
  Clock,
  HardDrive
} from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/api/files`);
      if (!response.ok) throw new Error('Failed to fetch documents');
      const data = await response.json();
      setDocuments(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching documents:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setUploadProgress(0);
    setError(null);
    setSuccessMessage(null);

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

    try {
      const response = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const result = await response.json();
      
      if (result.success) {
        setSuccessMessage(`Successfully uploaded ${result.documents.length} document(s)`);
        await fetchDocuments();
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      setUploadProgress(0);
      event.target.value = '';
    }
  };

  const handleDeleteDocument = async (filename) => {
    if (!confirm(`Are you sure you want to delete "${filename}"?`)) return;

    try {
      const response = await fetch(`${API_URL}/api/files/${encodeURIComponent(filename)}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Delete failed');

      setSuccessMessage(`Successfully deleted "${filename}"`);
      await fetchDocuments();
      
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleRebuildIndex = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/rebuild-index`, {
        method: 'POST',
      });
      
      if (!response.ok) throw new Error('Rebuild failed');
      
      setSuccessMessage('Index rebuilt successfully');
      await fetchDocuments();
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.filename.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = documents.reduce((sum, doc) => sum + (doc.pages || 0), 0);
  const totalSize = documents.reduce((sum, doc) => sum + (doc.size || 0), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#161616] mb-1">Document Management</h1>
          <p className="text-sm text-[#6F6F6F]">Upload, manage, and index your medical PDF documents</p>
        </div>
        <button
          onClick={handleRebuildIndex}
          className="px-4 py-2 text-sm font-medium text-[#0F62FE] border border-[#0F62FE] rounded hover:bg-[#E8F2FF] transition-colors"
        >
          Rebuild Index
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Total Documents</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{documents.length}</p>
            </div>
            <FileText size={32} className="text-[#0F62FE] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Total Pages</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{totalPages}</p>
            </div>
            <File size={32} className="text-[#24A148] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Total Size</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">
                {(totalSize / (1024 * 1024)).toFixed(1)} MB
              </p>
            </div>
            <HardDrive size={32} className="text-[#FF6B00] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Last Updated</p>
              <p className="text-sm font-medium text-[#161616] mt-1">
                {documents[0] ? new Date(documents[0].upload_time).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <Clock size={32} className="text-[#DA1E28] opacity-50" />
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E0E4E8]">
          <h2 className="text-base font-semibold text-[#161616]">Upload Documents</h2>
          <p className="text-xs text-[#6F6F6F] mt-1">Support for PDF files only</p>
        </div>
        <div className="p-6">
          <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
            uploading ? 'bg-[#F4F6F9] border-[#E0E4E8]' : 'hover:bg-[#F4F6F9] border-[#0F62FE]'
          }`}>
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              {uploading ? (
                <>
                  <Loader2 size={32} className="text-[#0F62FE] animate-spin mb-2" />
                  <p className="text-sm text-[#525252]">Uploading... {uploadProgress}%</p>
                </>
              ) : (
                <>
                  <Upload size={32} className="text-[#6F6F6F] mb-2" />
                  <p className="text-sm text-[#525252]">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-[#6F6F6F] mt-1">PDF files only (Max 50MB each)</p>
                </>
              )}
            </div>
            <input
              type="file"
              className="hidden"
              accept=".pdf"
              multiple
              onChange={handleFileUpload}
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-[#FFF0F0] border-l-4 border-[#DA1E28] p-4 rounded flex items-start">
          <AlertCircle size={18} className="text-[#DA1E28] mr-3 mt-0.5" />
          <p className="text-sm text-[#DA1E28]">{error}</p>
        </div>
      )}

      {successMessage && (
        <div className="bg-[#E8F5E8] border-l-4 border-[#24A148] p-4 rounded flex items-start">
          <CheckCircle size={18} className="text-[#24A148] mr-3 mt-0.5" />
          <p className="text-sm text-[#24A148]">{successMessage}</p>
        </div>
      )}

      {/* Documents List */}
      <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E0E4E8] flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#161616]">Document Library</h2>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6F6F6F]" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm border border-[#E0E4E8] rounded focus:outline-none focus:border-[#0F62FE] w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="text-center py-12">
              <Loader2 size={32} className="text-[#0F62FE] animate-spin mx-auto mb-3" />
              <p className="text-sm text-[#6F6F6F]">Loading documents...</p>
            </div>
          ) : filteredDocuments.length > 0 ? (
            <table className="w-full">
              <thead className="bg-[#F4F6F9] border-b border-[#E0E4E8]">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[#6F6F6F] uppercase tracking-wider">Document Name</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[#6F6F6F] uppercase tracking-wider">Pages</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[#6F6F6F] uppercase tracking-wider">Size</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[#6F6F6F] uppercase tracking-wider">Upload Date</th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-[#6F6F6F] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E4E8]">
                {filteredDocuments.map((doc, idx) => (
                  <tr key={idx} className="hover:bg-[#F4F6F9] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <FileText size={18} className="text-[#0F62FE]" />
                        <span className="text-sm font-medium text-[#161616]">{doc.filename}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#525252]">{doc.pages || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-[#525252]">
                      {doc.size ? `${(doc.size / 1024).toFixed(1)} KB` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#525252]">
                      {new Date(doc.upload_time).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteDocument(doc.filename)}
                        className="text-[#DA1E28] hover:text-[#B81922] transition-colors"
                        title="Delete document"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <FileText size={48} className="text-[#C6C6C6] mx-auto mb-3" />
              <p className="text-sm text-[#6F6F6F]">
                {searchTerm ? 'No documents match your search' : 'No documents uploaded yet'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}