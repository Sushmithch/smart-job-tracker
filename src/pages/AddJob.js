import React from 'react'
import JobForm from '../components/JobForm'

const AddJob = ({title,company,setTitle,setCompany,editId,handleSubmit}) => {
  return (
    <div>
        <h2>Add Job</h2>
        <JobForm title={title} company={company} setTitle={setTitle} 
        setCompany={setCompany} editId={editId} handleSubmit={handleSubmit}/>
        
    </div>
  )
}

export default AddJob