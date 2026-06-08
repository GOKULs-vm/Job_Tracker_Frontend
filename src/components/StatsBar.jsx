import React from 'react'

const StatsBar = ({ applications }) => {
  const safeApplications = applications || [];
  const totalApplications = safeApplications.length;
  const interviewCount = safeApplications.filter(app => app.status === 'Interview Scheduled').length;
  const offerCount = safeApplications.filter(app => app.status === 'Offered').length;
  const rejectedCount = safeApplications.filter(app => app.status === 'Rejected').length;

  const statsData = [
    { label: 'Total Applications', value: totalApplications, styles: 'border-slate-200 text-txt-main bg-slate-50/50' },
    { label: 'Interview Scheduled', value: interviewCount, styles: 'border-amber-200 text-amber-700 bg-amber-50/40' },
    { label: 'Offered', value: offerCount, styles: 'border-emerald-200 text-emerald-700 bg-emerald-50/40' },
    { label: 'Rejected', value: rejectedCount, styles: 'border-rose-200 text-rose-700 bg-rose-50/40' },
  ]

  return (
    <div className='py-12 md:py-16'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <div className='mb-8 border-b border-slate-200 pb-4 space-y-2'>
          <h2 className='text-2xl md:text-3xl font-display font-extrabold tracking-tight text-txt-main '>Stats History</h2>
          <p className='text-sm font-normal text-txt-sub font-body max-w-xl'>Here are the current states of your job applications.</p>
        </div>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 '>
          {
            statsData?.map((stat, index) => (
              <div className={` bg-app-surface border p-5 rounded-2xl shadow-sm flex flex-col justify-center space-y-1 transition-all duration-200
                ${ stat.styles } `} key={ index }
              >
                <span className='text-2xl md:text-3xl font-display font-extrabold tracking-tight'>{ stat.value }</span>
                <span className='text-xs font-body font-medium tracking-wide text-txt-sub'>{ stat.label }</span>
              </div>
            ))
          }
        </div>
      </div>
      
    </div>
  )
}

export default StatsBar
