// import React, { useContext, useEffect, useState } from 'react'
// import Sidebar from './Sidebar'
// import Adminheader from './Adminheader'
// import { Button, Card } from 'react-bootstrap'
// import { Link } from 'react-router-dom'
// import Edit from './Edit'
// import { addbookResponseContext } from '../context/ContextAPI'
// import { getallbookAPI } from '../../Services/allAPI'

// function AdminDashboard() {
//   const { addresponse } = useContext(addbookResponseContext)
//   const [disbooks, setDisbooks] = useState([])

//   const getAllBooks = async () => {
//     try {
//       const result = await getallbookAPI()
//       if (result.status === 200) {
//         setDisbooks(result.data)
//       } else {
//         console.log('Failed to fetch books')
//       }
//     } catch (err) {
//       console.log(err)
//     }
//   }

//   useEffect(() => {
//     getAllBooks()
//   }, [addresponse])

//   return (
//     <>
//       <Adminheader />

//       <div className='row'>
//         {/* Sidebar */}
//         <div className='col-lg-1 bg-dark'>
//           <Sidebar />
//         </div>

//         {/* Main content */}
//         <div className='col-lg-11'>
//           <div className='d-flex justify-content-between align-items-center my-3 px-4'>
//             <div>
//               <h2 className='text-dark'>Dashboard</h2>
//               <p className='text-dark'>Book Store Inventory</p>
//             </div>

//             <div className='d-flex gap-3'>
//               <Link to='/Editbook'>
//                 <Button
//                   style={{ background: 'none', border: 'none', boxShadow: 'none' }}
//                   className='text-primary'
//                 >
//                   Manage Books
//                 </Button>
//               </Link>

//               <Link to='/Addbook'>
//                 <Button
//                   style={{ background: 'none', border: 'none', boxShadow: 'none' }}
//                   className='text-primary'
//                 >
//                   Add New Book
//                 </Button>
//               </Link>
//             </div>
//           </div>

//           {/* Dashboard Cards */}
//           <div className='row text-center mt-4 px-4'>
//             <div className='col-lg-3 mb-3'>
//               <Card style={{ width: '14rem' }}>
//                 <Card.Body>
//                   <Card.Title className='text-dark'>{disbooks.length}</Card.Title>
//                   <Card.Text>Products</Card.Text>
//                 </Card.Body>
//               </Card>
//             </div>

//             <div className='col-lg-3 mb-3'>
//               <Card style={{ width: '14rem' }}>
//                 <Card.Body>
//                   <Card.Title className='text-dark'>₹2123.44</Card.Title>
//                   <Card.Text>Total Sales</Card.Text>
//                 </Card.Body>
//               </Card>
//             </div>

//             <div className='col-lg-3 mb-3'>
//               <Card style={{ width: '14rem' }}>
//                 <Card.Body>
//                   <Card.Title className='text-dark'>
//                     {disbooks.filter((book) => book.trending).length}
//                   </Card.Title>
//                   <Card.Text>Trending Books</Card.Text>
//                 </Card.Body>
//               </Card>
//             </div>

//             <div className='col-lg-3 mb-3'>
//               <Card style={{ width: '14rem' }}>
//                 <Card.Body>
//                   <Card.Title className='text-dark'>27</Card.Title>
//                   <Card.Text>Total Orders</Card.Text>
//                 </Card.Body>
//               </Card>
//             </div>
//           </div>

//           {/* Edit Book Table */}
//           <div className='mt-5 px-4'>
//             <Edit />
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default AdminDashboard

import React, { useContext, useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Adminheader from './Adminheader';
import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Edit from './Edit';
import { addbookResponseContext, editResponseContext } from '../context/ContextAPI';
import { getallbookAPI, searchBookAPI } from '../../Services/allAPI';

function AdminDashboard() {
  const { addresponse } = useContext(addbookResponseContext);
  const { editResponse } = useContext(editResponseContext);

  // const [searchKey, setSearchKey] = useState("");
  const [disbooks, setDisbooks] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);

  // Load all books
  const getAllBooks = async () => {
    try {
      const result = await getallbookAPI();
      if (result.status === 200) {
        setDisbooks(Array.isArray(result.data) ? result.data : []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Load total orders from localStorage
  const loadTotalOrders = () => {
    const allOrders = JSON.parse(localStorage.getItem("orderHistory")) || [];
    setTotalOrders(allOrders.length);
  };

  useEffect(() => {
    getAllBooks();
    loadTotalOrders();
  }, [addresponse, editResponse]);

  // SEARCH FUNCTION
  const handleSearch = async (value) => {
    setSearchKey(value);

    if (value.trim() === "") {
      getAllBooks();
      return;
    }

    try {
      const response = await searchBookAPI(value);

      const books =
        Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data.data)
          ? response.data.data
          : [];

      setDisbooks(books);
    } catch (err) {
      console.log(err);
      setDisbooks([]);
    }
  };

  return (
    <>
      <Adminheader />

      <div className='row'>
        <div className='col-lg-1 bg-dark'>
          <Sidebar />
        </div>

        <div className='col-lg-11'>
          <div className='d-flex justify-content-between align-items-center my-3 px-4'>
            <div>
              <h2 className='text-dark'>Dashboard</h2>
              <p className='text-dark'>The Zariya</p>
            </div>

           
          </div>

          {/* SEARCH BOX */}
          {/* <div style={{ maxWidth: "270px", margin: "auto", marginLeft: "370px" }}>
            <input
              onChange={(e) => handleSearch(e.target.value)}
              value={searchKey}
              type="text"
              placeholder=" Search Book Name..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "20px",
                border: "1px solid #ccc",
                textAlign: "center",
              }}
            />
          </div> */}

          {/* Dashboard Cards */}
          <div className='row text-center mt-4 px-4'>
            
            {/* Total Products */}
            <div className='col-lg-3 mb-3'>
              <Card style={{ width: '14rem' }}>
                <Card.Body>
                  <Card.Title className='text-dark'>{disbooks.length}</Card.Title>
                  <Card.Text>Products</Card.Text>
                </Card.Body>
              </Card>
            </div>

            {/* Total Sales */}
            <div className='col-lg-3 mb-3'>
              <Card style={{ width: '14rem' }}>
                <Card.Body>
                  <Card.Title className='text-dark'>
                    ₹{disbooks.reduce((acc, b) => acc + Number(b.newprice || 0), 0).toFixed(2)}
                  </Card.Title>
                  <Card.Text>grandTotal</Card.Text>
                </Card.Body>
              </Card>
            </div>

            {/* Trending Books */}
            <div className='col-lg-3 mb-3'>
              <Card style={{ width: '14rem' }}>
                <Card.Body>
                  <Card.Title className='text-dark'>
                    {disbooks.filter(b => b.trending).length}
                  </Card.Title>
                  <Card.Text>Trending Jewels</Card.Text>
                </Card.Body>
              </Card>
            </div>

            {/* Total Orders (LIVE) */}
            <div className='col-lg-3 mb-3'>
              <Card style={{ width: '14rem' }}>
                <Card.Body>
                  <Card.Title className='text-dark'>{totalOrders}</Card.Title>
                  <Card.Text>Total Orders</Card.Text>
                </Card.Body>
              </Card>
            </div>

          </div>

          {/* Edit Table */}
          <div className='mt-5 px-4'>
            <Edit disbooks={disbooks} setDisbooks={setDisbooks} />
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
