import React, { useContext, useEffect, useRef, useState } from 'react'
import { userDataContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import aiImg from "../assets/ai.gif"
import userImg from "../assets/user.gif"
import { FiMic, FiLogOut, FiSettings } from 'react-icons/fi'
import { IoLogOut } from "react-icons/io5";

export default function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext)
  const navigate = useNavigate()

  const [listening, setListening] = useState(false)
  const [userText, setUserText] = useState("")
  const [aiText, setAiText] = useState("")
  const isSpeakingRef = useRef(false)
  const recognitionRef = useRef(null)
  const isRecognizingRef = useRef(false)
  const synth = window.speechSynthesis

  // small typing effect state for AI text
  const [typedAi, setTypedAi] = useState("")
  const typingIntervalRef = useRef(null)

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true })
      setUserData(null)
      navigate('/signin')
    } catch (err) {
      console.error(err)
      setUserData(null)
    }
  }

  const startRecognition = () => {
    if (!recognitionRef.current) return
    if (isSpeakingRef.current || isRecognizingRef.current) return
    try {
      recognitionRef.current.start()
    } catch (e) {
      // invalid state errors often safe to ignore
      if (e.name !== 'InvalidStateError') console.error('start error', e)
    }
  }

  const speak = (text) => {
    if (!text) return
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'hi-IN'
    const voices = window.speechSynthesis.getVoices()
    const hindi = voices.find(v => (v.lang || '').toLowerCase().startsWith('hi'))
    if (hindi) utter.voice = hindi

    isSpeakingRef.current = true
    utter.onend = () => {
      // keep aiText visible briefly while it finishes
      setTimeout(() => setAiText(''), 600)
      isSpeakingRef.current = false
      setTimeout(() => startRecognition(), 700)
    }

    synth.cancel()
    synth.speak(utter)
  }

  const handleCommand = (data) => {
    if (!data) return
    const { type, userInput, response } = data
    if (response) {
      setAiText(response)
      startTyping(response)
      speak(response)
    }

    if (type === 'google-search') {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(userInput)}`, '_blank')
    } else if (type === 'youtube-search' || type === 'youtube-play') {
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(userInput)}`, '_blank')
    } else if (type === 'instagram-open') {
      window.open('https://www.instagram.com', '_blank')
    } else if (type === 'facebook-open') {
      window.open('https://www.facebook.com', '_blank')
    } else if (type === 'calculator-open') {
      window.open('https://www.google.com/search?q=calculator', '_blank')
    } else if (type === 'weather-show') {
      window.open('https://www.google.com/search?q=weather', '_blank')
    }
  }

  // typing effect: show text char-by-char in typedAi
  const startTyping = (text) => {
    clearInterval(typingIntervalRef.current)
    setTypedAi('')
    let i = 0
    typingIntervalRef.current = setInterval(() => {
      i++
      setTypedAi(text.slice(0, i))
      if (i >= text.length) clearInterval(typingIntervalRef.current)
    }, 25)
  }

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      console.warn('SpeechRecognition not supported in this browser')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognitionRef.current = recognition

    const safeStart = () => {
      if (!isRecognizingRef.current && !isSpeakingRef.current) {
        try { recognition.start(); console.log('recognition started') } catch (e) { if (e.name !== 'InvalidStateError') console.error(e) }
      }
    }

    recognition.onstart = () => { isRecognizingRef.current = true; setListening(true) }
    recognition.onend = () => { isRecognizingRef.current = false; setListening(false); if (!isSpeakingRef.current) setTimeout(safeStart, 800) }
    recognition.onerror = (ev) => { console.warn('recognition error', ev.error); isRecognizingRef.current = false; setListening(false); if (ev.error !== 'aborted' && !isSpeakingRef.current) setTimeout(safeStart, 1000) }

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim()
      setUserText(transcript)

      // only trigger when assistant name detected (guard userData)
      if (userData?.assistantName && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
        try { recognition.stop() } catch (err) {}
        isRecognizingRef.current = false
        setListening(false)
        try {
          const data = await getGeminiResponse(transcript)
          handleCommand(data)
        } catch (err) {
          console.error('getGeminiResponse error', err)
        }
        setTimeout(() => setUserText(''), 900)
      }
    }

    // start
    setTimeout(safeStart, 400)

    return () => {
      try { recognition.stop() } catch (e) {}
      clearInterval(typingIntervalRef.current)
    }
  }, [getGeminiResponse, userData])

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#020617] via-[#051029] to-[#001022] flex items-center justify-center p-6">
      {/* hacker frame */}
      <div className="w-full max-w-4xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-2xl shadow-2xl backdrop-blur-md p-6 relative overflow-hidden">

        {/* animated matrix lines */}
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="h-full w-full animate-slide bg-[linear-gradient(90deg,transparent,rgba(0,255,200,0.06),transparent)]"></div>
        </div>

        <div className="flex gap-6 lg:gap-10 items-center">
          {/* left: avatar */}
          <div className="w-64 h-64 rounded-xl overflow-hidden border border-[rgba(0,255,200,0.08)] flex-shrink-0 shadow-inner">
            <img src={userData?.assistantImage || aiImg} alt="assistant" className="w-full h-full object-cover" />
          </div>

          {/* center: live panel */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-mono text-[#00FFC2]">{userData?.assistantName || 'Nexus'}</h2>
                <div className="text-sm text-gray-300 mt-1">Voice assistant — created by shubham</div>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={handleLogOut} className="flex items-center gap-2 bg-[rgba(0,0,0,0.35)] border border-[rgba(255,255,255,0.03)] px-3 py-2 rounded-md hover:scale-105 transition-transform">
                  <IoLogOut className='text-amber-300'/> <span className="text-white cursor-pointer">Logout</span>
                </button>
                <button onClick={() => navigate('/customize')} className="flex items-center gap-2 bg-[rgba(0,0,0,0.35)] px-3 py-2 rounded-md hover:scale-105 transition-transform">
                  <FiSettings className='text-amber-300'/> <span className="text-white cursor-pointer">Customize</span>
                </button>
              </div>
            </div>

            {/* display box */}
            <div className="bg-[rgba(0,0,0,0.45)] border border-[rgba(0,255,200,0.06)] rounded-lg p-4 font-mono text-sm text-[#bfeeee] min-h-[120px]">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${listening ? 'bg-[#00ff9f] animate-pulse' : 'bg-[#22313f]'}`}>
                  <FiMic className={`text-black ${listening ? 'opacity-90' : 'opacity-60'}`} />
                </div>
                <div className="flex-1 break-words">
                  {/* show user or AI with small tags */}
                  {userText ? (
                    <div>
                      <div className="text-xs text-[#7fffd4]">you</div>
                      <div className="mt-1 text-white text-lg">{userText}</div>
                    </div>
                  ) : aiText ? (
                    <div>
                      <div className="text-xs text-[#7fffd4]">assistant</div>
                      <div className="mt-1 text-[#9fffdc] text-lg">{typedAi || aiText}</div>
                    </div>
                  ) : (
                    <div className="text-gray-400">Say "{userData?.assistantName || 'Nexus'}" followed by your command...</div>
                  )}
                </div>
              </div>
            </div>

            {/* quick actions */}
            <div className="flex gap-3">
              <button onClick={() => startRecognition()} className="px-4 py-2 bg-gradient-to-r from-[#00ffa3] to-[#00d7ff] rounded-lg text-black font-semibold hover:scale-105 transition-transform cursor-pointer shadow-md">Start Listen</button>
              <button onClick={() => { setUserText(''); setAiText(''); }} className="px-4 py-2 bg-gradient-to-r from-[#00ffa3] to-[#00d7ff] rounded-lg text-black font-semibold hover:scale-105 transition-transform cursor-pointer shadow-md">Clear</button>
              <div className="ml-auto text-xs text-gray-400">Status: <span className="ml-1 text-green-300">{listening ? 'Listening' : 'Idle'}</span></div>
            </div>

            {/* small console footer */}
            <div className="mt-2 text-xs text-[#7fffd4] font-mono bg-[rgba(0,0,0,0.25)] p-2 rounded">Protip: Use Chrome & allow mic. Localhost works without HTTPS.</div>
          </div>
        </div>

        {/* bottom neon lines */}
        <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center text-xs text-[#00ffee] opacity-60">
          <div>CPU: 12% &nbsp;|&nbsp; RAM: 1.2GB</div>
          <div className='gap-0.5'>{new Date().toLocaleString()}</div>
        </div>

      </div>

      {/* small styles for animation */}
      <style>{`
        @keyframes slide { from { transform: translateX(-100%);} to { transform: translateX(100%);} }
        .animate-slide { animation: slide 6s linear infinite; }
      `}</style>
    </div>
  )
}
