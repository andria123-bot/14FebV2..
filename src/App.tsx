import './App.css'

import { useState } from 'react'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 to-red-100 flex items-center justify-center">
      <div className="w-64 h-auto bg-white border border-gray-100 rounded-xl shadow-2xl p-4 flex flex-col justify-between">
        
        <h1 className="text-center font-semibold text-sm text-gray-700">
          Would you buy this Valentine?
        </h1>

        <div className="mt-4 space-y-1 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-wide">Product Name</p>
          <p className="text-lg font-bold text-gray-800">Andria</p>

          <p className="text-xs text-gray-400 uppercase tracking-wide mt-2">Edition</p>
          <p className="text-md font-semibold text-gray-700">Lezhava</p>
        </div>

        <div className="mt-6">
          <button onClick={() => (setIsOpen(!isOpen))} className="w-full bg-red-400 hover:bg-red-500 cursor-pointer active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md">
            Learn More  
          </button>
        </div>
      </div>
      {isOpen ? (
      <div className="w-80 h-auto absolute bg-white border border-gray-100 rounded-2xl shadow-2xl p-6 flex flex-col justify-between">
        <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="font-extrabold text-xl text-gray-800 text-center mb-3">Pros :3</h2>
        <div className="space-y-2 text-sm text-gray-700">
          <h3>✔ Treats you as a priority</h3>
          <h3>✔ Knows how to make you laugh</h3>
          <h3>✔ Will steal your heart (no refunds)</h3>
          <h3>✔ Certified nerdy boyfriend</h3>
          <h3>✔ Loyalty set to maximum</h3>
          <h3>✔ Unlimited hugs & dates</h3>
        </div>

        <div className="my-4 border-t border-gray-200"></div>

        <h2 className="font-extrabold text-xl text-gray-800 text-center mb-3">Cons :(</h2>
        <div className="space-y-2 text-sm text-gray-700">
          <h3>❌ Gaming till 3AM</h3>
          <h3>❌ Talks in memes more than words</h3>
          <h3>❌ Slightly addicted to coffee ☕</h3>
          <h3>❌ Nerdy tech obsession included</h3>
        </div>
        <button className="mt-6 w-full cursor-pointer bg-red-400 hover:bg-red-500 active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md">
          Buy Your Valentine ❤️
        </button>
      </div>
      ) : null}
    </div>
  )
}

export default App
