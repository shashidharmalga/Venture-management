'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/plots', label: 'Plot Search', icon: '🔍' },
  { href: '/plots/new', label: 'Add Plot', icon: '➕' },
  { href: '/import', label: 'Import Excel', icon: '📥' },
  { href: '/reports', label: 'Reports', icon: '📋' },
];

interface User {
  username: string;
  role: string;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        else router.push('/login');
      })
      .catch(() => router.push('/login'));
  }, [router]);

  // Lock body scroll on mobile when drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const currentTitle =
    navItems.find((n) => pathname.startsWith(n.href))?.label ||
    (pathname.startsWith('/plots/') ? 'Plot Details' : 'Plot Records');

  return (
    <div className="app-layout">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(3px)',
            WebkitBackdropFilter: 'blur(3px)',
            zIndex: 45,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Drawer */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Logo & Close Button */}
        <div
          style={{
            padding: '18px 16px 14px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>🏘️</span>
            <div>
              <div style={{ color: 'white', fontWeight: '700', fontSize: '0.9rem', lineHeight: 1.2 }}>
                Plot Records
              </div>
              <div style={{ color: '#64748b', fontSize: '0.7rem', marginTop: '2px' }}>
                Management System
              </div>
            </div>
          </div>

          {/* Close button inside mobile drawer */}
          <button
            onClick={() => setSidebarOpen(false)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: '#ffffff',
              fontSize: '16px',
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="mobile-close-btn"
            aria-label="Close Menu"
          >
            ✕
          </button>
        </div>

        {/* Navigation List */}
        <nav style={{ padding: '12px 8px' }}>
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  marginBottom: '3px',
                  color: active ? 'white' : '#cbd5e1',
                  background: active ? '#2563eb' : 'transparent',
                  fontWeight: active ? '600' : '500',
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  minHeight: '42px',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Info & Logout Button */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '16px',
            paddingBottom: 'max(16px, env(safe-area-inset-bottom, 16px))',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            background: 'var(--color-sidebar)',
          }}
        >
          {user && (
            <div style={{ marginBottom: '10px' }}>
              <div style={{ color: 'white', fontSize: '0.875rem', fontWeight: '600' }}>
                {user.username}
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'capitalize' }}>
                {user.role.toLowerCase()}
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '9px 12px',
              borderRadius: '6px',
              background: 'rgba(239,68,68,0.15)',
              color: '#f87171',
              border: '1px solid rgba(239,68,68,0.3)',
              cursor: 'pointer',
              fontSize: '0.825rem',
              fontWeight: '600',
              minHeight: '38px',
            }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Top Header Bar */}
        <header
          style={{
            background: 'white',
            borderBottom: '1px solid #e2e8f0',
            paddingTop: 'max(10px, env(safe-area-inset-top, 10px))',
            paddingBottom: '10px',
            paddingLeft: 'max(16px, env(safe-area-inset-left, 16px))',
            paddingRight: 'max(16px, env(safe-area-inset-right, 16px))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 30,
            boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1.25rem',
                width: '40px',
                height: '40px',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#334155',
              }}
              className="mobile-menu-btn"
              aria-label="Open Navigation Menu"
            >
              ☰
            </button>
            <div style={{ fontWeight: '700', color: '#0f172a', fontSize: '1rem' }}>
              {currentTitle}
            </div>
          </div>

          {user && (
            <div
              style={{
                fontSize: '0.8rem',
                color: '#64748b',
                background: '#f1f5f9',
                padding: '4px 10px',
                borderRadius: '20px',
                fontWeight: 600,
              }}
              className="user-badge-header"
            >
              👤 {user.username}
            </div>
          )}
        </header>

        {/* Page Container */}
        <main
          className="app-page-content"
          style={{
            padding: '24px',
            paddingBottom: 'max(24px, env(safe-area-inset-bottom, 24px))',
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .mobile-close-btn { display: flex !important; }
          .sidebar.open { transform: translateX(0) !important; }
          .app-page-content {
            padding: 14px 12px !important;
          }
          .user-badge-header {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
