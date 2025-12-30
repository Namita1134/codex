import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import {  useNavigate } from 'react-router-dom';
import { getallbookAPI } from '../../Services/allAPI';




function Adminheader() {
  const navigate = useNavigate()
  const logout = () => {
    sessionStorage.clear()
    navigate('/')
  }


  // const[search,setsearch]=useState("")
  // console.log(search);

  //  const getbook=async()=>{
  //     try{
  //       const result =await getallbookAPI(search)
  //       console.log(result);
  //       setdisbook(result.data)
        
  
  //     }
  //     catch(err){
  //       console.log(err);
        
  //     }
  
  //   }
  //   useEffect(() => {

  //     getbook()
     
  //   }, [])
    
  
  return (
    <>
      <Navbar expand="lg" className="bg-primary">
        <Container>
          <Navbar.Brand href="#Landing"><h5 className='text-light'>Zariya Jewels</h5></Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">


           

            {/* login out */}

            <div className='d-flex gap-3 text-light ' style={{marginLeft:"1000px"}} >
              <i onClick={logout} class="fa-solid fa-right-from-bracket"></i>







            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    </>
  )
}

export default Adminheader