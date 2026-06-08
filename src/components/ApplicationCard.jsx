import { useState } from 'react'
import api from '../api/axios';

const ApplicationCard = ({ application, onUpdate, onDelete }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

   const statusStyles = {
    Applied: 'bg-blue-50 text-blue-700 border-blue-200',
    'Interview Scheduled': 'bg-amber-50 text-amber-700 border-amber-200',
    Offered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Rejected: 'bg-rose-50 text-rose-700 border-rose-200'
   };

   const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      setIsUpdating(true);
      const updatedApplication = await api.put(`/api/jobs/${ application._id }`, { status: newStatus });
      onUpdate(updatedApplication.data.data);
    }
    catch (err) {
      console.error('Status modification framework failed:', err);
      alert('Failed to modify application status. Please try again.')
    }
    finally {
      setIsUpdating(false);
    }
   };

   const handleDeleteChange = async () => {
    if (window.confirm('Are you sure you want to permanently delete this application record?')) {
      try {
        setIsDeleting(true);
        await api.delete(`/api/jobs/${ application._id }`);
        onDelete(application._id);
        setIsDeleting(false);
      }
      catch (err) {
        console.error('Destructive deletion sequence encountered an issue:', err);
        alert('Failed to delete application record. Please try again.');
        setIsDeleting(false);
      }
    }
   };
  
  return (
    <div className='bg-app-surface border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col space-y-4 
      justify-between relative'
    >
      <div className='flex justify-between items-start gap-4 min-w-0'>
        <div className='flex-1 min-w-0'>
          <h3 className='text-lg font-display font-bold text-txt-main tracking-tight wrap-break-word'>{ application.role }</h3>
          <p className='text-sm font-body text-txt-sub font-medium wrap-break-word'>{ application.company }</p>
        </div>
        <span className={`whitespace-nowrap shrink-0 px-2 sm:px-2.5 py-1 text-[10px] sm:text-xs rounded-full border font-medium 
          ${ statusStyles[application.status] } `}
        >{ application.status }</span>
      </div>
      <div>
        <span className='text-xs font-body text-txt-light flex items-center'>{ new Date(application.dateApplied).toLocaleDateString('en-US', 
          { year: 'numeric', month: 'short', day: 'numeric' }) }</span>
        {
          application.notes && (
            <p className='bg-slate-50 border border-slate-100 p-3 rounded-xl text-xs font-body text-txt-sub italic leading-relaxed mt-2'>
              { application.notes }</p>
          )
        }
      </div>
      <div className='flex items-center gap-2 sm:gap-3 pt-4 border-t border-slate-100 mt-auto min-w-0'>
        <select name="" id="" className='flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-body font-medium 
          text-txt-main outline-none focus:border-app-accent cursor-pointer' value={ application.status } disabled={ isUpdating || isDeleting }
          onChange={ handleStatusChange }
        >
          <option value="Applied">Applied</option>
          <option value="Interview Scheduled">Interview Scheduled</option>
          <option value="Offered">Offered</option>
          <option value="Rejected">Rejected</option>
        </select>
        <button className='shrink-0 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 p-2 
          rounded-lg transition-colors duration-200' disabled={ isDeleting || isUpdating } onClick={ handleDeleteChange }
        >
          { isDeleting ? 'Dropping...' : 'Delete' }
        </button>
      </div>
    </div>
  )
}

export default ApplicationCard
