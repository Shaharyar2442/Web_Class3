'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUp() {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    // Simulate an API call
    setTimeout(() => {
      setIsPending(false);
      alert('Sign Up Successful! Redirecting to Sign In.');
      router.push('/signin');
    }, 1500);
  };

  return (
    <div className="center-content animate-fade-in">
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Create Account</h2>
          <p style={{ color: 'var(--text-muted)' }}>Join us for a premium experience</p>
        </div>

        <form onSubmit={handleSignUp}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              className="input-field" 
              placeholder="John Doe" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              className="input-field" 
              placeholder="you@example.com" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="role">Select Role</label>
            <select 
              id="role" 
              name="role" 
              className="input-field" 
              required 
              style={{ appearance: 'none', cursor: 'pointer', background: 'rgba(0,0,0,0.4)' }}
            >
              <option value="" disabled selected>Choose a role...</option>
              <option value="owner">Owner</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="input-field" 
              placeholder="••••••••" 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
            disabled={isPending}
          >
            {isPending ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <p>Already have an account? <Link href="/signin" style={{ color: 'var(--primary-color)' }}>Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
