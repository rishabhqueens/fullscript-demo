import { useState } from 'react'
import { careGraphDatasets, careGraphProducts, adherencePatients, configuredAlerts } from '../data/caremode'

const TAG_COLORS = {
  sleep: '#6366F1',
  stress: '#F59E0B',
  inflammation: '#EF4444',
  gut: '#10B981',
  energy: '#3B82F6',
}

const TAG_LABELS = {
  sleep: 'Sleep',
  stress: 'Stress',
  inflammation: 'Inflammation',
  gut: 'Gut',
  energy: 'Energy',
}

const TAG_INSIGHTS = {
  sleep: 'High reorder rate among sleep support patients',
  stress: 'Strong outcome trend in high-stress cohort',
  inflammation: 'Consistent adherence in inflammation protocols',
  gut: 'Growing adoption in digestive care plans',
  energy: 'Top performer in energy & vitality cohort',
}

const INSIGHTS_MAP = {
  'All patients::Ordered Product': 'Magnesium Bis-Glycinate 200 and Vitamin D3/K2 lead on ordering across your full patient base.',
  'All patients::Refilled Product': 'ProOmega 2000 and Vitamin D3/K2 show the strongest refill consistency across your entire cohort.',
  'All patients::Stayed on Plan': 'Vitamin D3/K2 and ProOmega 2000 have the highest plan retention rates across all patients.',
  'Sleep support patients::Ordered Product': 'Magnesium Bis-Glycinate 200 dominates ordering in your sleep cohort, followed by Melatonin 0.5mg CR.',
  'Sleep support patients::Refilled Product': 'Melatonin 0.5mg CR and KSM-66 Ashwagandha show strong refill rates in the sleep cohort.',
  'Sleep support patients::Stayed on Plan': 'Magnesium Bis-Glycinate 200 and KSM-66 Ashwagandha have the best plan retention in the sleep group.',
  'High stress patients::Ordered Product': 'KSM-66 Ashwagandha and Magnesium Bis-Glycinate 200 are the most ordered products among high-stress patients.',
  'High stress patients::Refilled Product': 'KSM-66 Ashwagandha shows the highest refill rate in this cohort — patients re-engage consistently with stress protocols.',
  'High stress patients::Stayed on Plan': 'B-Complex Plus and KSM-66 Ashwagandha drive the highest plan retention in the high-stress cohort.',
  'Digestive care patients::Ordered Product': 'Ther-Biotic Complete leads with 88% adoption in your digestive care group — the highest single-product rate across all cohorts.',
  'Digestive care patients::Refilled Product': 'Ther-Biotic Complete and ProOmega 2000 show strong refill consistency in the digestive care group.',
  'Digestive care patients::Stayed on Plan': 'Ther-Biotic Complete drives the highest plan retention among digestive care patients.',
  'Pregnant patients::Ordered Product': 'Magnesium Bis-Glycinate 200 and Vitamin D3/K2 lead adoption in the pregnant patient group, reflecting prenatal protocol alignment.',
  'Pregnant patients::Refilled Product': 'Iron Bisglycinate 25mg refill rates are climbing in the pregnant cohort, indicating growing adherence to prenatal plans.',
  'Pregnant patients::Stayed on Plan': 'ProOmega 2000 shows the highest plan retention ratio among pregnant patients.',
}
const INSIGHTS_FALLBACK = 'Adjust the patient group or metric selectors to see effectiveness patterns and adoption insights for your cohort.'

const X_METRICS = ['Ordered Product', 'Refilled Product', 'Stayed on Plan']
const Y_METRICS = ['Symptom Improvement', 'Adherence', 'Plan Completion', 'Reported Improvement']

function getXValue(product, xMetric) {
  if (xMetric === 'Refilled Product') return Math.max(0, product.adoption - 7)
  if (xMetric === 'Stayed on Plan') return product.popularity
  return product.adoption
}

function getYValue(product, yMetric) {
  if (yMetric === 'Adherence') return Math.max(0, product.outcome - 8)
  if (yMetric === 'Plan Completion') return Math.max(0, product.outcome - 3)
  if (yMetric === 'Reported Improvement') return Math.min(100, product.outcome + 5)
  return product.outcome
}

const CHART_W = 500
const CHART_H = 350
const PAD_LEFT = 50
const PAD_BOTTOM = 45
const PAD_TOP = 20
const PAD_RIGHT = 20
const PLOT_W = CHART_W - PAD_LEFT - PAD_RIGHT
const PLOT_H = CHART_H - PAD_TOP - PAD_BOTTOM

function toX(adoption) {
  return PAD_LEFT + (adoption / 100) * PLOT_W
}
function toY(outcome) {
  return PAD_TOP + PLOT_H - (outcome / 100) * PLOT_H
}

function CareGraph() {
  const [datasets, setDatasets] = useState(careGraphDatasets)
  const [patientGroup, setPatientGroup] = useState('All patients')
  const [xMetric, setXMetric] = useState('Ordered Product')
  const [yMetric, setYMetric] = useState('Symptom Improvement')
  const [activeTags, setActiveTags] = useState(new Set(Object.keys(TAG_COLORS)))
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [newGroupName, setNewGroupName] = useState('')
  const [newGroupTags, setNewGroupTags] = useState(new Set())

  const dataset = datasets[patientGroup] || []
  const filtered = dataset.filter(p => activeTags.has(p.tag))

  const toggleTag = (tag) => {
    setActiveTags(prev => {
      const next = new Set(prev)
      if (next.has(tag)) {
        next.delete(tag)
      } else {
        next.add(tag)
      }
      return next
    })
  }

  const insightKey = `${patientGroup}::${xMetric}`
  const insight = INSIGHTS_MAP[insightKey] || INSIGHTS_FALLBACK
  const ticks = [0, 20, 40, 60, 80, 100]

  return (
    <div className="space-y-4">
      {/* Explanatory header */}
      <div>
        <p className="text-sm text-gray-700 font-medium">Care Graph surfaces product effectiveness patterns across your patient cohorts.</p>
        <p className="text-sm text-gray-500 mt-0.5">Compare practitioner adoption, patient follow-through, and observed outcomes.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-gray-600">Patient group</label>
          <select
            value={patientGroup}
            onChange={e => {
              if (e.target.value === '__create__') {
                setShowCreateGroup(true)
              } else {
                setPatientGroup(e.target.value)
                setShowCreateGroup(false)
              }
            }}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30"
          >
            {Object.keys(datasets).map(g => (
              <option key={g}>{g}</option>
            ))}
            <option value="__create__">Create group...</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-gray-600">Patient Adoption</label>
          <select
            value={xMetric}
            onChange={e => setXMetric(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30"
          >
            {X_METRICS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-gray-600">Observed Outcomes</label>
          <select
            value={yMetric}
            onChange={e => setYMetric(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30"
          >
            {Y_METRICS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-gray-600">Filter:</span>
          {Object.entries(TAG_LABELS).map(([tag, label]) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                activeTags.has(tag)
                  ? 'text-white border-transparent'
                  : 'bg-white text-gray-500 border-gray-200'
              }`}
              style={activeTags.has(tag) ? { backgroundColor: TAG_COLORS[tag], borderColor: TAG_COLORS[tag] } : {}}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Create group inline form */}
      {showCreateGroup && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
          <p className="text-sm font-semibold text-gray-800 mb-3">New patient group</p>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Group name</label>
              <input
                type="text"
                value={newGroupName}
                onChange={e => setNewGroupName(e.target.value)}
                placeholder="e.g. Energy focus patients"
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-2">Tags (filter products by category)</label>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(TAG_LABELS).map(([tag, label]) => (
                  <button
                    key={tag}
                    onClick={() => setNewGroupTags(prev => {
                      const next = new Set(prev)
                      if (next.has(tag)) next.delete(tag)
                      else next.add(tag)
                      return next
                    })}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                      newGroupTags.has(tag)
                        ? 'text-white border-transparent'
                        : 'bg-white text-gray-500 border-gray-200'
                    }`}
                    style={newGroupTags.has(tag) ? { backgroundColor: TAG_COLORS[tag], borderColor: TAG_COLORS[tag] } : {}}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setShowCreateGroup(false); setNewGroupName(''); setNewGroupTags(new Set()) }}
                className="border border-gray-300 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newGroupName.trim()) return
                  const tagsToUse = newGroupTags.size > 0 ? newGroupTags : new Set(Object.keys(TAG_COLORS))
                  const newDataset = careGraphProducts
                    .filter(p => tagsToUse.has(p.tag))
                    .map(p => ({
                      ...p,
                      adoption: Math.min(100, Math.max(0, Math.round(p.adoption + (Math.random() * 10 - 5)))),
                      outcome: Math.min(100, Math.max(0, Math.round(p.outcome + (Math.random() * 10 - 5)))),
                    }))
                  const name = newGroupName.trim()
                  setDatasets(prev => ({ ...prev, [name]: newDataset }))
                  setPatientGroup(name)
                  setShowCreateGroup(false)
                  setNewGroupName('')
                  setNewGroupTags(new Set())
                }}
                disabled={!newGroupName.trim()}
                className="bg-fs-green hover:bg-fs-green-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insight card */}
      <div className="bg-fs-green-bg rounded-lg px-4 py-3">
        <p className="text-xs text-gray-700 leading-relaxed">
          <span className="font-semibold text-fs-navy">Insight: </span>
          {insight}
        </p>
      </div>

      {/* Chart + Detail Panel */}
      <div className="flex gap-4 items-start">
        {/* SVG Chart */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex-shrink-0">
          <svg width={CHART_W} height={CHART_H}>
            {/* Grid lines */}
            {ticks.map(t => (
              <g key={t}>
                <line
                  x1={PAD_LEFT} y1={toY(t)}
                  x2={CHART_W - PAD_RIGHT} y2={toY(t)}
                  stroke="#F3F4F6" strokeWidth={1}
                />
                <line
                  x1={toX(t)} y1={PAD_TOP}
                  x2={toX(t)} y2={CHART_H - PAD_BOTTOM}
                  stroke="#F3F4F6" strokeWidth={1}
                />
              </g>
            ))}

            {/* Axes */}
            <line x1={PAD_LEFT} y1={PAD_TOP} x2={PAD_LEFT} y2={CHART_H - PAD_BOTTOM} stroke="#D1D5DB" strokeWidth={1.5} />
            <line x1={PAD_LEFT} y1={CHART_H - PAD_BOTTOM} x2={CHART_W - PAD_RIGHT} y2={CHART_H - PAD_BOTTOM} stroke="#D1D5DB" strokeWidth={1.5} />

            {/* X-axis ticks and labels */}
            {ticks.map(t => (
              <g key={`xt-${t}`}>
                <line x1={toX(t)} y1={CHART_H - PAD_BOTTOM} x2={toX(t)} y2={CHART_H - PAD_BOTTOM + 5} stroke="#9CA3AF" strokeWidth={1} />
                <text x={toX(t)} y={CHART_H - PAD_BOTTOM + 16} textAnchor="middle" fill="#6B7280" fontSize={11}>{t}</text>
              </g>
            ))}

            {/* Y-axis ticks and labels */}
            {ticks.map(t => (
              <g key={`yt-${t}`}>
                <line x1={PAD_LEFT - 5} y1={toY(t)} x2={PAD_LEFT} y2={toY(t)} stroke="#9CA3AF" strokeWidth={1} />
                <text x={PAD_LEFT - 9} y={toY(t) + 4} textAnchor="end" fill="#6B7280" fontSize={11}>{t}</text>
              </g>
            ))}

            {/* Axis labels */}
            <text x={PAD_LEFT + PLOT_W / 2} y={CHART_H - 5} textAnchor="middle" fill="#374151" fontSize={12} fontWeight="500">
              Patient Adoption (%)
            </text>
            <text
              x={14}
              y={PAD_TOP + PLOT_H / 2}
              textAnchor="middle"
              fill="#374151"
              fontSize={12}
              fontWeight="500"
              transform={`rotate(-90, 14, ${PAD_TOP + PLOT_H / 2})`}
            >
              Observed Outcomes (%)
            </text>

            {/* Bubbles */}
            {filtered.map(product => {
              const r = product.popularity / 10 + 8
              const cx = toX(getXValue(product, xMetric))
              const cy = toY(getYValue(product, yMetric))
              const isSelected = selectedProduct?.id === product.id
              return (
                <g key={product.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedProduct(isSelected ? null : product)}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={TAG_COLORS[product.tag]}
                    opacity={isSelected ? 1 : 0.75}
                    stroke={isSelected ? '#1C3F5E' : 'white'}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  {r > 12 && (
                    <text x={cx} y={cy + 4} textAnchor="middle" fill="white" fontSize={9} fontWeight="600" style={{ pointerEvents: 'none' }}>
                      {product.short}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-2 px-1">
            {Object.entries(TAG_LABELS).map(([tag, label]) => (
              <div key={tag} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: TAG_COLORS[tag] }} />
                <span className="text-xs text-gray-600">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        {selectedProduct ? (
          <div className="bg-white border border-gray-200 rounded-xl p-5 w-64 flex-shrink-0">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">{selectedProduct.name}</h3>
              <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
            </div>
            <div
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium text-white mb-4"
              style={{ backgroundColor: TAG_COLORS[selectedProduct.tag] }}
            >
              {TAG_LABELS[selectedProduct.tag]}
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Adoption rate</span>
                <span className="font-semibold text-gray-900">{selectedProduct.adoption}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="h-1.5 rounded-full" style={{ width: `${selectedProduct.adoption}%`, backgroundColor: TAG_COLORS[selectedProduct.tag] }} />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Refill rate</span>
                <span className="font-semibold text-gray-900">{selectedProduct.adoption - 5}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Outcome score</span>
                <span className="font-semibold text-gray-900">{selectedProduct.outcome}/100</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="h-1.5 rounded-full bg-fs-green" style={{ width: `${selectedProduct.outcome}%` }} />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Platform popularity</span>
                <span className="font-semibold text-gray-900">{selectedProduct.popularity}/100</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-fs-green-bg rounded-lg">
              <p className="text-xs text-gray-600 leading-relaxed">
                <span className="font-semibold text-fs-navy">Insight: </span>
                {TAG_INSIGHTS[selectedProduct.tag]}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-5 w-64 flex-shrink-0 flex items-center justify-center">
            <p className="text-xs text-gray-400 text-center">Click a bubble to see product details and insights</p>
          </div>
        )}
      </div>
    </div>
  )
}

function AdherenceScore() {
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [showCalc, setShowCalc] = useState(false)

  const highAdherence = adherencePatients.filter(p => p.score >= 80)
  const moderate = adherencePatients.filter(p => p.score >= 50 && p.score < 80)
  const atRisk = adherencePatients.filter(p => p.score < 50)
  const maxCount = Math.max(highAdherence.length, moderate.length, atRisk.length)

  const getMissedActions = (patient) => {
    const missed = []
    if (!patient.openedPlan) missed.push('Has not opened the plan')
    if (!patient.ordered) missed.push('Has not placed an order')
    if (!patient.refilled) missed.push('Has not refilled products')
    if (patient.checkIns === 0) missed.push('No check-ins completed')
    return missed
  }

  return (
    <div className="space-y-6">
      {/* Description */}
      <div>
        <p className="text-sm text-gray-700 font-medium">Adherence Score tracks how consistently patients follow their prescribed plans.</p>
        <p className="text-sm text-gray-500 mt-0.5">It is calculated from a weighted combination of ordering, refilling, plan engagement, and check-in activity.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Average Adherence', value: '74%', color: 'text-fs-green' },
          { label: 'High-Risk Patients', value: '12', color: 'text-red-500' },
          { label: 'Most Adherent Plan', value: 'Sleep Reset', color: 'text-fs-navy' },
          { label: 'Lowest Adherence Plan', value: 'Gut Repair Basics', color: 'text-amber-600' },
        ].map(card => (
          <div key={card.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">{card.label}</p>
            <p className={`text-lg font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Distribution */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Adherence Distribution</h3>
        <div className="space-y-3">
          {[
            { label: 'Highly Adherent (80–100%)', count: highAdherence.length, color: 'bg-fs-green', textColor: 'text-green-700', bgLight: 'bg-green-50' },
            { label: 'Moderate (50–79%)', count: moderate.length, color: 'bg-amber-400', textColor: 'text-amber-700', bgLight: 'bg-amber-50' },
            { label: 'At-Risk (below 50%)', count: atRisk.length, color: 'bg-red-400', textColor: 'text-red-700', bgLight: 'bg-red-50' },
          ].map(band => (
            <div key={band.label} className="flex items-center gap-3">
              <span className="text-xs text-gray-600 w-52 shrink-0">{band.label}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-4 relative overflow-hidden">
                <div
                  className={`h-4 rounded-full ${band.color} transition-all`}
                  style={{ width: `${(band.count / adherencePatients.length) * 100}%` }}
                />
              </div>
              <span className={`text-xs font-semibold w-16 text-right ${band.textColor}`}>{band.count} patients</span>
            </div>
          ))}
        </div>
      </div>

      {/* How adherence is calculated */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowCalc(!showCalc)}
          className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-fs-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-gray-800">How adherence is calculated</span>
          </div>
          <svg className={`w-4 h-4 text-gray-400 transition-transform ${showCalc ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {showCalc && (
          <div className="px-5 pb-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-3 mt-3">Adherence score is a weighted composite of patient actions:</p>
            <div className="space-y-2">
              {[
                { label: 'Ordered prescribed products', weight: 30, color: 'bg-fs-green' },
                { label: 'Refilled products', weight: 25, color: 'bg-blue-400' },
                { label: 'Opened plan', weight: 15, color: 'bg-purple-400' },
                { label: 'Completed check-ins', weight: 15, color: 'bg-amber-400' },
                { label: 'Reported symptom updates', weight: 15, color: 'bg-pink-400' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-xs text-gray-600 w-48 shrink-0">{item.label}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.weight * 3}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 w-8 text-right">{item.weight}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Patient table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Patient</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Active Plan</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Score</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Opened</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Ordered</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Refilled</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Check-ins</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wide">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {adherencePatients.map(patient => (
              <tr
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-fs-green-light text-fs-navy flex items-center justify-center text-xs font-semibold shrink-0">
                      {patient.initials}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{patient.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{patient.plan}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    patient.score >= 80 ? 'bg-green-100 text-green-700' :
                    patient.score >= 50 ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {patient.score}%
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-sm">
                  {patient.openedPlan ? <span className="text-green-600 font-medium">✓</span> : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-center text-sm">
                  {patient.ordered ? <span className="text-green-600 font-medium">✓</span> : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-center text-sm">
                  {patient.refilled ? <span className="text-green-600 font-medium">✓</span> : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-center text-sm text-gray-700">{patient.checkIns}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    patient.risk === 'low' ? 'bg-green-50 text-green-700' :
                    patient.risk === 'medium' ? 'bg-amber-50 text-amber-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      patient.risk === 'low' ? 'bg-green-500' :
                      patient.risk === 'medium' ? 'bg-amber-500' :
                      'bg-red-500'
                    }`} />
                    {patient.risk.charAt(0).toUpperCase() + patient.risk.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Patient drawer */}
      {selectedPatient && (
        <div className="fixed inset-0 z-40 flex">
          <div className="flex-1" onClick={() => setSelectedPatient(null)} />
          <div className="w-80 bg-white shadow-2xl border-l border-gray-200 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h2 className="text-base font-semibold text-gray-900">Patient Detail</h2>
              <button onClick={() => setSelectedPatient(null)} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
            </div>
            <div className="flex-1 px-5 py-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-fs-green-light text-fs-navy flex items-center justify-center text-sm font-bold">
                  {selectedPatient.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{selectedPatient.name}</p>
                  <p className="text-xs text-gray-500">{selectedPatient.plan}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Adherence Score</span>
                  <span className={`font-semibold ${
                    selectedPatient.score >= 80 ? 'text-green-600' :
                    selectedPatient.score >= 50 ? 'text-amber-600' : 'text-red-600'
                  }`}>{selectedPatient.score}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      selectedPatient.score >= 80 ? 'bg-fs-green' :
                      selectedPatient.score >= 50 ? 'bg-amber-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${selectedPatient.score}%` }}
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Active Plan</p>
                <p className="text-sm text-gray-800 bg-gray-50 rounded-lg px-3 py-2">{selectedPatient.plan}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Missed Actions</p>
                {getMissedActions(selectedPatient).length > 0 ? (
                  <ul className="space-y-1.5">
                    {getMissedActions(selectedPatient).map((action, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                        {action}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-green-600">All actions completed</p>
                )}
              </div>

              {selectedPatient.risk === 'high' && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                  <p className="text-xs text-red-700">
                    <span className="font-semibold">At-risk note:</span> Has not reordered in 21 days. Consider reaching out to re-engage this patient.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const ALERT_STEPS = ['Scope', 'Trigger', 'Condition', 'Action', 'Name']

function SetAlerts() {
  const [alerts, setAlerts] = useState(configuredAlerts)
  const [showCreate, setShowCreate] = useState(false)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    scope: 'Patient-level',
    trigger: 'Plan not opened',
    condition: '',
    action: 'Notify practitioner',
    name: '',
  })

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const toggleAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a))
  }

  const saveAlert = () => {
    const newAlert = {
      id: alerts.length + 1,
      name: form.name || 'New Alert',
      condition: form.condition || 'Custom condition',
      action: form.action,
      scope: form.scope,
      trigger: form.trigger,
      active: true,
    }
    setAlerts(prev => [...prev, newAlert])
    setShowCreate(false)
    setStep(0)
    setForm({ scope: 'Patient-level', trigger: 'Plan not opened', condition: '', action: 'Notify practitioner', name: '' })
  }

  const SCOPE_COLORS = {
    'Patient-level': 'bg-blue-50 text-blue-700',
    'Plan-level': 'bg-purple-50 text-purple-700',
    'Community-level': 'bg-teal-50 text-teal-700',
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">Set alerts to monitor patient engagement, refill risk, and reported changes during care plans.</p>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-fs-green hover:bg-fs-green-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + Create Alert
        </button>
      </div>

      <div className="space-y-3">
        {alerts.map(alert => (
          <div key={alert.id} className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="text-sm font-semibold text-gray-900">{alert.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SCOPE_COLORS[alert.scope] || 'bg-gray-100 text-gray-600'}`}>
                    {alert.scope}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                    {alert.trigger}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1">{alert.condition}</p>
                <p className="text-xs text-gray-600">
                  <span className="font-medium">Action:</span> {alert.action}
                </p>
              </div>
              {/* Toggle */}
              <button
                onClick={() => toggleAlert(alert.id)}
                className={`relative w-10 h-5.5 rounded-full transition-colors flex-shrink-0 mt-0.5 ${alert.active ? 'bg-fs-green' : 'bg-gray-200'}`}
                style={{ height: '22px', width: '40px' }}
              >
                <span
                  className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${alert.active ? 'translate-x-5' : 'translate-x-0.5'}`}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Alert Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowCreate(false)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 z-10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-base font-semibold text-gray-900">Create Alert</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
            </div>

            {/* Step indicator */}
            <div className="px-6 pt-4">
              <div className="flex items-center gap-1 mb-5">
                {ALERT_STEPS.map((s, i) => (
                  <div key={s} className="flex items-center gap-1 flex-1">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                      i < step ? 'bg-fs-green text-white' :
                      i === step ? 'bg-fs-navy text-white' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {i < step ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs hidden sm:block ${i === step ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>{s}</span>
                    {i < ALERT_STEPS.length - 1 && <div className="flex-1 h-px bg-gray-200 mx-1" />}
                  </div>
                ))}
              </div>

              <div className="min-h-[140px]">
                {step === 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 mb-3">Alert scope</p>
                    {['Patient-level', 'Plan-level', 'Community-level'].map(scope => (
                      <label key={scope} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                        <input
                          type="radio"
                          name="scope"
                          value={scope}
                          checked={form.scope === scope}
                          onChange={() => updateForm('scope', scope)}
                          className="text-fs-green focus:ring-fs-green"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-800">{scope}</p>
                          <p className="text-xs text-gray-500">
                            {scope === 'Patient-level' ? 'Monitors individual patient behavior' :
                             scope === 'Plan-level' ? 'Triggers based on plan-wide metrics' :
                             'Monitors patterns across your full patient community'}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Trigger type</p>
                    <select
                      value={form.trigger}
                      onChange={e => updateForm('trigger', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30"
                    >
                      {['Plan not opened', 'Order not placed', 'Refill missed', 'Symptom update worsened', 'Sleep score changed', 'Mood score changed', 'Stress score changed'].map(t => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Condition</p>
                    <input
                      type="text"
                      value={form.condition}
                      onChange={e => updateForm('condition', e.target.value)}
                      placeholder="e.g. More than 5 patients, Score drops below threshold"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30"
                    />
                    <p className="text-xs text-gray-400 mt-2">Describe when this alert should fire.</p>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700 mb-3">Action when triggered</p>
                    {['Notify practitioner', 'Flag in dashboard', 'Mark as attention needed'].map(action => (
                      <label key={action} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                        <input
                          type="radio"
                          name="action"
                          value={action}
                          checked={form.action === action}
                          onChange={() => updateForm('action', action)}
                          className="text-fs-green focus:ring-fs-green"
                        />
                        <span className="text-sm text-gray-800">{action}</span>
                      </label>
                    ))}
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Alert name</p>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => updateForm('name', e.target.value)}
                      placeholder="Give this alert a descriptive name"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
              <button
                onClick={() => step > 0 ? setStep(s => s - 1) : setShowCreate(false)}
                className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2 rounded-lg hover:bg-gray-50"
              >
                {step === 0 ? 'Cancel' : 'Back'}
              </button>
              {step < ALERT_STEPS.length - 1 ? (
                <button
                  onClick={() => setStep(s => s + 1)}
                  className="flex-1 bg-fs-navy text-white text-sm font-medium py-2 rounded-lg hover:bg-fs-navy-dark"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={saveAlert}
                  className="flex-1 bg-fs-green text-white text-sm font-medium py-2 rounded-lg hover:bg-fs-green-hover"
                >
                  Save Alert
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CareMode() {
  const [activeTab, setActiveTab] = useState('Care Graph')
  const TABS = ['Care Graph', 'Adherence Score', 'Set Alerts']

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex-1 px-8 py-6">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">CareMode</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor treatment effectiveness, patient adherence, and plan risk signals.</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Active Patients', value: '47', icon: '👥', color: 'text-fs-navy' },
            { label: 'Avg Adherence', value: '74%', icon: '📈', color: 'text-fs-green' },
            { label: 'Alerts Active', value: '4', icon: '🔔', color: 'text-amber-600' },
          ].map(card => (
            <div key={card.label} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">{card.label}</span>
                <span className="text-base">{card.icon}</span>
              </div>
              <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-0 border-b border-gray-200 mb-6">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-fs-navy text-fs-navy'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'Care Graph' && <CareGraph />}
        {activeTab === 'Adherence Score' && <AdherenceScore />}
        {activeTab === 'Set Alerts' && <SetAlerts />}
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
