import React from 'react'
import { Link, Links } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav style={{marginBottom:"20px"}}>
        <Link to="/" style={{marginRight:"10px"}}>Home</Link>
        <Link to="/jobs" style={{marginRight:"10px"}}>Jobs</Link>
        <Link to="/add-job" style={{marginRight:"10px"}}>Add Job</Link>
        <Link to="/Dashboard">Dashboard</Link>
    </nav>
  )
}

export default NavBar