import React from 'react';
import SERVER_URL from '../../Services/serverurl';
import { Button, Card, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addToCart } from '../../reduc/Slice/CartSlice';


function Bookdisplay({ disbook }) {
  const dispatch = useDispatch();

 const handleAddToCart = (product) => {
   const cart = JSON.parse(localStorage.getItem("cartitem")) || [];
 
   const exists = cart.some((item) => item._id === product._id);
 
   if (exists) {
     toast.error(`${product.title}  already exists in your cart!`, {
       toastId: `exists-${product._id}`,
     });
     return;
   }
 
   dispatch(addToCart(product));
   toast.success(`${product.title} added to cart!`, {
     toastId: `added-${product._id}`,
   });
 };

  return (
    <Col lg={3} md={6} sm={12}>
      <Card style={{ width: '12rem' }} className='mt-4'>
        <Link>
  <Card.Img
    variant="top"
    src={`${SERVER_URL}/Uploads/${disbook.coverImage}`}
    height={250}
  />
</Link>

        <Card.Body>
          <Card.Title className="text-center">{disbook.title}</Card.Title>
          <Button 
            onClick={() => handleAddToCart(disbook)}
            variant="primary"
            className="mt-2 ms-3"
          >
            Add To Cart
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Bookdisplay;
