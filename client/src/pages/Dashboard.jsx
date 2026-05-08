import React, { useEffect, useState } from 'react';

function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitType, setNewHabitType] = useState('build');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  const fetchHabits = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/habits', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setHabits(data);
      } else if (res.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load habits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const createHabit = async (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    try {
      const res = await fetch('http://localhost:3000/api/habits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newHabitName, type: newHabitType })
      });
      if (res.ok) {
        setNewHabitName('');
        fetchHabits();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to create habit');
      }
    } catch (err) { console.error(err); }
  };

  const checkIn = async (habitId) => {
    try {
      const res = await fetch(`http://localhost:3000/api/habits/${habitId}/checkins`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ date: new Date().toISOString() })
      });
      if (res.ok) {
        // Optimistically update UI if we wanted, but fetching habits might not return today's checkin status directly without changing the backend.
        // For now, let's alert and re-fetch if we need to.
        alert('Checked in successfully!');
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to check in');
      }
    } catch (err) { console.error(err); }
  };

  const deleteHabit = async (habitId) => {
    if (!window.confirm('Are you sure you want to delete this habit?')) return;
    try {
      const res = await fetch(`http://localhost:3000/api/habits/${habitId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchHabits();
      }
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loader">Loading your dashboard...</div>;

  return (
    <div>
      <div className="card">
        <h2 className="card-header">Add New Habit</h2>
        <form onSubmit={createHabit} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '1', minWidth: '200px', margin: 0 }}>
            <label>Habit Name</label>
            <input 
              className="form-control"
              placeholder="e.g. Read 10 pages" 
              value={newHabitName} 
              onChange={e=>setNewHabitName(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label>Type</label>
            <select className="form-control" value={newHabitType} onChange={e=>setNewHabitType(e.target.value)}>
              <option value="build">Build (+)</option>
              <option value="break">Break (-)</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>Add Habit</button>
        </form>
      </div>

      <h2 style={{ marginBottom: '1rem' }}>Your Habits</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      
      {habits.length === 0 ? (
        <div className="empty-state">
          <h3>No habits yet</h3>
          <p>Create a habit above to start tracking your progress.</p>
        </div>
      ) : (
        <ul className="habit-list">
          {habits.map(h => (
            <li key={h.id} className="habit-item">
              <div className="habit-info">
                <span className="habit-name">{h.name}</span> 
                <span className={`badge badge-${h.type}`}>
                  {h.type}
                </span>
                {h.streaks && h.streaks.length > 0 && (
                  <span style={{ marginLeft: '10px', fontWeight: 'bold', color: '#f39c12' }}>
                    🔥 {h.streaks[0].current_streak} Day Streak
                  </span>
                )}
              </div>
              <div className="habit-actions">
                <button onClick={() => checkIn(h.id)} className="btn btn-success">Check In Today</button>
                <button onClick={() => deleteHabit(h.id)} className="btn btn-danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
