import { useState } from 'react'
import api from '../api/axios';

const ApplicationForm = ({ onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    dateApplied: '',
    notes: ''
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev, [name]: value
    }))
  };
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true);
      console.log(formData);
      const newApplication = await api.post('/api/jobs', formData);
      onAdd(newApplication.data.data);
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        dateApplied: '',
        notes: ''
      });
    }
    catch (err) {
      console.error(err);
    }
    finally {
      setIsAdding(false);
    }
  };

  return (
    <div className='py-12 md:py-16'>
      <div className='max-w-6xl mx-auto px-6'>
        <div className='mb-8 border-b border-slate-200 pb-4 space-y-2'>
          <h2 className='text-2xl md:text-3xl font-display font-extrabold tracking-tight text-txt-main '>Application Form</h2>
          <p className='text-sm font-normal text-txt-sub font-body max-w-xl'>Fill out the form below to add a new job application.</p>
        </div>
        <form action="" onSubmit={ handleSubmit } className='bg-app-surface border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6'>
          <h3 className='text-lg font-display font-bold text-txt-main mb-4'>Add New Application</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label htmlFor="company" className='text-xs font-display font-semibold tracking-wider text-txt-sub mb-1.5 block'>Company</label>
              <input type="text" name="company" id="company" className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 
                text-txt-main font-body text-sm outline-none transition-all duration-200 focus:bg-white focus:border-app-accent focus:ring-2 
                focus:ring-app-accent/10' onChange={ handleChange } value={ formData.company } required/>
            </div>
            <div>
              <label htmlFor="role" className='text-xs font-display font-semibold tracking-wider text-txt-sub mb-1.5 block'>Role</label>
              <input type="text" name="role" id="role" className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 
                text-txt-main font-body text-sm outline-none transition-all duration-200 focus:bg-white focus:border-app-accent focus:ring-2 
                  focus:ring-app-accent/10' onChange={ handleChange } value={ formData.role } required/>
            </div>
            <div>
              <label htmlFor="status" className='text-xs font-display font-semibold tracking-wider text-txt-sub mb-1.5 block'>Status</label>
              <select name="status" id="status" className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-txt-main 
                font-body text-sm outline-none transition-all duration-200 focus:bg-white focus:border-app-accent focus:ring-2 
                focus:ring-app-accent/10' onChange={ handleChange } value={ formData.status } required> 
                <option value="">Select Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label htmlFor="dateApplied" className='text-xs font-display font-semibold tracking-wider text-txt-sub mb-1.5 block'>Date</label>
              <input type="date" name="dateApplied" id="dateApplied" className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 
                text-txt-main font-body text-sm outline-none transition-all duration-200 focus:bg-white focus:border-app-accent focus:ring-2 
                  focus:ring-app-accent/10' onChange={ handleChange } value={ formData.dateApplied } required/>
            </div>
          </div>
          <div>
            <label htmlFor="notes" className='text-xs font-display font-semibold tracking-wider text-txt-sub mb-1.5 block'>Notes</label>
            <textarea name="notes" id="notes" rows={ 3 } className='w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 
              text-txt-main font-body text-sm outline-none transition-all duration-200 focus:bg-white focus:border-app-accent focus:ring-2 
              focus:ring-app-accent/10' onChange={ handleChange } value={ formData.notes }
            ></textarea>
          </div>
          <button type='submit' className='bg-app-accent text-white px-5 py-3 rounded-xl font-body font-medium text-sm hover:bg-indigo-700
            transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full flex items-center justify-center' disabled={ isAdding }
          >{ isAdding ? "Adding..." : "Add Application" }</button>
        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
