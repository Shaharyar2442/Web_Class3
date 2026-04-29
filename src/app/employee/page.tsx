import { logout } from '@/app/actions/auth';

export default function EmployeeDashboard() {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Employee Workspace</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your daily tasks and schedule.</p>
        </div>
        <form action={logout}>
          <button type="submit" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            Logout
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Task List */}
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>Today's Tasks</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '16px', borderBottom: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <input type="checkbox" style={{ width: '20px', height: '20px' }} defaultChecked />
              <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>Review weekly reports</span>
            </li>
            <li style={{ padding: '16px', borderBottom: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <input type="checkbox" style={{ width: '20px', height: '20px' }} />
              <span>Update client portfolio</span>
            </li>
            <li style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <input type="checkbox" style={{ width: '20px', height: '20px' }} />
              <span>Prepare presentation for Q3</span>
            </li>
          </ul>
        </div>

        {/* Schedule */}
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--secondary-color)' }}>Upcoming Schedule</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Team Sync</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>10:00 AM - 11:00 AM</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Client Meeting</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>1:00 PM - 2:00 PM</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Project Review</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>3:30 PM - 4:30 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
