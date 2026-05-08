import React, { useEffect, useState } from 'react';

function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/admin/users', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        } else {
          setError('Failed to load users. Are you an admin?');
        }
      } catch (err) {
        setError('Network error.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  if (loading) return <div className="loader">Loading admin dashboard...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Admin Dashboard - All Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      
      {users.length === 0 && !error ? (
        <div className="empty-state">No users found.</div>
      ) : (
        <div className="card">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th style={{ padding: '10px' }}>ID</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Role</th>
                <th style={{ padding: '10px' }}>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{u.id}</td>
                  <td style={{ padding: '10px', fontWeight: '500' }}>{u.email}</td>
                  <td style={{ padding: '10px' }}>
                    <span className={`badge ${u.role === 'admin' ? 'badge-break' : 'badge-build'}`}>{u.role}</span>
                  </td>
                  <td style={{ padding: '10px' }}>{new Date(u.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;
