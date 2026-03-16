import { useState } from 'react'
import {
  HomeIcon, PatientsIcon, PlansIcon, ProductsIcon,
  AnalyticsIcon, ToolsIcon, SettingsIcon, ChevronDownIcon, ChevronUpIcon, ChevronRightIcon
} from './Icons'

function CareModeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'patients', label: 'Patients', Icon: PatientsIcon, isNew: true },
  { id: 'plans', label: 'Plans', Icon: PlansIcon, isNew: true },
  { id: 'products', label: 'Products', Icon: ProductsIcon, children: ['Catalog', 'Orders'] },
  { id: 'analytics', label: 'Analytics', Icon: AnalyticsIcon },
  { id: 'my-tools', label: 'My tools', Icon: ToolsIcon, children: ['Catalog', 'Protocols'] },
  { id: 'caremode', label: 'CareMode', Icon: CareModeIcon, isNew: true },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
]

export default function Sidebar({ page, navigate }) {
  const [expanded, setExpanded] = useState({ products: page === 'products' })

  const toggle = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }))

  const isActive = (id) => {
    if (id === 'products') return page === 'products'
    return page === id
  }

  return (
    <div className="w-48 bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto">
      {/* Account setup */}
      <button className="flex items-center gap-2 px-3 py-3 border-b border-gray-200 hover:bg-gray-50 text-left">
        <div className="relative w-8 h-8 shrink-0">
          <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E5E7EB" strokeWidth="3.2" />
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3DAD77" strokeWidth="3.2"
              strokeDasharray="100" strokeDashoffset="100" strokeLinecap="round" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-xs font-medium text-gray-800 truncate">Account setup</div>
          <div className="text-[11px] text-gray-500">0% complete</div>
        </div>
        <ChevronRightIcon className="w-3.5 h-3.5 text-gray-400 shrink-0 ml-auto" />
      </button>

      {/* Navigation */}
      <nav className="flex-1 py-2">
        {NAV_ITEMS.map(({ id, label, Icon, children, isNew }) => (
          <div key={id}>
            <button
              onClick={() => {
                if (children) toggle(id)
                navigate(id)
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-md mx-1 transition-colors ${
                isActive(id)
                  ? 'bg-slate-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
              style={{ width: 'calc(100% - 8px)' }}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              {isNew && (
                <span className="ml-1 px-1.5 py-0.5 text-[9px] font-bold bg-fs-green text-white rounded-full leading-none">New</span>
              )}
              {children && (
                expanded[id]
                  ? <ChevronUpIcon className="w-3.5 h-3.5 text-gray-400" />
                  : <ChevronDownIcon className="w-3.5 h-3.5 text-gray-400" />
              )}
            </button>

            {/* Sub-items */}
            {children && expanded[id] && (
              <div className="ml-8 mb-1">
                {children.map((child) => (
                  <button
                    key={child}
                    onClick={() => navigate(id)}
                    className={`w-full text-left px-2 py-1.5 text-sm rounded transition-colors ${
                      child === 'Catalog' && page === 'products'
                        ? 'text-fs-navy font-medium bg-fs-green-light'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {child}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  )
}
