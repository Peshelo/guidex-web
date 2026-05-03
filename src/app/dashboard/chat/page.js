// src/app/dashboard/chat/page.js
'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Loader2,
  FileText,
  Copy,
  Check,
  Plus,
  Trash2,
  MessageSquare,
  Database
} from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [sources, setSources] = useState([]);
  const [copied, setCopied] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Generate session ID on mount
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
    
    // Add welcome message
    setMessages([
      {
        role: 'assistant',
        content: 'Welcome to GuideX Medical Assistant. I can help you analyze medical documents, answer questions about treatments, medications, and clinical guidelines. What would you like to know?',
        timestamp: new Date().toISOString()
      }
    ]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setSources([]);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: sessionId,
          message: input,
          k: 8
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();

      const assistantMessage = {
        role: 'assistant',
        content: data.answer,
        timestamp: new Date().toISOString(),
        hasTable: data.has_table,
        tableData: data.table_data,
        hasChart: data.has_chart,
        chartData: data.chart_data,
        aggregatedFrom: data.aggregated_from
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      if (data.sources && data.sources.length > 0) {
        setSources(data.sources);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please check if the API server is running and documents are indexed.',
        timestamp: new Date().toISOString(),
        isError: true
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
    setMessages([
      {
        role: 'assistant',
        content: 'Welcome to GuideX Medical Assistant. I can help you analyze medical documents, answer questions about treatments, medications, and clinical guidelines. What would you like to know?',
        timestamp: new Date().toISOString()
      }
    ]);
    setSources([]);
  };

  const handleCopyResponse = (content) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E0E4E8] flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-[#161616]">Medical Assistant</h1>
            <p className="text-xs text-[#6F6F6F] mt-1">AI-powered medical Q&A with document context</p>
          </div>
          <button
            onClick={handleNewChat}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-[#0F62FE] border border-[#0F62FE] rounded hover:bg-[#E8F2FF] transition-colors"
          >
            <Plus size={16} />
            <span>New Chat</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-3xl ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-[#0F62FE] text-white'
                    : message.isError
                    ? 'bg-[#FFF0F0] border border-[#DA1E28]'
                    : 'bg-[#F4F6F9] border border-[#E0E4E8]'
                }`}>
                  <div className="whitespace-pre-wrap text-sm">
                    {message.content}
                  </div>
                  
                  {message.aggregatedFrom > 1 && (
                    <div className="mt-2 pt-2 border-t border-[#E0E4E8] text-xs text-[#6F6F6F]">
                      ℹ️ Information aggregated from {message.aggregatedFrom} documents
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-1 px-2">
                  <span className="text-xs text-[#6F6F6F]">
                    {formatTimestamp(message.timestamp)}
                  </span>
                  
                  {message.role === 'assistant' && !message.isError && (
                    <button
                      onClick={() => handleCopyResponse(message.content)}
                      className="text-xs text-[#6F6F6F] hover:text-[#0F62FE] transition-colors"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#F4F6F9] border border-[#E0E4E8] rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Loader2 size={16} className="text-[#0F62FE] animate-spin" />
                  <span className="text-sm text-[#525252]">Analyzing medical information...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-[#E0E4E8]">
          <div className="flex items-end space-x-2">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask a medical question... (e.g., 'What are the symptoms of hypertension?' or 'Compare treatments for diabetes')"
                rows={3}
                className="w-full px-4 py-3 text-sm border border-[#E0E4E8] rounded-lg focus:outline-none focus:border-[#0F62FE] resize-none"
                disabled={loading}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || loading}
              className="px-4 py-3 bg-[#0F62FE] text-white rounded-lg hover:bg-[#0050B3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          <p className="text-xs text-[#6F6F6F] mt-2">
            Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      </div>

      {/* Sources Panel */}
      {sources.length > 0 && (
        <div className="w-80 bg-[#FFFFFF] rounded-lg border border-[#E0E4E8] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-[#E0E4E8] bg-[#F4F6F9]">
            <div className="flex items-center space-x-2">
              <Database size={16} className="text-[#0F62FE]" />
              <h3 className="text-sm font-semibold text-[#161616]">Source Documents</h3>
            </div>
            <p className="text-xs text-[#6F6F6F] mt-1">References used in the response</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {sources.map((source, idx) => (
              <div key={idx} className="p-3 bg-[#F4F6F9] rounded-lg">
                <div className="flex items-start space-x-2">
                  <FileText size={14} className="text-[#0F62FE] mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#161616] truncate">{source.title}</p>
                    <p className="text-xs text-[#6F6F6F] mt-1 line-clamp-3">{source.snippet}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}