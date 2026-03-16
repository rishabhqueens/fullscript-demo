import { useState } from 'react'
import { products } from '../data/products'
import { patients } from '../data/patients'
import { SearchIcon, XIcon, UserGroupIcon, BuildingIcon, TemplateIcon, PlusIcon, ChevronDownIcon } from '../components/Icons'

const CATEGORIES = ['Supplements', 'Vitamins & minerals', 'Health conditions', 'Sports nutrition', 'Personal care', 'Brands']

const QUESTION_TEMPLATES = [
  {
    id: 1,
    label: 'Sleep quality',
    question: 'How is your sleep currently?',
    answers: ['Poor', 'Normal', 'Improved'],
    bundles: {
      Poor: ['Magnesium Bis-Glycinate 200 Gentle', 'Basic Prenatal'],
      Normal: ['Magnesium Bis-Glycinate 200 Gentle'],
      Improved: ['Vitamin D3 + K2'],
    },
  },
  {
    id: 2,
    label: 'Stress level',
    question: 'What is your stress level?',
    answers: ['Low', 'Moderate', 'High'],
    bundles: {
      Low: ['Vitamin D3 + K2'],
      Moderate: ['Omega-3 Fish Oil', 'Vitamin D3 + K2'],
      High: ['Omega-3 Fish Oil', 'Magnesium Bis-Glycinate 200 Gentle', 'GI Microb-X™'],
    },
  },
  {
    id: 3,
    label: 'Pain level',
    question: 'How would you rate your pain level?',
    answers: ['Mild', 'Moderate', 'Severe'],
    bundles: {
      Mild: ['Curcumin Phytosome'],
      Moderate: ['Curcumin Phytosome', 'Omega-3 Fish Oil'],
      Severe: ['Curcumin Phytosome', 'Omega-3 Fish Oil', 'GI Microb-X™'],
    },
  },
]

const ALL_PRODUCT_NAMES = products.map(p => p.name).filter((n, i, arr) => arr.indexOf(n) === i)

function ProductCard({ product, onAdd, added }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-36 flex items-center justify-center p-4" style={{ backgroundColor: product.bgColor }}>
        <div className="flex flex-col items-center justify-end h-full w-full">
          <div className="relative">
            <div className="w-14 h-20 rounded-lg border-2 border-white/60 shadow-sm flex items-center justify-center" style={{ backgroundColor: product.bgColor }}>
              <div className="w-10 h-16 rounded-md bg-white/80 flex flex-col items-center justify-center p-1">
                <div className="w-6 h-6 rounded-full bg-gray-300/60 mb-1" />
                <div className="w-full space-y-0.5">
                  <div className="h-1 bg-gray-400/40 rounded" />
                  <div className="h-1 bg-gray-400/30 rounded w-3/4 mx-auto" />
                  <div className="h-1 bg-gray-400/20 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-0.5">{product.name}</h3>
          <p className="text-xs text-gray-500 truncate">{product.brand}</p>
          <button className="flex items-center gap-1 text-xs text-gray-500 mt-1.5 hover:text-gray-700">
            {product.size} <ChevronDownIcon className="w-3 h-3" />
          </button>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-sm line-through text-gray-400">{product.price}</span>
          <span className="text-sm font-semibold text-gray-900">{product.discountedPrice}</span>
        </div>

        <button
          onClick={() => onAdd(product.id)}
          className={`w-full text-sm font-medium py-2 rounded-lg border transition-colors ${
            added
              ? 'bg-green-50 border-green-300 text-green-700'
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {added ? '✓ Added to plan' : 'Add to plan'}
        </button>

        <label className="flex items-center gap-2 mt-2 cursor-pointer">
          <input type="checkbox" className="rounded border-gray-300 text-fs-green focus:ring-fs-green" />
          <span className="text-xs text-gray-500">Compare</span>
        </label>
      </div>
    </div>
  )
}

function ConditionalPrescriptionLogic({ planItems }) {
  const [showConfig, setShowConfig] = useState(false)
  const [isCustom, setIsCustom] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(QUESTION_TEMPLATES[0])
  const [customQuestion, setCustomQuestion] = useState(QUESTION_TEMPLATES[0].question)
  const [bundles, setBundles] = useState(QUESTION_TEMPLATES[0].bundles)
  const [previewAnswer, setPreviewAnswer] = useState(null)
  const [customQuestionText, setCustomQuestionText] = useState('')
  const [customAnswers, setCustomAnswers] = useState([
    { id: 1, label: 'Answer 1', bundle: [] },
    { id: 2, label: 'Answer 2', bundle: [] },
  ])

  const handleTemplateChange = (template) => {
    setIsCustom(false)
    setSelectedTemplate(template)
    setCustomQuestion(template.question)
    setBundles(template.bundles)
    setPreviewAnswer(null)
  }

  const handleSelectCustom = () => {
    setIsCustom(true)
    setCustomQuestionText('')
    setCustomAnswers([
      { id: 1, label: 'Answer 1', bundle: [] },
      { id: 2, label: 'Answer 2', bundle: [] },
    ])
    setPreviewAnswer(null)
  }

  const handleBundleChange = (answer, value) => {
    setBundles(prev => {
      const current = prev[answer] || []
      if (current.includes(value)) {
        return { ...prev, [answer]: current.filter(v => v !== value) }
      } else {
        return { ...prev, [answer]: [...current, value] }
      }
    })
  }

  const handleCustomBundleChange = (answerId, productName) => {
    setCustomAnswers(prev => prev.map(a => {
      if (a.id !== answerId) return a
      return {
        ...a,
        bundle: a.bundle.includes(productName)
          ? a.bundle.filter(n => n !== productName)
          : [...a.bundle, productName],
      }
    }))
  }

  const addCustomAnswer = () => {
    if (customAnswers.length >= 5) return
    const newId = customAnswers.length + 1
    setCustomAnswers(prev => [...prev, { id: newId, label: `Answer ${newId}`, bundle: [] }])
  }

  const activeQuestion = isCustom ? customQuestionText : customQuestion
  const activeAnswers = isCustom
    ? customAnswers.map(a => a.label || `Answer ${a.id}`)
    : selectedTemplate.answers
  const getBundleForAnswer = (answer) => {
    if (isCustom) {
      const found = customAnswers.find(a => (a.label || `Answer ${a.id}`) === answer)
      return found ? found.bundle : []
    }
    return bundles[answer] || []
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Conditional Prescription Logic</h2>
          <p className="text-xs text-gray-500 mt-0.5">Add branching logic based on patient responses before their plan starts.</p>
        </div>
        {!showConfig && (
          <button
            onClick={() => setShowConfig(true)}
            className="flex items-center gap-1.5 bg-fs-green hover:bg-fs-green-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Add Conditional Logic
          </button>
        )}
      </div>

      {showConfig && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-900">Configure Conditional Logic</h3>
            <button onClick={() => setShowConfig(false)} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
          </div>

          {/* Template picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preset template</label>
            <div className="flex gap-2 flex-wrap">
              {QUESTION_TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => handleTemplateChange(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    !isCustom && selectedTemplate.id === t.id
                      ? 'bg-fs-navy text-white border-fs-navy'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
              <button
                onClick={handleSelectCustom}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  isCustom
                    ? 'bg-fs-navy text-white border-fs-navy'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                Custom
              </button>
            </div>
          </div>

          {/* Question */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Question to ask patient</label>
            {isCustom ? (
              <input
                type="text"
                value={customQuestionText}
                onChange={e => setCustomQuestionText(e.target.value)}
                placeholder="e.g. How are you feeling this week?"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30"
              />
            ) : (
              <div className="flex gap-2">
                <select
                  value={customQuestion}
                  onChange={e => {
                    setCustomQuestion(e.target.value)
                    const match = QUESTION_TEMPLATES.find(t => t.question === e.target.value)
                    if (match) handleTemplateChange(match)
                  }}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30"
                >
                  {QUESTION_TEMPLATES.map(t => (
                    <option key={t.id} value={t.question}>{t.question}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Answer → Bundle mapping */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Answer options and product bundles</label>
            <div className="space-y-3">
              {isCustom ? (
                <>
                  {customAnswers.map((answer, idx) => (
                    <div key={answer.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="w-32 shrink-0">
                        <input
                          type="text"
                          value={answer.label}
                          onChange={e => setCustomAnswers(prev => prev.map(a => a.id === answer.id ? { ...a, label: e.target.value } : a))}
                          placeholder={`Answer ${idx + 1}`}
                          className="w-full border border-gray-200 bg-white rounded-lg px-2 py-1 text-xs font-semibold text-gray-700 focus:outline-none focus:ring-1 focus:ring-fs-green/30"
                        />
                      </div>
                      <div className="text-gray-300 text-sm mt-1">→</div>
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_PRODUCT_NAMES.map(name => (
                            <button
                              key={name}
                              onClick={() => handleCustomBundleChange(answer.id, name)}
                              className={`px-2 py-0.5 rounded-full text-xs border transition-colors ${
                                answer.bundle.includes(name)
                                  ? 'bg-fs-green text-white border-fs-green'
                                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              {name}
                            </button>
                          ))}
                        </div>
                        {answer.bundle.length === 0 && (
                          <span className="text-xs text-gray-400 italic">None selected</span>
                        )}
                      </div>
                    </div>
                  ))}
                  {customAnswers.length < 5 && (
                    <button
                      onClick={addCustomAnswer}
                      className="flex items-center gap-1.5 text-xs font-medium text-fs-green hover:text-fs-green-hover border border-dashed border-fs-green/40 px-3 py-1.5 rounded-lg hover:bg-fs-green-light transition-colors"
                    >
                      <PlusIcon className="w-3.5 h-3.5" />
                      Add answer
                    </button>
                  )}
                </>
              ) : (
                selectedTemplate.answers.map(answer => (
                  <div key={answer} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="w-20 shrink-0">
                      <span className="inline-block px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-700">{answer}</span>
                    </div>
                    <div className="text-gray-300 text-sm mt-1">→</div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-1.5">
                        {ALL_PRODUCT_NAMES.map(name => (
                          <button
                            key={name}
                            onClick={() => handleBundleChange(answer, name)}
                            className={`px-2 py-0.5 rounded-full text-xs border transition-colors ${
                              (bundles[answer] || []).includes(name)
                                ? 'bg-fs-green text-white border-fs-green'
                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {name}
                          </button>
                        ))}
                      </div>
                      {(bundles[answer] || []).length === 0 && (
                        <span className="text-xs text-gray-400 italic">None selected</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Visual flow block */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Visual Flow</label>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                {/* Question node */}
                <div className="bg-fs-navy text-white rounded-lg px-3 py-2 text-xs font-medium max-w-[160px] text-center shrink-0">
                  {activeQuestion || 'Your question here'}
                </div>
                {/* Arrow + branches */}
                <div className="flex flex-col gap-2 mt-0.5">
                  {activeAnswers.map((answer) => (
                    <div key={answer} className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-px bg-gray-300" />
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                        <div className="w-4 h-px bg-gray-300" />
                      </div>
                      <div className="bg-white border border-gray-200 rounded px-2 py-0.5 text-xs font-semibold text-gray-700 min-w-[50px] text-center">
                        {answer}
                      </div>
                      <div className="w-4 h-px bg-gray-300" />
                      <div className="flex flex-wrap gap-1">
                        {getBundleForAnswer(answer).length > 0 ? (
                          getBundleForAnswer(answer).map(name => (
                            <span key={name} className="bg-fs-green-light border border-fs-green/20 text-fs-navy text-xs px-2 py-0.5 rounded">
                              {name.split(' ').slice(0, 2).join(' ')}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400 italic">Maintenance support</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Patient Preview Panel */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Patient Preview</label>
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-5 max-w-sm">
              <div className="text-center mb-4">
                <div className="w-8 h-8 bg-fs-green-light rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-4 h-4 text-fs-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-500 font-medium">Quick check before your plan starts</p>
              </div>

              <p className="text-sm font-semibold text-gray-800 text-center mb-4">{activeQuestion || 'Your question will appear here'}</p>

              <div className="flex flex-wrap gap-2 justify-center mb-3">
                {activeAnswers.map(answer => (
                  <button
                    key={answer}
                    onClick={() => setPreviewAnswer(answer)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      previewAnswer === answer
                        ? 'bg-fs-navy text-white border-fs-navy'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    {answer}
                  </button>
                ))}
              </div>

              {previewAnswer && (
                <div className="mt-3 p-3 bg-fs-green-bg rounded-lg border border-fs-green/20 text-center">
                  <p className="text-xs font-semibold text-fs-navy mb-1">Selected plan path</p>
                  {getBundleForAnswer(previewAnswer).length > 0 ? (
                    <div className="flex flex-wrap gap-1 justify-center">
                      {getBundleForAnswer(previewAnswer).map(name => (
                        <span key={name} className="text-xs text-fs-navy bg-white px-2 py-0.5 rounded border border-fs-green/20">{name}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 italic">Maintenance support — no specific products assigned</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <button onClick={() => setShowConfig(false)} className="border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button
              onClick={() => setShowConfig(false)}
              className="bg-fs-green hover:bg-fs-green-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Save Logic
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function SelectPatientDrawer({ onClose, onConfirm, planCount }) {
  const [mode, setMode] = useState('specific')
  const [patientSearch, setPatientSearch] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(patientSearch.toLowerCase())
  )

  const handleSelect = (p) => {
    setSelectedPatient(p)
    setPatientSearch(p.name)
  }

  return (
    <div className="fixed inset-0 z-30 flex">
      <div className="flex-1" onClick={onClose} />

      <div className="w-[420px] bg-white shadow-2xl border-l border-gray-200 flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Select patient(s)</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded">
            <XIcon />
          </button>
        </div>

        <div className="flex-1 px-6 py-5 space-y-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Create plan for</p>

          <div className={`border rounded-xl p-4 cursor-pointer transition-all ${mode === 'specific' ? 'border-fs-navy bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setMode('specific')}
          >
            <div className="flex items-start gap-3">
              <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${mode === 'specific' ? 'border-fs-navy' : 'border-gray-300'}`}>
                {mode === 'specific' && <div className="w-2 h-2 rounded-full bg-fs-navy" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Specific patient(s)</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Select one or more patients to build a plan, and the selected patients will have access.
                </p>

                {mode === 'specific' && (
                  <div className="mt-3 flex gap-2">
                    <div className="relative flex-1">
                      <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
                      <input
                        type="text"
                        placeholder="Search for patient(s)"
                        value={patientSearch}
                        onChange={e => { setPatientSearch(e.target.value); setSelectedPatient(null) }}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-fs-green/30 focus:border-fs-green"
                      />
                      {patientSearch && !selectedPatient && (
                        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 mt-1 max-h-40 overflow-y-auto">
                          {filteredPatients.map(p => (
                            <button
                              key={p.id}
                              onClick={(e) => { e.stopPropagation(); handleSelect(p) }}
                              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                            >
                              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-medium shrink-0">
                                {p.initials}
                              </div>
                              <div>
                                <div className="text-gray-900">{p.name}</div>
                                <div className="text-xs text-gray-400">{p.email}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 border border-gray-300 text-gray-700 text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                    >
                      Create patient
                    </button>
                  </div>
                )}

                {selectedPatient && (
                  <div className="mt-2 flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-1.5">
                    <div className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-[10px] font-semibold">
                      {selectedPatient.initials}
                    </div>
                    <span className="text-sm text-gray-800 flex-1">{selectedPatient.name}</span>
                    <button onClick={() => { setSelectedPatient(null); setPatientSearch('') }} className="text-gray-400 hover:text-gray-600">
                      <XIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div
            className={`border rounded-xl p-4 cursor-pointer transition-all ${mode === 'all' ? 'border-fs-navy bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setMode('all')}
          >
            <div className="flex items-start gap-3">
              <UserGroupIcon className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-900">All my patients</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  All your current and future patients will have access, including minor patients managed by parents.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`border rounded-xl p-4 cursor-pointer transition-all ${mode === 'dispensary' ? 'border-fs-navy bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setMode('dispensary')}
          >
            <div className="flex items-start gap-3">
              <BuildingIcon className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Entire dispensary</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  All current and future patients in this dispensary will have access, including minor patients managed by parents. If other practitioners use this dispensary, their patients will also have access.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 border-t border-gray-200" />
            <span className="text-xs text-gray-400 font-medium">OR</span>
            <div className="flex-1 border-t border-gray-200" />
          </div>

          <div
            className={`border rounded-xl p-4 cursor-pointer transition-all ${mode === 'template' ? 'border-fs-navy bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'}`}
            onClick={() => setMode('template')}
          >
            <div className="flex items-start gap-3">
              <TemplateIcon className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Create as template</p>
                <p className="text-xs text-gray-500 mt-0.5">Start a new template to speed up your workflow.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200">
          <button
            onClick={onConfirm}
            disabled={mode === 'specific' && !selectedPatient}
            className="w-full bg-fs-navy hover:bg-fs-navy-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
          >
            Continue to build plan
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Products({ navigate, drawerOpen, setDrawerOpen }) {
  const [planItems, setPlanItems] = useState([])
  const [activeCategory, setActiveCategory] = useState('Supplements')
  const [showConfirm, setShowConfirm] = useState(false)

  const toggleItem = (id) => {
    setPlanItems(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const recommendedProducts = products.filter(p => p.section === 'recommended')
  const frequentProducts = products.filter(p => p.section === 'frequent')

  return (
    <div className="min-h-full flex flex-col relative">
      {/* Step breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-8 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Products</h1>
        <div className="flex items-center gap-1 text-sm">
          <button
            onClick={() => setDrawerOpen(true)}
            className={`px-4 py-1.5 rounded-lg font-medium transition-colors ${
              drawerOpen ? 'bg-fs-navy text-white' : 'text-fs-navy border border-fs-navy hover:bg-blue-50'
            }`}
          >
            Select patient(s)
          </button>
          <svg className="w-4 h-4 text-gray-400 mx-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <button
            onClick={() => { if (planItems.length > 0) setShowConfirm(true) }}
            className={`px-4 py-1.5 rounded-lg font-medium transition-colors ${
              planItems.length > 0
                ? 'text-fs-navy border border-fs-navy hover:bg-blue-50 cursor-pointer'
                : 'text-gray-400 border border-gray-200 cursor-default'
            }`}
          >
            Review plan ({planItems.length})
          </button>
        </div>
      </div>

      {/* Category nav */}
      <div className="bg-white border-b border-gray-200 px-8">
        <div className="flex items-center gap-0 overflow-x-auto">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeCategory === cat
                  ? 'border-fs-navy text-fs-navy'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog content */}
      <div className="flex-1 px-8 py-6 space-y-8">
        {/* Conditional Prescription Logic — always visible at top */}
        <ConditionalPrescriptionLogic planItems={planItems} />

        {/* Your favourites */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your favourites</h2>
          <div className="bg-white border border-dashed border-gray-300 rounded-xl p-10 text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Set up favourites to save time on every plan</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed mb-4">
              Get started with popular products based on your interests. Add them as favourites to more easily find and recommend them.
            </p>
            <button className="text-sm font-medium text-fs-green hover:text-fs-green-hover border border-fs-green/40 px-4 py-2 rounded-lg hover:bg-fs-green-light transition-colors">
              Set up favourites
            </button>
          </div>
        </section>

        {/* Top recommended */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top recommended by other practitioners</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {recommendedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={() => toggleItem(p.id)}
                added={planItems.includes(p.id)}
              />
            ))}
          </div>
          <button className="mt-4 text-sm font-medium text-fs-green hover:text-fs-green-hover">Load more</button>
        </section>

        {/* Frequently prescribed */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Frequently prescribed by you</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {frequentProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={() => toggleItem(p.id)}
                added={planItems.includes(p.id)}
              />
            ))}
          </div>
          <button className="mt-4 text-sm font-medium text-fs-green hover:text-fs-green-hover">Load more</button>
        </section>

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

      {/* Select patient drawer */}
      {drawerOpen && (
        <SelectPatientDrawer
          onClose={() => setDrawerOpen(false)}
          onConfirm={() => setDrawerOpen(false)}
          planCount={planItems.length}
        />
      )}

      {/* Review plan modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowConfirm(false)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 z-10 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900">Review plan ({planItems.length} products)</h2>
              <button onClick={() => setShowConfirm(false)} className="text-gray-400 hover:text-gray-600">
                <XIcon />
              </button>
            </div>
            <div className="space-y-2 mb-5 max-h-60 overflow-y-auto">
              {planItems.map(id => {
                const p = products.find(pr => pr.id === id)
                return p ? (
                  <div key={id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 rounded-md flex-shrink-0" style={{ backgroundColor: p.bgColor }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.size} · {p.discountedPrice}</div>
                    </div>
                    <button onClick={() => toggleItem(id)} className="text-gray-400 hover:text-gray-600 shrink-0">
                      <XIcon className="w-4 h-4" />
                    </button>
                  </div>
                ) : null
              })}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)} className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2 rounded-lg hover:bg-gray-50">
                Continue adding
              </button>
              <button
                onClick={() => { setShowConfirm(false); navigate('plans') }}
                className="flex-1 bg-fs-navy text-white text-sm font-medium py-2 rounded-lg hover:bg-fs-navy-dark"
              >
                Send plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
