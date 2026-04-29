'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  
  return (
    <header style={{ padding: '24px 0', borderBottom: '1px solid var(--surface-border)', borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }} className="glass-panel">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }} className="text-gradient">
          NexAuth
        </Link>
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link href="/" style={{ opacity: pathname === '/' ? 1 : 0.7 }}>Home</Link>
          <Link href="/signin" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Sign In</Link>
        </nav>
      </div>
    </header>
  );
}
