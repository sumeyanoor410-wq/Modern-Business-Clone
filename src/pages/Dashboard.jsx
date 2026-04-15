import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import DashboardOverview from '../components/DashboardOverview';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [selectedLead, setSelectedLead] = useState(null);
  const [leadStatus, setLeadStatus] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  const loadData = async () => {
    setLoading(true);
    let result = [];
    if (activeTab === 'contacts') result = await api.getContacts();
    if (activeTab === 'services') result = await api.getServiceRequests();
    if (activeTab === 'suites') result = await api.getSuiteRequests();
    if (activeTab === 'newsletters') result = await api.getNewsletters();
    setData(result);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    setSelectedLead(null); // Close modal on tab change
  }, [activeTab]);

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to permanently delete this record?")) return;
    if (activeTab === 'contacts') await api.deleteContact(id);
    if (activeTab === 'services') await api.deleteServiceRequest(id);
    if (activeTab === 'suites') await api.deleteSuiteRequest(id);
    if (activeTab === 'newsletters') await api.deleteNewsletter(id);
    if (selectedLead && selectedLead.id === id) setSelectedLead(null);
    loadData();
  };

  const handleManualStatusChange = async (newStatus) => {
    setLeadStatus(newStatus);
    if (activeTab === 'contacts') await api.updateContactStatus(selectedLead.id, newStatus);
    if (activeTab === 'services') await api.updateServiceStatus(selectedLead.id, newStatus);
    if (activeTab === 'suites') await api.updateSuiteStatus(selectedLead.id, newStatus);
    if (activeTab === 'newsletters') await api.updateNewsletterStatus(selectedLead.id, newStatus);
    loadData();
  };

  const handleSendReply = async () => {
    if (!replyMessage.trim()) return;
    setIsReplying(true);
    // Simulate sending email
    await new Promise(res => setTimeout(res, 1500));
    
    // Auto-update status to Replied
    await handleManualStatusChange('Replied');
    setReplyMessage('');
    setIsReplying(false);
    alert('Email response successfully transmitted to client.');
  };

  const openLead = (lead) => {
    setSelectedLead(lead);
    setLeadStatus(lead.status);
    setReplyMessage('');
  };

  const tabs = [
    { id: 'overview', label: 'Executive Overview', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'contacts', label: 'General Contacts', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { id: 'services', label: 'Service Inquiries', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { id: 'suites', label: 'Suite Requests', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
    { id: 'newsletters', label: 'Newsletters', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' }
  ];

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden text-slate-800 relative">
      
      {/* Sidebar */}
      <div className="w-64 bg-[#0f172a] text-white flex flex-col z-20 shadow-xl border-r border-slate-800">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white mb-2">
             <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 2L2 12l3 3 7-7 7 7 3-3L12 2z"/>
             </svg>
             <span>Admin Panel</span>
          </Link>
          <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Data Management</p>
        </div>

        <nav className="flex-1 mt-6">
          <ul className="space-y-2 px-4">
            {tabs.map(tab => (
               <li key={tab.id}>
                 <button 
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-left ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                 >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                    </svg>
                    {tab.label}
                 </button>
               </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-6 border-t border-slate-800 space-y-4">
          <Link to="/" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors text-sm font-medium">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
             Public Site
          </Link>
          <button 
            onClick={() => {
              localStorage.removeItem('isAdminAuth');
              window.location.href = '/login';
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-red-500/30 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-colors text-sm font-bold"
          >
            Secure Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Topbar */}
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between z-10 shadow-sm relative">
           <h1 className="text-2xl font-bold text-slate-800 tracking-tight capitalize">
             {activeTab.replace('-', ' ')} Module
           </h1>
           <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-500">System Live</span>
              <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                 AD
              </div>
           </div>
        </header>

        {/* Dynamic Inner Layout */}
        <div className="flex-1 flex overflow-hidden">
          
          {activeTab === 'overview' ? (
            <DashboardOverview onNavigate={(tabId) => setActiveTab(tabId)} />
          ) : (
          <main className={`flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-8 transition-all ${selectedLead ? 'hidden xl:block' : 'block'}`}>
            
            {/* Top Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
                <div>
                  <h3 className="text-slate-500 font-bold text-xs mb-1 uppercase tracking-wider">Module Records</h3>
                  <p className="text-3xl font-extrabold text-[#1a2f4c]">{data.length}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
                <div>
                  <h3 className="text-slate-500 font-bold text-xs mb-1 uppercase tracking-wider">Module Requires Action</h3>
                  <p className="text-3xl font-extrabold text-amber-500">
                    {data.filter(d => ['Unread', 'Pending', 'Needs Review'].includes(d.status)).length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
                <div>
                  <h3 className="text-slate-500 font-bold text-xs mb-1 uppercase tracking-wider">Database Status</h3>
                  <p className="text-lg font-bold text-emerald-500 mt-2 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span> Synchronized
                  </p>
                </div>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
                <h2 className="font-bold text-slate-800">Recent {activeTab}</h2>
                <button onClick={loadData} className="text-blue-600 hover:text-blue-800 text-sm font-bold flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Sync
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-slate-200 text-sm font-bold text-slate-500 tracking-wide uppercase">
                      <th className="p-4 pl-6 whitespace-nowrap">Identifier</th>
                      <th className="p-4 whitespace-nowrap">Status</th>
                      <th className="p-4 whitespace-nowrap">Lead Context</th>
                      <th className="p-4 pr-6 text-right whitespace-nowrap">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="p-8 text-center text-slate-500 font-medium">Querying database...</td>
                      </tr>
                    ) : data.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="p-8 text-center text-slate-500 font-medium">No records found for this module.</td>
                      </tr>
                    ) : (
                      data.map((row) => (
                        <tr key={row.id} className={`transition-colors ${selectedLead?.id === row.id ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}>
                          <td className="p-4 pl-6 align-middle">
                            <span className="text-sm font-bold text-slate-700">{row.email}</span>
                            <br />
                            <span className="text-xs font-semibold text-slate-400">{new Date(row.date).toLocaleString()}</span>
                          </td>
                          <td className="p-4 align-middle">
                            <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold ${
                              ['Unread', 'Pending', 'Needs Review'].includes(row.status) 
                              ? 'bg-amber-100 text-amber-700' 
                              : row.status === 'Resolved' || row.status === 'Replied' || row.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-200 text-slate-700'
                            }`}>
                              {row.status}
                            </span>
                          </td>
                          <td className="p-4 align-middle text-sm">
                            {activeTab === 'suites' && <span className="font-extrabold text-blue-600 block">{row.suiteSelection}</span>}
                            {activeTab === 'services' && <span className="font-extrabold text-blue-600 block">{row.category} - {row.interest}</span>}
                            <span className="text-slate-500 block truncate max-w-[200px]">{row.message || 'Newsletter Subscription'}</span>
                          </td>
                          <td className="p-4 pr-6 align-middle text-right">
                            <button 
                              onClick={() => openLead(row)}
                              className="px-6 py-2 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                            >
                              Manage Lead
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
          )}

          {/* Slide-over Detail Panel */}
          {selectedLead && (
            <aside className="w-full xl:w-[450px] bg-white border-l border-slate-200 shadow-2xl flex flex-col h-full z-30 transition-all">
              
              {/* Header */}
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-5 flex items-center justify-between">
                 <h2 className="text-lg font-bold text-[#1a2f4c]">Lead Inspector</h2>
                 <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                 
                 {/* Status Dropdown Controller */}
                 <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                    <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2">Lead Status Mapping</label>
                    <select 
                      value={leadStatus}
                      onChange={(e) => handleManualStatusChange(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-[#1a2f4c] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow appearance-none cursor-pointer"
                    >
                      <option value="Unread">Unread</option>
                      <option value="Pending">Pending Setup</option>
                      <option value="Needs Review">Needs Review</option>
                      <option value="Replied">Replied (Communication active)</option>
                      <option value="Resolved">Resolved / Closed</option>
                      <option value="Active">Active Subscription</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                 </div>

                 {/* Dynamically Extracted Form Sections */}
                 <div className="space-y-6">
                    <h3 className="font-extrabold text-slate-800 text-lg border-b border-slate-100 pb-2">Client Information</h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Source</p>
                        <p className="font-semibold text-slate-800 break-all">{selectedLead.email}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Submitted</p>
                        <p className="font-semibold text-slate-800">{new Date(selectedLead.date).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {(selectedLead.firstName || selectedLead.name) && (
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name Entity</p>
                        <p className="font-bold text-lg text-[#1a2f4c]">
                          {selectedLead.firstName || selectedLead.name} {selectedLead.lastName || ''}
                        </p>
                      </div>
                    )}

                    {selectedLead.company && (
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Corporate Link</p>
                        <p className="font-bold text-slate-800">{selectedLead.company}</p>
                      </div>
                    )}

                    {selectedLead.suiteSelection && (
                      <div>
                        <p className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-1">Targeted Deal</p>
                        <p className="font-extrabold text-2xl text-blue-600">{selectedLead.suiteSelection}</p>
                      </div>
                    )}

                    {selectedLead.category && (
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Service Vector</p>
                        <p className="font-extrabold text-[#1a2f4c] block mb-1">{selectedLead.category}</p>
                        <p className="text-blue-700 font-medium">Interest: {selectedLead.interest}</p>
                      </div>
                    )}

                    {selectedLead.message && (
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Message Payload</p>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
                          {selectedLead.message}
                        </div>
                      </div>
                    )}
                 </div>

                 {/* Response Interface */}
                 {activeTab !== 'newsletters' && (
                   <div className="pt-6 border-t border-slate-200">
                      <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        Reply Portal
                      </h3>
                      <textarea 
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        rows="4"
                        placeholder="Draft email response..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none text-sm mb-3"
                      ></textarea>
                      <button 
                        onClick={handleSendReply}
                        disabled={isReplying || !replyMessage.trim()}
                        className={`w-full py-3 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${isReplying || !replyMessage.trim() ? 'bg-slate-200 text-slate-400' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                      >
                        {isReplying ? 'Transmitting Response...' : 'Send Official Reply'}
                      </button>
                   </div>
                 )}

                 {/* Danger Zone */}
                 <div className="pt-8 text-center pb-4">
                    <button 
                      onClick={() => handleDelete(selectedLead.id)}
                      className="text-xs font-bold text-red-500 hover:text-red-700 uppercase tracking-widest transition-colors flex items-center gap-1 justify-center mx-auto"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      Delete Record
                    </button>
                 </div>

              </div>
            </aside>
          )}

        </div>
      </div>
    </div>
  );
}
