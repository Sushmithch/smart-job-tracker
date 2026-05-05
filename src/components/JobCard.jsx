import React from 'react'

function JobCard ({job,handleEdit,handleDelete,handleStatusChange})  {
  return (
    <div style={{border: "1px solid black", margin:"10px",padding:"10px"}}>
                    <h3>{job.title}</h3>
                    <p>{job.company}</p>
                    <select value={job.status} onChange={(e)=> handleStatusChange(job.id,e.target.value)}>
                        <option value=""></option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Offer">Offer</option>
                    </select>
                    <p>Status:{job.status}</p>
                    <button onClick={()=>handleEdit(job)}>edit</button>
                    <button onClick={()=>handleDelete(job.id)}>Delete</button>

                </div>
    
  )
}

export default JobCard