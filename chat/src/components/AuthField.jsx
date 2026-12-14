import React from 'react'

const AuthField = ({ label, icon: Icon, right, ...props }) => (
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

export default AuthField