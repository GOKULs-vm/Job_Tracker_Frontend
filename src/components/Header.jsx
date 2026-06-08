import React from 'react'

const Header = () => {
  return (
    <header className='w-full mb-10 pt-4 '>
      <div className='flex flex-col space-y-2 text-left md:text-center px-6 max-w-6xl mx-auto border-b border-slate-200 pb-4'>
        <h1 className='text-3xl md:text-4xl font-display font-extrabold tracking-tight text-txt-main '>Job Tracker 
            <span className='text-app-accent'> Dashboard</span>
        </h1>
        <p className='text-base font-normal text-txt-sub font-body max-w-xl md:mx-auto'>Track your job search journey, manage interviews, and 
            organize your applications in one workspace.</p>
        <span className='bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2 py-0.5 rounded-md inline-flex items-center gap-1.5
            font-medium w-fit'
        >
            Live Sync Active
        </span>
      </div>
    </header>
  )
}

export default Header
