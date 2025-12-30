import React from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import { Badge, NavDropdown } from 'react-bootstrap';
import { useSelector } from 'react-redux';



function Header() {
   const navigate=useNavigate()
  const logout=()=>{
    sessionStorage.clear()
    navigate('/')
  }
  const cartitem = useSelector((state) => state.cart.cartitem);

  return (
    <Navbar bg="primary" variant="dark" expand="lg" style={{height:"45px"}}>
      <Container>
        <Link to="/" className="navbar-brand text-light">
          Zariya Jewels
        </Link>
          

               <div className="d-flex align-items-center gap-4"style={{marginRight:"-800px"}}>
                            {/* User dropdown */}
                            <NavDropdown 
                              title={<i className="fa-solid fa-user fs-5 "></i>}
                              id="nav-dropdown text-light"
                              className="m-0 p-0 text-light"
                            >
                               <NavDropdown.Item as={Link} >ORDERS</NavDropdown.Item>
                <NavDropdown.Item as={Link} >CART</NavDropdown.Item>
                <NavDropdown.Item as={Link} >CHECKOUT</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item>
                  <button onClick={logout} className="btn text-dark">LOGOUT</button>
                </NavDropdown.Item>
                              
                            </NavDropdown>
                             
              
                           
                          </div>
                         
        <Link  className="text-light position-relative">
          <i className="fa-solid fa-cart-shopping fs-4"></i>
          {cartitem.length > 0 && (
            <Badge
              bg="primary"
              pill
              style={{ position: 'absolute', top: '-5px', right: '-10px' }}
            >
              {cartitem.length}
            </Badge>
          )}
        </Link>
      </Container>
    </Navbar>
  );
}

export default Header;
