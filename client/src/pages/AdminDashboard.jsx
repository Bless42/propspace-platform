import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api.js';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAdminStats = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/dashboard/admin-stats');
        setStats(response.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch admin dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: 'Users' },
    { label: 'Admins', value: stats?.totalAdmins, icon: 'Admin' },
    { label: 'Agents', value: stats?.totalAgents, icon: 'Agents' },
    { label: 'Normal Users', value: stats?.totalNormalUsers, icon: 'Members' },
    { label: 'Total Properties', value: stats?.totalProperties, icon: 'Listings' },
    { label: 'Available Properties', value: stats?.availableProperties, icon: 'Open' },
    { label: 'Sold Properties', value: stats?.soldProperties, icon: 'Sold' },
    { label: 'Rented Properties', value: stats?.rentedProperties, icon: 'Rented' },
    { label: 'Total Inquiries', value: stats?.totalInquiries, icon: 'Inbox' },
    { label: 'New Inquiries', value: stats?.newInquiries, icon: 'New' },
    { label: 'Contacted Inquiries', value: stats?.contactedInquiries, icon: 'Contacted' },
    { label: 'Closed Inquiries', value: stats?.closedInquiries, icon: 'Closed' },
    { label: 'Total Favorites', value: stats?.totalFavorites, icon: 'Saved' },
  ];

  return (
    <section className="page">
      <div className="dashboard-container">
        <article className="welcome-card admin-welcome">
          <p className="eyebrow">Admin Dashboard</p>
          <h1>System Overview</h1>
          <p>Monitor users, listings, inquiries, and saved properties.</p>
        </article>

        {loading && <p>Loading admin dashboard statistics...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && stats && (
          <div className="stats-grid admin-stats-grid">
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
          <h2>Admin Quick Actions</h2>
          <div className="quick-action-grid">
            <Link to="/admin/users" className="quick-action-card">
              <span>Users</span>
              Manage Users
            </Link>
            <Link to="/admin/inquiries" className="quick-action-card">
              <span>Inbox</span>
              Manage Inquiries
            </Link>
            <Link to="/properties" className="quick-action-card">
              <span>Listings</span>
              View Properties
            </Link>
            <Link to="/dashboard" className="quick-action-card">
              <span>Personal</span>
              My Dashboard
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}

export default AdminDashboard;
