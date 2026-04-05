import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Plus, X } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Records = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersList, setUsersList] = useState([]);
  const { user } = useAuth(); // used to check if Admin

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    type: 'income',
    category: '',
    notes: '',
    assignedTo: ''
  });

  useEffect(() => {
    fetchRecords();
    if (user?.role === 'Admin') {
       fetchUsers();
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      const res = await API.get('/users');
      setUsersList(res.data);
    } catch (err) {
      console.error("Error fetching users list for assignments");
    }
  };

  const fetchRecords = async () => {
    setLoading(true);
    try {
       const res = await API.get('/records');
       setRecords(res.data.records);
    } catch (err) {
       console.error("Error fetching records", err);
    } finally {
       setLoading(false);
    }
  };

  const handleCreateRecord = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await API.post('/records', {
        ...formData,
        amount: Number(formData.amount)
      });
      setIsModalOpen(false);
      setFormData({ amount: '', type: 'income', category: '', notes: '', assignedTo: '' });
      fetchRecords(); // Refresh table
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error saving record');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full relative">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-manrope font-bold text-on-surface">Financial Records</h2>
           <p className="text-on-surface-variant text-sm mt-1">Manage and audit institutional transactions.</p>
        </div>
        
        {user?.role === 'Admin' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center gap-2 shadow-primary/30"
          >
            <Plus size={18} />
            <span>New Entry</span>
          </button>
        )}
      </div>

      <div className="no-line-card flex-1 p-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Date</th>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Assigned User</th>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Category</th>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Type</th>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Amount</th>
                <th className="font-inter text-xs text-outline-variant font-semibold uppercase tracking-wider px-6 py-4 border-b border-outline-variant/10">Description</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-on-surface">
              {loading ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-on-surface-variant">Loading records...</td></tr>
              ) : records.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-on-surface-variant">No active records found.</td></tr>
              ) : (
                records.map(record => (
                  <tr key={record._id} className="table-row-hover group">
                    <td className="px-6 py-4 text-on-surface-variant whitespace-nowrap">
                       {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                       <span className="font-semibold text-on-surface text-sm">{record.assignedTo?.name || 'Unassigned'}</span>
                    </td>
                    <td className="px-6 py-4">
                       <span className="px-3 py-1 bg-surface-container-low group-hover:bg-surface rounded-md border border-outline-variant/20 inline-block">
                         {record.category}
                       </span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                          record.type === 'income' ? 'bg-tertiary-container/20 text-tertiary-container' : 'bg-error-container text-on-error-container'
                       }`}>
                         {record.type.toUpperCase()}
                       </span>
                    </td>
                    <td className="px-6 py-4 font-manrope font-bold">
                       ${record.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant truncate max-w-[200px]">
                       {record.notes || '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Entry Modal (Glassmorphism Overlay) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-2xl shadow-ambient border border-outline-variant/20 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/10">
              <h3 className="font-manrope font-bold text-lg text-on-surface">Create New Record</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-on-surface transition-colors p-1 rounded-md hover:bg-surface-container-low">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleCreateRecord} className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1">Amount ($)</label>
                  <input 
                    type="number" 
                    min="0"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1">Transaction Type</label>
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1">Category</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Server Hosting"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1">Assign User</label>
                  <select 
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">(Global / No Assignment)</option>
                    {usersList.map((u) => (
                       <option key={u._id} value={u._id}>{u.name} - {u.role}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-on-surface mb-1">Internal Notes</label>
                <textarea 
                  rows="2"
                  placeholder="Optional description"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-surface border border-outline-variant/30 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 mt-2 border-t border-outline-variant/10 pt-5">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 rounded-md font-medium text-on-surface-variant hover:bg-surface-container-low transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary disabled:opacity-50 flex items-center justify-center min-w-[120px] shadow-primary/20"
                >
                  {isSubmitting ? 'Saving...' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Records;
