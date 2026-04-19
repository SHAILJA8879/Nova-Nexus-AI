import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Layout, Shield, User as UserIcon, Briefcase, Send, List, Clock, CheckCircle, AlertCircle, MessageSquare, Bot, User as UserSmall } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { requestApi } from '../api/requests';

interface RequestItem {
  id: number;
  title: string;
  description: string;
  status: string;
  aiResponse?: string | null;
  humanResponse?: string | null;
  userId: number;
  user?: { name: string; role: string };
  createdAt: string;
}

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const token = localStorage.getItem('token');
  
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Agent response state
  const [agentResponses, setAgentResponses] = useState<Record<number, string>>({});
  const [submittingResponse, setSubmittingResponse] = useState<number | null>(null);

  const isAgent = user?.role === 'ADMIN' || user?.role === 'WORKER';

  console.log('Current User Role:', user?.role);
  console.log('Is Agent:', isAgent);

  useEffect(() => {
    if (token) {
      fetchRequests();
    }
  }, [token]);

  const fetchRequests = async () => {
    try {
      const data = await requestApi.getAll(token!);
      setRequests(data);
    } catch (err: any) {
      console.error('Failed to fetch requests:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsSubmitting(true);
    setError('');
    try {
      await requestApi.create(token!, { title, description });
      setTitle('');
      setDescription('');
      fetchRequests();
    } catch (err: any) {
      setError(err.message || 'Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAgentRespond = async (requestId: number) => {
    const response = agentResponses[requestId];
    if (!response) return;

    setSubmittingResponse(requestId);
    try {
      await requestApi.respond(token!, requestId, response);
      setAgentResponses(prev => ({ ...prev, [requestId]: '' }));
      fetchRequests();
    } catch (err: any) {
      alert(err.message || 'Failed to submit response');
    } finally {
      setSubmittingResponse(null);
    }
  };

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock className="text-amber-400" size={16} />;
      case 'COMPLETED': return <CheckCircle className="text-emerald-400" size={16} />;
      default: return <AlertCircle className="text-slate-400" size={16} />;
    }
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'ADMIN':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 uppercase tracking-wider">Admin</span>;
      case 'WORKER':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">Worker</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wider">Client</span>;
    }
  };

  return (
    <div className="min-h-screen py-12 flex flex-col items-center justify-start bg-transparent text-white p-4 font-sans selection:bg-indigo-500/30">
      <div className="max-w-3xl w-full bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-10 border border-slate-700 relative overflow-hidden flex flex-col gap-8">
        {/* Subtle background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 space-y-8">
          {/* Header Section */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2 text-indigo-400">
              <Layout size={28} />
              <span className="font-black text-xl tracking-tight">Nexus AI</span>
            </div>
            <button 
              onClick={logout} 
              className="p-2 rounded-full hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition-colors"
              title="Sign Out"
            >
              <LogOut size={20} />
            </button>
          </div>

          {/* Welcome Section */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight text-slate-100">
                Welcome back, <span className="text-indigo-400">{user?.name}</span>
              </h1>
              <div className="flex items-center gap-2">
                {getRoleBadge()}
                <span className="text-slate-500 text-sm italic">• Active Session</span>
              </div>
            </div>
          </div>

          {/* New Request Form (Only for Clients) */}
          {!isAgent && (
            <section className="space-y-4 pt-4 border-t border-slate-700/50">
              <h2 className="text-lg font-bold flex items-center gap-2 text-slate-100">
                <Send size={20} className="text-indigo-400" />
                New AI Request
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <p className="text-rose-400 text-sm">{error}</p>}
                <input 
                  type="text"
                  placeholder="Request Title"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <textarea 
                  placeholder="Describe your AI task..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors min-h-[100px] resize-none"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </section>
          )}

          {/* Requests List */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-slate-100">
              <List size={20} className="text-indigo-400" />
              {isAgent ? 'All Inbound Requests' : 'Your Recent Requests'}
            </h2>
            <div className="space-y-2 lg:gap-4 flex flex-col">
              {requests.length === 0 ? (
                <p className="text-slate-500 italic text-sm text-center py-6 bg-slate-900/30 rounded-xl border border-dashed border-slate-700">
                  {isAgent ? 'No client requests yet.' : 'No requests yet. Start by creating one above.'}
                </p>
              ) : (
                requests.map((req) => (
                  <div key={req.id} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-700 flex flex-col gap-4 transition-all hover:border-slate-600">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <h3 className="font-bold text-slate-100 leading-tight">{req.title}</h3>
                        {isAgent && req.user && (
                          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest flex items-center gap-1">
                            <UserSmall size={10} /> {req.user.name} ({req.user.role})
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-[10px] font-bold tracking-tighter uppercase border border-slate-700 whitespace-nowrap">
                        {getStatusIcon(req.status)}
                        {req.status}
                      </div>
                    </div>
                    
                    <p className="text-slate-400 text-sm leading-relaxed">{req.description}</p>

                    {/* Responses Display */}
                    {(req.aiResponse || req.humanResponse) && (
                      <div className="space-y-3 pt-2">
                        {req.aiResponse && (
                          <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 text-sm text-slate-300">
                            <span className="flex items-center gap-1.5 text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1.5">
                              <Bot size={12} /> AI Response
                            </span>
                            {req.aiResponse}
                          </div>
                        )}
                        {req.humanResponse && (
                          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-sm text-slate-300">
                            <span className="flex items-center gap-1.5 text-[10px] font-black text-amber-400 uppercase tracking-widest mb-1.5">
                              <MessageSquare size={12} /> Human Response
                            </span>
                            {req.humanResponse}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Agent Respond Form */}
                    {isAgent && req.status === 'PENDING' && (
                      <div className="pt-2 flex flex-col gap-3">
                        <textarea 
                          placeholder="Submit human response..."
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-colors min-h-[60px] resize-none"
                          value={agentResponses[req.id] || ''}
                          onChange={(e) => setAgentResponses(prev => ({ ...prev, [req.id]: e.target.value }))}
                        />
                        <button 
                          onClick={() => handleAgentRespond(req.id)}
                          disabled={submittingResponse === req.id || !agentResponses[req.id]}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-30 text-xs font-bold py-2 rounded-lg transition-all active:scale-95"
                        >
                          {submittingResponse === req.id ? 'Submitting...' : 'Send Human Response'}
                        </button>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-[10px] text-slate-600 font-medium">
                      <span>{new Date(req.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Footer/Action area */}
          <div className="pt-4 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-500 uppercase tracking-tight">
            <span>System Status: <span className="text-emerald-500 font-bold">Online</span></span>
            <span>Ver. 1.2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
