import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { customerService } from '../services/customerService';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [upcomingFollowUps, setUpcomingFollowUps] = useState([]);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [followUps, customers] = await Promise.all([
          customerService.getUpcomingFollowUps(currentUser.uid),
          customerService.getCustomers(currentUser.uid)
        ]);
        
        setUpcomingFollowUps(followUps.slice(0, 5));
        setTotalCustomers(customers.length);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, [currentUser]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card hover-lift animate-slide-up">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-slate-900">Total Customers</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">{totalCustomers}</p>
            </div>
          </div>
        </div>

        <div className="stat-card hover-lift animate-slide-up" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-slate-900">Upcoming Follow-ups</h3>
              <p className="text-3xl font-bold text-emerald-600 mt-2">{upcomingFollowUps.length}</p>
            </div>
          </div>
        </div>

        <div className="stat-card hover-lift animate-slide-up" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-slate-900">Active Today</h3>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {upcomingFollowUps.filter(c => 
                  customerService.getFollowUpStatus(c.follow_up_date) === 'today'
                ).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Follow-ups */}
      <div className="card animate-slide-up" style={{animationDelay: '0.3s'}}>
        <div className="card-header">
          <h2 className="text-xl font-semibold text-slate-900">Upcoming Follow-ups</h2>
        </div>
        <div className="card-body">
          {upcomingFollowUps.length === 0 ? (
            <div className="empty-state">
              <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No upcoming follow-ups</h3>
              <p className="text-slate-500">You're all caught up! Great job.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingFollowUps.map((customer) => (
                <div key={customer.id} className="interaction-item">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
                          <span className="text-white font-semibold text-sm">
                            {customer.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-slate-900">{customer.name}</div>
                        <div className="text-sm text-slate-500">{customer.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-sm font-semibold text-slate-900">
                          {new Date(customer.follow_up_date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-slate-500">
                          {customerService.getFollowUpStatus(customer.follow_up_date) === 'today' && 'Today'}
                          {customerService.getFollowUpStatus(customer.follow_up_date) === 'upcoming' && 'Upcoming'}
                        </div>
                      </div>
                      <Link
                        to={`/customers/${customer.id}`}
                        className="text-indigo-600 hover:text-indigo-700 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
