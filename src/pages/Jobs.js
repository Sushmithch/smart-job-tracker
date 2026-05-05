import React from 'react'
import JobCard from '../components/JobCard'

const Jobs = ({jobs,handleEdit,handleDelete,handleStatusChange,searchTerm,setSearchTerm,filterStatus,setFilterStatus}) => {
    const filteredJobs=jobs.filter((job)=>{
        const matchSearch=job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.toLowerCase().includes(searchTerm.toLowerCase())

        const matchStatus=
        filterStatus=== "All" || job.status === filterStatus;

        return matchSearch && matchStatus;
    })
  return (
    <div>
        <h2>Jobs</h2>
        <div style={{marginBottom:"20px"}}>
                    <input type='text' placeholder='Search by title or company' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
                    <select value={filterStatus} onChange={(e)=>setFilterStatus(e.target.value)} style={{marginLeft:"10px"}}>
                        <option value="All">All</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Offer">Offer</option>
                    </select>
                </div>
                <hr/>
                <h2> Jobs</h2>
                { filteredJobs.length===0?(
                    <p>No jobs added</p>
                ):(
                    filteredJobs.map((job)=>{
                         return <JobCard key={job.id} job={job} handleEdit={handleEdit}
                         handleDelete={handleDelete} handleStatusChange={handleStatusChange}/>
                    })
                )
                }
    </div>
  )
}

export default Jobs