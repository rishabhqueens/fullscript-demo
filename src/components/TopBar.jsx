import { ArrowLeftIcon, MenuIcon, ChatIcon, AssistIcon } from './Icons'

function FullscriptLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M13 2C9.5 2 6 5 6 9.5c0 3 1.8 5.5 4 7.5l3 4.5 3-4.5c2.2-2 4-4.5 4-7.5C20 5 16.5 2 13 2z" fill="#3DAD77" />
        <path d="M10 10l2 2.5L16 8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-semibold text-gray-900 text-[15px]">Fullscript</span>
    </div>
  )
}

export default function TopBar({ navigate, page, onBack }) {
  const isHome = !page || page === 'home'

  return (
    <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-20">
      <div className="flex items-center gap-3">
        <button className="text-gray-500 hover:text-gray-700 p-1 rounded">
          <MenuIcon />
        </button>
        <FullscriptLogo />
        {!isHome && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 ml-2"
          >
            <ArrowLeftIcon />
            <span>Back</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-50">
          <AssistIcon />
          Assist
        </button>
        <button className="p-1.5 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100">
          <ChatIcon />
        </button>
        <button className="flex items-center gap-2 hover:bg-gray-50 rounded-full pl-1 pr-2 py-0.5">
          <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-white text-xs font-medium">RU</div>
          <span className="text-sm font-medium text-gray-800">Rishabh Uniyal</span>
          <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
