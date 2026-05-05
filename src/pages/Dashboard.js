import React from 'react'

const Dashboard = ({jobs}) => {
    const total=jobs.length;
    const applied=jobs.filter(job=>job.status==="Applied").length;
    const Interview=jobs.filter(job=>job.status==="Interview").length;
    const rejected=jobs.filter(job=>job.status==="Rejected").length;
    const offer=jobs.filter(job=>job.status==="Offer").length;

    const cardStyle={
        padding: "20px",
        borderRadius:"10px",
        border:"1px solid #ddd",
        width:"150px",
        textAlign:"center",
        boxShadow:"0 2px 5px rgba(0,0,0,0.1)"
    }
  return (
    <div> 
        <h2>Dashboard</h2>
        <div style={{display:"flex",gap:"20px"}}>
            <div style={cardStyle}>Total:{total}</div>
            <div style={cardStyle}>Applied:{applied}</div>
            <div style={cardStyle}>Interview:{Interview}</div>
            <div style={cardStyle}>Rejected:{rejected}</div>
            <div style={cardStyle}>Offer:{offer}</div>
        </div>
    </div>
  )
}

export default Dashboard