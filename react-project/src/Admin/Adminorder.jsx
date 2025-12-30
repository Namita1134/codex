import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";

function Adminorder() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load orders
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orderHistory")) || [];
    setOrders(savedOrders);
  }, []);

  const handleViewMore = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, orderStatus: newStatus } : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orderHistory", JSON.stringify(updatedOrders));

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
    }
  };

  return (
    <>
      <div className="row">
        <div className="col-lg-12">
          <h3 className="text-center text-primary mt-3">Orders Details</h3>

          <Table striped bordered hover className="text-center mt-3">
            <thead>
              <tr>
                <th>#</th>
                <th>User Name</th>
                <th>Title</th>
                <th>Price</th>
                <th>Payment Mode</th>
                <th>Payment Status</th>
                <th>Order Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.map((order, orderIndex) =>
                  order.items.map((book, bookIndex) => (
                    <tr key={`${orderIndex}-${bookIndex}`}>
                      <td>{orderIndex + 1}</td>
                      <td>{order.name}</td>
                      <td>{book.title}</td>
                      <td>₹{book.newprice}</td>
                      <td>{order.paymentMethod}</td>
                      <td>{order.paymentStatus}</td>

                      
                      <td>
                        <Form.Select
                          value={order.orderStatus || "Pending"}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="On the Way">On the Way</option>
                          <option value="Delivered">Delivered</option>
                        </Form.Select>
                      </td>

                      <td>{new Date(order.date).toLocaleString()}</td>

                      <td>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleViewMore(order)}
                        >
                          View More
                        </Button>
                      </td>
                    </tr>
                  ))
                )
              ) : (
                <tr>
                  <td colSpan="10" className="text-danger fw-bold">
                    There are no orders yet..
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedOrder && (
            <>
              <p><strong>Name:</strong> {selectedOrder.name}</p>
              <p><strong>Email:</strong> {selectedOrder.email}</p>
              <p><strong>Phone:</strong> {selectedOrder.phone}</p>
              <p><strong>Address:</strong> {selectedOrder.address}</p>
              <p><strong>Payment Mode:</strong> {selectedOrder.paymentMethod}</p>
              <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus}</p>

              {/* ⭐ ORDER STATUS DROPDOWN IN MODAL */}
              <p>
                <strong>Order Status:</strong>{" "}
                <Form.Select
                  value={selectedOrder.orderStatus || "Pending"}
                  onChange={(e) =>
                    handleStatusChange(selectedOrder.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="On the Way">On the Way</option>
                  <option value="Delivered">Delivered</option>
                </Form.Select>
              </p>

              <p><strong>Total Price:</strong> ₹{selectedOrder.totalPrice}</p>
              <p><strong>Order Date:</strong> {new Date(selectedOrder.date).toLocaleString()}</p>

              <hr />
              <h5>Ordered Books:</h5>
              {selectedOrder.items.map((book, index) => (
                <p key={index}>
                  {index + 1}. <strong>{book.title}</strong> — ₹{book.newprice} — {book.category}
                </p>
              ))}
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Adminorder;



// import React, { useEffect, useState } from "react";
// import { Table, Button } from "react-bootstrap";
// import Adminheader from "./Adminheader";

// function Adminorder() {
//   const [orders, setOrders] = useState([]);

//   // Load orders from localStorage
//   useEffect(() => {
//     const savedOrders = JSON.parse(localStorage.getItem("orderHistory")) || [];
//     setOrders(savedOrders);
//   }, []);

//   // Delete order
//   const deleteOrder = (index) => {
//     const ok = window.confirm("Are you sure you want to delete this order?");
//     if (!ok) return;

//     const updatedOrders = [...orders];
//     updatedOrders.splice(index, 1); // remove one item

//     setOrders(updatedOrders);
//     localStorage.setItem("orderHistory", JSON.stringify(updatedOrders));
//   };

//   return (
   
//     <div className="container ">
//       <h3 className="mb-3 text-center">Admin Order Details</h3>

//       <Table bordered striped hover>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>User Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Payment Method</th>
//             <th>Total Items</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {orders.length > 0 ? (
//             orders.map((o, index) => (
//               <tr key={index}>
//                 <td>{index + 1}</td>
//                 <td>{o.name}</td>
//                 <td>{o.email}</td>
//                 <td>{o.phone}</td>
//                 <td>{o.paymentmethod}</td>
//                 <td>{o.productid?.length || 0}</td>

//                 <td>
//                   <Button
//                     variant="danger"
//                     onClick={() => deleteOrder(index)}
//                   >
//                     Delete
//                   </Button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="7" className="text-center">
//                 No orders found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </Table>
//     </div>
//   );
// }

// export default Adminorder;




