// src/app/dashboard/library/page.js
'use client';

import { useState, useEffect } from 'react';
import {
  BookOpen,
  Download,
  Trash2,
  Search,
  Loader2,
  CheckCircle,
  AlertCircle,
  FileText,
  CloudDownload,
  HardDrive,
  Bookmark
} from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function LibraryPage() {
  const [availableBooks, setAvailableBooks] = useState([]);
  const [downloadedBooks, setDownloadedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    fetchLibraryData();
  }, []);

  const fetchLibraryData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch available books from API
      const manifestRes = await fetch(`${API_URL}/api/download/manifest`);
      if (manifestRes.ok) {
        const manifestData = await manifestRes.json();
        if (manifestData.success) {
          setAvailableBooks(manifestData.documents || []);
        }
      }
      
      // Load downloaded books from localStorage
      loadDownloadedBooks();
    } catch (err) {
      console.error('Error fetching library data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadDownloadedBooks = () => {
    const saved = localStorage.getItem('guidex_downloaded_books');
    if (saved) {
      setDownloadedBooks(JSON.parse(saved));
    }
  };

  const saveDownloadedBook = (book) => {
    const updated = [...downloadedBooks, book];
    setDownloadedBooks(updated);
    localStorage.setItem('guidex_downloaded_books', JSON.stringify(updated));
  };

  const removeDownloadedBook = (bookId) => {
    const updated = downloadedBooks.filter(b => b.id !== bookId);
    setDownloadedBooks(updated);
    localStorage.setItem('guidex_downloaded_books', JSON.stringify(updated));
  };

  const handleDownload = async (book) => {
    setDownloading(prev => ({ ...prev, [book.document_id]: true }));
    setError(null);
    
    try {
      // Simulate download (in production, this would download the actual PDF)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const downloadedBook = {
        id: book.document_id,
        title: book.filename.replace('.pdf', ''),
        filename: book.filename,
        pages: book.pages,
        size: book.file_size,
        sizeFormatted: book.file_size_formatted,
        downloadDate: new Date().toISOString(),
        documentId: book.document_id
      };
      
      saveDownloadedBook(downloadedBook);
      setAvailableBooks(prev => prev.filter(b => b.document_id !== book.document_id));
      setSuccessMessage(`Successfully downloaded "${downloadedBook.title}"`);
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError(`Failed to download "${book.filename}"`);
      setTimeout(() => setError(null), 3000);
    } finally {
      setDownloading(prev => ({ ...prev, [book.document_id]: false }));
    }
  };

  const handleDelete = (book) => {
    if (confirm(`Are you sure you want to delete "${book.title}" from your library?`)) {
      removeDownloadedBook(book.id);
      // Add back to available books
      const restoredBook = {
        document_id: book.id,
        filename: book.filename,
        pages: book.pages,
        file_size: book.size,
        file_size_formatted: book.sizeFormatted
      };
      setAvailableBooks(prev => [...prev, restoredBook]);
      setSuccessMessage(`Removed "${book.title}" from library`);
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  const filteredAvailable = availableBooks.filter(book =>
    book.filename.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDownloaded = downloadedBooks.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDownloadedSize = downloadedBooks.reduce((sum, book) => sum + (book.size || 0), 0);
  const totalPages = downloadedBooks.reduce((sum, book) => sum + (book.pages || 0), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#161616] mb-1">Knowledge Library</h1>
        <p className="text-sm text-[#6F6F6F]">Download and manage medical reference materials</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Downloaded Books</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{downloadedBooks.length}</p>
            </div>
            <BookOpen size={32} className="text-[#0F62FE] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Total Pages</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{totalPages}</p>
            </div>
            <FileText size={32} className="text-[#24A148] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Storage Used</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">
                {(totalDownloadedSize / (1024 * 1024)).toFixed(1)} MB
              </p>
            </div>
            <HardDrive size={32} className="text-[#FF6B00] opacity-50" />
          </div>
        </div>
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6F6F6F] uppercase tracking-wide">Available Books</p>
              <p className="text-2xl font-semibold text-[#161616] mt-1">{availableBooks.length}</p>
            </div>
            <CloudDownload size={32} className="text-[#DA1E28] opacity-50" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6F6F6F]" />
        <input
          type="text"
          placeholder="Search library by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-sm border border-[#E0E4E8] rounded-lg focus:outline-none focus:border-[#0F62FE]"
        />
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

      {/* My Library Section */}
      {downloadedBooks.length > 0 && (
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E0E4E8] bg-[#F4F6F9]">
            <div className="flex items-center space-x-2">
              <Bookmark size={18} className="text-[#0F62FE]" />
              <h2 className="text-base font-semibold text-[#161616]">My Library</h2>
            </div>
            <p className="text-xs text-[#6F6F6F] mt-1">Books available offline</p>
          </div>
          
          <div className="divide-y divide-[#E0E4E8]">
            {filteredDownloaded.map((book, idx) => (
              <div key={idx} className="px-6 py-4 hover:bg-[#F4F6F9] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <BookOpen size={20} className="text-[#0F62FE] flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-[#161616] truncate">{book.title}</h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-[#6F6F6F]">{book.pages} pages</span>
                        <span className="text-xs text-[#6F6F6F]">{book.sizeFormatted}</span>
                        <span className="text-xs text-[#24A148]">✓ Downloaded</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(book)}
                    className="ml-4 p-2 text-[#DA1E28] hover:bg-[#FFF0F0] rounded transition-colors"
                    title="Remove from library"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Books Section */}
      <div className="bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E0E4E8] bg-[#F4F6F9]">
          <div className="flex items-center space-x-2">
            <CloudDownload size={18} className="text-[#0F62FE]" />
            <h2 className="text-base font-semibold text-[#161616]">Available for Download</h2>
          </div>
          <p className="text-xs text-[#6F6F6F] mt-1">Books you can download for offline reading</p>
        </div>
        
        <div className="divide-y divide-[#E0E4E8]">
          {loading ? (
            <div className="text-center py-12">
              <Loader2 size={32} className="text-[#0F62FE] animate-spin mx-auto mb-3" />
              <p className="text-sm text-[#6F6F6F]">Loading available books...</p>
            </div>
          ) : filteredAvailable.length > 0 ? (
            filteredAvailable.map((book, idx) => (
              <div key={idx} className="px-6 py-4 hover:bg-[#F4F6F9] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <FileText size={20} className="text-[#6F6F6F] flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-[#161616] truncate">
                        {book.filename?.replace('.pdf', '')}
                      </h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-[#6F6F6F]">{book.pages || 'N/A'} pages</span>
                        <span className="text-xs text-[#6F6F6F]">{book.file_size_formatted || 'Unknown size'}</span>
                        {book.upload_time && (
                          <span className="text-xs text-[#6F6F6F]">
                            Added: {new Date(book.upload_time).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(book)}
                    disabled={downloading[book.document_id]}
                    className="ml-4 px-4 py-2 bg-[#0F62FE] text-white text-sm font-medium rounded hover:bg-[#0050B3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {downloading[book.document_id] ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Downloading...</span>
                      </>
                    ) : (
                      <>
                        <Download size={16} />
                        <span>Download</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <CheckCircle size={48} className="text-[#24A148] mx-auto mb-3" />
              <p className="text-sm text-[#6F6F6F]">
                {searchTerm ? 'No books match your search' : 'All caught up! No new books available'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}