import { analytics } from '../data/analytics'
import { InfoIcon, ExternalLinkIcon } from '../components/Icons'
import ChartPlaceholder from '../components/ChartPlaceholder'

function MetricCard({ label, value, change, positive, subLabel = 'Last 30 days', children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-sm text-gray-600">{label}</span>
        <InfoIcon className="text-gray-400 w-3.5 h-3.5" />
      </div>
      <div className="flex items-baseline gap-2 mt-1">
        <span className="text-2xl font-semibold text-gray-900">{value}</span>
        {change && (
          <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
            positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {change}
          </span>
        )}
      </div>
      <div className="text-xs text-gray-400 mb-0">{subLabel}</div>
      <ChartPlaceholder height="h-24" />
      <div className="text-xs text-gray-400">Last 12 months</div>
      {children}
    </div>
  )
}

function SectionHeader({ title, children }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

function ActionBtn({ children }) {
  return (
    <button className="text-sm font-medium border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
      {children}
    </button>
  )
}

export default function Analytics() {
  const { financials, orders, plans, autoRefill } = analytics

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex-1 px-8 py-6 space-y-8">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
          <span className="text-sm text-gray-500">Data represented up to March 13th, 2026</span>
        </div>

        {/* Financials */}
        <section>
          <SectionHeader title="Financials">
            <ActionBtn>View financial settings</ActionBtn>
          </SectionHeader>
          <div className="grid grid-cols-2 gap-5">
            {/* Sales */}
            <MetricCard
              label="Sales"
              value={financials.sales}
              change={financials.salesChange}
              positive={financials.salesPositive}
            />
            {/* Profit margin info card */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center gap-1.5 mb-3">
                <span className="text-sm text-gray-600">Profit margin</span>
                <InfoIcon className="text-gray-400 w-3.5 h-3.5" />
              </div>
              <div className="bg-fs-navy rounded-lg p-4 text-white">
                <h4 className="font-semibold text-sm mb-2">Consider the benefits of a profit account</h4>
                <p className="text-xs text-blue-100 leading-relaxed mb-4">
                  With a profit account, you can offer greater patient discounts while earning passive revenue to grow your practice. Check out the revenue calculator to see your practice's potential.
                </p>
                <div className="flex items-center gap-3">
                  <button className="bg-white text-fs-navy text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    Set up a profit account
                  </button>
                  <button className="flex items-center gap-1 text-xs text-blue-200 hover:text-white">
                    Learn more <ExternalLinkIcon className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orders */}
        <section>
          <SectionHeader title="Orders">
            <ActionBtn>View all orders</ActionBtn>
          </SectionHeader>
          <div className="grid grid-cols-2 gap-5">
            <MetricCard label="Orders placed" value={orders.placed} change={orders.placedChange} positive={orders.placedPositive} />
            <MetricCard label="Ordering patients" value={orders.orderingPatients} change={orders.patientsChange} positive={orders.patientsPositive} />
          </div>
        </section>

        {/* Plans */}
        <section>
          <SectionHeader title="Plans">
            <ActionBtn>View individual plans</ActionBtn>
            <ActionBtn>View multi-patient plans</ActionBtn>
          </SectionHeader>

          {/* Engagement banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4 flex items-start gap-3">
            <InfoIcon className="text-blue-500 mt-0.5 shrink-0" />
            <div className="flex-1">
              <span className="text-sm font-medium text-gray-800">Drive patient engagement and orders</span>
              <p className="text-sm text-gray-600 mt-0.5">
                We've gathered proven tips and best practices designed to help you promote ongoing patient engagement and increase adherence.
              </p>
            </div>
            <button className="flex items-center gap-1 text-sm font-medium text-fs-green hover:text-fs-green-hover shrink-0">
              Learn more <ExternalLinkIcon />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <MetricCard label="Plans sent" value={plans.sent} change={plans.sentChange} positive={plans.sentPositive} />
            <MetricCard label="Plan conversion" value={plans.conversion} subLabel="Month-to-date" />
          </div>
        </section>

        {/* Auto refill */}
        <section>
          <SectionHeader title="Auto refill" />
          <div className="grid grid-cols-2 gap-5 mb-5">
            <MetricCard label="Auto refill sales" value={autoRefill.sales} change={autoRefill.salesChange} positive={autoRefill.salesPositive} />
            <MetricCard label="First-time auto refills" value={autoRefill.firstTime} change={autoRefill.firstTimeChange} positive={autoRefill.firstTimePositive} />
          </div>
          <div className="grid grid-cols-2 gap-5">
            <MetricCard label="Auto refill orders" value={autoRefill.orders} change={autoRefill.ordersChange} positive={autoRefill.ordersPositive} />
            <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl" />
          </div>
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
    </div>
  )
}
