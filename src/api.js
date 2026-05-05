import axios from "axios";

const API="https://69f9935ec509a40d3aa2b02a.mockapi.io/job-api/jobs"

export const getJobs=async()=> {
    const res= await axios.get(API)
    return res.data;
}

export const addJobs=(job)=> axios.post(API,job)

export const deleteJobs=(id)=>axios.delete(`${API}/${id}`)

export const editJobs=(id,job)=>axios.put(`${API}/${id}`,job)