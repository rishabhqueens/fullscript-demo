export default function ChartPlaceholder({ label = 'No historical data available', height = 'h-28' }) {
  return (
    <div className={`${height} bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center mt-3 mb-2`}>
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  )
}
