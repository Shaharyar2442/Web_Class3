import Link from 'next/link';

export default function Home() {
  return (
    <div className="center-content">
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="glass-panel animate-fade-in" style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '20px', letterSpacing: '-1px' }}>
            Elevate Your <span className="text-gradient">Access Control</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6 }} className="animate-fade-in delay-1">
            Experience the next generation of role-based dashboards. Secure, fast, and beautifully designed.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }} className="animate-fade-in delay-2">
            <Link href="/signin" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Sign In to Dashboard
            </Link>
            <Link href="/signup" className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Create Account
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '60px' }} className="animate-fade-in delay-3">
          <div className="glass-panel" style={{ padding: '30px', flex: 1, maxWidth: '300px' }}>
            <h3 style={{ marginBottom: '15px', color: 'var(--primary-color)' }}>Owner Dashboard</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Full administrative control and high-level analytics over your entire organization.</p>
          </div>
          <div className="glass-panel" style={{ padding: '30px', flex: 1, maxWidth: '300px' }}>
            <h3 style={{ marginBottom: '15px', color: 'var(--secondary-color)' }}>Employee Dashboard</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Focused operational view for daily tasks and schedule management.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
