import { useState } from 'react'
import { SearchIcon, PlusIcon, LinkIcon } from '../components/Icons'
import Modal from '../components/Modal'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Home({ navigate }) {
  const [showNewPatient, setShowNewPatient] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const today = new Date()
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="min-h-full flex flex-col">
      {/* Hero / greeting section */}
      <div className="bg-[#F0F7F3] px-8 py-7 border-b border-gray-200">
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="text-sm text-gray-500 mb-1">{dateStr}</p>
            <h1 className="text-3xl font-light text-gray-900 leading-tight">
              {getGreeting()},<br />
              <span className="font-semibold">Rishabh Uniyal</span>
            </h1>
          </div>
          <div className="w-80 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Search for a patient</span>
              <button
                onClick={() => setShowNewPatient(true)}
                className="text-sm font-medium text-fs-green hover:text-fs-green-hover flex items-center gap-1"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                New patient
              </button>
            </div>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by patient name or email..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-fs-green/30 focus:border-fs-green"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 px-8 py-6 space-y-5">
        {/* Credentials card */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex">
            {/* Illustration side */}
            <div className="bg-[#EEF5FF] w-64 shrink-0 p-6 flex items-center justify-center relative overflow-hidden">
              <div className="relative z-10">
                {/* Simplified app illustration */}
                <div className="bg-white rounded-xl shadow-lg p-3 w-44">
                  <div className="text-[10px] font-semibold text-gray-700 mb-2">Review plan</div>
                  <div className="text-[9px] text-gray-500 mb-3">Here is your supplement plan.</div>
                  <div className="space-y-2">
                    {['Omega-3', 'Magnesium', 'Vitamin D3'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-amber-100 shrink-0" />
                        <div className="flex-1">
                          <div className="h-1.5 bg-gray-200 rounded-full w-full mb-1" />
                          <div className="h-1 bg-gray-100 rounded-full w-2/3" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 bg-amber-50 rounded-lg p-2 flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-amber-200 shrink-0" />
                    <div>
                      <div className="text-[9px] font-medium text-gray-700">Patient app</div>
                      <div className="h-1 bg-gray-200 rounded w-16 mt-1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="flex-1 p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                  <svg className="w-3 h-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-gray-500">0 of 3 steps completed</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Add your healthcare credentials</h2>
              <p className="text-sm text-gray-500 mb-5 leading-relaxed max-w-lg">
                Unlock Fullscript's full potential by submitting your NPI or healthcare credentials today.
              </p>
              <button className="bg-fs-navy hover:bg-fs-navy-dark text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
                Add credentials
              </button>
            </div>
          </div>
        </div>

        {/* Updates card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Updates (1)</h3>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
              <LinkIcon className="w-4 h-4 text-gray-500" />
            </div>
            <div>
              <p className="text-sm text-gray-900">
                <span className="font-medium">Optimize your account</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-500 text-xs">15 hours ago</span>
              </p>
              <p className="text-sm text-gray-600 mt-0.5">Book a 1:1 session with one of our specialists.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          © Fullscript 2026. All rights reserved.{' '}
          <span className="hover:underline cursor-pointer">Terms of Service</span>{' '}
          <span className="hover:underline cursor-pointer">Privacy Statement</span>{' '}
          <span className="hover:underline cursor-pointer">Accessibility Policy</span>{' '}
          <span className="hover:underline cursor-pointer">Help and Support</span>
        </p>
      </div>

      {/* New Patient Modal */}
      <Modal isOpen={showNewPatient} onClose={() => setShowNewPatient(false)} title="Create new patient">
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
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowNewPatient(false)} className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={() => setShowNewPatient(false)} className="flex-1 bg-fs-navy text-white text-sm font-medium py-2 rounded-lg hover:bg-fs-navy-dark">
              Create patient
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
