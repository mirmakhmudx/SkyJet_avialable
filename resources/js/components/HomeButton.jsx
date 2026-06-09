import { router } from '@inertiajs/react';

export default function HomeButton() {
  return (
    <button
      onClick={() => router.visit('/')}
      style={{
        position: 'fixed',
        top: '20px',
        left: '20px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'white',
        border: '1px solid #e2e8f0',
        color: '#1e293b',
        padding: '10px 16px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'white'; }}
    >
      🏠 Bosh sahifa
    </button>
  );
}
