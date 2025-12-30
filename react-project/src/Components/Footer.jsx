import React from 'react'
import { Link } from 'react-router-dom'
import footerlogo from '../assets/footer-logo.png'


function Footer() {
  return (
    <>

    <div className='row' style={{marginTop:"60px"}}>
      <div className='col-lg-4  ps-5 text-primary'>
       <div className='d-flex'> 
        <img src="" alt="" width={'30px'}  style={{fontFamily:"Indie Flower"}} />
        <h5 className='ps-2 text-primary'>The Zariya</h5>
        </div>
        <div className='text-primary ms-5'>
          <img src="" alt="" width={"100px"}/>
        </div>
       
      </div>
      <div className='col-lg-2'>

        <div>
          <h5 className='text-primary'>Links</h5>
          <div className='mt-4'>
          <Link className='text-decoration-none  d-block text-primary ' to={'/'}>Landing</Link>
           <Link className='text-decoration-none  d-block text-primary ' to={'/'}>Home</Link>
          <Link className='text-decoration-none d-block text-primary' to={'/'}>Orders</Link>
          </div>

        </div>

      </div>
      <div className='col-lg-2'>

         <div>
          <h5 className='text-primary'>Guides</h5>
          <div className='mt-4'>
          <Link className='text-decoration-none d-block text-primary ' to={'/'}>React</Link>
           <Link className='text-decoration-none d-block text-primary' to={'/'}>React-Router</Link>
          <Link className='text-decoration-none  d-block text-primary ' to={'/'}>React -Bootstrap</Link>
          </div>

        </div> 

       </div> 
       <div className='col-lg-4'>
        <div>
          <h5 className='text-primary'>Contacts Us</h5>
          <div className='mt-4 d-flex'>
            <input type="text" placeholder='enter email' className='form-control' style={{width:"300px"}} />
            <button className='btn ms-1 '><i class="fa-solid fa-arrow-right"></i></button>

          </div>
        </div>

        <div className='ms-5 d-flex'>
          <div className=' ps-2'>
          <i class="fa-brands fa-github text-primary"></i>
          </div>
          <div className=' ps-2'>
          <i class="fa-brands fa-linkedin text-primary"></i>
          </div>
          <div className=' ps-2'>
          <i class="fa-brands fa-facebook text-primary"></i>
          </div>
          
        <div className=' ps-2'>
          <i class="fa-brands fa-twitter text-primary"></i>
          </div>
          <div className=' ps-2'>
          <i class="fa-brands fa-instagram text-primary"></i>
          </div>
          <div className=' ps-2'>
          <i class="fa-solid fa-phone text-primary"></i>
          </div>

        </div>

      </div>

    </div>
    

    
    </>
  )
}

export default Footer