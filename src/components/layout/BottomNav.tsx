import { NavLink } from 'react-router-dom'

const ACTIVE = '#FFFFFF'
const INACTIVE = 'rgba(255,255,255,0.45)'

const tabs = [
  {
    to: '/',
    label: 'Today',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9 21V12h6v9"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    to: '/calendar',
    label: 'Calendar',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="4" width="18" height="17" rx="3"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
        />
        <path
          d="M8 2v4M16 2v4M3 9h18"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="8"  cy="14" r="1" fill={active ? ACTIVE : INACTIVE} />
        <circle cx="12" cy="14" r="1" fill={active ? ACTIVE : INACTIVE} />
        <circle cx="16" cy="14" r="1" fill={active ? ACTIVE : INACTIVE} />
        <circle cx="8"  cy="18" r="1" fill={active ? ACTIVE : INACTIVE} />
        <circle cx="12" cy="18" r="1" fill={active ? ACTIVE : INACTIVE} />
      </svg>
    ),
  },
  {
    to: '/stats',
    label: 'Stats',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 20V14M9 20V10M14 20V6M19 20V3"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12" cy="12" r="3"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
        />
        <path
          d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
          stroke={active ? ACTIVE : INACTIVE}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 pb-safe"
      style={{ backgroundColor: '#15484C' }}
    >
      <div className="flex">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className="flex-1 flex flex-col items-center gap-0.5 py-2"
          >
            {({ isActive }) => (
              <>
                {tab.icon(isActive)}
                <span
                  className="text-[10px] font-medium transition-opacity"
                  style={{ color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.45)' }}
                >
                  {tab.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
