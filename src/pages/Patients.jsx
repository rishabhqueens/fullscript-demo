import { useState } from 'react'
import { patients } from '../data/patients'
import { adherencePatients } from '../data/caremode'
import { SearchIcon, ChevronDownIcon, CopyIcon, PlusIcon, XIcon } from '../components/Icons'
import Modal from '../components/Modal'

// Extended patient list combining base patients + caremode adherence patients
const ALL_PATIENTS = [
  ...patients,
  { id: 101, name: 'Marcus Webb', email: 'marcus.webb@example.com', initials: 'MW', practitioners: 1, plans: 1, discount: 10, status: 'active', tag: 'gut', adherenceBand: 'low', plan: 'Gut Repair Basics', pregnant: false },
  { id: 102, name: 'Priya Nair', email: 'priya.nair@example.com', initials: 'PN', practitioners: 1, plans: 2, discount: 15, status: 'active', tag: 'stress', adherenceBand: 'medium', plan: 'Stress Support', pregnant: false },
  { id: 103, name: 'Amelia Torres', email: 'amelia.torres@example.com', initials: 'AT', practitioners: 1, plans: 1, discount: 10, status: 'active', tag: 'sleep', adherenceBand: 'medium', plan: 'Sleep Reset', pregnant: false },
  { id: 104, name: 'Fatima Hassan', email: 'fatima.hassan@example.com', initials: 'FH', practitioners: 1, plans: 1, discount: 10, status: 'active', tag: 'gut', adherenceBand: 'low', plan: 'Gut Repair Basics', pregnant: false },
].map(p => ({
  ...p,
  tag: p.tag || 'general',
  adherenceBand: p.adherenceBand || 'high',
  plan: p.plan || 'General Wellness',
  pregnant: p.pregnant !== undefined ? p.pregnant : ['Priya Sharma', 'Elena Rodriguez'].includes(p.name),
}))

// Add extra metadata to base patients
ALL_PATIENTS.forEach(p => {
  if (!p.tag) p.tag = 'general'
  if (!p.adherenceBand) p.adherenceBand = 'high'
  if (!p.plan) p.plan = 'General Wellness'
  if (p.pregnant === undefined) p.pregnant = false
})

// Override some base patients with enriched data
ALL_PATIENTS[0] = { ...ALL_PATIENTS[0], tag: 'sleep', adherenceBand: 'high', plan: 'Sleep Reset', pregnant: false }   // Susan Booker
ALL_PATIENTS[1] = { ...ALL_PATIENTS[1], tag: 'gut', adherenceBand: 'high', plan: 'Gut Repair Basics', pregnant: false } // Michael Chen
ALL_PATIENTS[2] = { ...ALL_PATIENTS[2], tag: 'energy', adherenceBand: 'high', plan: 'Prenatal Essentials', pregnant: true } // Priya Sharma
ALL_PATIENTS[3] = { ...ALL_PATIENTS[3], tag: 'inflammation', adherenceBand: 'high', plan: 'Inflammation Control', pregnant: false } // James Wilson
ALL_PATIENTS[4] = { ...ALL_PATIENTS[4], tag: 'sleep', adherenceBand: 'medium', plan: 'Sleep Reset', pregnant: true } // Elena Rodriguez
ALL_PATIENTS[5] = { ...ALL_PATIENTS[5], tag: 'energy', adherenceBand: 'high', plan: 'Prenatal Essentials', pregnant: false } // David Kim
ALL_PATIENTS[6] = { ...ALL_PATIENTS[6], tag: 'stress', adherenceBand: 'medium', plan: 'Stress Support', pregnant: false } // Sarah Thompson
ALL_PATIENTS[7] = { ...ALL_PATIENTS[7], tag: 'gut', adherenceBand: 'high', plan: 'Gut Repair Basics', pregnant: false } // Robert Patel

const NL_PRESETS = [
  { label: 'Pregnant patients taking magnesium', filter: p => p.pregnant && (p.tag === 'sleep' || p.tag === 'energy') },
  { label: 'Patients on sleep plan with low adherence', filter: p => p.tag === 'sleep' && p.adherenceBand === 'medium' },
  { label: 'Patients who did not reorder probiotics', filter: p => p.tag === 'gut' && p.adherenceBand !== 'high' },
  { label: 'High-risk gut plan patients', filter: p => p.tag === 'gut' && p.adherenceBand === 'low' },
]

const SAVED_COHORTS_DEFAULT = [
  { id: 1, label: 'Pregnant + Magnesium', filter: p => p.pregnant && (p.tag === 'sleep' || p.tag === 'energy') },
  { id: 2, label: 'Sleep Plan Low Adherence', filter: p => p.tag === 'sleep' && p.adherenceBand === 'medium' },
  { id: 3, label: 'Gut Plan Refill Risk', filter: p => p.tag === 'gut' && p.adherenceBand === 'low' },
]

const AVATAR_COLORS = {
  SB: 'bg-blue-100 text-blue-700',
  MC: 'bg-green-100 text-green-700',
  PS: 'bg-purple-100 text-purple-700',
  JW: 'bg-yellow-100 text-yellow-700',
  ER: 'bg-red-100 text-red-700',
  DK: 'bg-indigo-100 text-indigo-700',
  ST: 'bg-teal-100 text-teal-700',
  RP: 'bg-orange-100 text-orange-700',
  MW: 'bg-slate-100 text-slate-700',
  PN: 'bg-pink-100 text-pink-700',
  AT: 'bg-cyan-100 text-cyan-700',
  FH: 'bg-lime-100 text-lime-700',
}

function Avatar({ initials }) {
  return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${AVATAR_COLORS[initials] || 'bg-gray-100 text-gray-700'}`}>
      {initials}
    </div>
  )
}

const ATTRIBUTES = ['Pregnancy status', 'Condition tag', 'Active plan', 'Recommended product', 'Adherence band']
const OPERATORS = ['is', 'is not']

const ATTRIBUTE_VALUES = {
  'Pregnancy status': ['Pregnant', 'Not pregnant'],
  'Condition tag': ['sleep', 'stress', 'inflammation', 'gut', 'energy'],
  'Active plan': ['Sleep Reset', 'Stress Support', 'Gut Repair Basics', 'Inflammation Control', 'Prenatal Essentials', 'Energy & Vitality'],
  'Recommended product': ['Magnesium Glycinate', 'Omega-3', 'Probiotic Complex', 'Vitamin D3', 'Ashwagandha'],
  'Adherence band': ['high', 'medium', 'low'],
}

function applyManualFilter(patients, filters) {
  return patients.filter(p => {
    return filters.every(f => {
      let match = false
      if (f.attribute === 'Pregnancy status') {
        match = f.value === 'Pregnant' ? p.pregnant : !p.pregnant
      } else if (f.attribute === 'Condition tag') {
        match = p.tag === f.value
      } else if (f.attribute === 'Active plan') {
        match = p.plan === f.value
      } else if (f.attribute === 'Adherence band') {
        match = p.adherenceBand === f.value
      } else {
        match = true
      }
      return f.operator === 'is' ? match : !match
    })
  })
}

export default function Patients({ navigate }) {
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [selected, setSelected] = useState([])

  // Smart filters state
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [nlQuery, setNlQuery] = useState('')
  const [activeNlPreset, setActiveNlPreset] = useState(null)
  const [manualFilters, setManualFilters] = useState([])
  const [addingFilter, setAddingFilter] = useState(false)
  const [newFilter, setNewFilter] = useState({ attribute: 'Pregnancy status', operator: 'is', value: 'Pregnant' })
  const [savedCohorts, setSavedCohorts] = useState(SAVED_COHORTS_DEFAULT)
  const [activeCohort, setActiveCohort] = useState(null)

  const handleNlPreset = (preset) => {
    setNlQuery(preset.label)
    setActiveNlPreset(preset)
    setManualFilters([])
    setActiveCohort(null)
  }

  const clearNl = () => {
    setNlQuery('')
    setActiveNlPreset(null)
  }

  const addManualFilter = () => {
    setManualFilters(prev => [...prev, { ...newFilter, id: Date.now() }])
    setAddingFilter(false)
    setActiveNlPreset(null)
    setNlQuery('')
    setActiveCohort(null)
  }

  const removeFilter = (id) => {
    setManualFilters(prev => prev.filter(f => f.id !== id))
  }

  const saveCohort = () => {
    const label = nlQuery || manualFilters.map(f => `${f.attribute} ${f.operator} ${f.value}`).join(', ') || 'New Cohort'
    const filterFn = activeNlPreset ? activeNlPreset.filter :
      (p) => applyManualFilter([p], manualFilters).length > 0
    const newCohort = { id: Date.now(), label, filter: filterFn }
    setSavedCohorts(prev => [...prev.slice(-4), newCohort])
  }

  const applyCohort = (cohort) => {
    setActiveCohort(cohort)
    setNlQuery(cohort.label)
    setActiveNlPreset(cohort)
    setManualFilters([])
  }

  const clearAllFilters = () => {
    setNlQuery('')
    setActiveNlPreset(null)
    setManualFilters([])
    setActiveCohort(null)
  }

  // Determine which filter is active
  let smartFiltered = ALL_PATIENTS
  if (activeNlPreset) {
    smartFiltered = ALL_PATIENTS.filter(activeNlPreset.filter)
  } else if (manualFilters.length > 0) {
    smartFiltered = applyManualFilter(ALL_PATIENTS, manualFilters)
  }

  const filtered = smartFiltered.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  )

  const filterSummary = () => {
    if (activeNlPreset) return `Showing ${activeNlPreset.label.toLowerCase()}`
    if (manualFilters.length > 0) {
      return `Showing patients where ${manualFilters.map(f => `${f.attribute.toLowerCase()} ${f.operator} "${f.value}"`).join(' and ')}`
    }
    return null
  }

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const allSelected = filtered.length > 0 && filtered.every(p => selected.includes(p.id))
  const toggleAll = () => {
    if (allSelected) setSelected([])
    else setSelected(filtered.map(p => p.id))
  }

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex-1 px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Patients</h1>
          <div className="flex items-center gap-3">
            <button className="border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              Import patients
            </button>
            <button
              onClick={() => setShowCreate(true)}
              className="bg-fs-navy hover:bg-fs-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Create patient
            </button>
          </div>
        </div>

        {/* Smart Filters Panel */}
        <div className="mb-4 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <button
            onClick={() => setFiltersOpen(prev => !prev)}
            className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-fs-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
              <span className="text-sm font-semibold text-gray-800">Smart Filters</span>
              {(activeNlPreset || manualFilters.length > 0) && (
                <span className="ml-1 px-2 py-0.5 bg-fs-green-light text-fs-green text-xs font-medium rounded-full">Active</span>
              )}
            </div>
            <svg className={`w-4 h-4 text-gray-400 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {filtersOpen && (
            <div className="border-t border-gray-100 px-5 py-4 space-y-4">
              {/* Mode A: NL Search */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Natural Language Search</p>
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="e.g. Pregnant patients taking magnesium"
                    value={nlQuery}
                    onChange={e => { setNlQuery(e.target.value); setActiveNlPreset(null) }}
                    className="w-full pl-9 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30 focus:border-fs-green"
                  />
                  {nlQuery && (
                    <button onClick={clearNl} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <XIcon className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {NL_PRESETS.map(preset => (
                    <button
                      key={preset.label}
                      onClick={() => handleNlPreset(preset)}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                        activeNlPreset?.label === preset.label
                          ? 'bg-fs-green text-white border-fs-green'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-gray-100" />
                <span className="text-xs text-gray-400 font-medium">OR</span>
                <div className="flex-1 border-t border-gray-100" />
              </div>

              {/* Mode B: Manual Filters */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Filter Builder</p>

                {/* Applied filters */}
                {manualFilters.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {manualFilters.map(f => (
                      <div key={f.id} className="flex items-center gap-1.5 bg-fs-green-light text-fs-navy text-xs px-2.5 py-1 rounded-full border border-fs-green/20">
                        <span>{f.attribute} {f.operator} <strong>{f.value}</strong></span>
                        <button onClick={() => removeFilter(f.id)} className="text-fs-navy/60 hover:text-fs-navy">
                          <XIcon className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {addingFilter ? (
                  <div className="flex items-center gap-2 flex-wrap bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <select
                      value={newFilter.attribute}
                      onChange={e => setNewFilter(prev => ({ ...prev, attribute: e.target.value, value: ATTRIBUTE_VALUES[e.target.value]?.[0] || '' }))}
                      className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs bg-white focus:outline-none"
                    >
                      {ATTRIBUTES.map(a => <option key={a}>{a}</option>)}
                    </select>
                    <select
                      value={newFilter.operator}
                      onChange={e => setNewFilter(prev => ({ ...prev, operator: e.target.value }))}
                      className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs bg-white focus:outline-none"
                    >
                      {OPERATORS.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <select
                      value={newFilter.value}
                      onChange={e => setNewFilter(prev => ({ ...prev, value: e.target.value }))}
                      className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs bg-white focus:outline-none"
                    >
                      {(ATTRIBUTE_VALUES[newFilter.attribute] || []).map(v => <option key={v}>{v}</option>)}
                    </select>
                    <button onClick={addManualFilter} className="bg-fs-green text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-fs-green-hover">Apply</button>
                    <button onClick={() => setAddingFilter(false)} className="text-gray-400 hover:text-gray-600 text-xs px-2 py-1.5">Cancel</button>
                  </div>
                ) : (
                  <button
                    onClick={() => setAddingFilter(true)}
                    className="flex items-center gap-1.5 text-xs font-medium text-fs-green hover:text-fs-green-hover border border-fs-green/30 px-3 py-1.5 rounded-lg hover:bg-fs-green-light transition-colors"
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    Add Filter
                  </button>
                )}
              </div>

              {/* Saved Cohorts */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Saved Cohorts</p>
                  {(activeNlPreset || manualFilters.length > 0) && (
                    <button onClick={saveCohort} className="text-xs text-fs-green hover:text-fs-green-hover font-medium">Save current</button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {savedCohorts.map(cohort => (
                    <button
                      key={cohort.id}
                      onClick={() => applyCohort(cohort)}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                        activeCohort?.id === cohort.id
                          ? 'bg-fs-navy text-white border-fs-navy'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {cohort.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear all */}
              {(activeNlPreset || manualFilters.length > 0) && (
                <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                  <p className="text-xs text-gray-500 italic">{filterSummary()}</p>
                  <button onClick={clearAllFilters} className="text-xs text-gray-500 hover:text-gray-700 underline">Clear all filters</button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Filter summary banner */}
        {filterSummary() && (
          <div className="mb-4 px-4 py-2 bg-fs-green-bg rounded-lg border border-fs-green/20 flex items-center justify-between">
            <p className="text-sm text-fs-navy italic">{filterSummary()}</p>
            <span className="text-xs text-gray-500">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30 focus:border-fs-green"
            />
          </div>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Practitioner:</span> All practitioners</span>
            <ChevronDownIcon />
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Discount:</span> (0)</span>
            <ChevronDownIcon />
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 text-sm px-3 py-2 rounded-lg hover:bg-gray-50">
            <span><span className="font-medium">Patient Status:</span> (0)</span>
            <ChevronDownIcon />
          </button>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="w-10 px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="rounded border-gray-300 text-fs-green focus:ring-fs-green"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Patient</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Practitioners</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Plans</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wide">Total discount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-gray-400">
                    No patients match the current filters.
                  </td>
                </tr>
              ) : filtered.map(patient => (
                <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(patient.id)}
                      onChange={() => toggleSelect(patient.id)}
                      className="rounded border-gray-300 text-fs-green focus:ring-fs-green"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={patient.initials} />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {patient.name}{' '}
                          {patient.status === 'invited' && (
                            <span className="ml-1 text-[10px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-full">Invited</span>
                          )}
                          {patient.pregnant && (
                            <span className="ml-1 text-[10px] font-medium text-pink-700 bg-pink-50 border border-pink-200 px-1.5 py-0.5 rounded-full">Pregnant</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          {patient.email}
                          <button className="text-gray-400 hover:text-gray-600">
                            <CopyIcon />
                          </button>
                        </div>
                        {patient.plan && patient.plan !== 'General Wellness' && (
                          <div className="text-xs text-fs-green mt-0.5">{patient.plan}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center text-sm text-gray-700">{patient.practitioners}</td>
                  <td className="px-4 py-4 text-center text-sm text-gray-700">{patient.plans}</td>
                  <td className="px-4 py-4 text-right text-sm font-semibold text-gray-900">
                    {patient.discount}% total discount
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

      {/* Create Patient Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create patient">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30" placeholder="Jane" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30" placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
            <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30" placeholder="jane.doe@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of birth</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
            <input type="number" min="0" max="100" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30" placeholder="10" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowCreate(false)} className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={() => setShowCreate(false)} className="flex-1 bg-fs-navy text-white text-sm font-medium py-2 rounded-lg hover:bg-fs-navy-dark">
              Create patient
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
