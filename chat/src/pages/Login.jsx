import React, { useState,useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, MessageCircle, AlertCircle, Zap, ShieldCheck, Users  } from 'lucide-react'
import api from '../api/axios'
import AuthField from '../components/AuthField'
import { GlobalContext } from '../context/Context'

const Login = () => {
  const navigate = useNavigate()
   const { dispatch } = useContext(GlobalContext)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mode,setMode] = useState()
  const [forgetpass,setForgetpass] = useState({
    email: '',  
    otp: '',  
    step : 1
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // backend se expected response: { token, user }
      const { data } = await api.post('/login', form)
dispatch({
  type: "USER_LOGIN",
  user: data.user
});

alert('Login successful')
      navigate('/')
    } catch (err) {
     console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const forgetPassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // backend se expected response: { message }     

      const otpRespone = await api.post("/forget-password" , forgetpass);
      console.log("OTP Response:", otpRespone.data);
      setLoading(false);
setForgetpass((prev)=>({ ...prev, step: prev.step +1 }));

    }catch (err) {
console.log(err)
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
            Welcome back,<br />let's pick up where<br />you left off.
          </h2>
          <p className='mt-4 max-w-md text-[15px] text-indigo-100'>
            Your friends, groups and conversations are waiting for you.
          </p>

          {/* floating chat preview */}
          <div className='mt-8 max-w-sm space-y-3'>
            <div className='w-fit rounded-2xl rounded-bl-md bg-white/15 px-4 py-2.5 text-[14px] text-white backdrop-blur'>
              Hey! Are we still on for tonight? 🎉
            </div>
            <div className='ml-auto w-fit rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-[14px] text-slate-800 shadow-lg'>
              Absolutely, see you at 8!
            </div>
          </div>
        </div>

        <ul className='relative flex gap-6 text-[13px] text-indigo-100'>
          <li className='flex items-center gap-2'><Zap size={16} /> Real-time</li>
          <li className='flex items-center gap-2'><ShieldCheck size={16} /> Secure</li>
          <li className='flex items-center gap-2'><Users size={16} /> Groups</li>
        </ul>
      </div>
{mode == 'Forget' ?
<div className='flex w-full items-center justify-center px-6 py-10 lg:w-1/2'>
        <div className='w-full max-w-[420px] rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.12)] sm:p-10'>
          <div className='mb-8 text-center'>
            <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30 lg:hidden'>
              <MessageCircle className='text-white' size={24} />
            </div>
            <h1 className='text-[26px] font-bold tracking-tight text-slate-900'>Forget Password</h1>
            <p className='mt-2 text-[14px] text-slate-500'>Enter your email to reset your password.</p>
          </div>

          {error && (
            <div className='mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-600'>
              <AlertCircle size={17} className='mt-0.5 shrink-0' />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={forgetPassword} className='space-y-4'>

            {forgetpass.step == 1 ?
            <AuthField
              label='Email'
              icon={Mail}
              type='email'
              name='email'
              placeholder='you@example.com'
              autoComplete='email'
              value={forgetpass.email}
              onChange={(e)=>setForgetpass({ ...forgetpass, email: e.target.value })}
            /> :null}

            {forgetpass.step == 2 ?
<AuthField
              label='OTP'
              icon={ShieldCheck}
              type='text'
              name='otp'
              placeholder='Enter OTP'
              autoComplete='off'
              value={forgetpass.otp}
              onChange={(e)=>setForgetpass({ ...forgetpass, otp: e.target.value })}
            />:null}
          
            <button
              type='submit'
              disabled={loading}
              className='flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 py-3 text-[14px] font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:to-violet-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none'
            >
              {loading && (
                <span className='h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white' />
              )}
              {loading ? 'Sending OTP...' : 'Send OTP to Your Email'}
            </button>
          </form>

          <p className='mt-6 text-center text-[14px] text-slate-500'>
            Go Back to?{' '}
            <Link onClick={() => setMode('login')} className='font-semibold text-indigo-600 hover:underline'>Login</Link>
          </p>
        </div>
      </div>
    
:

<div className='flex w-full items-center justify-center px-6 py-10 lg:w-1/2'>
        <div className='w-full max-w-[420px] rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.12)] sm:p-10'>
          <div className='mb-8 text-center'>
            <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30 lg:hidden'>
              <MessageCircle className='text-white' size={24} />
            </div>
            <h1 className='text-[26px] font-bold tracking-tight text-slate-900'>Log in to Connectly</h1>
            <p className='mt-2 text-[14px] text-slate-500'>Enter your email and password to continue.</p>
          </div>

          {error && (
            <div className='mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-600'>
              <AlertCircle size={17} className='mt-0.5 shrink-0' />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <AuthField
              label='Email'
              icon={Mail}
              type='email'
              name='email'
              placeholder='you@example.com'
              autoComplete='email'
              value={form.email}
              onChange={handleChange}
            />

            <AuthField
              label='Password'
              icon={Lock}
              type={showPw ? 'text' : 'password'}
              name='password'
              placeholder='Enter your password'
              autoComplete='current-password'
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

            <div className='flex items-center justify-between pt-1'>
              <label className='flex cursor-pointer items-center gap-2'>
                <input
                  type='checkbox'
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className='h-4 w-4 rounded border-slate-300 accent-indigo-500'
                />
                <span className='text-[13px] text-slate-600'>Remember me</span>
              </label>
              <Link onClick={() => setMode('Forget')} className='text-[13px] font-medium text-indigo-600 hover:underline'>
                Forgot password?
              </Link>
            </div>

            <button
              type='submit'
              disabled={loading}
              className='flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 py-3 text-[14px] font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:to-violet-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none'
            >
              {loading && (
                <span className='h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white' />
              )}
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <p className='mt-6 text-center text-[14px] text-slate-500'>
            Don't have an account?{' '}
            <Link to='/signup' className='font-semibold text-indigo-600 hover:underline'>Sign up</Link>
          </p>
        </div>
      </div>
    
}
      {/* Right: form */}
  </div>    
  )
}

export default Login