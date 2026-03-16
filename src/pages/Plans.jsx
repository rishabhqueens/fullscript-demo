import { useState } from 'react'
import { plans } from '../data/plans'
import { SearchIcon, ChevronDownIcon, EyeIcon, ExternalLinkIcon, InfoIcon, CopyIcon } from '../components/Icons'
import ChartPlaceholder from '../components/ChartPlaceholder'

function PlanStateBadge({ state }) {
  const styles = {
    Active: 'bg-green-50 text-green-700 border border-green-200',
    Draft: 'bg-gray-100 text-gray-600 border border-gray-200',
    Inactive: 'bg-gray-100 text-gray-500 border border-gray-200',
  }
  const dots = {
    Active: 'bg-green-500',
    Draft: 'bg-gray-400',
    Inactive: 'bg-gray-400',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md ${styles[state] || styles.Draft}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[state] || dots.Draft}`} />
      {state}
    </span>
  )
}

function StatusBadge({ status }) {
  const styles = {
    'Never signed in': 'bg-amber-50 text-amber-700 border border-amber-200',
    Ordered: 'bg-green-50 text-green-700 border border-green-200',
    Opened: 'bg-blue-50 text-blue-700 border border-blue-200',
  }
  const dots = {
    'Never signed in': 'bg-amber-400',
    Ordered: 'bg-green-500',
    Opened: 'bg-blue-500',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] || 'bg-gray-400'}`} />
      {status}
    </span>
  )
}

function Avatar({ initials }) {
  const colors = {
    SB: 'bg-blue-100 text-blue-700',
    MC: 'bg-green-100 text-green-700',
    PS: 'bg-purple-100 text-purple-700',
    JW: 'bg-yellow-100 text-yellow-700',
    ER: 'bg-red-100 text-red-700',
    DK: 'bg-indigo-100 text-indigo-700',
  }
  return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${colors[initials] || 'bg-gray-100 text-gray-700'}`}>
      {initials}
    </div>
  )
}

export default function Plans({ navigate }) {
  const [search, setSearch] = useState('')
  const [reminders, setReminders] = useState({})

  const filtered = plans.filter(p =>
    p.patientName.toLowerCase().includes(search.toLowerCase()) ||
    p.patientEmail.toLowerCase().includes(search.toLowerCase())
  )

  const sendReminder = (id) => {
    setReminders(prev => ({ ...prev, [id]: true }))
    setTimeout(() => setReminders(prev => ({ ...prev, [id]: false })), 2000)
  }

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex-1 px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Plans</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <EyeIcon />
              Preview patient plan experience
            </button>
            <button
              onClick={() => navigate('products', { drawer: true })}
              className="bg-fs-navy hover:bg-fs-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Build plan
            </button>
          </div>
        </div>

        {/* Metric + engagement row */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          {/* Plan conversion card */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium text-gray-700">Plan conversion</span>
              <InfoIcon className="text-gray-400" />
            </div>
            <div className="text-3xl font-semibold text-gray-900">24.5%</div>
            <div className="text-xs text-gray-500 mt-0.5">Month-to-date</div>
            <ChartPlaceholder height="h-24" />
            <div className="text-xs text-gray-400">Last 12 months</div>
          </div>

          {/* Engagement tips card */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col justify-center">
            <h3 className="font-semibold text-gray-900 mb-2">Drive patient engagement and orders</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              We've gathered proven tips and best practices designed to help you promote ongoing patient engagement and increase adherence.
            </p>
            <button className="flex items-center gap-1 text-sm font-medium text-fs-green hover:text-fs-green-hover w-fit">
              Learn more <ExternalLinkIcon />
            </button>
          </div>
        </div>

        {/* Search + filters */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by patient name or email"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30 focus:border-fs-green"
            />
          </div>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Sort:</span> Newest</span>
            <ChevronDownIcon />
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Plan state:</span> All</span>
            <ChevronDownIcon />
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Status:</span> (0)</span>
            <ChevronDownIcon />
          </button>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Patient</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Plan state</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Status</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Last updated</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(plan => (
                <tr key={plan.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={plan.initials} />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{plan.patientName}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          {plan.patientEmail}
                          <button className="text-gray-400 hover:text-gray-600"><CopyIcon /></button>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <PlanStateBadge state={plan.planState} />
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={plan.status} />
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{plan.lastUpdated}</td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => sendReminder(plan.id)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                        reminders[plan.id]
                          ? 'border-green-300 bg-green-50 text-green-700'
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {reminders[plan.id] ? '✓ Sent' : 'Send reminder'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          © Fullscript 2026. All rights reserved.{' '}
          <span className="hover:underline cursor-pointer">Terms of Service</span>{' '}
          <span className="hover:underline cursor-pointer">Privacy Statement</span>{' '}
          <span className="hover:underline cursor-pointer">Help and Support</span>
        </p>
      </div>
    </div>
  )
}
