import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import useAuth from '../hooks/useAuth';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const Dashboard = () => {
  const [summary, setSummary] = useState({ 
    netBalance: 0, 
    totalIncome: 0, 
    totalExpense: 0, 
    expenseByCategory: [],
    incomeByCategory: [],
    monthlyTrends: [],
    volumeStats: { totalRecords: 0, avgValue: 0 }
  });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [sumRes, recRes] = await Promise.all([
          API.get('/dashboard/summary'),
          API.get('/dashboard/recent')
        ]);
        setSummary(sumRes?.data || { 
          netBalance: 0, totalIncome: 0, totalExpense: 0, 
          expenseByCategory: [], incomeByCategory: [], monthlyTrends: [], volumeStats: { totalRecords: 0, avgValue: 0 } 
        });
        setRecent(Array.isArray(recRes?.data) ? recRes.data : []);
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
        setSummary({ netBalance: 0, totalIncome: 0, totalExpense: 0, expenseByCategory: [], incomeByCategory: [], monthlyTrends: [], volumeStats: { totalRecords: 0, avgValue: 0 } });
        setRecent([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="flex h-full items-center justify-center text-on-surface-variant font-medium">Loading Dashboard Data...</div>;
  }

  // Formatting Temporal Series into graphical readable layouts
  const mappedTrends = (summary?.monthlyTrends || []).map(t => ({
     name: `${t._id.month}/${t._id.year}`,
     Income: t.incomeAccumulator,
     Expense: t.expenseAccumulator
  }));

  // Colors based on our Token system
  const PIE_COLORS_EXPENSE = ['#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16'];
  const PIE_COLORS_INCOME = ['#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#D946EF'];

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
         <h2 className="text-2xl font-manrope font-bold text-on-surface">Financial Analytics Interface</h2>
         <p className="text-on-surface-variant text-sm mt-1">Hello, <span className="font-bold">{user?.name}</span>. Here is your institutional posture.</p>
      </div>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="no-line-card p-6 col-span-1 md:col-span-3 bg-gradient-to-br from-primary to-primary-container text-white">
           <h3 className="text-on-primary/80 font-inter text-sm mb-2">Total Net Balance</h3>
           <div className="text-5xl font-manrope font-bold tracking-tight">
              ${(summary?.netBalance || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
           </div>
        </div>

        <div className="no-line-card p-6 flex flex-col justify-center">
           <div className="flex justify-between items-start mb-2">
              <h3 className="text-on-surface-variant font-inter text-sm">Total Income</h3>
              <div className="p-1.5 bg-tertiary-container/30 text-tertiary-container rounded-md">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
              </div>
           </div>
           <div className="text-3xl font-manrope font-bold text-on-surface">
              ${(summary?.totalIncome || 0).toLocaleString()}
           </div>
        </div>

        <div className="no-line-card p-6 flex flex-col justify-center">
           <div className="flex justify-between items-start mb-2">
              <h3 className="text-on-surface-variant font-inter text-sm">Total Expenses</h3>
              <div className="p-1.5 bg-error-container/30 text-error flex items-center justify-center rounded-md">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></svg>
              </div>
           </div>
           <div className="text-3xl font-manrope font-bold text-on-surface">
              ${(summary?.totalExpense || 0).toLocaleString()}
           </div>
        </div>
      </section>

      {/* Advanced Graphics for Analysts / Admins */}
      {(user?.role === 'Analyst' || user?.role === 'Admin') && (
        <section className="flex flex-col gap-6 mt-4">

          {/* Volume Statistics Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-5 flex items-center justify-between">
               <div>
                  <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Gross Transaction Volume</p>
                  <p className="text-2xl font-bold font-manrope text-on-surface mt-1">{summary?.volumeStats?.totalRecords || 0} Entries</p>
               </div>
               <div className="p-3 bg-primary/10 text-primary rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
               </div>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-5 flex items-center justify-between">
               <div>
                  <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Average Activity Weight</p>
                  <p className="text-2xl font-bold font-manrope text-on-surface mt-1">${(summary?.volumeStats?.avgValue || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
               </div>
               <div className="p-3 bg-tertiary-container/20 text-tertiary-container rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
               </div>
            </div>
          </div>

           {/* Full Width Time-Series Trajectory */}
           <div className="no-line-card p-6 flex flex-col">
              <h3 className="font-manrope font-bold text-lg text-on-surface mb-6">Aggregate Time-Series Trajectory</h3>
              <div className="w-full h-[350px]">
                {mappedTrends.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mappedTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 13}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 13}} />
                      <Tooltip 
                         contentStyle={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }} 
                      />
                      <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                      <Area type="monotone" dataKey="Income" stroke="#3B82F6" fillOpacity={1} fill="url(#colorIncome)" />
                      <Area type="monotone" dataKey="Expense" stroke="#EF4444" fillOpacity={1} fill="url(#colorExpense)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-on-surface-variant">No chronological data sufficient for structural plotting.</div>
                )}
              </div>
           </div>

           {/* Pie Charts Breakdowns */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

             {/* Income Pie */}
             <div className="no-line-card p-6 flex flex-col">
                <h3 className="font-manrope font-bold text-lg text-on-surface mb-6">Income Vector Diversification</h3>
                <div className="w-full h-[300px]">
                  {summary?.incomeByCategory?.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={summary.incomeByCategory}
                          cx="50%" cy="50%"
                          innerRadius={60} outerRadius={90}
                          paddingAngle={4}
                          dataKey="total" nameKey="_id" stroke="none"
                        >
                          {summary.incomeByCategory.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS_INCOME[index % PIE_COLORS_INCOME.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ borderRadius: '12px' }} />
                        <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-on-surface-variant gap-2 opacity-50">
                      <p>No income vectors mapped</p>
                    </div>
                  )}
                </div>
             </div>

             {/* Expense Pie */}
             <div className="no-line-card p-6 flex flex-col">
                <h3 className="font-manrope font-bold text-lg text-on-surface mb-6">Expense Vector Diversification</h3>
                <div className="w-full h-[300px]">
                  {summary?.expenseByCategory?.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={summary.expenseByCategory}
                          cx="50%" cy="50%"
                          innerRadius={60} outerRadius={90}
                          paddingAngle={4}
                          dataKey="total" nameKey="_id" stroke="none"
                        >
                          {summary.expenseByCategory.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS_EXPENSE[index % PIE_COLORS_EXPENSE.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ borderRadius: '12px' }} />
                        <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-on-surface-variant gap-2 opacity-50">
                      <p>No expense vectors mapped</p>
                    </div>
                  )}
                </div>
             </div>
           </div>

        </section>
      )}

      {/* Recent Activity Ledger */}
      <section className="no-line-card mt-4">
        <div className="px-6 py-5 border-b border-outline-variant/10">
           <h3 className="font-manrope font-bold text-lg text-on-surface">Recent Timeline</h3>
        </div>
        <div className="divide-y divide-outline-variant/10">
          {recent.length === 0 ? (
            <div className="px-6 py-8 text-center text-on-surface-variant font-medium">
              No recent entries found.
            </div>
          ) : (
            recent.map((rec) => (
              <div key={rec._id} className="px-6 py-4 flex items-center justify-between hover:bg-surface-container-low/50 transition-colors">
                <div className="flex items-center gap-4">
                   <div className={`p-2 rounded-lg ${
                     rec.type === 'income' ? 'bg-tertiary-container/20 text-tertiary-container' : 'bg-error-container text-on-error-container'
                   }`}>
                      {rec.type === 'income' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                      )}
                   </div>
                   <div>
                     <p className="font-semibold text-on-surface">{rec.category}</p>
                     <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                       {new Date(rec.date).toLocaleDateString()} 
                       {user?.role !== 'Viewer' && ` • Assigned to: ${rec.assignedTo?.name || 'Global'}`}
                     </p>
                   </div>
                </div>
                <div className={`font-manrope font-bold ${rec.type === 'income' ? 'text-on-surface' : 'text-on-surface'}`}>
                   {rec.type === 'income' ? '+' : '-'}${(rec.amount || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
