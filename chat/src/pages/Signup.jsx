import React, { useState } from 'react'
import { User, Mail, Lock, Eye, EyeOff, MessageCircle, ShieldCheck, Zap, Users } from 'lucide-react'
import api from '../api/axios'

const getStrength = (pw) => {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

const strengthMeta = [
  { label: 'Too short', color: 'bg-slate-200' },
  { label: 'Weak', color: 'bg-red-500' },
  { label: 'Fair', color: 'bg-amber-500' },
  { label: 'Good', color: 'bg-cyan-500' },
  { label: 'Strong', color: 'bg-green-500' },
]

const Field = ({ label, icon: Icon, right, ...props }) => (
  <label className='block'>
    <span className='mb-1.5 block text-[13px] font-medium text-slate-700'>{label}</span>
    <div className='group relative'>
      <Icon
        size={18}
        className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-500'
      />
      <input
        {...props}
        required
        className='w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-11 text-[14px] text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
      />
      {right}
    </div>
  </label>
)

const Signup = () => {
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)

  const strength = getStrength(form.password)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const  data = await api.post('/signup', form)

alert('Signup Successfully')
      console.log(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex min-h-screen bg-[#F8FAFC]'>
      {/* Left: brand panel */}
      <div className='relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 lg:flex lg:flex-col lg:justify-between lg:p-12'>
        <div className='absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl' />
        <div className='absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl' />

        <div className='relative flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur'>
            <MessageCircle className='text-white' size={22} />
          </div>
          <span className='text-xl font-semibold text-white'>Connectly</span>
        </div>

        <div className='relative'>
          <h2 className='text-6xl font-bold leading-tight tracking-tight text-white'>
            Conversations that<br />feel effortless.
          </h2>
          <p className='mt-4 max-w-md text-[15px] text-indigo-100'>
            Stay close to friends, family and teams with fast, private, real-time messaging.
          </p>

          <ul className='mt-8 space-y-4'>
            {[
              [Zap, 'Instant delivery', 'Messages arrive in real time'],
              [ShieldCheck, 'Private by design', 'Your chats stay yours'],
              [Users, 'Groups & communities', 'Bring everyone together'],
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

        <p className='relative text-[13px] text-indigo-100'>© {new Date().getFullYear()} Connectly. All rights reserved.</p>
      </div>

      {/* Right: form */}
      <div className='flex w-full items-center justify-center px-6 py-10 lg:w-1/2'>
        <div className='w-full max-w-[440px] rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.12)] sm:p-10'>
          <div className='mb-8 text-center'>
            <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30 lg:hidden'>
              <MessageCircle className='text-white' size={24} />
            </div>
            <h1 className='text-[26px] font-bold tracking-tight text-slate-900'>Sign up with Email</h1>
            <p className='mt-2 text-[14px] leading-relaxed text-slate-500'>
              Get chatting with friends and family today by signing up for our chat app!
            </p>
          </div>

          <button
            type='button'
            className='flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50'
          >
            <svg width='18' height='18' viewBox='0 0 48 48'>
              <path fill='#EA4335' d='M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z' />
              <path fill='#4285F4' d='M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z' />
              <path fill='#FBBC05' d='M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z' />
              <path fill='#34A853' d='M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z' />
            </svg>
            Continue with Google
          </button>

          <div className='my-6 flex items-center gap-3'>
            <div className='h-px flex-1 bg-slate-200' />
            <span className='text-[12px] font-medium uppercase tracking-wider text-slate-400'>or</span>
            <div className='h-px flex-1 bg-slate-200' />
          </div>

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <Field label='First name' icon={User} type='text' name='firstname' placeholder='John' value={form.firstname} onChange={handleChange} />
              <Field label='Last name' icon={User} type='text' name='lastname' placeholder='Doe' value={form.lastname} onChange={handleChange} />
            </div>

            <Field label='Email' icon={Mail} type='email' name='email' placeholder='you@example.com' value={form.email} onChange={handleChange} />

            <div>
              <Field
                label='Password'
                icon={Lock}
                type={showPw ? 'text' : 'password'}
                name='password'
                placeholder='At least 8 characters'
                value={form.password}
                onChange={handleChange}
                right={
                  <button
                    type='button'
                    onClick={() => setShowPw(!showPw)}
                    className='absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600'
                    aria-label='Toggle password visibility'
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              {form.password && (
                <div className='mt-2.5'>
                  <div className='flex gap-1.5'>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${i <= strength ? strengthMeta[strength].color : 'bg-slate-200'}`}
                      />
                    ))}
                  </div>
                  <p className='mt-1.5 text-[12px] text-slate-500'>
                    Password strength: <span className='font-semibold text-slate-700'>{strengthMeta[strength].label}</span>
                  </p>
                </div>
              )}
            </div>

            <label className='flex cursor-pointer items-start gap-2.5 pt-1'>
              <input
                type='checkbox'
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className='mt-0.5 h-4 w-4 rounded border-slate-300 accent-indigo-500'
              />
              <span className='text-[13px] leading-snug text-slate-500'>
                I agree to the <a href='#' className='font-medium text-indigo-600 hover:underline'>Terms of Service</a> and{' '}
                <a href='#' className='font-medium text-indigo-600 hover:underline'>Privacy Policy</a>
              </span>
            </label>

            <button
              type='submit'
              disabled={!agree || loading}
              className='w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 py-3 text-[14px] font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:to-violet-600 hover:shadow-indigo-500/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none'
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className='mt-6 text-center text-[14px] text-slate-500'>
            Already have an account?{' '}
            <a href='/login' className='font-semibold text-indigo-600 hover:underline'>Log in</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup