import React from 'react';
import { useFinance, UserRole } from '../context/FinanceContext';
import { Sun, Moon, Eye, ShieldCheck, Wallet } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const { role, setRole } = useFinance();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
  };

  return (
    <header className="glass-panel header-main">
      <div className="container-main header-content">
        <div>
          <h1 className="header-title">
            <Wallet className="text-primary" />
            <span className="text-gradient">FinanceFlow</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            Next-generation financial analytics
          </p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={toggleTheme} 
            className="btn btn-secondary"
            style={{ padding: '8px', borderRadius: '50%' }}
            title="Toggle theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <div className="role-toggle">
            <button
              onClick={() => handleRoleChange('viewer')}
              className={`role-btn ${role === 'viewer' ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Eye size={16} /> Viewer
            </button>
            <button
              onClick={() => handleRoleChange('admin')}
              className={`role-btn ${role === 'admin' ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <ShieldCheck size={16} /> Admin
            </button>
          </div>
          
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Role: <span style={{ fontWeight: 600, color: 'var(--text-main)', textTransform: 'capitalize' }}>{role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
