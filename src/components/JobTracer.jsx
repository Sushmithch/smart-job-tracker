import React, {  useEffect, useState } from 'react'
import JobCard from './JobCard';
import JobForm from './JobForm';
import NavBar from './NavBar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Jobs from '../pages/Jobs';
import AddJob from '../pages/AddJob';
import Dashboard from '../pages/Dashboard';
import { addJobs, deleteJobs, editJobs, getJobs } from '../api';

const JobTracer = () => {
    const [jobs,setJobs]=useState([]);
    const [title,setTitle]=useState("")
    const [company,setCompany]=useState("");
    const [editId,setEditId]=useState(null);
    const [searchTerm,setSearchTerm]=useState("")
    const [filterStatus,setFilterStatus]=useState("All")


    useEffect(()=>{
        fetchJobs();
    },[])

    const fetchJobs=async()=>{
    
            const res=await getJobs();
            setJobs(res);
             
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        if(!title || !company) return;
        const jobData={
            title,
            company,
            status:"Applied"
        }
        if(editId){
            // const updatedJobs=jobs.map((job)=>
            // job.id === editId ? {...job,title,company} : job
            // );
            // setJobs(updatedJobs);
            // setEditId(null);
            await editJobs(editId,jobData);
            setEditId(null)
        }
        else{
        // const newJob={
        //     id:Date.now(),
        //     title,
        //     company,
        //     status:"Applied"
        // }
        // setJobs([...jobs,newJob]);
        await addJobs(jobData)
         }
         fetchJobs();
        setTitle("");
        setCompany("");
        
    }
    const handleDelete=async(id)=>{
        // setJobs(jobs.filter((job)=> job.id!==id))
        await deleteJobs(id);
        fetchJobs();
    }
    const handleEdit=(job)=>{
        setTitle(job.title);
        setCompany(job.company);
        setEditId(job.id)
    }
    const handleStatusChange=async(id,newStatus)=>{
        // const updatedJob=jobs.map((job)=>
        // job.id===id ? {...job,status:newStatus}:job);
        // setJobs(updatedJob);
        const job=jobs.find(job=>job.id===id);
        await editJobs(id,{...job,status:newStatus});
        fetchJobs();
    }
    
  return (
    <BrowserRouter>
    <div style={{padding:"20px"}}>
        <h1>Smart Job Tracker</h1>
        <NavBar/>
        <Routes>
            <Route path="/" element={<Home/>}/>

            <Route path="/jobs" element={<Jobs jobs={jobs} handleEdit={handleEdit} handleDelete={handleDelete} 
            handleStatusChange={handleStatusChange} searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} filterStatus={filterStatus} setFilterStatus={setFilterStatus}/>}/>

            <Route path="/add-job" element={<AddJob title={title} company={company} setTitle={setTitle} setCompany={setCompany}
            handleSubmit={handleSubmit} editId={editId}/>}/>

            <Route path="/Dashboard" element={<Dashboard jobs={jobs}/>}/>
        </Routes>

    </div>
    </BrowserRouter>
  )
}

export default JobTracer