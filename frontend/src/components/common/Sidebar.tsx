import { NavLink } from 'react-router-dom';
import { Activity, Package, TrendingUp } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { to: '/', icon: Activity, label: 'Daily Pulse' },
  { to: '/inventory', icon: Package, label: 'Inventory Health' },
  { to: '/buying', icon: TrendingUp, label: 'Buying Intelligence' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{ marginBottom: '16px', fontWeight: 700, fontSize: '18px', color: 'var(--color-accent-blue)' }}>
        T
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            title={label}
          >
            <Icon size={20} />
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <ThemeToggle />
      </div>
    </aside>
  );
}
