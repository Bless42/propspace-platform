import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api.js';
import { useAuth } from '../context/useAuth.js';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/dashboard/my-stats');
        setStats(response.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: 'Homes Listed', value: stats?.totalMyProperties, icon: 'Listings' },
    { label: 'Available Homes', value: stats?.availableMyProperties, icon: 'Open' },
    { label: 'Sold Homes', value: stats?.soldMyProperties, icon: 'Sold' },
    { label: 'Rented Homes', value: stats?.rentedMyProperties, icon: 'Rented' },
    { label: 'Inquiries Received', value: stats?.totalInquiriesReceived, icon: 'Inbox' },
    { label: 'New Inquiries', value: stats?.newInquiriesReceived, icon: 'New' },
    { label: 'Saved Homes', value: stats?.totalSavedProperties, icon: 'Saved' },
  ];

  return (
    <section className="page">
      <div className="dashboard-container">
        <article className="welcome-card">
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome back, {user?.fullName}</h1>
          <p>{user?.email}</p>
          <p>Role: {user?.role}</p>
        </article>

        {loading && <p>Loading dashboard statistics...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && stats && (
          <div className="stats-grid">
            {statCards.map((item) => (
              <article className="stat-card" key={item.label}>
                <small>{item.icon}</small>
                <span>{item.label}</span>
                <strong>{item.value ?? 0}</strong>
              </article>
            ))}
          </div>
        )}

        <section className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="quick-action-grid">
            <Link to="/properties/create" className="quick-action-card">
              <span>List</span>
              Add Property
            </Link>
            <Link to="/my-properties" className="quick-action-card">
              <span>Manage</span>
              My Properties
            </Link>
            <Link to="/my-inquiries" className="quick-action-card">
              <span>Inbox</span>
              My Inquiries
            </Link>
            <Link to="/saved" className="quick-action-card">
              <span>Saved</span>
              Saved Homes
            </Link>
            <Link to="/profile" className="quick-action-card">
              <span>Account</span>
              Profile
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}

export default Dashboard;
