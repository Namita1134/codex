import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {  Link } from 'react-router-dom';

function Navhead() {
  return (
    <>
     <Navbar expand="lg" className="bg-primary" style={{height:"60px"}}>
        <Container>
          <Navbar.Brand className="text-light" href="/home"><img src="" alt="" width={'30px'} style={{ fontFamily: "Indie Flower" }} />Zariya Jewels</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">


            {/* <div style={{ maxWidth: "170px", margin: "auto", alignItems: "center", marginright: "160px" }}>
              <input
                type="text"
                placeholder=" Search here Book Name..."
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "20px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              />

            </div> */}

            {/* login */}

           
              <div className="d-flex align-items-center gap-4"style={{marginLeft:"850px"}}>
              {/* User dropdown */}
              <NavDropdown 
                title={<i className="fa-solid fa-user fs-5 "></i>}
                id="nav-dropdown text-light"
                className="m-0 p-0 text-light"
              >
                <NavDropdown.Item as={Link} to="/login">LOG IN</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/register">REGISTER</NavDropdown.Item>

                
              </NavDropdown>
               

             
            </div>
           

              
            
           
          </Navbar.Collapse>
        </Container>
      </Navbar>



    </>
  )
}

export default Navhead