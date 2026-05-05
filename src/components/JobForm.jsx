import React from 'react'

function JobForm({title,company,setTitle,setCompany,editId,handleSubmit}) {
  return (
     <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Job Title' onChange={(e)=> setTitle(e.target.value)} value={title}/>
            <input type='text' placeholder='Company' onChange={(e)=> setCompany(e.target.value)} value={company}/>
            <button type='submit'>
                {editId?"update Job":"Add Job"}</button>
        </form>
  )
}

export default JobForm