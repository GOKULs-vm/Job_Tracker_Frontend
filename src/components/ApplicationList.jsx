import React from 'react'
import ApplicationCard from './ApplicationCard'

const ApplicationList = ({ applications, onUpdate, onDelete }) => {
  return (
    <div className='py-12 md:py-16'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <div className='mb-8 border-b border-slate-200 pb-4 space-y-2'>
          <h2 className='text-2xl md:text-3xl font-display font-extrabold tracking-tight text-txt-main '>Application List</h2>
          <p className='text-sm font-normal text-txt-sub font-body max-w-xl'>Your total number of job applications: { applications?.length }</p>
        </div>
        {
        !applications || applications.length === 0 ? (
          <div className='text-center py-12 px-6 bg-app-surface border border-slate-200 rounded-2xl shadow-sm max-w-xl mx-auto flex flex-col
            items-center justify-between space-y-3'
          >
            <p className='font-body text-base text-txt-sub'>No job applications tracked yet. Use the dashboard form above to add your first 
              job position!
            </p>
          </div> 
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
            {
              applications?.map((application) => (
                <ApplicationCard key={ application._id } application={ application } onUpdate={ onUpdate } onDelete={ onDelete } />
              ))
            }
          </div>
        )
      }
      </div>
    </div>
  )
}

export default ApplicationList
