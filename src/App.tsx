import './App.css'
import { useRef, useState } from 'react'

function App() {
  const [activeMainPage, setActiveMainPage] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const [socialMediaPages, setSocialMediaPages] = useState(false)
  const [easterEgg, setEasterEgg] = useState(false)

  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wasHeld = useRef(false)
  
  const startHold = () => {
    wasHeld.current = false
    holdTimeout.current = setTimeout(() => {
      wasHeld.current = true
      setEasterEgg(true)
      setSocialMediaPages(false)
      setIsOpen(false)
      setActiveMainPage(false)
    }, 4000)
  }

  const clearHold = () => {
    if (holdTimeout.current) {
      clearTimeout(holdTimeout.current)
      holdTimeout.current = null
    }
  }

  const handleTakeChanceClick = () => {
    if (!wasHeld.current) {
      setSocialMediaPages(true)
      setIsOpen(false)
      setEasterEgg(false)
      setActiveMainPage(false)
    }
    wasHeld.current = false
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 to-red-100 flex items-center justify-center">
      {activeMainPage ? (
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
      ) : null}
      {isOpen ? (
      <div className="w-80 h-auto absolute bg-white border border-gray-100 rounded-2xl shadow-2xl p-6 flex flex-col justify-between">
        <button onClick={() => {
          setIsOpen(false)
          setSocialMediaPages(false)
          setEasterEgg(false)
          setActiveMainPage(true)
        }} className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-700">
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
          <h3>❌ Sometimes struggles to talk about problems</h3>
        </div>
        <button
          onMouseDown={startHold}
          onMouseUp={clearHold}
          onTouchStart={startHold}
          onTouchEnd={clearHold}
          onClick={handleTakeChanceClick}
          className="mt-6 w-full cursor-pointer bg-red-400 hover:bg-red-500 active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md"
        >
          Take a Chance 💜
        </button>
      </div>
      ) : null}

      {socialMediaPages ? (
        <div className="w-80 h-auto absolute bg-white border border-gray-100 rounded-2xl shadow-2xl p-6 flex flex-col justify-between">
          <button onClick={() => {
            setSocialMediaPages(false)
            setIsOpen(false)
            setEasterEgg(false)
            setActiveMainPage(true)
          }} className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h2 className="font-extrabold text-xl text-gray-800 text-center mb-3">Message me :p</h2>
          <div className="space-y-4 text-sm text-gray-700">
            <a href="https://www.instagram.com/direct/t/17851560083787880/" target="_blank" className="block w-full text-center bg-pink-400 hover:bg-pink-500 active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md">
              Instagram
            </a>
          </div>
        </div>
      ) : null}
      
      {easterEgg && (
        <div className="w-80 absolute bg-white border border-pink-100 rounded-2xl shadow-2xl p-6 flex flex-col gap-4 animate-fade-in">
          <h1 className="font-extrabold text-xl text-gray-800 text-center">
            You found the easter egg 🥚✨
          </h1>

          <p className="text-sm text-gray-700 text-center leading-relaxed">
            Okay… you were curious enough to hold the button, so I’ll be honest.
            <br />
            <span className="font-medium text-gray-900">
              I really like you.
            </span>
            <br /><br />
            I’ve asked before and maybe the timing wasn’t right — but if you’re open
            to it now, I’d love to take you out and actually get to know you properly 💜
          </p>

          <div className="text-xs text-gray-400 text-center mt-2">
            Unlocked by holding "Take a Chance" for 4 seconds
          </div>
          
          <button onClick={() => {
            setEasterEgg(false)
            setIsOpen(false)
            setSocialMediaPages(false)
            setActiveMainPage(true)
          }} className="mt-4 w-full cursor-pointer bg-red-400 hover:bg-red-500 active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md">
            Back
          </button>
          
          <a 
            href="https://www.instagram.com/direct/t/17851560083787880/" 
            target="_blank" 
            className="mt-2 w-full text-center bg-pink-400 hover:bg-pink-500 active:scale-95 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md"
          >
            Message on Instagram
          </a>
        </div>
      )}
    </div>
  )
}

export default App