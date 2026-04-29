'use client';

import { useActionState } from 'react';
import { login } from '@/app/actions/auth';
import Link from 'next/link';

export default function SignIn() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      return await login(formData);
    },
    null
  );

  return (
    <div className="center-content animate-fade-in">
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-muted)' }}>Sign in to access your dashboard</p>
        </div>

        <form action={formAction}>
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="input-field" 
              placeholder="owner@demo.com" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              className="input-field" 
              placeholder="••••••••" 
              required 
            />
          </div>

          {state?.error && (
            <div className="error-message" style={{ marginBottom: '20px', textAlign: 'center' }}>
              {state.error}
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
            disabled={isPending}
          >
            {isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <p>Don't have an account? <Link href="/signup" style={{ color: 'var(--primary-color)' }}>Sign up</Link></p>
        </div>
        
        <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', fontSize: '0.85rem' }}>
          <p style={{ marginBottom: '8px', fontWeight: 'bold', color: 'var(--text-main)' }}>Demo Credentials:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)' }}>
            <div><strong>Owner:</strong> owner@demo.com / password</div>
            <div><strong>Employee:</strong> employee@demo.com / password</div>
          </div>
        </div>
      </div>
    </div>
  );
}
