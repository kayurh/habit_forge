import React, { useEffect, useState } from 'react';

function Partners() {
  const [partners, setPartners] = useState([]);
  const [newPartnerEmail, setNewPartnerEmail] = useState('');
  const [error, setError] = useState(null);
  const [partnerHabits, setPartnerHabits] = useState({});
  const token = localStorage.getItem('token');

  const fetchPartners = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/partners', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPartners(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  const addPartner = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('http://localhost:3000/api/partners', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ email: newPartnerEmail })
      });
      const data = await res.json();
      if (res.ok) {
        setNewPartnerEmail('');
        fetchPartners();
      } else {
        setError(data.error || 'Failed to add partner');
      }
    } catch (err) { setError('Network error'); }
  };

  const removePartner = async (partnerId) => {
    if (!window.confirm('Remove this partner?')) return;
    try {
      const res = await fetch(`http://localhost:3000/api/partners/${partnerId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchPartners();
      }
    } catch (err) { console.error(err); }
  };

  const viewPartnerHabits = async (partnerId) => {
    if (partnerHabits[partnerId]) {
      // Toggle off
      const newPH = { ...partnerHabits };
      delete newPH[partnerId];
      setPartnerHabits(newPH);
      return;
    }

    try {
      const res = await fetch(`http://localhost:3000/api/partners/${partnerId}/habits`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPartnerHabits({ ...partnerHabits, [partnerId]: data });
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <div className="card">
        <h2 className="card-header">Add Accountability Partner</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={addPartner} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '1', minWidth: '200px', margin: 0 }}>
            <label>Partner's Email Address</label>
            <input 
              type="email"
              className="form-control"
              placeholder="friend@example.com" 
              value={newPartnerEmail} 
              onChange={e=>setNewPartnerEmail(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>Add Partner</button>
        </form>
      </div>

      <h2 style={{ marginBottom: '1rem' }}>Your Partners</h2>
      {partners.length === 0 ? (
        <div className="empty-state">
          <h3>No partners yet</h3>
          <p>Pair up with someone to stay accountable!</p>
        </div>
      ) : (
        <ul className="habit-list">
          {partners.map(p => (
            <li key={p.id} className="habit-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="habit-info">
                  <span className="habit-name">{p.email}</span>
                </div>
                <div className="habit-actions">
                  <button onClick={() => viewPartnerHabits(p.id)} className="btn btn-outline" style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                    {partnerHabits[p.id] ? 'Hide Habits' : 'View Habits'}
                  </button>
                  <button onClick={() => removePartner(p.id)} className="btn btn-danger">Remove</button>
                </div>
              </div>
              
              {partnerHabits[p.id] && (
                <div style={{ marginTop: '15px', padding: '10px', background: '#f9f9f9', borderRadius: '8px' }}>
                  <h4 style={{ marginBottom: '10px' }}>{p.email}'s Habits</h4>
                  {partnerHabits[p.id].length === 0 ? (
                    <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>No habits to show.</p>
                  ) : (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {partnerHabits[p.id].map(h => (
                        <li key={h.id} style={{ display: 'flex', gap: '10px', marginBottom: '5px', alignItems: 'center' }}>
                          <span style={{ fontWeight: '500' }}>{h.name}</span>
                          <span className={`badge badge-${h.type}`} style={{ fontSize: '0.7rem' }}>{h.type}</span>
                          {h.streaks && h.streaks.length > 0 && (
                            <span style={{ fontSize: '0.8rem', color: '#f39c12', fontWeight: 'bold' }}>
                              🔥 {h.streaks[0].current_streak}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Partners;
