import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'


function Sidebar() {
  return (
    <>
   
        <div className='bg-primary' style={{height:"100%",width:"100px"}}>
          <Link to={"/AdminDashboard"}><Button style={{marginLeft:"20px",justifyContent:'space-between',marginTop:"30px"}} ><i class="fa-solid fa-folder"></i></Button></Link>
          <Link to={"/Addbook"}><Button style={{marginLeft:"20px",justifyContent:'space-between',marginTop:"30px"}} ><i class="fa-solid fa-plus"></i></Button></Link>
          <Link to={"/Editbook"}><Button style={{marginLeft:"20px",justifyContent:'space-between',marginTop:"30px"}} ><i class="fa-solid fa-pen-to-square"></i></Button></Link>
          <Link to={"/adminorder"}><Button style={{marginLeft:"20px",justifyContent:'space-between',marginTop:"30px"}} ><i class="fa-solid fa-clock-rotate-left"></i></Button></Link>
        
        </div>
   
     
    </>



 
  )
}
  

export default Sidebar