import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import banner from '../assets/banner.png'
import Footer from '../Components/Footer'
import Navhead from '../Components/Navhead'







function Landing() {
  return (
    <>
    <Navhead/>
 
     {/* first section */}
            <Row>
                <Col lg={6} md={6} sm={12}>

                    <div className='mt-5 '>
                        <h1 style={{ fontFamily: "Dancing Script" }} className='ms-5'> The Zariya </h1>
                        <p style={{ fontFamily: "Alumni Sans SC", fontSize: "25px" }} className='ms-5'>Discover timeless elegance with our handcrafted jewellery, designed to add a touch of sparkle to every moment. From delicate everyday pieces to stunning statement designs, each creation blends premium quality with modern style.</p>
                       
                                 <Link to={"/login"}>   <button className='btn btn-primary ms-5'>Get Started</button></Link>
                               
                       

                    </div>

                </Col>

                <Col md={6} sm={12}>
                    <img src="https://www.caratlane.com/blog/wp-content/uploads/2025/05/light-weight-gold-jewellery.jpg" alt="" className='img-fluid mt-3'width={"480px"} />
                </Col>

            </Row>
            <div>
                <h4 className='text-center text-primary mt-5'>WHY THE ZARIYA?</h4>
                <h1 className='text-center text-dark' style={{fontFamily: "Alumni Sans SC"}}>What you'll achieve From<br />Zariya</h1>

                <div className='row'>
                    <div className='col-lg-6'>
                        <img src="https://media.istockphoto.com/id/517237166/photo/fashion-portrait-of-young-beautiful-woman-with-jewelry.jpg?s=612x612&w=0&k=20&c=Cnjyv3IRNn3rG1KIevkqaOBfa2uAwRi560l8q50YLlA=" alt="" width={"500px"} style={{marginLeft:"50px",marginTop:"30px"}} />

                    </div>
                    <div className='col-lg-3 mt-5'>
                        <Col lg={4} md={6} sm={12}>
                        <Card style={{ width: '16rem', alignItems: 'center' }}>
                            <i class="fa-solid fa-calendar-days text-dark text-center mt-2"></i>
                            <h3 className='text-dark'>Our Story</h3>
                            <p className='mx-1'>We create elegant jewellery that blends timeless tradition with modern design, crafted to make every moment special.</p>
                            <Card.Body>
                                <Card.Title style={{ alignItems: 'center' }} className='text-warning'>
                                    




                                </Card.Title>
                               
                            </Card.Body>
                        </Card>

                    </Col>


                    </div>
                     <div className='col-lg-3 mt-5'>
                        <Col lg={4} md={6} sm={12}>
                        <Card style={{ width: '16rem', alignItems: 'center' }}>
                           
                           <i class="fa-solid fa-thumbs-up text-center text-dark mt-2"></i>
                            <h3 className='text-dark'>Premium Quality</h3>
                            <p className='mx-1'>Each piece is made using high-quality materials to ensure durability, comfort, and lasting brilliance.</p>
                            <Card.Body>
                                <Card.Title style={{ alignItems: 'center' }} className='text-warning'>
                                    




                                </Card.Title>
                               
                            </Card.Body>
                        </Card>

                    </Col>


                    </div>

                    {/* <div className='row'>
                        <div className='col-lg-6 '>

                        </div>
                        <div className='col-lg-3'>
                             <Col lg={4} md={6} sm={12}>
                        <Card style={{ width: '16rem', alignItems: 'center' }}>
                           
<i class="fa-solid fa-bullseye text-center text-dark mt-2"></i>                            <h3 className='text-dark'>Craftsmanship</h3>
                            <p className='mx-1'>We are committed to responsible sourcing and ethical practices in every step of our process.</p>
                            <Card.Body>
                                <Card.Title style={{ alignItems: 'center' }} className='text-warning'>
                                    




                                </Card.Title>
                               
                            </Card.Body>
                        </Card>

                    </Col>

                        </div>
                         <div className='col-lg-3'>
                             <Col lg={4} md={6} sm={12}>
                        <Card style={{ width: '16rem', alignItems: 'center' }}>
                           
<i class="fa-solid fa-eye text-center text-dark mt-2"></i>                        
    <h3 className='text-dark'>Vision</h3>
                            <p className='mx-1'>Vision is the ability to see beyond the present and imagine a better future. </p>
                            <Card.Body>
                                <Card.Title style={{ alignItems: 'center' }} className='text-warning'>
                                    




                                </Card.Title>
                               
                            </Card.Body>
                        </Card>

                    </Col>

                        </div>
                       

                    </div> */}
                    
                    
                    

                </div>
            </div>
            {/* <Footer/> */}





    </>
  )
}

export default Landing