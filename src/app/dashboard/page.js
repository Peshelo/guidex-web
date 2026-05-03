// src/app/dashboard/page.js
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  Copy,
  MessageCircle,
  CheckCircle,
  Upload,
  ChevronRight,
  Activity,
  Database,
  Cpu,
  LibraryBig
} from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function DashboardPage() {
  const [stats, setStats] = useState({
    documents: 0,
    chunks: 0,
    sessions: 0,
    indexLoaded: false,
  });
  const [recentFiles, setRecentFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setApiError(null);
    
    try {
      const statusRes = await fetch(`${API_URL}/api/status`);
      if (!statusRes.ok) throw new Error('Failed to fetch status');
      const statusData = await statusRes.json();
      
      setStats({
        documents: statusData.indexed_documents || 0,
        chunks: statusData.total_chunks || 0,
        sessions: statusData.active_sessions || 0,
        indexLoaded: statusData.index_loaded || false,
      });
      
      setRecentFiles(statusData.files?.slice(0, 5) || []);
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      label: 'Total Documents',
      value: stats.documents,
      icon: FileText,
      color: '#0F62FE',
      bgColor: '#E8F2FF'
    },
    {
      label: 'Text Chunks',
      value: stats.chunks,
      icon: Copy,
      color: '#24A148',
      bgColor: '#E8F5E8'
    },
    {
      label: 'Active Sessions',
      value: stats.sessions,
      icon: MessageCircle,
      color: '#FF6B00',
      bgColor: '#FFF3E8'
    },
    {
      label: 'System Status',
      value: stats.indexLoaded ? 'Operational' : 'No Documents',
      icon: CheckCircle,
      color: stats.indexLoaded ? '#24A148' : '#FA4D56',
      bgColor: stats.indexLoaded ? '#E8F5E8' : '#FFF0F0'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#161616] mb-1">Dashboard</h1>
        <p className="text-sm text-[#6F6F6F]">Monitor your GuideX medical assistant system</p>
      </div>

      {/* API Connection Error */}
      {apiError && (
        <div className="bg-[#FFF0F0] border-l-4 border-[#DA1E28] p-4 rounded">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-5 h-5 rounded-full bg-[#DA1E28] text-white flex items-center justify-center text-xs font-bold">!</div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-[#DA1E28]">API Connection Error</p>
              <p className="text-sm text-[#6F6F6F] mt-1">{apiError}</p>
              <p className="text-xs text-[#6F6F6F] mt-2 font-mono">Endpoint: {API_URL}</p>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-6 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded" style={{ backgroundColor: metric.bgColor }}>
                  <Icon size={20} style={{ color: metric.color }} />
                </div>
              </div>
              <p className="text-2xl font-semibold text-[#161616]">{metric.value}</p>
              <p className="text-sm text-[#6F6F6F] mt-1">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Documents */}
        <div className="lg:col-span-2 bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E0E4E8] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#161616]">Recent Documents</h2>
              <p className="text-xs text-[#6F6F6F] mt-1">Recently uploaded and indexed PDFs</p>
            </div>
            <Link
              href="/dashboard/documents"
              className="text-sm text-[#0F62FE] hover:text-[#0050B3] font-medium flex items-center"
            >
              View all <ChevronRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-[#E0E4E8] border-t-[#0F62FE]"></div>
                <p className="text-sm text-[#6F6F6F] mt-3">Loading documents...</p>
              </div>
            ) : recentFiles.length > 0 ? (
              <div className="space-y-3">
                {recentFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-[#F4F6F9] rounded hover:bg-[#EAEDF2] transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <FileText size={18} className="text-[#6F6F6F] flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#161616] truncate">{file.filename}</p>
                        <p className="text-xs text-[#6F6F6F]">
                          {file.pages} pages • {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-[#6F6F6F] whitespace-nowrap ml-4">
                      {new Date(file.upload_time).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText size={48} className="text-[#C6C6C6] mx-auto mb-3" />
                <p className="text-sm text-[#6F6F6F] mb-4">No documents uploaded yet</p>
                <Link
                  href="/dashboard/documents"
                  className="inline-flex items-center px-4 py-2 bg-[#0F62FE] text-white text-sm font-medium rounded hover:bg-[#0050B3] transition-colors"
                >
                  <Upload size={16} className="mr-2" />
                  Upload Documents
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E0E4E8]">
            <h2 className="text-base font-semibold text-[#161616]">Quick Actions</h2>
            <p className="text-xs text-[#6F6F6F] mt-1">Common tasks and operations</p>
          </div>
          
          <div className="p-6 space-y-3">
            <Link
              href="/dashboard/chat"
              className="flex items-center justify-between p-4 border border-[#E0E4E8] rounded hover:border-[#0F62FE] hover:shadow-sm transition-all group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-[#E8F2FF]">
                  <MessageCircle size={18} className="text-[#0F62FE]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#161616] group-hover:text-[#0F62FE]">Medical Assistant</p>
                  <p className="text-xs text-[#6F6F6F]">Ask questions about your documents</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#C6C6C6] group-hover:text-[#0F62FE]" />
            </Link>

            <Link
              href="/dashboard/documents"
              className="flex items-center justify-between p-4 border border-[#E0E4E8] rounded hover:border-[#24A148] hover:shadow-sm transition-all group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-[#E8F5E8]">
                  <Upload size={18} className="text-[#24A148]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#161616] group-hover:text-[#24A148]">Upload Documents</p>
                  <p className="text-xs text-[#6F6F6F]">Add PDFs to knowledge base</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#C6C6C6] group-hover:text-[#24A148]" />
            </Link>

            <Link
              href="/dashboard/library"
              className="flex items-center justify-between p-4 border border-[#E0E4E8] rounded hover:border-[#FF6B00] hover:shadow-sm transition-all group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-[#FFF3E8]">
                  <LibraryBig size={18} className="text-[#FF6B00]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#161616] group-hover:text-[#FF6B00]">Knowledge Library</p>
                  <p className="text-xs text-[#6F6F6F]">Browse and manage documents</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#C6C6C6] group-hover:text-[#FF6B00]" />
            </Link>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-[#F4F6F9] rounded-lg border border-[#E0E4E8] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E0E4E8] bg-[#FFFFFF]">
          <h2 className="text-sm font-semibold text-[#161616] uppercase tracking-wide">System Information</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start space-x-3">
              <Database size={18} className="text-[#6F6F6F] mt-0.5" />
              <div>
                <p className="text-xs text-[#6F6F6F] mb-1">API Endpoint</p>
                <p className="text-sm font-mono text-[#161616]">{API_URL}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Cpu size={18} className="text-[#6F6F6F] mt-0.5" />
              <div>
                <p className="text-xs text-[#6F6F6F] mb-1">API Version</p>
                <p className="text-sm font-medium text-[#161616]">2.0.0</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Activity size={18} className="text-[#6F6F6F] mt-0.5" />
              <div>
                <p className="text-xs text-[#6F6F6F] mb-1">Features</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-[#E8F2FF] text-[#0F62FE] px-2 py-0.5 rounded">Multi-doc Aggregation</span>
                  <span className="text-xs bg-[#E8F2FF] text-[#0F62FE] px-2 py-0.5 rounded">Table Generation</span>
                  <span className="text-xs bg-[#E8F2FF] text-[#0F62FE] px-2 py-0.5 rounded">Streaming</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}