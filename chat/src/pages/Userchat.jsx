import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { io } from 'socket.io-client'
import { MessageCircle, Search, ChevronRight, Sparkles, Users, Zap, ShieldCheck } from 'lucide-react'
import api from '../api/axios'

// Full class names (Tailwind purge ke liye zaroori)
const AVATAR_GRADIENTS = [
  'from-indigo-500 to-violet-500',
  'from-cyan-500 to-indigo-500',
  'from-violet-500 to-fuchsia-500',
  'from-sky-500 to-indigo-600',
  'from-emerald-500 to-cyan-500',
  'from-rose-500 to-violet-500',
]

const gradientFor = (id = '') => {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length]
}

const initials = (first = '', last = '') =>
  `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || '?'

const Avatar = ({ id, first, last }) => (
  <span
    aria-hidden='true'
    className={`flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-gradient-to-br text-[15px] font-bold text-white shadow-md shadow-indigo-500/20 ${gradientFor(id)}`}
  >
    {initials(first, last)}
  </span>
)

const SectionTitle = ({ id, icon: Icon, children, count, tone = 'indigo' }) => (
  <h2 id={id} className='mb-2 flex items-center gap-2 px-2 text-[13px] font-semibold text-slate-700'>
    <Icon size={16} className={tone === 'indigo' ? 'text-indigo-500' : 'text-slate-400'} />
    {children}
    {count > 0 && (
      <span
        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
          tone === 'indigo' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
        }`}
      >
        {count}
      </span>
    )}
  </h2>
)

const rowBase =
  'group flex items-center gap-3.5 rounded-2xl border p-3 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 motion-reduce:transition-none'

export const Userchat = () => {
  const [user, setUser] = useState([])
  const [newmessage, setNewMessage] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const socket = io('http://localhost:5000', {
      withCredentials: true,
    })

    socket.on('connect', () => {
      console.log('Connected to server')
    })

    socket.on('newMessage', (data) => {
      setNewMessage((prev) => [...prev, data])
    })

    socket.on('disconnect', (reason) => {
      console.log('Disconnected from server', reason)
    })

    socket.on('connect_error', (error) => {
      console.log('connect_error', error)
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  const users = async () => {
    try {
      const apiresponse = await api.get('/users')
      setUser(apiresponse.data.users)
    } catch (error) {
      console.log('Error in fetching users', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    users()
  }, [])

  const q = query.trim().toLowerCase()
  const filteredUsers = q
    ? user.filter((u) =>
        `${u.firstname} ${u.lastname} ${u.email}`.toLowerCase().includes(q)
      )
    : user

  return (
    <div className='flex min-h-screen bg-[#F8FAFC]'>
      {/* Left: brand panel (sirf desktop par) */}
      <aside className='relative hidden w-[38%] max-w-[520px] overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 lg:flex lg:flex-col lg:justify-between lg:p-12'>
        <div className='absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl' />
        <div className='absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl' />

        <div className='relative flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur'>
            <MessageCircle className='text-white' size={22} />
          </div>
          <span className='text-xl font-semibold text-white'>Connectly</span>
        </div>

        <div className='relative'>
          <h2 className='text-5xl font-bold leading-tight tracking-tight text-white'>
            Your people,<br />one tap away.
          </h2>
          <p className='mt-4 max-w-sm text-[15px] text-indigo-100'>
            Pick up where you left off or start a new conversation in seconds.
          </p>

          <div className='mt-8 grid grid-cols-2 gap-4'>
            <div className='rounded-2xl bg-white/15 p-4 backdrop-blur'>
              <p className='text-3xl font-bold text-white'>{newmessage.length}</p>
              <p className='text-[13px] text-indigo-100'>New messages</p>
            </div>
            <div className='rounded-2xl bg-white/15 p-4 backdrop-blur'>
              <p className='text-3xl font-bold text-white'>{user.length}</p>
              <p className='text-[13px] text-indigo-100'>People</p>
            </div>
          </div>

          <ul className='mt-8 space-y-4'>
            {[
              [Zap, 'Instant delivery', 'Messages arrive in real time'],
              [ShieldCheck, 'Private by design', 'Your chats stay yours'],
            ].map(([Icon, title, desc]) => (
              <li key={title} className='flex items-center gap-3'>
                <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur'>
                  <Icon size={18} className='text-white' />
                </span>
                <div>
                  <p className='text-sm font-semibold text-white'>{title}</p>
                  <p className='text-[13px] text-indigo-100'>{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className='relative text-[13px] text-indigo-100'>
          © {new Date().getFullYear()} Connectly. All rights reserved.
        </p>
      </aside>

      {/* Right: chat list */}
      <main className='flex-1'>
        {/* Mobile/tablet header (desktop par sidebar hai) */}
        <div className='relative overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 px-5 pb-16 pt-6 sm:px-8 lg:hidden'>
          <div className='absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl' />
          <div className='relative mx-auto flex max-w-2xl items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur'>
                <MessageCircle className='text-white' size={22} />
              </div>
              <span className='text-xl font-semibold text-white'>Connectly</span>
            </div>
            {newmessage.length > 0 && (
              <span className='rounded-full bg-white/20 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur'>
                {newmessage.length} new
              </span>
            )}
          </div>
        </div>

        <div className='mx-auto -mt-10 w-full max-w-2xl px-4 pb-10 sm:px-6 lg:mt-0 lg:flex lg:min-h-screen lg:items-center lg:py-10'>
          <div className='w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.12)] sm:p-8'>
            <div className='mb-6'>
              <h1 className='text-[26px] font-bold tracking-tight text-slate-900'>Chats</h1>
              <p className='mt-1.5 text-[14px] leading-relaxed text-slate-500'>
                Pick someone to start or continue a conversation.
              </p>
            </div>

            {/* Search */}
            <label className='block'>
              <span className='sr-only'>Search people</span>
              <div className='group relative'>
                <Search
                  size={18}
                  className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-500'
                />
                <input
                  type='search'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Search by name or email'
                  className='w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-[14px] text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
                />
              </div>
            </label>

            {/* New Messages */}
            <section aria-labelledby='uc-new' className='mt-6'>
              <SectionTitle id='uc-new' icon={Sparkles} count={newmessage.length}>
                New messages
              </SectionTitle>

              {newmessage.length === 0 ? (
                <p className='rounded-2xl border border-dashed border-slate-200 px-4 py-4 text-center text-[13px] text-slate-500'>
                  You're all caught up.
                </p>
              ) : (
                <div className='space-y-2'>
                  {newmessage.map((message, index) => (
                    <Link
                      key={message._id || index}
                      to={`/chat/${message.from._id}`}
                      className={`${rowBase} border-indigo-200 bg-indigo-50/70 hover:border-indigo-300 hover:bg-indigo-50`}
                    >
                      <Avatar
                        id={message.from._id}
                        first={message.from.firstname}
                        last={message.from.lastname}
                      />
                      <div className='min-w-0 flex-1'>
                        <p className='truncate text-[14px] font-semibold text-slate-900'>
                          {message.from.firstname} {message.from.lastname}
                        </p>
                        <span className='mt-0.5 block truncate text-[13px] text-slate-700'>
                          {message.name}
                        </span>
                      </div>
                      <span className='h-2.5 w-2.5 flex-none rounded-full bg-indigo-500 ring-4 ring-indigo-500/20' />
                      <ChevronRight size={18} className='flex-none text-indigo-400 transition-transform group-hover:translate-x-0.5' />
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* All Users */}
            <section aria-labelledby='uc-all' className='mt-6'>
              <SectionTitle id='uc-all' icon={Users} count={filteredUsers.length} tone='slate'>
                People
              </SectionTitle>

              {loading ? (
                <p className='px-2 py-3 text-[13px] text-slate-500'>Loading people…</p>
              ) : filteredUsers.length === 0 ? (
                <p className='rounded-2xl border border-dashed border-slate-200 px-4 py-4 text-center text-[13px] text-slate-500'>
                  {q ? 'No one matches your search.' : 'No one to chat with yet.'}
                </p>
              ) : (
                <div className='max-h-[48vh] space-y-2 overflow-y-auto pr-1'>
                  {filteredUsers.map((u) => (
                    <Link
                      key={u._id}
                      to={`/chat/${u._id}`}
                      className={`${rowBase} border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50`}
                    >
                      <Avatar id={u._id} first={u.firstname} last={u.lastname} />
                      <div className='min-w-0 flex-1'>
                        <p className='truncate text-[14px] font-semibold text-slate-900'>
                          {u.firstname} {u.lastname}
                        </p>
                        <span className='mt-0.5 block truncate text-[13px] text-slate-500'>
                          {u.email}
                        </span>
                      </div>
                      <ChevronRight size={18} className='flex-none text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-indigo-500' />
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}