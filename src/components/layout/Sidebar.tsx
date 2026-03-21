import { NavLink } from 'react-router';
import { Shield, Swords, Users, Clock, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/war-room', label: 'War Room', icon: Shield },
  { to: '/scenario/new', label: 'New War Game', icon: Swords },
  { to: '/competitors/add', label: 'Add Competitor', icon: UserPlus },
  { to: '/history', label: 'Past Games', icon: Clock },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-border">
        <NavLink to="/war-room" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-semibold text-text-primary tracking-tight">
            Augur
          </span>
        </NavLink>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent/10 text-accent'
                  : 'text-text-secondary hover:bg-surface-tertiary hover:text-text-primary'
              )
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
            <Users className="w-4 h-4 text-accent" />
          </div>
          <div>
            <p className="text-sm font-medium text-text-primary">Demo User</p>
            <p className="text-xs text-text-muted">Acme Pharma</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
