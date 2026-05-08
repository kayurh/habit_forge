import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--dark)' }}>Welcome to HabitForge</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
        Track habits, build streaks, and stay accountable. <br/>
        Join HabitForge today to start building positive routines and breaking bad ones!
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/register" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>Get Started</Link>
        <Link to="/login" className="btn btn-outline" style={{ color: 'var(--primary)', borderColor: 'var(--primary)', padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>Log In</Link>
      </div>
    </div>
  );
}

export default Home;
