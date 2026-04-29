import { logout } from '@/app/actions/auth';

export default function OwnerDashboard() {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Owner Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back to your administration portal.</p>
        </div>
        <form action={logout}>
          <button type="submit" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            Logout
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {/* Mock Stat Cards */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '10px' }}>Total Revenue</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>$124,500</div>
          <div style={{ color: 'var(--success-color)', fontSize: '0.9rem', marginTop: '8px' }}>+12% from last month</div>
        </div>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '10px' }}>Active Employees</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary-color)' }}>42</div>
          <div style={{ color: 'var(--success-color)', fontSize: '0.9rem', marginTop: '8px' }}>+3 new hires</div>
        </div>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '10px' }}>Server Uptime</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>99.99%</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Systems operational</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '30px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h2 style={{ marginBottom: '16px' }}>Performance Chart</h2>
        <div style={{ width: '100%', height: '200px', border: '1px dashed var(--surface-border)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          [Interactive Chart Placeholder]
        </div>
      </div>
    </div>
  );
}
