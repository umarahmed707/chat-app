import React, { useContext, useEffect, useRef, useState } from 'react'
import api from '../api/axios'
import { useNavigate, useParams } from 'react-router-dom'
import { GlobalContext } from '../context/Context'
import { AlertCircle, ArrowLeft, MessageCircle, Paperclip, Send, X } from 'lucide-react'

const initials = (first = '', last = '') =>
  `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || '?'

const ChatScreen = () => {
  const [messages, setMessages] = useState([])
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [userDetails, setUserDetails] = useState({})
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [file, setFile] = useState(null)
  const { userid } = useParams()
  let { state } = useContext(GlobalContext)

  const navigate = useNavigate()
  const bottomRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const canSend = !sending && (draft.trim() || file)

  const conversation = async () => {
    setLoadingMessages(true)
    try {
      const apires = await api.get(`/conversation/${userid}`)
      setMessages(apires.data.conversations)
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingMessages(false)
    }
  }

  const users = async () => {
    try {
      const apires = await api.get(`/user-details/${userid}`)
      setUserDetails(apires.data.user)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (!userid) return
    conversation()
    users()
  }, [userid])

  const clearFile = () => {
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }
  useEffect(() => {
  if (!userid) return

  api.get(`/chat/${userid}`)
    .then((res) => {
      console.log("GET data:", res.data)
      setMessages(res.data.conversation || [])
    })
    .catch((error) => console.log("GET error:", error.response?.data || error))
}, [userid])  

 async function handleSendMessages(e) {
  e.preventDefault()
  const text = draft.trim()
  if (!text || !userid || sending) return

  setSending(true)
  setError('')

  try {
    const apires = await api.post(`/chat/${userid}`, { message: text })
    const newMessage = apires.data.conversation

    setDraft('')
    if (newMessage) {
      setMessages((prev) => [...(prev || []), newMessage])
    }
  } catch (error) {
    console.log(error)
    setError(error.response?.data?.message || error.message)
  } finally {
    setSending(false)
  }
}
  // Dono taraf ki padding ek jaisi: mobile -> laptop -> bari screen
  const gutter = 'px-4 sm:px-6 lg:px-10 xl:px-16'

  return (
    <div className='flex h-[100dvh] w-full flex-col bg-[#F8FAFC]'>

      {/* Header */}
      <header className={`relative flex flex-none items-center gap-3 overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 py-3.5 sm:gap-4 sm:py-4 ${gutter}`}>
        <div className='absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/10 blur-2xl' />
        <div className='absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl' />

        <button
          type='button'
          onClick={() => navigate(-1)}
          aria-label='Back'
          className='relative flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30'
        >
          <ArrowLeft size={20} />
        </button>

        <span className='relative flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/20 text-[15px] font-bold text-white backdrop-blur sm:h-12 sm:w-12'>
          {initials(userDetails?.firstname, userDetails?.lastname)}
        </span>

        <div className='relative min-w-0 flex-1'>
          <h3 className='truncate text-[16px] font-semibold text-white sm:text-[17px]'>
            {userDetails?.firstname} {userDetails?.lastname}
          </h3>
          <p className='truncate text-[12px] text-indigo-100 sm:text-[13px]'>{userDetails?.email}</p>
        </div>

        <div className='relative hidden items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-white backdrop-blur md:flex'>
          <MessageCircle size={18} />
          <span className='text-[13px] font-semibold'>Connectly</span>
        </div>
      </header>

      {/* Messages */}
      <div className={`flex flex-1 flex-col gap-2.5 overflow-y-auto py-5 sm:gap-3 sm:py-6 ${gutter}`}>
        {loadingMessages && (
          <p className='m-auto text-[13px] text-slate-500'>Loading messages…</p>
        )}

        {!loadingMessages && (!messages || messages.length === 0) && (
          <div className='m-auto flex flex-col items-center text-center'>
            <span className='mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30'>
              <MessageCircle size={26} className='text-white' />
            </span>
            <p className='text-[15px] font-semibold text-slate-800'>No messages yet</p>
            <p className='mt-1 text-[13px] text-slate-500'>Say hi and start the conversation.</p>
          </div>
        )}
        {/* {console.log("MESSAGES:", messages)  } */}
        {messages?.map((message) => {
          const isSender = message.from._id === state.user._id
          return (
            <div
              key={message._id}
              className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-2.5 text-[14px] leading-relaxed sm:max-w-[75%] sm:text-[15px] md:max-w-[65%] xl:max-w-[55%] ${
                  isSender
                    ? 'rounded-2xl rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/20'
                    : 'rounded-2xl rounded-bl-md border border-slate-200 bg-white text-slate-800'
                }`}
              >
                {message.message && (
                  <p className='whitespace-pre-wrap break-words'>{message.message}</p>
                )}

                {message.file && (
                  <a
                    href={message.file}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`block overflow-hidden rounded-xl ${message.text ? 'mt-2' : ''}`}
                  >
                    <img
                      src={message.file}
                      alt='attachment'
                      className='max-h-56 w-full max-w-[220px] rounded-xl object-cover transition hover:opacity-90 sm:max-h-72 sm:max-w-[300px]'
                    />
                  </a>
                )}
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSendMessages}
        className={`flex-none border-t border-slate-200 bg-white pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] ${gutter}`}
      >
        {error && (
          <div className='mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700'>
            <AlertCircle size={16} className='mt-0.5 flex-none' />
            <p>{error}</p>
          </div>
        )}

        {file && (
          <div className='mb-3 inline-flex max-w-full items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 py-1.5 pl-3 pr-1.5 text-[13px] text-indigo-700'>
            <Paperclip size={14} className='flex-none' />
            <span className='truncate'>{file.name}</span>
            <button
              type='button'
              onClick={clearFile}
              aria-label='Remove attachment'
              className='flex h-6 w-6 flex-none items-center justify-center rounded-lg text-indigo-500 transition hover:bg-indigo-100'
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className='flex items-center gap-2.5 sm:gap-3'>
          <label
            className='flex h-12 w-12 flex-none cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-indigo-600 focus-within:ring-4 focus-within:ring-indigo-500/10'
            aria-label='Attach file'
          >
            <Paperclip size={19} />
            <input
              ref={fileInputRef}
              type='file'
              onChange={(e) => setFile(e.target.files[0] || null)}
              className='sr-only'
            />
          </label>

          <input
            type='text'
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder='Type a message...'
            className='h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-[14px] text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 sm:text-[15px]'
          />

          <button
            type='submit'
            disabled={!canSend}
            className='flex h-12 flex-none items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 text-[14px] font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:to-violet-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:px-6'
          >
            <span className='hidden sm:inline'>{sending ? 'Sending...' : 'Send'}</span>
            <Send size={18} className={sending ? 'animate-pulse' : ''} />
          </button>
        </div>
      </form>
    </div>
  )
}

export default ChatScreen